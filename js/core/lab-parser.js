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
    // Datas
    .replace(/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g, ' ')
    .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
    // Horas (preservando titulações 1:X de VDRL/RPR)
    .split('\n')
    .map(line => {
      const nLine = normalizeLabText(line);
      if (/\b(?:vdrl|rpr|titul|diluic|sifil)\b/.test(nLine)) {
        return line.replace(/\b(?!1:(?:1|2|4|8|16|32|64|128|256|512|1024)\b)\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ');
      }
      return line.replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ');
    })
    .join('\n')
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
    key: 'vitd',
    label: 'Vitamina D (25-OH)',
    unit: 'ng/mL',
    min: 3,
    max: 250,
    decimals: 1,
    allowComparator: true,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+25\s*-?\s*hidroxivitamina\s*d\b/g,
      /\b25\s*-?\s*hidroxivitamina\s*d\b/g,
      /\b25\s*-?\s*oh\s*-?\s*vitamina\s*d\b/g,
      /\bvitamina\s+d(?:\s*\(?25\s*-?\s*oh\)?)?\b/g,
      /\bvit\.?\s*d\b/g
    ]
  },
  {
    key: 'ferritina',
    label: 'Ferritina',
    unit: 'ng/mL',
    min: 1,
    max: 5000,
    decimals: 1,
    allowComparator: true,
    allowThousands: true,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+ferritina\b/g,
      /\bferritina\b/g
    ]
  },
  {
    key: 'ferro',
    label: 'Ferro Sérico',
    unit: 'µg/dL',
    min: 5,
    max: 500,
    decimals: 0,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+ferro\s+serico\b/g,
      /\bferro\s+serico\b/g
    ]
  },
  {
    key: 'folato',
    label: 'Ácido Fólico / Folato',
    unit: 'ng/mL',
    min: 0.5,
    max: 100,
    decimals: 1,
    allowComparator: true,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+folato\b/g,
      /\bacido\s+folico\b/g,
      /\bfolato\b/g
    ]
  },
  {
    key: 't4l',
    label: 'T4 Livre',
    unit: 'ng/dL',
    min: 0.1,
    max: 15,
    decimals: 2,
    allowComparator: false,
    allowThousands: false,
    priority: 2,
    patterns: [
      /\bdosagem\s+de\s+tiroxina\s+livre(?:\s*\(?t4\s*livre\)?)?\b/g,
      /\btiroxina\s+livre\b/g,
      /\bt4\s+livre\b/g,
      /\bt4l\b/g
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
        for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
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

  if (labs.t4l) {
    const v = labs.t4l.value;
    const vt = `${labs.t4l.display} ng/dL`;
    if (v < 0.7) {
      assessmentTags.push('T4 LIVRE REDUZIDO');
      pushAltered('t4l', 'T4 Livre', vt, 'moderate', 'Baixo (< 0,7)',
        'AVALIAR HIPOTIREOIDISMO EM CONJUNTO COM TSH E AJUSTAR LEVOTIROXINA');
    } else if (v > 1.8) {
      assessmentTags.push('T4 LIVRE ELEVADO');
      pushAltered('t4l', 'T4 Livre', vt, 'moderate', 'Elevado (> 1,8)',
        'AVALIAR HIPERTIREOIDISMO / SUPERDOSAGEM DE LEVOTIROXINA');
    } else {
      pushNormal('t4l', 'T4 Livre', vt, 'Normal');
    }
  }

  if (labs.vitd) {
    const v = labs.vitd.value;
    const vt = `${labs.vitd.display} ng/mL`;
    if (v < 20) {
      assessmentTags.push('DEFICIENCIA DE VITAMINA D');
      pushAltered('vitd', 'Vitamina D', vt, 'moderate', 'Deficiência (< 20)',
        'REPOR VITAMINA D (COLECALCIFEROL) CONFORME PROTOCOLO E ORIENTAR EXPOSICAO SOLAR');
    } else if (v < 30) {
      pushAltered('vitd', 'Vitamina D', vt, 'moderate', 'Insuficiência (20–29)',
        'AVALIAR SUPLEMENTACAO DE VITAMINA D SE FATOR DE RISCO OSTEOMETABOLICO');
    } else {
      pushNormal('vitd', 'Vitamina D', vt, 'Adequada');
    }
  }

  if (labs.ferritina) {
    const v = labs.ferritina.value;
    const vt = `${labs.ferritina.display} ng/mL`;
    if (v < 30) {
      assessmentTags.push('DEFICIENCIA DE ESTOQUES DE FERRO');
      pushAltered('ferritina', 'Ferritina', vt, 'moderate', 'Baixa (< 30)',
        'INVESTIGAR FERROPENIA / PERDAS SANGUINEAS E AVALIAR REPOSICAO DE FERRO');
    } else if (v > 300) {
      pushAltered('ferritina', 'Ferritina', vt, 'moderate', 'Elevada (> 300)',
        'AVALIAR ESTEATOSE HEPATICA / INFLAMACAO / SOBRECARGA DE FERRO (SATURACAO DE TRANSFERRINA)');
    } else {
      pushNormal('ferritina', 'Ferritina', vt, 'Normal');
    }
  }

  if (labs.ferro) {
    const v = labs.ferro.value;
    const vt = `${labs.ferro.display} µg/dL`;
    if (v < 50) {
      pushAltered('ferro', 'Ferro Sérico', vt, 'moderate', 'Baixo (< 50)',
        'CORRELACIONAR COM FERRITINA E HEMOGRAMA PARA INVESTIGACAO DE FERROPENIA');
    } else {
      pushNormal('ferro', 'Ferro Sérico', vt, 'Normal');
    }
  }

  if (labs.folato) {
    const v = labs.folato.value;
    const vt = `${labs.folato.display} ng/mL`;
    if (v < 4) {
      assessmentTags.push('DEFICIENCIA DE ACIDO FOLICO');
      pushAltered('folato', 'Folato', vt, 'moderate', 'Deficiência (< 4)',
        'INICIAR REPOSICAO DE ACIDO FOLICO E AVALIAR CAUSA DIETETICA / ABSORTIVA');
    } else {
      pushNormal('folato', 'Folato', vt, 'Adequado');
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

/* =====================================================================
   PRÉ-NATAL: EXTRAÇÃO E AVALIAÇÃO LOCAL DE EXAMES DO PEC / LAUDOS
   ===================================================================== */

function detectSerologyStatus(snippetNorm) {
  const txt = String(snippetNorm || '').trim();
  if (!txt) return '';
  if (/\b(?:nao\s+reagente|n\.?\s*reagente|n\.?\s*reag|nr|negativ[oa]|ausente|nao\s+detectad[oa]|indetectavel)\b/.test(txt)) {
    return 'NAO REAGENTE';
  }
  if (/\b(?:pendente|aguardando|indeterminad[oa]|inconclusiv[oa]|em\s+andamento)\b/.test(txt)) {
    return 'PENDENTE';
  }
  if (/\b(?:reagente|reag|positiv[oa]|detectad[oa]|presente)\b/.test(txt)) {
    return 'REAGENTE';
  }
  return '';
}

function detectToxoSingleMarker(snippetNorm) {
  const txt = String(snippetNorm || '').trim();
  if (!txt) return '';
  if (/\b(?:nao\s+reagente|n\.?\s*reag(?:ente)?|nr|negativ[oa]|ausente)\b/.test(txt) || /(?:igg|igm)\s*\(\s*-\s*\)|(?:igg|igm)\s*[-−](?=\s|$|[,;|/])/.test(txt)) {
    return 'NEG';
  }
  if (/\b(?:pendente|aguardando|indeterminad[oa]|inconclusiv[oa])\b/.test(txt)) {
    return 'PEND';
  }
  if (/\b(?:reagente|reag|positiv[oa]|detectad[oa]|presente)\b/.test(txt) || /(?:igg|igm)\s*\(\s*\+\s*\)|(?:igg|igm)\s*\+(?=\s|$|[,;|/])/.test(txt)) {
    return 'POS';
  }
  return '';
}

function parseAboString(txtNorm) {
  const m = String(txtNorm || '').match(/\b(ab|a|b|o)\s*(positivo|negativo|pos\.?|neg\.?|\+|\-)(?=\s|$|[,;|)/])/i);
  if (!m) return '';
  const grp = m[1].toUpperCase();
  const rhRaw = m[2].toLowerCase();
  const rh = (rhRaw.startsWith('neg') || rhRaw === '-') ? 'NEGATIVO' : 'POSITIVO';
  return `${grp} ${rh}`;
}

function parsePrenatalInlineAliases(lineNorm) {
  const defs = [
    { key: 'abo', re: /\b(?:tipagem\s+sanguinea(?:\s+abo\s*\/?\s*rh)?|grupo\s+sanguineo(?:\s*\(?abo\)?)?|fator\s+rh|abo\s*\/?\s*rh|\babo)\b/g },
    { key: 'hiv', re: /\b(?:anti-?\s*hiv(?:\s*[- ]?\s*1\s*(?:\+|e|\/)?\s*(?:hiv\s*[- ]?\s*2|2)?)?|teste\s+rapido\s+(?:para\s+)?hiv|sorologia\s+(?:para\s+)?hiv|tr\s+hiv|hiv)\b/g },
    { key: 'vdrl', re: /\b(?:vdrl|rpr)\b/g },
    { key: 'sifilis', re: /\b(?:teste\s+rapido\s+(?:para\s+)?sifilis|tr\s+sifilis|sorologia\s+(?:para\s+)?sifilis|treponema(?:\s+pallidum)?|fta-?\s*abs|sifilis)\b/g },
    { key: 'antihbs', re: /\banti-?\s*hbs\b/g },
    { key: 'hepb', re: /\b(?:hbsag|hbs-?ag|ag\s*hbs|antigeno\s+australia|hepatite\s*b)\b/g },
    { key: 'hepc', re: /\b(?:anti-?\s*hcv|hepatite\s*c|hcv)\b/g },
    { key: 'toxo', re: /\b(?:anti-?\s*toxo(?:plasma|plasmose)?|toxoplasmose|toxo)\b/g },
    { key: 'coombs', re: /\b(?:coombs\s+indireto|pesquisa\s+de\s+anticorpos\s+irregulares|coombs|\bpai)\b/g },
    { key: 'totg', re: /\b(?:teste\s+oral\s+de\s+tolerancia\s+a\s+glicose|curva\s+glicemica|totg(?:\s*75\s*g?)?|ttog(?:\s*75\s*g?)?)\b/g },
    { key: 'gj', re: /\b(?:glicemia\s+(?:de|em)\s+jejum|glicose\s+(?:de|em)\s+jejum|dosagem\s+de\s+glicose|glicemia\s+jejum|glicose\s+jejum|glicemia|glicose|gj)\b/g },
    { key: 'hb', re: /\b(?:hemoglobina(?!\s+(?:glicada|glicosilada|a1c))|hb(?!\s*a1c))\b/g },
    { key: 'ht', re: /\b(?:hematocrito|htc|ht)\b/g },
    { key: 'plaquetas', re: /\b(?:plaquetas|plaq\.?|plqt\.?)\b/g },
    { key: 'eas', re: /\b(?:urina\s+tipo\s*(?:i|1)|sumario\s+de\s+urina|parcial\s+de\s+urina|elementos\s+anormais\s+e\s+sedimento|eas)\b/g },
    { key: 'uroc', re: /\b(?:urocultura|cultura\s+de\s+urina|urinocultura)\b/g },
    { key: 'tsh', re: /\b(?:hormonio\s+tireoestimulante(?:\s*\(?tsh\)?)?|dosagem\s+de\s+tsh|tsh)\b/g }
  ];

  const hits = [];
  defs.forEach(d => {
    d.re.lastIndex = 0;
    let m;
    while ((m = d.re.exec(lineNorm)) !== null) {
      hits.push({
        key: d.key,
        start: m.index,
        end: m.index + m[0].length,
        length: m[0].length
      });
    }
  });

  hits.sort((a, b) => a.start - b.start || b.length - a.length);
  const selected = [];
  hits.forEach(h => {
    if (!selected.some(s => h.start < s.end && h.end > s.start)) selected.push(h);
  });
  return selected;
}

function extractPrenatalNumber(snippet, min, max, decimals, allowThousands) {
  if (!snippet) return null;
  let search = snippet;
  const resMatch = search.match(/\bresultado\s*[:=]\s*(.*)$/i);
  if (resMatch) search = resMatch[1];
  const cleaned = stripReferenceSection(search);
  const re = /\b(\d{1,4}(?:[.,]\d{1,3})+|\d{1,4})\b/g;
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    const val = parseBrNumberToken(m[1], allowThousands);
    if (isNaN(val) || val < min || val > max) continue;
    return {
      value: val,
      display: decimals === 0 ? Math.round(val).toString() : Number(val.toFixed(decimals)).toString()
    };
  }
  return null;
}

function parsePrenatalPecText(rawText) {
  const preCleaned = preCleanPecRawText(rawText);
  const normLines = preCleaned.split('\n').map(l => normalizeLabText(l));

  const labs = {
    abo: '',
    hiv: '',
    sifilis: '',
    vdrl: '',
    hepb: '',
    hepc: '',
    toxo: '',
    coombs: '',
    hb: '',
    ht: '',
    hbNum: null,
    plaquetas: null,
    gj: '',
    gjNum: null,
    totg0: '',
    totg1: '',
    totg2: '',
    eas: '',
    proteinuria: false,
    uroc: '',
    urocAgente: '',
    tsh: '',
    tshNum: null
  };

  let aboGroupOnly = '';
  let aboRhOnly = '';
  let toxoIgG = '';
  let toxoIgM = '';
  let pendingToxoSub = '';
  let activeSection = '';
  let activeSectionRemaining = 0;

  const updateToxoFromSegment = seg => {
    const hasG = /\bigg\b/.test(seg);
    const hasM = /\bigm\b/.test(seg);
    if (hasG && hasM) {
      const idxG = seg.search(/\bigg\b/);
      const idxM = seg.search(/\bigm\b/);
      if (idxG < idxM) {
        const sg = detectToxoSingleMarker(seg.slice(idxG, idxM));
        const sm = detectToxoSingleMarker(seg.slice(idxM));
        if (sg) toxoIgG = sg;
        if (sm) toxoIgM = sm;
      } else {
        const sm = detectToxoSingleMarker(seg.slice(idxM, idxG));
        const sg = detectToxoSingleMarker(seg.slice(idxG));
        if (sm) toxoIgM = sm;
        if (sg) toxoIgG = sg;
      }
      pendingToxoSub = '';
      return true;
    }
    if (hasG) {
      const sg = detectToxoSingleMarker(seg);
      if (sg) {
        toxoIgG = sg;
        pendingToxoSub = '';
        return true;
      }
      pendingToxoSub = 'G';
      return false;
    }
    if (hasM) {
      const sm = detectToxoSingleMarker(seg);
      if (sm) {
        toxoIgM = sm;
        pendingToxoSub = '';
        return true;
      }
      pendingToxoSub = 'M';
      return false;
    }
    if (pendingToxoSub) {
      const st = detectSerologyStatus(seg);
      if (st === 'NAO REAGENTE') {
        if (pendingToxoSub === 'G') toxoIgG = 'NEG';
        else toxoIgM = 'NEG';
        pendingToxoSub = '';
        return true;
      }
      if (st === 'REAGENTE') {
        if (pendingToxoSub === 'G') toxoIgG = 'POS';
        else toxoIgM = 'POS';
        pendingToxoSub = '';
        return true;
      }
      if (st === 'PENDENTE') {
        if (pendingToxoSub === 'G') toxoIgG = 'PEND';
        else toxoIgM = 'PEND';
        pendingToxoSub = '';
        return true;
      }
    }
    if (/\bimune\b/.test(seg)) {
      toxoIgG = 'POS';
      toxoIgM = 'NEG';
      return true;
    }
    if (/\bsuscetivel\b/.test(seg)) {
      toxoIgG = 'NEG';
      toxoIgM = 'NEG';
      return true;
    }
    return false;
  };

  const evalEasSegment = seg => {
    if (/\b(?:proteina|proteinas|proteinuria)\b/.test(seg)) {
      if (!/\b(?:ausente|negativ[oa]|normal|nao\s+detectad)\b/.test(seg) &&
          (/\b(?:positiv[oa]|presente|tracos)\b|\+{1,4}/.test(seg) || /\b(?:30|100|300|500)\s*mg\/dl\b/.test(seg))) {
        labs.proteinuria = true;
      }
    }
    const nitritoPos = /\bnitrito[s]?\s*[:=]?\s*(?:positiv[oa]|presente|\+)/.test(seg);
    const estPos = /\besterase(?:\s+leucocitaria)?\s*[:=]?\s*(?:positiv[oa]|presente|\+)/.test(seg);
    const leucoQualPos = /\b(?:leucocituria|piuria)\b/.test(seg) && !/\b(?:ausente|negativ[oa])\b/.test(seg);
    const leucoCampoAlta = /(?:leucocitos|piocitos)[^.\n]*?(?:numerosa|incontaveis|macica|campo\s+repleto)/.test(seg);
    const bactAlta = /(?:bacteriuria|bacterias|flora\s+bacteriana)[^.\n]*?(?:moderad|intens|aumentad|numeros|abundant)/.test(seg);
    let leucoNumAlta = false;
    const mLeuco = seg.match(/(?:leucocitos|piocitos)\s*[:=]?\s*(?:>|>=)?\s*(\d{1,6}(?:[.,]\d{3})?)/);
    if (mLeuco) {
      const lv = parseFloat(mLeuco[1].replace(/\./g, '').replace(',', '.'));
      if (/\/ml\b/.test(seg) ? lv > 10000 : lv > 10) leucoNumAlta = true;
    }
    if (nitritoPos || estPos || leucoQualPos || leucoCampoAlta || bactAlta || leucoNumAlta || /\balterad[oa]\b/.test(seg)) {
      labs.eas = 'ALTERADO (LEUCOCITURIA / NITRITO)';
    } else if (!labs.eas && /\b(?:normal|sem\s+alteracoes|inocente|limpo|ndn)\b/.test(seg)) {
      labs.eas = 'NORMAL';
    } else if (!labs.eas && /\b(?:pendente|aguardando)\b/.test(seg)) {
      labs.eas = 'PENDENTE';
    }
  };

  const evalUrocSegment = seg => {
    const cleaned = stripReferenceSection(seg);
    if (/\b(?:negativ[oa]|ausencia\s+de\s+crescimento|nao\s+houve\s+crescimento|sem\s+crescimento)\b/.test(cleaned) ||
        /<\s*10[.,]?000/.test(cleaned)) {
      if (labs.uroc !== 'POSITIVA') labs.uroc = 'NEGATIVA';
      return true;
    }
    const agentMatch = cleaned.match(/\b(escherichia\s+coli|e\.?\s*coli|klebsiella(?:\s+pneumoniae)?|proteus(?:\s+mirabilis)?|enterococcus(?:\s+faecalis)?|streptococcus(?:\s+agalactiae)?|staphylococcus(?:\s+saprophyticus)?|enterobacter|citrobacter|pseudomonas)\b/);
    if (/\b(?:positiv[oa]|crescimento\s+de)\b|(?:>=|>)\s*100[.,]?000|10\^5/.test(cleaned) || agentMatch) {
      labs.uroc = 'POSITIVA';
      if (agentMatch) labs.urocAgente = agentMatch[1].toUpperCase();
      return true;
    }
    if (/\b(?:pendente|aguardando)\b/.test(cleaned)) {
      if (!labs.uroc) labs.uroc = 'PENDENTE';
      return true;
    }
    return false;
  };

  const parseTotgInlineOrSub = seg => {
    let foundAny = false;
    const m0 = seg.match(/\b(?:jejum|basal|0\s*(?:min|h))(?:\s*\([^)]*\))?\s*[:=]?\s*(\d{2,3})\b/);
    const m1 = seg.match(/\b(?:1\s*(?:h|hora)|60\s*min)(?:\s*\([^)]*\))?\s*[:=]?\s*(\d{2,3})\b/);
    const m2 = seg.match(/\b(?:2\s*(?:h|horas)|120\s*min)(?:\s*\([^)]*\))?\s*[:=]?\s*(\d{2,3})\b/);
    if (m0) { labs.totg0 = m0[1]; foundAny = true; }
    if (m1) { labs.totg1 = m1[1]; foundAny = true; }
    if (m2) { labs.totg2 = m2[1]; foundAny = true; }
    if (!foundAny) {
      const cleaned = stripReferenceSection(seg).replace(/\b75\s*g\b/g, ' ');
      const triple = cleaned.match(/\b(\d{2,3})\s*(?:\/|-|\||e|\s)\s*(\d{2,3})\s*(?:\/|-|\||e|\s)\s*(\d{2,3})\b/);
      if (triple) {
        labs.totg0 = triple[1];
        labs.totg1 = triple[2];
        labs.totg2 = triple[3];
        foundAny = true;
      }
    }
    return foundAny;
  };

  for (let i = 0; i < normLines.length; i++) {
    const rawLineNorm = normLines[i];
    const trimmed = rawLineNorm.trim();
    if (!trimmed) continue;

    const lineClean = stripReferenceSection(rawLineNorm);
    const hits = parsePrenatalInlineAliases(lineClean);

    // Se entrou uma nova linha com outro exame que não faz parte da seção ativa, fecha a seção anterior
    if (activeSection && hits.length > 0 && !hits.some(h => h.key === activeSection)) {
      if (!(activeSection === 'totg' && hits.every(h => h.key === 'gj')) &&
          !(activeSection === 'toxo' && /\b(?:igg|igm)\b/.test(lineClean))) {
        activeSection = '';
        activeSectionRemaining = 0;
        pendingToxoSub = '';
      }
    }

    // Continua leitura dentro de seção multilinha ativa (TOTG, EAS, Urocultura, Toxo)
    if (activeSection && activeSectionRemaining > 0 && hits.length === 0) {
      activeSectionRemaining--;
      if (activeSection === 'totg') {
        if (!isPureMetadataLine(trimmed)) parseTotgInlineOrSub(lineClean);
        continue;
      }
      if (activeSection === 'toxo') {
        if (!isPureMetadataLine(trimmed)) updateToxoFromSegment(lineClean);
        continue;
      }
      if (activeSection === 'eas') {
        evalEasSegment(lineClean);
        continue;
      }
      if (activeSection === 'uroc') {
        if (!isPureMetadataLine(trimmed)) evalUrocSegment(lineClean);
        continue;
      }
    }

    // Sublinhas de ABO/Rh separadas
    if (!hits.length) {
      if (/\b(?:grupo|abo)\b/.test(lineClean)) {
        const mg = lineClean.match(/\b(ab|a|b|o)\b(?=\s|$|[,;])/);
        if (mg) aboGroupOnly = mg[1].toUpperCase();
      }
      if (/\bfator\s+rh\b/.test(lineClean)) {
        if (/\bnegativ/.test(lineClean)) aboRhOnly = 'NEGATIVO';
        else if (/\bpositiv/.test(lineClean)) aboRhOnly = 'POSITIVO';
      }
      if (/\b(?:igg|igm)\b/.test(lineClean) && (toxoIgG || toxoIgM || activeSection === 'toxo')) {
        updateToxoFromSegment(lineClean);
      }
      continue;
    }

    for (let h = 0; h < hits.length; h++) {
      const hit = hits[h];
      const nextStart = (h + 1 < hits.length) ? hits[h + 1].start : lineClean.length;
      const seg = lineClean.slice(hit.end, nextStart);
      const localNamePlusSeg = lineClean.slice(hit.start, nextStart);
      const allowLookahead = (h === hits.length - 1) && hits.every(x => x.key === hit.key);

      if (hit.key === 'antihbs') {
        // Nunca confundir imunidade vacinal Anti-HBs com HBsAg
        continue;
      }

      if (hit.key === 'abo') {
        const parsedAbo = parseAboString(seg);
        if (parsedAbo) {
          labs.abo = parsedAbo;
        } else {
          const mg = seg.match(/\b(ab|a|b|o)\b(?=\s|$|[,;])/);
          if (mg) aboGroupOnly = mg[1].toUpperCase();
          if (/\bnegativ/.test(seg)) aboRhOnly = 'NEGATIVO';
          else if (/\bpositiv/.test(seg)) aboRhOnly = 'POSITIVO';
          if (allowLookahead) {
            for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
              const nl = stripReferenceSection(normLines[j]);
              const otherHits = parsePrenatalInlineAliases(nl);
              if (otherHits.some(oh => oh.key !== 'abo')) break;
              const ab2 = parseAboString(nl);
              if (ab2) { labs.abo = ab2; break; }
              if (/\b(?:grupo|abo)\b/.test(nl) || (!aboGroupOnly && /^\s*(ab|a|b|o)\s*$/.test(nl))) {
                const mg2 = nl.match(/\b(ab|a|b|o)\b/);
                if (mg2) aboGroupOnly = mg2[1].toUpperCase();
              }
              if (/\bfator\s+rh\b/.test(nl) || /\b(?:positiv|negativ)/.test(nl)) {
                if (/\bnegativ/.test(nl)) aboRhOnly = 'NEGATIVO';
                else if (/\bpositiv/.test(nl)) aboRhOnly = 'POSITIVO';
              }
              if (aboGroupOnly && aboRhOnly) {
                labs.abo = `${aboGroupOnly} ${aboRhOnly}`;
                break;
              }
            }
          }
        }
        continue;
      }

      if (hit.key === 'hiv' || hit.key === 'hepc' || hit.key === 'hepb') {
        if (hit.key === 'hepb' && /\banti-?\s*hbs\b/.test(localNamePlusSeg)) continue;
        let st = detectSerologyStatus(seg);
        if (!st && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== hit.key)) break;
            st = detectSerologyStatus(nClean);
            if (st) break;
          }
        }
        if (st) labs[hit.key] = st;
        continue;
      }

      if (hit.key === 'vdrl' || hit.key === 'sifilis') {
        const inspectSifSegment = s => {
          const titre = s.match(/\b1\s*[:\/]\s*(\d{1,4})\b/);
          const st = detectSerologyStatus(s);
          if (titre) {
            const tStr = `1:${titre[1]}`;
            labs.vdrl = `REAGENTE ${tStr}`;
            labs.sifilis = 'REAGENTE';
            return true;
          }
          if (st === 'REAGENTE') {
            if (hit.key === 'vdrl') labs.vdrl = 'REAGENTE';
            labs.sifilis = 'REAGENTE';
            return true;
          }
          if (st === 'NAO REAGENTE') {
            if (hit.key === 'vdrl' && !labs.vdrl) labs.vdrl = 'NAO REAGENTE';
            if (!labs.sifilis) labs.sifilis = 'NAO REAGENTE';
            return true;
          }
          if (st === 'PENDENTE') {
            if (!labs.sifilis) labs.sifilis = 'PENDENTE';
            return true;
          }
          return false;
        };

        if (!inspectSifSegment(seg) && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== 'vdrl' && oh.key !== 'sifilis')) break;
            if (inspectSifSegment(nClean)) break;
          }
        }
        continue;
      }

      if (hit.key === 'toxo') {
        // Verifica contexto antes + depois do alias para linhas tipo "ANTIGENO IGG ANTITOXOPLASMA"
        const toxoContext = /\bigg\b|\bigm\b/.test(seg) ? seg : lineClean;
        const gotInline = updateToxoFromSegment(toxoContext);
        if (!gotInline && allowLookahead) {
          activeSection = 'toxo';
          activeSectionRemaining = 8;
        }
        continue;
      }

      if (hit.key === 'coombs') {
        let st = detectSerologyStatus(seg);
        if (!st && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== 'coombs')) break;
            st = detectSerologyStatus(nClean);
            if (st) break;
          }
        }
        if (st === 'NAO REAGENTE') labs.coombs = 'NEGATIVO';
        else if (st === 'REAGENTE') labs.coombs = 'POSITIVO';
        else if (st === 'PENDENTE') labs.coombs = 'PENDENTE';
        continue;
      }

      if (hit.key === 'totg') {
        parseTotgInlineOrSub(seg);
        if (allowLookahead) {
          activeSection = 'totg';
          activeSectionRemaining = 10;
        }
        continue;
      }

      if (hit.key === 'gj') {
        if (/\b(?:media\s+estimada|gme|pos-?\s*prandial|urin|eas|totg|curva|1h|2h|60\s*min|120\s*min)\b/.test(localNamePlusSeg)) continue;
        let vObj = extractPrenatalNumber(seg, 25, 600, 0, false);
        if (!vObj && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== 'gj')) break;
            vObj = extractPrenatalNumber(nClean, 25, 600, 0, false);
            if (vObj) break;
          }
        }
        if (vObj) {
          labs.gj = vObj.display;
          labs.gjNum = vObj.value;
        }
        continue;
      }

      if (hit.key === 'hb') {
        let vObj = extractPrenatalNumber(seg, 4.0, 22.0, 1, false);
        if (!vObj && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== 'hb')) break;
            vObj = extractPrenatalNumber(nClean, 4.0, 22.0, 1, false);
            if (vObj) break;
          }
        }
        if (vObj) {
          labs.hb = vObj.display;
          labs.hbNum = vObj.value;
        }
        continue;
      }

      if (hit.key === 'ht') {
        let vObj = extractPrenatalNumber(seg, 15, 65, 1, false);
        if (!vObj && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== 'ht')) break;
            vObj = extractPrenatalNumber(nClean, 15, 65, 1, false);
            if (vObj) break;
          }
        }
        if (vObj) labs.ht = vObj.display;
        continue;
      }

      if (hit.key === 'plaquetas') {
        const parsePlaq = s => {
          const cleaned = stripReferenceSection(s);
          const mMil = cleaned.match(/\b(\d{2,3}(?:[.,]\d)?)\s*(?:mil|x10\^?3|10\^?3)\b/i);
          if (mMil) {
            const pv = Math.round(parseFloat(mMil[1].replace(',', '.')) * 1000);
            if (pv >= 10000 && pv <= 1500000) return pv;
          }
          const mFull = cleaned.match(/\b(\d{2,3}\.\d{3}|\d{5,7})\b/);
          if (mFull) {
            const pv = parseInt(mFull[1].replace(/\./g, ''), 10);
            if (pv >= 10000 && pv <= 1500000) return pv;
          }
          return null;
        };
        let pVal = parsePlaq(seg);
        if (!pVal && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            if (parsePrenatalInlineAliases(stripReferenceSection(nl)).some(oh => oh.key !== 'plaquetas')) break;
            pVal = parsePlaq(nl);
            if (pVal) break;
          }
        }
        if (pVal) labs.plaquetas = pVal;
        continue;
      }

      if (hit.key === 'eas') {
        evalEasSegment(seg);
        if (allowLookahead) {
          activeSection = 'eas';
          activeSectionRemaining = 14;
        }
        continue;
      }

      if (hit.key === 'uroc') {
        const gotU = evalUrocSegment(seg);
        if (!gotU && allowLookahead) {
          activeSection = 'uroc';
          activeSectionRemaining = 5;
        }
        continue;
      }

      if (hit.key === 'tsh') {
        let vObj = extractPrenatalNumber(seg, 0.005, 150, 2, false);
        if (!vObj && allowLookahead) {
          for (let j = i + 1; j <= Math.min(normLines.length - 1, i + 12); j++) {
            const nl = normLines[j].trim();
            if (!nl || isPureMetadataLine(nl)) continue;
            const nClean = stripReferenceSection(nl);
            if (parsePrenatalInlineAliases(nClean).some(oh => oh.key !== 'tsh')) break;
            vObj = extractPrenatalNumber(nClean, 0.005, 150, 2, false);
            if (vObj) break;
          }
        }
        if (vObj) {
          labs.tsh = vObj.display;
          labs.tshNum = vObj.value;
        }
      }
    }
  }

  if (!labs.abo && aboGroupOnly && aboRhOnly) {
    labs.abo = `${aboGroupOnly} ${aboRhOnly}`;
  }

  if (!labs.toxo) {
    if (toxoIgM === 'POS') labs.toxo = 'IGM POSITIVO (INVESTIGAR AVIDEZ / AGUDA)';
    else if (toxoIgG === 'POS' && toxoIgM === 'NEG') labs.toxo = 'IGG POSITIVO E IGM NEGATIVO (IMUNE)';
    else if (toxoIgG === 'NEG' && toxoIgM === 'NEG') labs.toxo = 'IGG NEGATIVO E IGM NEGATIVO (SUSCETIVEL)';
    else if (toxoIgG === 'PEND' || toxoIgM === 'PEND') labs.toxo = 'PENDENTE';
  }

  return labs;
}

