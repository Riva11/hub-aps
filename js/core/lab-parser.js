/* =====================================================================
   ORGANIZADOR LOCAL DE EXAMES DO PEC (100% CLIENT-SIDE / LGPD)
   Extrai resultados de texto colado do PEC e-SUS APS ou laudos PDF,
   avalia metas clínicas de DM2 e gera alertas/condutas para o Plano (P).
   ===================================================================== */

function normalizeLabText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function preCleanPecRawText(rawText) {
  return String(rawText || '')
    .replace(/\r\n?/g, '\n')
    .replace(/\u00A0/g, ' ')
    .replace(/\t+/g, '  ')
    .replace(/[–—]/g, '-')
    // Códigos de procedimento SIGTAP (ex: 02.02.01.047-3)
    .replace(/\b\d{2}\.\d{2}\.\d{2}\.\d{3}-\d\b/g, ' ')
    // CPF
    .replace(/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, ' ')
    // Datas e horas
    .replace(/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g, ' ')
    .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ')
    // CNS / números longos de solicitação/protocolo
    .replace(/\b\d{10,16}\b/g, ' ');
}

function stripReferenceSection(lineNorm) {
  let out = String(lineNorm || '');
  // Trunca a partir de marcadores explícitos de valor de referência
  out = out.replace(/\b(?:v\.?\s*r\.?|val(?:or|ores)?\s+de\s+ref(?:erencia)?|valor\s+referencia|referencia|ref\.?|faixa\s+de\s+normalidade)\b.*$/i, '');
  // Remove blocos entre parênteses contendo faixas de referência ou classificações
  out = out.replace(/\(\s*(?:vr|v\.r|ref|valor|desejavel|normal|otimo|ideal|baixo|alto|elevado|limitrofe|diabetes|pre-?diabetes|intolerancia|meta|mulher|homem|adulto|nao\s+diabetico)[^)]*\)/gi, ' ');
  out = out.replace(/\(\s*\d+(?:[.,]\d+)?\s*(?:a|-|ate)\s*\d+(?:[.,]\d+)?[^)]*\)/gi, ' ');
  out = out.replace(/\(\s*(?:<=|>=|<|>)\s*\d+[^)]*\)/gi, ' ');
  // Remove unidade de área corporal do CKD-EPI para não confundir 1,73 com TFG
  out = out.replace(/(?:\/|\bpor\b)?\s*1[.,]73\s*m\s*(?:2|²)?\b/gi, ' ');
  return out;
}

function isPureMetadataLine(lineNorm) {
  const trimmed = lineNorm.trim();
  if (!trimmed) return true;
  if (/\bresultado\s*[:=]/.test(trimmed)) return false;

  if (/^(?:valores?\s+de\s+referencia|valor\s+de\s+referencia|faixa\s+de\s+normalidade|referencia|ref\.?\b|metodo|material|amostra|equipamento|solicitacao|realizacao|avaliacao|data\b|coleta|liberacao|observacao|obs\.?|assinado|responsavel|crm|crf|desejavel|normal|otimo|limitrofe|intolerancia|diabetes|pre-?diabetes)\b/.test(trimmed)) {
    return true;
  }
  return false;
}