function evaluatePrenatalLabs(labsInput) {
  const labs = labsInput || {};
  const altered = [];
  const normal = [];
  const allEvaluated = [];
  const assessmentTags = [];

  const pushNormal = (key, label, valueText, statusText) => {
    const item = { key, label, valueText, statusText };
    normal.push(item);
    allEvaluated.push(Object.assign({}, item, { isAltered: false }));
  };

  const pushAltered = (key, label, valueText, severity, statusText, planAction, assessmentTag) => {
    const item = { key, label, valueText, severity, statusText, planAction, assessmentTag: assessmentTag || '' };
    altered.push(item);
    if (assessmentTag) assessmentTags.push(assessmentTag);
    allEvaluated.push(Object.assign({}, item, { isAltered: true }));
  };

  // 1. Sorologias
  if (labs.hiv) {
    if (labs.hiv === 'REAGENTE') {
      pushAltered('hiv', 'HIV', 'Reagente', 'critical', 'Reagente',
        'INICIAR/MANTER TARV NA GESTACAO, NOTIFICAR SINAN E ENCAMINHAR AO SAE / PNAR', 'SOROLOGIA HIV REAGENTE NA GESTACAO');
    } else if (labs.hiv === 'NAO REAGENTE') {
      pushNormal('hiv', 'HIV', 'Não Reagente', 'Normal');
    } else {
      pushNormal('hiv', 'HIV', 'Pendente', 'Pendente');
    }
  }

  if (labs.sifilis) {
    if (labs.sifilis === 'REAGENTE') {
      const vText = labs.vdrl ? `Reagente (${labs.vdrl.replace(/^REAGENTE\s*/i, '') || 'VDRL+'})` : 'Reagente';
      pushAltered('sifilis', 'Sífilis', vText, 'critical', 'Reagente (tratar imediato)',
        'TRATAR COM PENICILINA G BENZATINA CONFORME ESTADIAMENTO NA SUB-ABA SIFILIS, NOTIFICAR SINAN E CONVOCAR PARCEIRO',
        'SIFILIS NA GESTACAO');
    } else if (labs.sifilis === 'NAO REAGENTE') {
      pushNormal('sifilis', 'Sífilis', 'Não Reagente', 'Normal');
    } else {
      pushNormal('sifilis', 'Sífilis', 'Pendente', 'Pendente');
    }
  }

  if (labs.hepb) {
    if (labs.hepb === 'REAGENTE') {
      pushAltered('hepb', 'Hepatite B (HBsAg)', 'Reagente', 'critical', 'HBsAg Reagente',
        'SOLICITAR HBEAG/CARGA VIRAL HBV, NOTIFICAR SINAN, COMPARTILHAR PNAR/SAE E PROGRAMAR IMUNOGLOBULINA+VACINA AO RN',
        'HEPATITE B (HBSAG REAGENTE) NA GESTACAO');
    } else if (labs.hepb === 'NAO REAGENTE') {
      pushNormal('hepb', 'HBsAg', 'Não Reagente', 'Normal');
    } else {
      pushNormal('hepb', 'HBsAg', 'Pendente', 'Pendente');
    }
  }

  if (labs.hepc) {
    if (labs.hepc === 'REAGENTE') {
      pushAltered('hepc', 'Hepatite C', 'Reagente', 'high', 'Anti-HCV Reagente',
        'SOLICITAR HCV-RNA QUANTITATIVO, NOTIFICAR SINAN E COMPARTILHAR COM PNAR / INFECTOLOGIA',
        'ANTI HCV REAGENTE NA GESTACAO');
    } else if (labs.hepc === 'NAO REAGENTE') {
      pushNormal('hepc', 'Anti-HCV', 'Não Reagente', 'Normal');
    } else {
      pushNormal('hepc', 'Anti-HCV', 'Pendente', 'Pendente');
    }
  }

  if (labs.toxo) {
    if (labs.toxo.startsWith('IGM POSITIVO')) {
      pushAltered('toxo', 'Toxoplasmose', 'IgM+', 'critical', 'IgM+ (Aguda/Avidez)',
        'INICIAR ESPIRAMICINA IMEDIATAMENTE, SOLICITAR TESTE DE AVIDEZ DE IGG, NOTIFICAR E ENCAMINHAR AO PNAR',
        'TOXOPLASMOSE IGM POSITIVA NA GESTACAO');
    } else if (labs.toxo.includes('SUSCETIVEL')) {
      pushAltered('toxo', 'Toxoplasmose', 'IgG-/IgM-', 'moderate', 'Suscetível',
        'REFORCAR ORIENTACOES DE PROFILAXIA CONTRA TOXOPLASMOSE E REPETIR SOROLOGIA TRIMESTRALMENTE',
        'GESTANTE SUSCETIVEL A TOXOPLASMOSE');
    } else if (labs.toxo.includes('IMUNE')) {
      pushNormal('toxo', 'Toxoplasmose', 'IgG+/IgM- (Imune)', 'Imune');
    } else {
      pushNormal('toxo', 'Toxoplasmose', 'Pendente', 'Pendente');
    }
  }

  // 2. Tipagem Rh negativo e Coombs Indireto
  if (labs.coombs === 'POSITIVO') {
    pushAltered('coombs', 'Coombs Indireto', 'Positivo', 'critical', 'Isoimunização Rh',
      'ENCAMINHAR COM PRIORIDADE AO PNAR POR ISOIMUNIZACAO MATERNO-FETAL',
      'ISOIMUNIZACAO RH / COOMBS INDIRETO POSITIVO');
  } else {
    if (labs.coombs === 'NEGATIVO') {
      pushNormal('coombs', 'Coombs Indireto', 'Negativo', 'Normal');
    }
    if (labs.abo && labs.abo.includes('NEGATIVO')) {
      pushAltered('rh_neg', 'Gestante Rh-', labs.abo, 'moderate', 'Risco aloimunização',
        'SOLICITAR COOMBS INDIRETO SERIADO E PROGRAMAR IMUNOGLOBULINA ANTI-D COM 28 SEMANAS E NO POS-PARTO',
        'GESTANTE RH NEGATIVO EM SEGUIMENTO');
    } else if (labs.abo) {
      pushNormal('abo', 'ABO/Rh', labs.abo, 'Informado');
    }
  }

  // 3. Hemograma (Hb / Plaquetas)
  if (labs.hb) {
    let hbVal = labs.hbNum;
    if (hbVal === null || isNaN(hbVal)) {
      const mHb = String(labs.hb).replace(',', '.').match(/(\d+(?:\.\d+)?)/);
      if (mHb) hbVal = parseFloat(mHb[1]);
    }
    if (hbVal !== null && !isNaN(hbVal)) {
      const hbStr = `${Number(hbVal.toFixed(1))} g/dL${labs.ht ? ` (Ht ${labs.ht}%)` : ''}`;
      if (hbVal < 8.0) {
        pushAltered('hb', 'Hemoglobina', hbStr, 'critical', 'Anemia grave (< 8,0)',
          'INICIAR SULFATO FERROSO TERAPEUTICO 120-200MG FE/DIA, INVESTIGAR CAUSA E AVALIAR PNAR / HEMOTRANSFUSAO',
          'ANEMIA GRAVE NA GESTACAO');
      } else if (hbVal < 11.0) {
        pushAltered('hb', 'Hemoglobina', hbStr, 'high', 'Anemia gestacional (< 11)',
          'PRESCREVER SULFATO FERROSO TERAPEUTICO (120-200MG FE ELEMENTAR/DIA), ORIENTAR DIETA E REPETIR HB EM 30-60 DIAS',
          'ANEMIA GESTACIONAL');
      } else {
        pushNormal('hb', 'Hb', hbStr, 'Normal (≥ 11)');
      }
    }
  }

  if (labs.plaquetas) {
    const pqStr = `${labs.plaquetas.toLocaleString('pt-BR')} /mm³`;
    if (labs.plaquetas < 150000) {
      pushAltered('plaquetas', 'Plaquetas', pqStr, labs.plaquetas < 100000 ? 'critical' : 'high', 'Plaquetopenia (< 150 mil)',
        'AFERIR PA, REPETIR HEMOGRAMA E INVESTIGAR PRE-ECLAMPSIA / SINDROME HELLP SE SINTOMAS',
        'PLAQUETOPENIA NA GESTACAO');
    } else {
      pushNormal('plaquetas', 'Plaquetas', pqStr, 'Normal');
    }
  }

  // 4. Glicemia de Jejum + TOTG 75g
  const gjVal = parseFloat(labs.gj);
  const t0Val = parseFloat(labs.totg0);
  const t1Val = parseFloat(labs.totg1);
  const t2Val = parseFloat(labs.totg2);
  const hasTotg = !isNaN(t0Val) || !isNaN(t1Val) || !isNaN(t2Val);
  const hasGj = !isNaN(gjVal);

  if (hasTotg || hasGj) {
    const dmFranco = (hasGj && gjVal >= 126) || (!isNaN(t0Val) && t0Val >= 126) || (!isNaN(t2Val) && t2Val >= 200);
    const dmg = (hasGj && gjVal >= 92) || (!isNaN(t0Val) && t0Val >= 92) || (!isNaN(t1Val) && t1Val >= 180) || (!isNaN(t2Val) && t2Val >= 153);
    const glicDisplay = hasTotg
      ? `TOTG ${!isNaN(t0Val) ? t0Val : '-'}/${!isNaN(t1Val) ? t1Val : '-'}/${!isNaN(t2Val) ? t2Val : '-'}`
      : `GJ ${gjVal} mg/dL`;

    if (dmFranco) {
      pushAltered('glicemia', hasTotg ? 'TOTG / Glicemia' : 'Glicemia Jejum', glicDisplay, 'critical', 'DM Franco na gestação',
        'INICIAR PERFIL GLICEMICO (HGT), DIETA FRACIONADA E COMPARTILHAR COM PNAR PARA INSULINOTERAPIA',
        'DIABETES MELLITUS FRANCO DIAGNOSTICADO NA GESTACAO');
    } else if (dmg) {
      pushAltered('glicemia', hasTotg ? 'TOTG 75g' : 'Glicemia Jejum', glicDisplay, 'high', 'Compatível com DMG',
        'ORIENTAR DIETA FRACIONADA, SOLICITAR PERFIL GLICEMICO (HGT) E REGISTRAR CONDUTA NA SUB-ABA DMG',
        'DIABETES MELLITUS GESTACIONAL (DMG)');
    } else {
      if (hasGj) pushNormal('gj', 'Glicemia Jejum', `${gjVal} mg/dL`, 'Normal (< 92)');
      if (hasTotg) {
        pushNormal('totg', 'TOTG 75g',
          `${!isNaN(t0Val) ? t0Val : '-'}/${!isNaN(t1Val) ? t1Val : '-'}/${!isNaN(t2Val) ? t2Val : '-'}`,
          'Normal');
      }
    }
  }

  // 5. EAS, Proteinúria e Urocultura
  if (labs.proteinuria) {
    pushAltered('proteinuria', 'Proteinúria (EAS)', 'Presente', 'critical', 'Suspeita Pré-Eclâmpsia',
      'AFERIR PA COM CRITERIO, PESQUISAR SINAIS DE ALARME DE PRE-ECLAMPSIA E SOLICITAR EXAMES DE GRAVIDADE',
      'PROTEINURIA NO EAS - INVESTIGAR PRE ECLAMPSIA');
  }

  if (labs.eas) {
    if (labs.eas.startsWith('ALTERADO')) {
      pushAltered('eas', 'EAS / Urina I', 'Alterado', 'high', 'Leucocitúria / Nitrito',
        'CONFERIR/SOLICITAR UROCULTURA E AVALIAR ANTIBIOTICOTERAPIA PARA ITU GESTACIONAL',
        'EAS ALTERADO NA GESTACAO');
    } else if (labs.eas === 'NORMAL') {
      pushNormal('eas', 'EAS', 'Normal', 'Normal');
    } else {
      pushNormal('eas', 'EAS', 'Pendente', 'Pendente');
    }
  }

  if (labs.uroc) {
    if (labs.uroc === 'POSITIVA') {
      const uText = labs.urocAgente ? `Positiva (${labs.urocAgente})` : 'Positiva';
      pushAltered('uroc', 'Urocultura', uText, 'high', 'ITU / Bacteriúria assintomática',
        'PRESCREVER ANTIBIOTICO CONFORME ANTIBIOGRAMA E IG (CEFALEXINA/NITROFURANTOINA) E REPETIR UROCULTURA DE CONTROLE',
        'INFECCAO DO TRATO URINARIO / BACTERIURIA NA GESTACAO');
    } else if (labs.uroc === 'NEGATIVA') {
      pushNormal('uroc', 'Urocultura', 'Negativa', 'Normal');
    } else {
      pushNormal('uroc', 'Urocultura', 'Pendente', 'Pendente');
    }
  }

  // 6. TSH na gestação
  if (labs.tsh) {
    let tshVal = labs.tshNum;
    if (tshVal === null || isNaN(tshVal)) {
      const mT = String(labs.tsh).replace(',', '.').match(/(\d+(?:\.\d+)?)/);
      if (mT) tshVal = parseFloat(mT[1]);
    }
    if (tshVal !== null && !isNaN(tshVal)) {
      const tshStr = `${Number(tshVal.toFixed(2))} mUI/L`;
      if (tshVal > 4.0) {
        pushAltered('tsh', 'TSH', tshStr, 'high', 'Hipotireoidismo gestacional (> 4,0)',
          'INICIAR/AJUSTAR LEVOTIROXINA, SOLICITAR T4 LIVRE + ANTI-TPO E REPETIR TSH EM 4 SEMANAS',
          'HIPOTIREOIDISMO NA GESTACAO');
      } else if (tshVal > 2.5) {
        pushAltered('tsh', 'TSH', tshStr, 'moderate', 'Limítrofe na gestação (> 2,5)',
          'SOLICITAR T4 LIVRE + ANTI-TPO E AVALIAR LEVOTIROXINA CONFORME TRIMESTRE',
          'TSH ACIMA DE 2,5 MUI/L NA GESTACAO');
      } else if (tshVal < 0.1) {
        pushAltered('tsh', 'TSH', tshStr, 'moderate', 'Suprimido (< 0,1)',
          'SOLICITAR T4 LIVRE E AVALIAR TIREOTOXICOSE GESTACIONAL / HIPERTIREOIDISMO',
          'TSH SUPRIMIDO NA GESTACAO');
      } else {
        pushNormal('tsh', 'TSH', tshStr, 'Normal');
      }
    }
  }

  return {
    altered,
    normal,
    allEvaluated,
    assessmentTags
  };
}