const PEC_EXAM_DEFS = [
  {
    key: 'hba1c',
    label: 'HbA1c',
    unit: '%',
    min: 3.0,
    max: 22.0,
    decimals: 1,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bhemoglobina\s+glicada(?:\s*\(?a1c\)?)?\b/g,
      /\bhemoglobina\s+glicosilada(?:\s*\(?a1c\)?)?\b/g,
      /\bglicohemoglobina\b/g,
      /\bhb\s*a1c\b/g,
      /\ba1c\b/g
    ]
  },
  {
    key: 'gj',
    label: 'Glicemia Jejum',
    unit: 'mg/dL',
    min: 25,
    max: 900,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    excludeContext: /\b(?:media\s+estimada|gme|pos-?\s*prandial|urin|eas|1h|2h|60\s*min|120\s*min|curva|totg|sobrecarga)\b/,
    patterns: [
      /\bdosagem\s+de\s+glicose(?:\s+(?:de|em)\s+jejum)?\b/g,
      /\bglicemia\s+(?:de|em)\s+jejum\b/g,
      /\bglicose\s+(?:de|em)\s+jejum\b/g,
      /\bglicemia\s+jejum\b/g,
      /\bglicose\s+jejum\b/g,
      /\bglicemia(?:\s+plasmatica)?\b/g,
      /\bglicose\b/g,
      /\bgj\b/g
    ]
  },
  {
    key: 'rac',
    label: 'RAC',
    unit: 'mg/g',
    min: 0.1,
    max: 10000,
    decimals: 1,
    allowComparator: true,
    allowThousands: true,
    priority: 2,
    excludeContext: /\b24\s*(?:h|horas?)\b/,
    patterns: [
      { re: /\brelacao\s+albumina\s*\/\s*creatinina(?:\s+urinaria)?\b/g, priority: 3 },
      { re: /\balbumina\s*\/\s*creatinina\b/g, priority: 3 },
      { re: /\balb\s*\/\s*creat\b/g, priority: 3 },
      { re: /\buacr\b/g, priority: 3 },
      { re: /\brac\b/g, priority: 3 },
      { re: /\bmicroalbuminuria(?:\s+isolada)?\b/g, priority: 1 },
      { re: /\balbuminuria\b/g, priority: 1 }
    ]
  },
  {
    key: 'tfg',
    label: 'TFG',
    unit: 'mL/min',
    min: 3,
    max: 180,
    decimals: 0,
    allowComparator: true,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\btaxa\s+de\s+filtracao\s+glomerular(?:\s*\(?ckd-?epi\)?)?\b/g,
      /\britmo\s+de\s+filtracao\s+glomerular(?:\s*\(?ckd-?epi\)?)?\b/g,
      /\bfiltracao\s+glomerular(?:\s*\(?ckd-?epi\)?)?\b/g,
      /\bclearance\s+de\s+creatinina(?:\s+estimado)?\b/g,
      /\bckd-?epi\b/g,
      /\btfge\b/g,
      /\betfg\b/g,
      /\btfg\b/g,
      /\brfg\b/g,
      /\bgfr\b/g
    ]
  },
  {
    key: 'cr',
    label: 'Creatinina',
    unit: 'mg/dL',
    min: 0.2,
    max: 20.0,
    decimals: 2,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    excludeContext: /\b(?:urin|urina|albumina|relacao|clearance|depuracao|rac|24\s*h|24\s*horas)\b/,
    patterns: [
      /\bdosagem\s+de\s+creatinina(?:\s+serica)?\b/g,
      /\bcreatinina\s+serica\b/g,
      /\bcreatinina\b/g,
      /\bcr\.?(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'ldl',
    label: 'LDL',
    unit: 'mg/dL',
    min: 15,
    max: 500,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    excludeContext: /\b(?:vldl|nao-?\s*hdl)\b/,
    patterns: [
      /\bcolesterol\s+ldl\b/g,
      /\bldl-?\s*colesterol\b/g,
      /(?<![a-z])ldl\b/g
    ]
  },
  {
    key: 'hdl',
    label: 'HDL',
    unit: 'mg/dL',
    min: 10,
    max: 150,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    excludeContext: /\bnao-?\s*hdl\b/,
    patterns: [
      /\bcolesterol\s+hdl\b/g,
      /\bhdl-?\s*colesterol\b/g,
      /(?<![a-z])hdl\b/g
    ]
  },
  {
    key: 'tg',
    label: 'Triglicerídeos',
    unit: 'mg/dL',
    min: 20,
    max: 5000,
    decimals: 0,
    allowComparator: false,
    allowThousands: true,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+triglicerid[eo]s\b/g,
      /\btriglicerideos\b/g,
      /\btriglicerides\b/g,
      /\btrig\.?\b/g,
      /\btg\b/g
    ]
  },
  {
    key: 'ct',
    label: 'Colesterol Total',
    unit: 'mg/dL',
    min: 50,
    max: 800,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+colesterol\s+total\b/g,
      /\bcolesterol\s+total\b/g,
      /\bcol\.?\s*total\b/g,
      /\bct\b(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'k',
    label: 'Potássio (K+)',
    unit: 'mEq/L',
    min: 1.5,
    max: 9.0,
    decimals: 1,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+potassio\b/g,
      /\bpotassio(?:\s+serico)?\b/g,
      /\bk\+?(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'na',
    label: 'Sódio (Na+)',
    unit: 'mEq/L',
    min: 100,
    max: 180,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+sodio\b/g,
      /\bsodio(?:\s+serico)?\b/g,
      /\bna\+?(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'ureia',
    label: 'Ureia',
    unit: 'mg/dL',
    min: 5,
    max: 350,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+ureia\b/g,
      /\bureia(?:\s+serica)?\b/g,
      /\bur\.?(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'tsh',
    label: 'TSH',
    unit: 'µUI/mL',
    min: 0.005,
    max: 150,
    decimals: 2,
    allowComparator: true,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bhormonio\s+tireoestimulante(?:\s*\(?tsh\)?)?\b/g,
      /\bdosagem\s+de\s+tsh\b/g,
      /\btsh\b/g
    ]
  },
  {
    key: 'b12',
    label: 'Vitamina B12',
    unit: 'pg/mL',
    min: 30,
    max: 3000,
    decimals: 0,
    allowComparator: true,
    allowThousands: true,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+vitamina\s+b12\b/g,
      /\bvitamina\s+b12\b/g,
      /\bvit\.?\s*b12\b/g,
      /\bcianocobalamina\b/g,
      /\bb12\b/g
    ]
  },
  {
    key: 'tgo',
    label: 'TGO/AST',
    unit: 'U/L',
    min: 3,
    max: 3000,
    decimals: 0,
    allowComparator: false,
    allowThousands: true,
    priority: 2,
    patterns: [
      /\btransaminase\s+oxalacetica\b/g,
      /\btgo\s*\/?\s*ast\b/g,
      /\bast\s*\/?\s*tgo\b/g,
      /\btgo\b/g,
      /\bast\b(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'tgp',
    label: 'TGP/ALT',
    unit: 'U/L',
    min: 3,
    max: 3000,
    decimals: 0,
    allowComparator: false,
    allowThousands: true,
    priority: 2,
    patterns: [
      /\btransaminase\s+piruvica\b/g,
      /\btgp\s*\/?\s*alt\b/g,
      /\balt\s*\/?\s*tgp\b/g,
      /\btgp\b/g,
      /\balt\b(?=\s*[:=]|\s+\d)/g
    ]
  },
  {
    key: 'acido_urico',
    label: 'Ácido Úrico',
    unit: 'mg/dL',
    min: 1.0,
    max: 20.0,
    decimals: 1,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+acido\s+urico\b/g,
      /\bacido\s+urico\b/g
    ]
  },
  {
    key: 'hb',
    label: 'Hemoglobina',
    unit: 'g/dL',
    min: 4.0,
    max: 22.0,
    decimals: 1,
    allowComparator: false,
    allowThousands: false,
    priority: 1,
    excludeContext: /\b(?:glicada|glicosilada|a1c|glicohemoglobina)\b/,
    patterns: [
      /\bhemoglobina(?!\s+(?:glicada|glicosilada|a1c))\b/g,
      /\bhb\b(?!\s*a1c)/g
    ]
  }
];

function parseBrNumberToken(token, allowThousands) {
  let s = String(token || '').trim();
  if (!s) return NaN;

  // Formato com ponto de milhar e vírgula decimal: ex 1.250,4
  if (/^\d{1,3}(?:\.\d{3})+,\d+$/.test(s)) {
    s = s.replace(/\./g, '').replace(',', '.');
    return parseFloat(s);
  }
  // Formato milhar brasileiro sem decimal: ex 1.250 (para TG, B12, RAC, etc.)
  if (allowThousands && /^\d{1,2}\.\d{3}$/.test(s)) {
    return parseFloat(s.replace(/\./g, ''));
  }
  // Vírgula decimal brasileira
  if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
    return parseFloat(s);
  }
  return parseFloat(s);
}

function formatParsedDisplay(val, comparator, def) {
  let numStr;
  if (def.decimals === 0) {
    numStr = Math.round(val).toString();
  } else {
    // Mantém precisão enxuta (remove zeros à direita desnecessários em Cr/TSH se exato, ou mantém até def.decimals)
    numStr = Number(val.toFixed(def.decimals)).toString();
  }
  const compPrefix = (def.allowComparator && comparator) ? comparator : '';
  return `${compPrefix}${numStr}`;
}

function extractValueInWindow(snippet, def) {
  if (!snippet) return null;
  let searchText = snippet;
  const resMatch = searchText.match(/\bresultado\s*[:=]\s*(.*)$/i);
  if (resMatch) {
    searchText = resMatch[1];
  }

  // Ignora se trecho estiver logo após texto típico de faixa de referência sem valor anterior
  const cleaned = stripReferenceSection(searchText);
  const numRegex = /(<=|>=|<|>|≤|≥)?\s*(\d{1,4}(?:[.,]\d{1,3})+|\d{1,4})/g;
  let m;
  while ((m = numRegex.exec(cleaned)) !== null) {
    let comp = (m[1] || '').replace('≤', '<=').replace('≥', '>=');
    const val = parseBrNumberToken(m[2], def.allowThousands);
    if (isNaN(val)) continue;
    if (val < def.min || val > def.max) continue;

    // Se encontrou comparador mas exame não aceita comparador, ignora comparador ou evita VR residual
    if (!def.allowComparator) comp = '';

    return {
      value: val,
      comparator: comp,
      display: formatParsedDisplay(val, comp, def),
      unit: def.unit,
      label: def.label
    };
  }
  return null;
}

function findExamAliasesInLine(lineNorm) {
  const rawHits = [];
  PEC_EXAM_DEFS.forEach(def => {
    def.patterns.forEach(pObj => {
      const re = (pObj instanceof RegExp) ? pObj : pObj.re;
      const prio = (pObj instanceof RegExp) ? (def.priority || 1) : (pObj.priority || def.priority || 1);
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(lineNorm)) !== null) {
        if (def.excludeContext) {
          const idx = m.index;
          const endIdx = idx + m[0].length;
          const commaBefore = lineNorm.lastIndexOf(', ', idx);
          const beforeSep = Math.max(
            lineNorm.lastIndexOf('|', idx),
            lineNorm.lastIndexOf(';', idx),
            commaBefore !== -1 ? commaBefore + 1 : -1
          );
          const commaAfter = lineNorm.indexOf(', ', endIdx);
          const afterCandidates = [
            lineNorm.indexOf('|', endIdx),
            lineNorm.indexOf(';', endIdx),
            commaAfter
          ].filter(pos => pos !== -1);
          const afterSep = afterCandidates.length ? Math.min(...afterCandidates) : lineNorm.length;
          const leftBound = Math.max(beforeSep + 1, idx - 26);
          let rightSlice = lineNorm.slice(endIdx, Math.min(afterSep, endIdx + 28));
          // Se já houve resultado numérico seguido de outro rótulo, limita o contexto local antes do próximo exame
          const valThenWord = rightSlice.match(/^(\s*[:=]?\s*(?:<=|>=|<|>)?\s*\d+(?:[.,]\d+)?\s*(?:mg\/dL|g\/dL|mEq\/L|%|ui\/l|u\/l)?)/i);
          if (valThenWord) {
            rightSlice = valThenWord[1];
          }
          const localPhrase = lineNorm.slice(leftBound, endIdx) + rightSlice;
          if (def.excludeContext.test(localPhrase)) {
            continue;
          }
        }
        rawHits.push({
          def,
          start: m.index,
          end: m.index + m[0].length,
          length: m[0].length,
          priority: prio
        });
      }
    });
  });

  // Ordena por início crescente e, em caso de empate/sobreposição, prefere match mais longo / maior prioridade
  rawHits.sort((a, b) => a.start - b.start || b.length - a.length || b.priority - a.priority);

  const selected = [];
  rawHits.forEach(hit => {
    const overlaps = selected.some(s => hit.start < s.end && hit.end > s.start);
    if (!overlaps) selected.push(hit);
  });
  return selected;
}

function extractVitalsFromLine(lineNorm, vitals) {
  // PA: "PA 140x90", "Pressão Arterial: 135/85 mmHg"
  if (!vitals.pa && /\b(?:pa|pressao\s+arterial|pas\/pad)\b/.test(lineNorm)) {
    const mPa = lineNorm.match(/\b(\d{2,3})\s*[x\/]\s*(\d{2,3})\b/);
    if (mPa) {
      const pas = parseInt(mPa[1], 10);
      const pad = parseInt(mPa[2], 10);
      if (pas >= 70 && pas <= 260 && pad >= 40 && pad <= 160 && pas > pad) {
        vitals.pa = `${pas}x${pad}`;
        vitals.pas = pas;
        vitals.pad = pad;
      }
    }
  }
  // Peso
  if (!vitals.peso) {
    const mPeso = lineNorm.match(/\bpeso(?:\s+atual)?\s*[:=]?\s*(\d{2,3}(?:[.,]\d{1,2})?)\s*(?:kg)?\b/);
    if (mPeso) {
      const p = parseFloat(mPeso[1].replace(',', '.'));
      if (p >= 25 && p <= 250) vitals.peso = Number(p.toFixed(1)).toString();
    }
  }
  // Altura
  if (!vitals.altura) {
    const mAlt = lineNorm.match(/\b(?:altura|alt\.?|estatura)\s*[:=]?\s*(\d{1,3}(?:[.,]\d{1,2})?)\s*(?:m|cm)?\b/);
    if (mAlt) {
      let a = parseFloat(mAlt[1].replace(',', '.'));
      if (a >= 100 && a <= 230) a = a / 100;
      if (a >= 1.0 && a <= 2.3) vitals.altura = a.toFixed(2);
    }
  }
}

function assignParsedExam(labs, key, parsedObj, priority) {
  const prev = labs[key];
  if (!prev || priority >= (prev._prio || 0)) {
    labs[key] = Object.assign({}, parsedObj, { _prio: priority });
  }
}

function parsePecLabText(rawText) {
  const preCleaned = preCleanPecRawText(rawText);
  const rawLines = preCleaned.split('\n');
  const normLines = rawLines.map(l => normalizeLabText(l));

  const labs = {};
  const vitals = {};

  for (let i = 0; i < normLines.length; i++) {
    const rawLineNorm = normLines[i];
    if (!rawLineNorm.trim()) continue;

    extractVitalsFromLine(rawLineNorm, vitals);

    const lineForMatch = stripReferenceSection(rawLineNorm);
    const hits = findExamAliasesInLine(lineForMatch);
    if (!hits.length) continue;

    for (let h = 0; h < hits.length; h++) {
      const hit = hits[h];
      const nextStart = (h + 1 < hits.length) ? hits[h + 1].start : lineForMatch.length;
      const inlineSegment = lineForMatch.slice(hit.end, nextStart);

      // Checa exclusão contextual no segmento curto caso haja múltiplos exames na linha
      if (hit.def.excludeContext && hit.def.excludeContext.test(inlineSegment)) {
        continue;
      }

      const inlineVal = extractValueInWindow(inlineSegment, hit.def);
      if (inlineVal) {
        assignParsedExam(labs, hit.def.key, inlineVal, hit.priority);
        continue;
      }

      // Modo multilinha (ex: tela Exames Avaliados do PEC / laudo PDF vertical)
      if (hits.length === 1) {
        for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 6); j++) {
          const nextLine = normLines[j];
          const trimmedNext = nextLine.trim();
          if (!trimmedNext) continue;

          if (/\b(?:valores?\s+de\s+referencia|faixa\s+de\s+normalidade)\b/.test(trimmedNext)) {
            break;
          }

          const nextCleaned = stripReferenceSection(nextLine);
          const nextHits = findExamAliasesInLine(nextCleaned);
          if (nextHits.some(nh => nh.def.key !== hit.def.key)) {
            break;
          }

          if (isPureMetadataLine(trimmedNext)) {
            continue;
          }

          const multiVal = extractValueInWindow(nextCleaned, hit.def);
          if (multiVal) {
            assignParsedExam(labs, hit.def.key, multiVal, hit.priority);
            break;
          }
        }
      }
    }
  }

  return { labs, vitals };
}

function parseDM2CrField(rawText) {
  const txt = normalizeLabText(rawText || '').replace(/[–—]/g, '-');
  if (!txt.trim()) return { cr: null, tfg: null };

  let cr = null;
  let tfg = null;

  const tfgMatch = txt.match(/(?:tfg|ckd-?epi|gfr)\s*[:=]?\s*(<=|>=|<|>|≤|≥)?\s*(\d{1,3}(?:[.,]\d+)?)/);
  if (tfgMatch) {
    const val = parseFloat(tfgMatch[2].replace(',', '.'));
    if (!isNaN(val) && val >= 3 && val <= 180) {
      tfg = {
        value: val,
        comparator: (tfgMatch[1] || '').replace('≤', '<=').replace('≥', '>='),
        display: `${(tfgMatch[1] || '').replace('≤', '<=').replace('≥', '>=')}${Math.round(val)}`,
        unit: 'mL/min',
        label: 'TFG'
      };
    }
  }

  // Padrão típico do campo "#dm2-cr": "0.9 / >90" ou "1.34 / 52 mL/min (G3a)"
  if (!tfg && txt.includes('/')) {
    const parts = txt.split('/');
    const rightMatch = parts[1].match(/(<=|>=|<|>|≤|≥)?\s*(\d{1,3}(?:[.,]\d+)?)/);
    if (rightMatch) {
      const val = parseFloat(rightMatch[2].replace(',', '.'));
      if (!isNaN(val) && val >= 3 && val <= 180) {
        const comp = (rightMatch[1] || '').replace('≤', '<=').replace('≥', '>=');
        tfg = {
          value: val,
          comparator: comp,
          display: `${comp}${Math.round(val)}`,
          unit: 'mL/min',
          label: 'TFG'
        };
      }
    }
  }

  const crSource = txt.replace(/(?:tfg|ckd-?epi|gfr).*$/i, '').split('/')[0];
  const crMatch = crSource.match(/(\d{1,2}(?:[.,]\d{1,2})?)/);
  if (crMatch) {
    const val = parseFloat(crMatch[1].replace(',', '.'));
    if (!isNaN(val) && val >= 0.2 && val <= 20) {
      cr = {
        value: val,
        comparator: '',
        display: Number(val.toFixed(2)).toString(),
        unit: 'mg/dL',
        label: 'Creatinina'
      };
    }
  }

  return { cr, tfg };
}

function evaluateDM2Labs(labsInput, vitalsInput) {
  const labs = labsInput || {};
  const vitals = vitalsInput || {};
  const altered = [];
  const normal = [];
  const allEvaluated = [];
  const assessmentTags = [];
  let glycemicStatus = '';

  const pushNormal = (key, label, valueText, statusText) => {
    const item = { key, label, valueText, statusText };
    normal.push(item);
    allEvaluated.push(Object.assign({}, item, { isAltered: false }));
  };

  const pushAltered = (key, label, valueText, severity, statusText, planAction) => {
    const item = { key, label, valueText, severity, statusText, planAction };
    altered.push(item);
    allEvaluated.push(Object.assign({}, item, { isAltered: true }));
  };

  // 1. HbA1c
  if (labs.hba1c) {
    const v = labs.hba1c.value;
    const vt = `${labs.hba1c.display}%`;
    if (v >= 9.0) {
      glycemicStatus = 'DESCOMPENSADO_GRAVE';
      pushAltered('hba1c', 'HbA1c', vt, 'critical', 'Muito elevada (≥ 9%)',
        'AVALIAR TERAPIA COMBINADA / INSULINIZACAO, CHECAR ADESAO E RETORNO PRECOCE');
    } else if (v >= 8.0) {
      glycemicStatus = 'DESCOMPENSADO';
      pushAltered('hba1c', 'HbA1c', vt, 'high', 'Descompensada (≥ 8%)',
        'INTENSIFICAR TERAPIA ANTIDIABETICA E REFORCAR MEV');
    } else if (v >= 7.0) {
      glycemicStatus = 'ACIMA_META';
      pushAltered('hba1c', 'HbA1c', vt, 'moderate', 'Acima da meta (≥ 7%)',
        'OTIMIZAR CONTROLE GLICEMICO, REFORCAR ADESAO E DIETA');
    } else {
      glycemicStatus = 'NA_META';
      pushNormal('hba1c', 'HbA1c', vt, 'Na meta (< 7%)');
    }
  }

  // 2. Glicemia de Jejum
  if (labs.gj) {
    const v = labs.gj.value;
    const vt = `${labs.gj.display} mg/dL`;
    if (v < 70) {
      if (!glycemicStatus) glycemicStatus = 'HIPOGLICEMIA';
      pushAltered('gj', 'Glicemia Jejum', vt, 'critical', 'Hipoglicemia (< 70)',
        'REVISAR DOSE DE INSULINA/SULFONILUREIA E ORIENTAR SINAIS DE HIPOGLICEMIA');
    } else if (v >= 200) {
      if (!glycemicStatus || glycemicStatus === 'NA_META') glycemicStatus = 'DESCOMPENSADO';
      pushAltered('gj', 'Glicemia Jejum', vt, 'critical', 'Hiperglicemia importante (≥ 200)',
        'INTENSIFICAR ESQUEMA ANTIDIABETICO E SOLICITAR MAPA DE HGT');
    } else if (v > 130) {
      if (!glycemicStatus || glycemicStatus === 'NA_META') glycemicStatus = 'ACIMA_META';
      pushAltered('gj', 'Glicemia Jejum', vt, 'moderate', 'Elevada (> 130)',
        'AJUSTAR CONTROLE DA GLICEMIA DE JEJUM E REFORCAR MEV');
    } else {
      if (!glycemicStatus) glycemicStatus = 'NA_META';
      pushNormal('gj', 'Glicemia Jejum', vt, 'Na meta (70–130)');
    }
  }

  // 3. TFG e Creatinina (evita alerta duplicado se TFG já alterada)
  let tfgAltered = false;
  if (labs.tfg) {
    const v = labs.tfg.value;
    const vt = `${labs.tfg.display} mL/min`;
    if (v < 30 && !labs.tfg.comparator.startsWith('>')) {
      tfgAltered = true;
      assessmentTags.push(v < 15 ? 'DOENCA RENAL CRONICA ESTAGIO G5' : 'DOENCA RENAL CRONICA ESTAGIO G4');
      pushAltered('tfg', 'TFG', vt, 'critical', v < 15 ? 'DRC G5 (< 15)' : 'DRC G4 (15–29)',
        'SUSPENDER METFORMINA IMEDIATAMENTE, EVITAR AINES E ENCAMINHAR A NEFROLOGIA');
    } else if (v < 45 && !labs.tfg.comparator.startsWith('>')) {
      tfgAltered = true;
      assessmentTags.push('DOENCA RENAL CRONICA ESTAGIO G3B');
      pushAltered('tfg', 'TFG', vt, 'critical', 'DRC G3b (30–44)',
        'REDUZIR METFORMINA PARA NO MAXIMO 1000MG/DIA (NAO INICIAR), EVITAR AINES E AVALIAR NEFROLOGIA');
    } else if (v < 60 && !labs.tfg.comparator.startsWith('>')) {
      tfgAltered = true;
      assessmentTags.push('DOENCA RENAL CRONICA ESTAGIO G3A');
      pushAltered('tfg', 'TFG', vt, 'moderate', 'DRC G3a (45–59)',
        'MONITORAR FUNCAO RENAL SERIADA, EVITAR AINES E MANTER METFORMINA COM CAUTELA');
    } else {
      pushNormal('tfg', 'TFG', vt, 'Preservada (≥ 60)');
    }
  }

  if (labs.cr) {
    const v = labs.cr.value;
    const vt = `${labs.cr.display} mg/dL`;
    if (v > 1.3 && !tfgAltered && !labs.tfg) {
      assessmentTags.push('CREATININA ELEVADA');
      pushAltered('cr', 'Creatinina', vt, 'moderate', 'Elevada (> 1,3)',
        'CALCULAR TFG CKD-EPI E REAVALIAR DOSE DE METFORMINA E NEFROTOXICOS');
    } else if (v > 1.3 && tfgAltered) {
      // Já representada pela alteração na TFG: exibe como informativa sem duplicar conduta
      pushNormal('cr', 'Creatinina', vt, 'Vide alerta de TFG');
    } else {
      pushNormal('cr', 'Creatinina', vt, 'Normal');
    }
  }

  // 4. RAC / Albuminúria
  if (labs.rac) {
    const v = labs.rac.value;
    const comp = labs.rac.comparator || '';
    const vt = `${labs.rac.display} mg/g`;
    if (comp.startsWith('<') && v <= 30) {
      pushNormal('rac', 'RAC', vt, 'Normal (< 30)');
    } else if (v > 300) {
      assessmentTags.push('ALBUMINURIA IMPORTANTE A3 / DOENCA RENAL DO DIABETES');
      pushAltered('rac', 'RAC', vt, 'critical', 'Macroalbuminúria A3 (> 300)',
        'NEFROPROTECAO MAXIMA (IECA OU BRA + iSGLT2 SE DISPONIVEL) E AVALIAR NEFROLOGIA');
    } else if (v >= 30) {
      assessmentTags.push('ALBUMINURIA A2 / DOENCA RENAL DO DIABETES');
      pushAltered('rac', 'RAC', vt, 'moderate', 'Albuminúria A2 (30–300)',
        'OTIMIZAR NEFROPROTECAO COM IECA/BRA E CONTROLE GLICEMICO E PRESSORICO');
    } else {
      pushNormal('rac', 'RAC', vt, 'Normal (< 30)');
    }
  }

  // 5. Lipidograma
  let ldlAltered = false;
  let dyslipAdded = false;
  const addDyslipTag = () => {
    if (!dyslipAdded) {
      assessmentTags.push('DISLIPIDEMIA ASSOCIADA');
      dyslipAdded = true;
    }
  };

  if (labs.ldl) {
    const v = labs.ldl.value;
    const vt = `${labs.ldl.display} mg/dL`;
    if (v >= 100) {
      ldlAltered = true;
      addDyslipTag();
      pushAltered('ldl', 'LDL', vt, v >= 160 ? 'high' : 'moderate', 'Acima da meta DM2 (≥ 100)',
        'INICIAR OU OTIMIZAR ESTATINA E MEV PARA META DE LDL < 100 (OU < 70 SE ALTO RISCO)');
    } else {
      pushNormal('ldl', 'LDL', vt, 'Na meta (< 100)');
    }
  }

  if (labs.tg) {
    const v = labs.tg.value;
    const vt = `${labs.tg.display} mg/dL`;
    if (v >= 500) {
      addDyslipTag();
      pushAltered('tg', 'Triglicerídeos', vt, 'critical', 'Muito elevados (≥ 500)',
        'CONSIDERAR FIBRATO PELO RISCO DE PANCREATITE, RESTRINGIR ACUCARES/ALCOOL E CONTROLAR GLICEMIA');
    } else if (v >= 150) {
      addDyslipTag();
      pushAltered('tg', 'Triglicerídeos', vt, 'moderate', 'Elevados (≥ 150)',
        'REDUZIR CARBOIDRATOS SIMPLES E ALCOOL E OTIMIZAR CONTROLE GLICEMICO');
    } else {
      pushNormal('tg', 'Triglicerídeos', vt, 'Normal (< 150)');
    }
  }

  if (labs.hdl) {
    const v = labs.hdl.value;
    const vt = `${labs.hdl.display} mg/dL`;
    if (v < 40) {
      addDyslipTag();
      pushAltered('hdl', 'HDL', vt, 'moderate', 'Baixo (< 40)',
        'REFORCAR ATIVIDADE FISICA AEROBICA REGULAR E CESSACAO DO TABAGISMO');
    } else {
      pushNormal('hdl', 'HDL', vt, 'Adequado');
    }
  }

  if (labs.ct) {
    const v = labs.ct.value;
    const vt = `${labs.ct.display} mg/dL`;
    if (v >= 190 && !ldlAltered) {
      addDyslipTag();
      pushAltered('ct', 'Colesterol Total', vt, 'moderate', 'Elevado (≥ 190)',
        'AVALIAR PERFIL LIPIDICO / FRACOES E RISCO CARDIOVASCULAR PARA ESTATINA');
    } else {
      pushNormal('ct', 'Colesterol Total', vt, v >= 190 ? 'Vide frações lipídicas' : 'Normal (< 190)');
    }
  }

  // 6. Eletrólitos e Ureia
  if (labs.k) {
    const v = labs.k.value;
    const vt = `${labs.k.display} mEq/L`;
    if (v >= 5.2) {
      assessmentTags.push('HIPERCALEMIA');
      pushAltered('k', 'Potássio', vt, 'critical', 'Hipercalemia (≥ 5,2)',
        'REAVALIAR IECA/BRA/ESPIRONOLACTONA, DIETA E REPETIR POTASSIO COM URGENCIA');
    } else if (v < 3.5) {
      assessmentTags.push('HIPOCALEMIA');
      pushAltered('k', 'Potássio', vt, 'high', 'Hipocalemia (< 3,5)',
        'REVISAR USO DE DIURETICOS E AVALIAR REPOSICAO/CONTROLE DE POTASSIO');
    } else {
      pushNormal('k', 'Potássio', vt, 'Normal (3,5–5,1)');
    }
  }

  if (labs.na) {
    const v = labs.na.value;
    const vt = `${labs.na.display} mEq/L`;
    if (v < 135 || v > 145) {
      pushAltered('na', 'Sódio', vt, 'moderate', v < 135 ? 'Hiponatremia (< 135)' : 'Hipernatremia (> 145)',
        'AVALIAR HIDRATACAO, GLICEMIA CORRIGIDA E REVISAR DIURETICOS');
    } else {
      pushNormal('na', 'Sódio', vt, 'Normal (135–145)');
    }
  }

  if (labs.ureia) {
    const v = labs.ureia.value;
    const vt = `${labs.ureia.display} mg/dL`;
    if (v > 50) {
      pushAltered('ureia', 'Ureia', vt, 'moderate', 'Elevada (> 50)',
        'CORRELACIONAR COM TFG, HIDRATACAO E FUNCAO RENAL');
    } else {
      pushNormal('ureia', 'Ureia', vt, 'Normal');
    }
  }

  // 7. TSH e Vitamina B12
  if (labs.tsh) {
    const v = labs.tsh.value;
    const vt = `${labs.tsh.display} µUI/mL`;
    if (v > 4.5) {
      assessmentTags.push('TSH ELEVADO');
      pushAltered('tsh', 'TSH', vt, 'moderate', 'Elevado (> 4,5)',
        'SOLICITAR T4 LIVRE E REPETIR TSH PARA CONFIRMAR HIPOTIREOIDISMO');
    } else if (v < 0.4) {
      assessmentTags.push('TSH SUPRIMIDO');
      pushAltered('tsh', 'TSH', vt, 'moderate', 'Baixo (< 0,4)',
        'SOLICITAR T4 LIVRE PARA INVESTIGAR HIPERTIREOIDISMO OU AJUSTE DE LEVOTIROXINA');
    } else {
      pushNormal('tsh', 'TSH', vt, 'Normal');
    }
  }

  if (labs.b12) {
    const v = labs.b12.value;
    const vt = `${labs.b12.display} pg/mL`;
    if (v < 200) {
      assessmentTags.push('DEFICIENCIA DE VITAMINA B12');
      pushAltered('b12', 'Vitamina B12', vt, 'moderate', 'Deficiência (< 200)',
        'INICIAR REPOSICAO DE VITAMINA B12 (ASSOCIADA AO USO CRONICO DE METFORMINA)');
    } else if (v < 300) {
      pushAltered('b12', 'Vitamina B12', vt, 'moderate', 'Limítrofe (200–299)',
        'CONSIDERAR REPOSICAO DE VITAMINA B12 EM USO CONTINUO DE METFORMINA');
    } else {
      pushNormal('b12', 'Vitamina B12', vt, 'Adequada');
    }
  }

  // 8. Transaminases (agrupadas quando ambas elevadas)
  const tgoAlto = labs.tgo && labs.tgo.value > 40;
  const tgpAlto = labs.tgp && labs.tgp.value > 40;
  if (tgoAlto && tgpAlto) {
    assessmentTags.push('TRANSAMINASES ELEVADAS');
    pushAltered('transaminases', 'TGO/TGP', `${labs.tgo.display}/${labs.tgp.display} U/L`, 'moderate', 'Elevadas (> 40)',
      'INVESTIGAR ESTEATOSE HEPATICA (DHGNA), REVISAR ESTATINA/ETILISMO E SOLICITAR USG ABDOMINAL');
  } else {
    if (labs.tgo) {
      const vt = `${labs.tgo.display} U/L`;
      if (tgoAlto) {
        assessmentTags.push('TGO ELEVADA');
        pushAltered('tgo', 'TGO/AST', vt, 'moderate', 'Elevada (> 40)',
          'INVESTIGAR ESTEATOSE HEPATICA E REVISAR MEDICACOES/ETILISMO');
      } else {
        pushNormal('tgo', 'TGO/AST', vt, 'Normal');
      }
    }
    if (labs.tgp) {
      const vt = `${labs.tgp.display} U/L`;
      if (tgpAlto) {
        assessmentTags.push('TGP ELEVADA');
        pushAltered('tgp', 'TGP/ALT', vt, 'moderate', 'Elevada (> 40)',
          'INVESTIGAR ESTEATOSE HEPATICA E REVISAR MEDICACOES/ETILISMO');
      } else {
        pushNormal('tgp', 'TGP/ALT', vt, 'Normal');
      }
    }
  }

  // 9. Ácido Úrico e Hemoglobina
  if (labs.acido_urico) {
    const v = labs.acido_urico.value;
    const vt = `${labs.acido_urico.display} mg/dL`;
    if (v > 7.0) {
      pushAltered('acido_urico', 'Ácido Úrico', vt, 'moderate', 'Elevado (> 7,0)',
        'ORIENTAR DIETA POBRE EM PURINAS/FRUTOSE E REVISAR DIURETICO TIAZIDICO');
    } else {
      pushNormal('acido_urico', 'Ácido Úrico', vt, 'Normal');
    }
  }

  if (labs.hb) {
    const v = labs.hb.value;
    const vt = `${labs.hb.display} g/dL`;
    if (v < 12.0) {
      assessmentTags.push('ANEMIA A ESCLARECER');
      pushAltered('hb', 'Hemoglobina', vt, 'moderate', 'Baixa (< 12,0)',
        'INVESTIGAR ANEMIA (FERRITINA, VCM/HCM E VITAMINA B12)');
    } else {
      pushNormal('hb', 'Hemoglobina', vt, 'Normal');
    }
  }

  // 10. PA se elevada
  if (vitals.pas && vitals.pad) {
    const paStr = `${vitals.pas}x${vitals.pad} mmHg`;
    if (vitals.pas >= 140 || vitals.pad >= 90) {
      pushAltered('pa', 'Pressão Arterial', paStr, 'high', 'Fora da meta (≥ 140x90)',
        'PA FORA DA META EM DM2: SOLICITAR MRPA E AVALIAR AJUSTE ANTI-HIPERTENSIVO');
    }
  }

  return {
    altered,
    normal,
    allEvaluated,
    assessmentTags,
    glycemicStatus
  };
}
