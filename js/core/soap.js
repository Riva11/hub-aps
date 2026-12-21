/* =====================================================================
   7. GERADOR DE SOAP (MAIÚSCULAS, TEXTO CORRIDO PARA PEC / e-SUS)
   ===================================================================== */
function renderSOAPBlocks() {
  const tabs = [
    { id: 'demanda', label: 'SOAP — Demanda Espontânea', color: 'bg-rose-700' },
    { id: 'dm2', label: 'SOAP — DM2', color: 'bg-[#0f5132]' },
    { id: 'has', label: 'SOAP — HAS', color: 'bg-[#005ca9]' },
    { id: 'sm', label: 'SOAP — Saúde Mental', color: 'bg-indigo-700' },
    { id: 'renovacao', label: 'SOAP — Renovação Contínua', color: 'bg-amber-700' },
    { id: 'fibro', label: 'SOAP — Fibromialgia e Dor Crônica', color: 'bg-violet-700' },
    { id: 'puericultura', label: 'SOAP — Puericultura', color: 'bg-teal-700' },
    { id: 'prenatal', label: 'SOAP Unificado — Pré-Natal (Rotina + Exames + Sífilis + DMG)', color: 'bg-pink-700' },
    { id: 'vertigem', label: 'SOAP — Vertigem e Tontura na APS', color: 'bg-cyan-700' }
  ];

  tabs.forEach(t => {
    const container = document.getElementById(`soap-container-${t.id}`);
    if (!container) return;
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="${t.color} text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold">${t.label} (PEC / e-SUS APS)</h3>
            <p class="text-[11px] text-white/85">Atualização automática • Atalhos: Ctrl+Enter gerar • Alt+1..9 abas • Alt+C calculadoras</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="generateSOAP('${t.id}')" class="px-3 py-1.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-extrabold transition-colors">
              Gerar SOAP
            </button>
            <button type="button" onclick="copyAllSOAP('${t.id}')" class="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 text-xs font-bold transition-colors">
              Copiar Tudo
            </button>
            <button type="button" onclick="clearTab('${t.id}')" title="Limpar todos os campos da aba (com opção Desfazer)" class="sm:ml-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors">
              Limpar Aba
            </button>
          </div>
        </div>
        <div class="p-4 grid grid-cols-1 xl:grid-cols-2 gap-3.5">
          ${['S', 'O', 'A', 'P'].map(letter => `
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="text-xs font-extrabold text-slate-700">
                  ${letter} — ${letter === 'S' ? 'SUBJETIVO' : letter === 'O' ? 'OBJETIVO' : letter === 'A' ? 'AVALIAÇÃO' : 'PLANO'}
                </label>
                <button type="button" id="soap-copy-btn-${t.id}-${letter}" onclick="copySOAP('${t.id}', '${letter}', this)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0f5132] hover:text-white text-slate-700 text-xs font-bold transition-colors">
                  Copiar ${letter}
                </button>
              </div>
              ${letter === 'A' ? `<div id="soap-codes-${t.id}" class="flex flex-wrap items-center gap-1 mb-1.5"></div>` : ''}
              <textarea id="soap-${t.id}-${letter}" rows="${letter === 'P' ? 6 : 3}" class="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-xs font-medium uppercase leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-[#0f5132]"></textarea>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    ['S', 'O', 'A', 'P'].forEach(letter => {
      const ta = document.getElementById(`soap-${t.id}-${letter}`);
      if (ta) {
        ta.addEventListener('input', () => {
          if (state.soapManualEdited[t.id]) state.soapManualEdited[t.id].add(letter);
          if (state.soapCopied[t.id]) state.soapCopied[t.id].delete(letter);
          if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(t.id);
          if (typeof scheduleSaveDraft === 'function') scheduleSaveDraft();
        });
      }
    });
  });
}

function formatPEC(arr) {
  return arr
    .filter(Boolean)
    .join('. ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\*\•\u2022—]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+\./g, '.')
    .replace(/\.+/g, '.')
    .trim()
    .toUpperCase();
}

function formatPECParagraphs(arr) {
  return arr
    .filter(Boolean)
    .map(block => String(block)
      .split('\n')
      .map(line => line
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\*\•\u2022—]/g, ' ')
        .replace(/[ \t]+/g, ' ')
        .replace(/[ \t]+\./g, '.')
        .replace(/\.+/g, '.')
        .trim()
        .toUpperCase())
      .filter(Boolean)
      .join('\n'))
    .filter(Boolean)
    .join('\n');
}

function generateSOAP(tab, opts = {}) {
  const S = [], O = [], A = [], P = [];

  if (tab === 'dm2') {
    const geral = Array.from(state.checks.dm2.geral);
    const rastreio = Array.from(state.checks.dm2.rastreio);
    const pes = Array.from(state.checks.dm2.pes);
    const meds = getSelectedMedsWithDose('dm2', 'dm2-meds-outras');
    const gj = document.getElementById('dm2-gj').value.trim();
    const hba1c = document.getElementById('dm2-hba1c').value.trim();
    const cr = document.getElementById('dm2-cr').value.trim();
    const rac = document.getElementById('dm2-rac').value.trim();
    const peso = document.getElementById('dm2-peso').value.trim();
    const imc = document.getElementById('dm2-imc').value.trim();
    const pa = document.getElementById('dm2-pa').value.trim();
    const notas = document.getElementById('dm2-notas').value.trim();
    const analysis = typeof getDM2ActiveLabAnalysis === 'function' ? getDM2ActiveLabAnalysis() : null;
    const includeLabsInO = !!document.getElementById('dm2-soap-include-labs-o')?.checked;

    S.push('CONSULTA DE SEGUIMENTO DE DIABETES MELLITUS TIPO 2');
    if (geral.length) S.push(geral.join(', '));
    if (meds.length) S.push(`EM USO DE ${meds.join(', ')}`);
    if (notas) S.push(notas);

    if (pa) O.push(`PA ${pa} MMHG`);
    if (peso) O.push(`PESO ${peso} KG`);
    if (imc) O.push(`IMC ${imc}`);

    const hasAnyLabs = !!(gj || hba1c || cr || rac || (analysis && analysis.allEvaluated.length > 0));
    if (hasAnyLabs) {
      if (includeLabsInO) {
        if (analysis && analysis.allEvaluated.length > 0) {
          O.push(`EXAMES LABORATORIAIS: ${analysis.allEvaluated.map(e => `${e.label} ${e.valueText}`).join(', ')}`);
        } else {
          if (gj) O.push(`GLICEMIA DE JEJUM ${gj} MG/DL`);
          if (hba1c) O.push(`HBA1C ${hba1c}%`);
          if (cr) O.push(`CREATININA E TFG ${cr}`);
          if (rac) O.push(`RAC ${rac}`);
        }
      } else {
        O.push('EXAMES LABORATORIAIS AVALIADOS REGISTRADOS EM ABA PROPRIA DO PEC');
      }
    }

    if (pes.length) O.push(`EXAME DOS PES: ${pes.join(', ')}`);
    if (rastreio.length) O.push(`RASTREIO ANUAL: ${rastreio.join(', ')}`);
    if (!O.length) O.push('PACIENTE EM BOM ESTADO GERAL SEM ALTERACOES AGUDAS AO EXAME');

    if (analysis && analysis.glycemicStatus === 'DESCOMPENSADO_GRAVE') {
      A.push('DIABETES MELLITUS TIPO 2 DESCOMPENSADO COM NECESSIDADE DE INTENSIFICACAO TERAPEUTICA');
    } else if (analysis && analysis.glycemicStatus === 'DESCOMPENSADO') {
      A.push('DIABETES MELLITUS TIPO 2 DESCOMPENSADO EM AJUSTE TERAPEUTICO');
    } else if (analysis && analysis.glycemicStatus === 'ACIMA_META') {
      A.push('DIABETES MELLITUS TIPO 2 ACIMA DA META GLICEMICA');
    } else if (analysis && analysis.glycemicStatus === 'HIPOGLICEMIA') {
      A.push('DIABETES MELLITUS TIPO 2 COM HIPOGLICEMIA A ESCLARECER');
    } else if (analysis && analysis.glycemicStatus === 'NA_META') {
      A.push('DIABETES MELLITUS TIPO 2 EM META GLICEMICA');
    } else {
      A.push('DIABETES MELLITUS TIPO 2 EM ACOMPANHAMENTO NA APS');
    }

    if (analysis && analysis.activeAltered.length > 0) {
      const activeKeys = new Set(analysis.activeAltered.map(a => a.key));
      const aTags = [];
      if (activeKeys.has('tfg')) {
        (analysis.assessmentTags || []).filter(t => t.startsWith('DOENCA RENAL')).forEach(t => aTags.push(t));
      } else if (activeKeys.has('cr')) {
        aTags.push('CREATININA ELEVADA');
      }
      if (activeKeys.has('rac')) {
        (analysis.assessmentTags || []).filter(t => t.includes('ALBUMINURIA')).forEach(t => aTags.push(t));
      }
      if (activeKeys.has('ldl') || activeKeys.has('tg') || activeKeys.has('hdl') || activeKeys.has('ct')) {
        aTags.push('DISLIPIDEMIA ASSOCIADA');
      }
      if (activeKeys.has('k')) {
        (analysis.assessmentTags || []).filter(t => t.includes('CALEMIA')).forEach(t => aTags.push(t));
      }
      if (activeKeys.has('tsh')) {
        (analysis.assessmentTags || []).filter(t => t.startsWith('TSH')).forEach(t => aTags.push(t));
      }
      if (activeKeys.has('b12')) aTags.push('DEFICIENCIA DE VITAMINA B12');
      if (activeKeys.has('transaminases') || activeKeys.has('tgo') || activeKeys.has('tgp')) aTags.push('TRANSAMINASES ELEVADAS');
      if (activeKeys.has('hb')) aTags.push('ANEMIA A ESCLARECER');
      aTags.forEach(t => A.push(t));
    }

    if (analysis && analysis.activeAltered.length > 0) {
      const altLines = analysis.activeAltered.map(a => `- ${a.label} ${a.valueText}: ${a.planAction}`).join('\n');
      P.push(`CONDUTA SOBRE ALTERACOES:\n${altLines}`);
    } else if (analysis && analysis.allEvaluated.length > 0) {
      P.push('EXAMES LABORATORIAIS DENTRO DAS METAS. MANTIDA CONDUTA ATUAL');
    }

    if (meds.length) P.push(`RENOVO E AJUSTO PRESCRICAO DE MEDICACOES DE USO CONTINUO: ${meds.join(', ')}`);
    else P.push('RENOVO RECEITA DE MEDICACOES DE USO CONTINUO CONFORME PRESCRICAO VIGENTE');
    if (state.glarginaPlanText) P.push(state.glarginaPlanText);
    P.push('ORIENTADAS MEDIDAS NAO FARMACOLOGICAS DIETA EQUILIBRADA ATIVIDADE FISICA REGULAR E CUIDADOS COM OS PES');
    P.push('SOLICITADOS EXAMES DE CONTROLE CONFORME NECESSIDADE E AGENDADO RETORNO PARA REAVALIACAO');
  }

  if (tab === 'has') {
    const geral = Array.from(state.checks.has.geral);
    const loa = Array.from(state.checks.has.loa);
    const condutas = Array.from(state.checks.has.condutas);
    const meds = getSelectedMedsWithDose('has', 'has-meds-outras');
    const paInfo = calcPAMedia();
    const fc = document.getElementById('has-fc').value.trim();
    const peso = document.getElementById('has-peso').value.trim();
    const imc = document.getElementById('has-imc').value.trim();
    const notas = document.getElementById('has-notas').value.trim();
    const hasAnalysis = typeof getHASActiveLabAnalysis === 'function' ? getHASActiveLabAnalysis() : null;
    const includeHasLabsInO = !!document.getElementById('has-soap-include-labs-o')?.checked;

    S.push('CONSULTA DE SEGUIMENTO DE HIPERTENSAO ARTERIAL SISTEMICA');
    if (geral.length) S.push(geral.join(', '));
    if (loa.length) S.push(loa.join(', '));
    if (meds.length) S.push(`EM USO DE ${meds.join(', ')}`);

    if (paInfo) O.push(`PA MEDIA ${paInfo.pas}X${paInfo.pad} MMHG CLASSIFICADA COMO ${paInfo.cls}`);
    if (fc) O.push(`FC ${fc} BPM`);
    if (peso) O.push(`PESO ${peso} KG`);
    if (imc) O.push(`IMC ${imc}`);
    if (hasAnalysis && hasAnalysis.allEvaluated.length > 0) {
      if (includeHasLabsInO) {
        O.push(`EXAMES LABORATORIAIS: ${hasAnalysis.allEvaluated.map(e => `${e.label} ${e.valueText}`).join(', ')}`);
      } else {
        O.push('EXAMES LABORATORIAIS AVALIADOS REGISTRADOS EM ABA PROPRIA DO PEC');
      }
    }
    if (notas) O.push(notas);
    if (!O.length) O.push('PACIENTE EM BOM ESTADO GERAL EUPNEICO SEM EDEMA');

    A.push('HIPERTENSAO ARTERIAL SISTEMICA EM ACOMPANHAMENTO NA APS');
    if (state.cvEvalText) A.push(state.cvEvalText);
    if (hasAnalysis && hasAnalysis.activeAltered.length > 0) {
      const seenA = new Set();
      (hasAnalysis.assessmentTags || []).forEach(t => {
        if (!seenA.has(t)) { seenA.add(t); A.push(t); }
      });
    }

    if (hasAnalysis && hasAnalysis.activeAltered.length > 0) {
      const altLines = hasAnalysis.activeAltered.map(a => `- ${a.label} ${a.valueText}: ${a.planAction}`).join('\n');
      P.push(`CONDUTA SOBRE ALTERACOES:\n${altLines}`);
    } else if (hasAnalysis && hasAnalysis.allEvaluated.length > 0) {
      P.push('EXAMES LABORATORIAIS DENTRO DAS METAS. MANTIDA CONDUTA ATUAL');
    }
    if (meds.length) P.push(`RENOVO PRESCRICAO ANTI HIPERTENSIVA DE USO CONTINUO: ${meds.join(', ')}`);
    else if (!condutas.some(c => c.toLowerCase().includes('renovo'))) P.push('RENOVO RECEITA DE MEDICACOES ANTI HIPERTENSIVAS DE USO CONTINUO');
    if (condutas.length) P.push(condutas.join(', '));
    if (state.cvPlanText) P.push(state.cvPlanText);
    P.push('ORIENTADA DIETA HIPOSSODICA ATIVIDADE FISICA REGULAR ADESAO MEDICAMENTOSA E CONTROLE PRESSORICO DOMICILIAR');
    P.push('AGENDADO RETORNO PARA REAVALIACAO CLINICA');
  }

  if (tab === 'sm') {
    const sintomas = Array.from(state.checks.sm.sintomas);
    const urgencia = Array.from(state.checks.sm.urgencia);
    const condutas = Array.from(state.checks.sm.condutas);
    const ep = Array.from(state.checks.sm.examePsiquico);
    const meds = getSelectedMedsWithDose('sm', 'sm-meds-outras');
    const phqInfo = typeof getPHQ9Summary === 'function'
      ? getPHQ9Summary()
      : { phq2: parseInt(document.getElementById('phq2-q1').value, 10) + parseInt(document.getElementById('phq2-q2').value, 10), extra: 0, total: 0, q9: 0, sev: 'Mínima', hasExtra: false };
    const phq = phqInfo.phq2;
    const gad = parseInt(document.getElementById('gad2-q1').value, 10) + parseInt(document.getElementById('gad2-q2').value, 10);
    const notas = document.getElementById('sm-notas').value.trim();

    S.push('ATENDIMENTO EM SAUDE MENTAL NA APS');
    if (sintomas.length) S.push(sintomas.join(', '));
    if (urgencia.length) S.push(`SINAIS DE ALERTA PSIQUIATRICO: ${urgencia.join(', ')}`);
    if (meds.length) S.push(`EM USO DE ${meds.join(', ')}`);
    if (notas) S.push(notas);

    O.push('EXAME FISICO: BEG, LOTE, CHAAA, NORMOCORADO(A), NORMOHIDRATADO(A), ACIANOTICO(A), ANICTERICO(A), AFEBRIL, EUPNEICO(A)');
    if (ep.length) O.push(`EXAME PSIQUICO: ${ep.join(', ')}`);
    else O.push('EXAME PSIQUICO: VIGIL ORIENTADO EM TEMPO E ESPACO COLABORATIVO');
    O.push(`TRIAGEM PHQ 2 PONTUACAO ${phq} DE 6 ${phq >= 3 ? 'POSITIVA' : 'NEGATIVA'}`);
    if (phq >= 3 || phqInfo.hasExtra) {
      O.push(`PHQ 9 TOTAL ${phqInfo.total} DE 27 (DEPRESSAO ${phqInfo.sev.toUpperCase()})${phqInfo.q9 > 0 ? ' - ITEM 9 POSITIVO' : ''}`);
    }
    O.push(`TRIAGEM GAD 2 PONTUACAO ${gad} DE 6 ${gad >= 3 ? 'POSITIVA' : 'NEGATIVA'}`);

    A.push(urgencia.length || phqInfo.q9 > 0
      ? 'QUADRO DE SAUDE MENTAL COM SINAIS DE ALERTA / RISCO PSIQUIATRICO'
      : 'TRANSTORNO ANSIOSO OU DEPRESSIVO EM ACOMPANHAMENTO NA APS');

    if (urgencia.length || phqInfo.q9 > 0) P.push('ACIONADA REDE DE APOIO E ORIENTADA AVALIACAO IMEDIATA EM SERVICO DE URGENCIA PSIQUIATRICA OU CAPS');
    if (meds.length) P.push(`CONDUTA MEDICAMENTOSA: ${meds.join(', ')}`);
    if (condutas.length) P.push(condutas.join(', '));
    P.push('ORIENTADOS SINAIS DE ALERTA E AGENDADO RETORNO LONGITUDINAL');
  }

  if (tab === 'renovacao') {
    const seguro = Array.from(state.checks.renovacao.seguro);
    const comorb = Array.from(state.checks.renovacao.comorb);
    const smDiag = Array.from(state.checks.renovacao.smDiag || []);
    const medsSel = Array.from(state.checks.renovacao.meds);
    const tipo = document.getElementById('ren-tipo').value;
    const validade = document.getElementById('ren-validade').value;
    const pa = document.getElementById('ren-pa').value.trim();
    const hgt = document.getElementById('ren-hgt').value.trim();
    const posologia = document.getElementById('ren-posologia').value.trim();

    const comorbList = comorb.map(c => (c === 'Saúde Mental' && smDiag.length)
      ? `Saúde Mental (${smDiag.join(', ')})`
      : c);
    if (!comorb.includes('Saúde Mental') && smDiag.length) {
      comorbList.push(`Saúde Mental (${smDiag.join(', ')})`);
    }

    S.push('SOLICITA RENOVACAO DE RECEITA DE MEDICACOES DE USO CONTINUO');
    if (comorbList.length) S.push(`COMORBIDADES: ${comorbList.join(', ')}`);
    if (seguro.length) S.push(seguro.join(', '));

    if (pa) O.push(`PA ${pa} MMHG`);
    if (hgt) O.push(`GLICEMIA CAPILAR ${hgt} MG/DL`);
    if (!O.length) O.push('PACIENTE CLINICAMENTE ESTAVEL EM BOM ESTADO GERAL');

    A.push(`RENOVACAO DE RECEITA DE USO CONTINUO${comorbList.length ? ' PARA ' + comorbList.join(', ') : ''}`);

    const listaMeds = [...medsSel, posologia].filter(Boolean).join(', ');
    P.push(`RENOVADA ${tipo} COM VALIDADE PARA ${validade}${listaMeds ? ': ' + listaMeds : ''}`);
    P.push('ORIENTADO QUANTO A ADESAO AO TRATAMENTO E SEGUIMENTO PROGRAMADO NA UNIDADE');
  }

  if (tab === 'fibro') {
    const sintomas = Array.from(state.checks.fibro.sintomas);
    const redflags = Array.from(state.checks.fibro.redflags);
    const condutas = Array.from(state.checks.fibro.condutas);
    const tps = Array.from(state.checks.fibro.tenderPoints);
    const meds = getSelectedMedsWithDose('fibro', 'fibro-meds-outras');
    const eva = document.getElementById('fibro-eva-num').value;
    const notas = document.getElementById('fibro-notas').value.trim();

    S.push('ATENDIMENTO DE DOR CRONICA E FIBROMIALGIA NA APS');
    if (sintomas.length) S.push(sintomas.join(', '));
    if (redflags.length) S.push(`BANDEIRAS VERMELHAS: ${redflags.join(', ')}`);
    if (notas) S.push(notas);

    O.push(`ESCALA VISUAL ANALOGICA DE DOR EVA ${eva} DE 10`);
    if (tps.length) O.push(`PONTOS DOLOROSOS A PALPACAO ${tps.length} DE 18: ${tps.join(', ')}`);
    else O.push('EXAME OSTEOARTICULAR SEM SINAIS DE SINOVITE OU DEFICIT NEUROLOGICO FOCAL');

    A.push(redflags.length
      ? 'DOR CRONICA COM SINAIS DE ALERTA EM INVESTIGACAO'
      : 'FIBROMIALGIA E DOR CRONICA EM ACOMPANHAMENTO NA APS');
    if (state.acrEvalText) A.push(state.acrEvalText);

    if (meds.length) P.push(`PRESCRICAO FARMACOLOGICA: ${meds.join(', ')}`);
    if (condutas.length) P.push(condutas.join(', '));
    P.push('ORIENTADA EDUCACAO EM DOR EXERCICIO AEROBICO PROGRESSIVO HIGIENE DO SONO E RETORNO PARA REAVALIACAO');
  }

  if (tab === 'puericultura') {
    const geral = Array.from(state.checks.puericultura.geral);
    const ferro = Array.from(state.checks.puericultura.ferro);
    const meds = getSelectedMedsWithDose('puericultura', 'pueri-meds-outras');
    const peso = document.getElementById('pueri-peso').value.trim();
    const est = document.getElementById('pueri-estatura').value.trim();
    const pc = document.getElementById('pueri-pc').value.trim();
    const notas = document.getElementById('pueri-notas').value.trim();
    const pezinho = state.pueriAgeExact <= 2 ? (document.getElementById('pueri-pezinho')?.value || '') : '';
    const pezinhoObs = state.pueriAgeExact <= 2 ? (document.getElementById('pueri-pezinho-obs')?.value.trim() || '') : '';
    const mchat = state.pueriAgeExact >= 16 ? (document.getElementById('pueri-mchat')?.value || '') : '';
    const mchatObs = state.pueriAgeExact >= 16 ? (document.getElementById('pueri-mchat-obs')?.value.trim() || '') : '';
    const idadeLbl = state.pueriAgeExact === 1 ? '1 MES' : `${state.pueriAgeExact} MESES`;

    S.push(`CONSULTA DE PUERICULTURA CRIANCA DE ${idadeLbl}`);
    if (geral.length) S.push(geral.join(', '));
    if (notas) S.push(notas);

    const antro = [peso ? `PESO ${peso} KG` : '', est ? `EST ${est} CM` : '', pc ? `PC ${pc} CM` : ''].filter(Boolean).join(' | ');
    if (antro) O.push(antro);
    O.push('EXAME FISICO: BEG, ATIVA, REATIVA, CHAAA, EUPNEICA, FONTANELA ANTERIOR NORMOTENSA');
    O.push('AR: MV+ BILATERALMENTE, SEM RA');
    O.push('ACV: RCR 2T, BNF, SEM SOPROS');
    O.push('ABD: FLACIDO, INDOLOR, RHA+, SEM VISCEROMEGALIAS');
    if (pezinho) {
      O.push(`TESTE DO PEZINHO: ${pezinho}${pezinhoObs ? ' (' + pezinhoObs + ')' : ''}`);
    }
    if (mchat) {
      O.push(`M-CHAT-R: ${mchat}${mchatObs ? ' (' + mchatObs + ')' : ''}`);
    }
    const marcosOk = Object.keys(state.pueriMarcosStatus).filter(k => state.pueriMarcosStatus[k] === 'ok');
    const marcosAlt = Object.keys(state.pueriMarcosStatus).filter(k => state.pueriMarcosStatus[k] === 'alerta');
    if (marcosOk.length) O.push(`MARCOS OK: ${marcosOk.join(', ')}`);
    if (marcosAlt.length) O.push(`MARCOS EM ALERTA: ${marcosAlt.join(', ')}`);

    A.push(marcosAlt.length
      ? `PUERICULTURA ${idadeLbl} COM SINAIS DE ALERTA NO DESENVOLVIMENTO PARA REAVALIACAO`
      : `PUERICULTURA ${idadeLbl} CRESCIMENTO E DESENVOLVIMENTO ADEQUADOS PARA A IDADE`);
    if (pezinho === 'ANALISADO COM ALTERACOES') {
      A.push('ALTERACAO NO TESTE DO PEZINHO EM INVESTIGACAO / SEGUIMENTO PRIORITARIO');
    }
    if (mchat.includes('MODERADO') || mchat.includes('ALTO RISCO')) {
      A.push('TRIAGEM M-CHAT-R ALTERADA - SINAIS DE ALERTA PARA TEA EM INVESTIGACAO');
    }

    if (pezinho === 'PENDENTE DE COLETA') {
      P.push('ORIENTADA COLETA IMEDIATA DO TESTE DO PEZINHO E RETORNO COM RESULTADO');
    } else if (pezinho === 'COLETADO AGUARDANDO RESULTADO') {
      P.push('SOLICITADO TRAZER RESULTADO DO TESTE DO PEZINHO NO PROXIMO RETORNO');
    } else if (pezinho === 'ANALISADO COM ALTERACOES') {
      P.push('ENCAMINHAMENTO / INVESTIGACAO PRIORITARIA PARA ALTERACAO NO TESTE DO PEZINHO');
    }
    if (mchat === 'PENDENTE DE REALIZACAO') {
      P.push('ORIENTADA REALIZACAO DO RASTREIO M-CHAT-R NA PROXIMA CONSULTA');
    } else if (mchat.includes('MODERADO')) {
      P.push('APLICADA ENTREVISTA DE SEGUIMENTO M-CHAT-R/F E ENCAMINHADA AVALIACAO MULTIPROFISSIONAL / ESTIMULACAO PRECOCE');
    } else if (mchat.includes('ALTO RISCO')) {
      P.push('ENCAMINHAMENTO PRIORITARIO PARA AVALIACAO DIAGNOSTICA DE TEA (NEUROPEDIATRIA / EMULTI) E ESTIMULACAO PRECOCE');
    }
    if (ferro.length) P.push(ferro.join(', '));
    if (meds.length) P.push(`PRESCRICAO E SUPLEMENTACAO: ${meds.join(', ')}`);
    P.push('ORIENTADA ALIMENTACAO CONFORME FAIXA ETARIA PREVENCAO DE ACIDENTES ATUALIZACAO VACINAL NA SALA DE VACINA E RETORNO PROGRAMADO');
  }

  if (tab === 'demanda') {
    const queixas = Array.from(state.checks.demanda.queixas);
    const alarme = Array.from(state.checks.demanda.alarme);
    const ef = Array.from(state.checks.demanda.ef);
    const condutas = Array.from(state.checks.demanda.condutas);
    const meds = getSelectedMedsWithDose('demanda', 'demanda-meds-outras');
    const tempo = document.getElementById('demanda-tempo').value.trim();
    const hda = document.getElementById('demanda-hda').value.trim();
    const pa = document.getElementById('demanda-pa').value.trim();
    const fc = document.getElementById('demanda-fc').value.trim();
    const fr = document.getElementById('demanda-fr').value.trim();
    const tax = document.getElementById('demanda-tax').value.trim();
    const spo2 = document.getElementById('demanda-spo2').value.trim();
    const hgt = document.getElementById('demanda-hgt').value.trim();
    const efExtra = document.getElementById('demanda-ef-extra').value.trim();
    const hd = document.getElementById('demanda-hd').value.trim();

    S.push('ATENDIMENTO DE DEMANDA ESPONTANEA NA APS');
    if (queixas.length) S.push(`QUEIXA PRINCIPAL: ${queixas.join(', ')}`);
    if (tempo) S.push(`TEMPO DE EVOLUCAO: ${tempo}`);
    if (hda) S.push(hda);
    if (alarme.length) S.push(`SINAIS DE ALARME PRESENTES: ${alarme.join(', ')}`);

    const sv = [
      pa ? `PA ${pa} MMHG` : '',
      fc ? `FC ${fc} BPM` : '',
      fr ? `FR ${fr} IRPM` : '',
      tax ? `TAX ${tax} C` : '',
      spo2 ? `SPO2 ${spo2}%` : '',
      hgt ? `HGT ${hgt} MG/DL` : ''
    ].filter(Boolean);
    if (sv.length) O.push(`SINAIS VITAIS: ${sv.join(', ')}`);
    if (ef.length) O.push(ef.join(', '));
    if (efExtra) O.push(efExtra);
    if (!O.length) O.push('PACIENTE EM BOM ESTADO GERAL CORADO HIDRATADO EUPNEICO');

    if (hd) A.push(hd);
    else if (queixas.length) A.push(`QUADRO AGUDO COMPATIVEL COM ${queixas.join(', ')}`);
    else A.push('ATENDIMENTO DE DEMANDA ESPONTANEA EM AVALIACAO');
    if (alarme.length) A.push('PRESENCA DE SINAIS DE ALARME COM CRITERIO DE URGENCIA');

    if (alarme.length) P.push('ENCAMINHAMENTO IMEDIATO PARA SERVICO DE URGENCIA UPA OU SAMU 192');
    if (meds.length) P.push(`PRESCRICAO: ${meds.join(', ')}`);
    if (condutas.length) P.push(condutas.join(', '));
    if (!condutas.length) P.push('ORIENTADOS SINAIS DE ALARME E RETORNO SE PIORA OU PERSISTENCIA DOS SINTOMAS');
  }

  if (tab === 'prenatal') {
    const gpa = document.getElementById('prenatal-gpa').value.trim();
    const igUsg = document.getElementById('prenatal-ig-usg').value.trim();
    const abo = document.getElementById('prenatal-abo').value;
    const risco = document.getElementById('prenatal-risco').value;
    const queixas = Array.from(state.checks.prenatal.queixas);
    const comorb = Array.from(state.checks.prenatal.comorb);
    const previas = Array.from(state.checks.prenatal.previas);
    const drogas = Array.from(state.checks.prenatal.drogas);
    const social = Array.from(state.checks.prenatal.social);
    const sNotas = document.getElementById('prenatal-s-notas').value.trim();
    const alarme = Array.from(state.checks.prenatal.alarme);
    const exames = Array.from(state.checks.prenatal.exames);
    const examesNotas = document.getElementById('prenatal-exames-notas').value.trim();
    const vacinas = Array.from(state.checks.prenatal.vacinas);
    const sifChecks = Array.from(state.checks.prenatal.sifilis);
    const condutas = Array.from(state.checks.prenatal.condutas);
    const meds = getSelectedMedsWithDose('prenatal', 'prenatal-meds-outras');

    // Exames estruturados
    const exHiv = document.getElementById('pn-ex-hiv').value;
    const exSif = document.getElementById('pn-ex-sifilis').value;
    const exHepB = document.getElementById('pn-ex-hepb').value;
    const exHepC = document.getElementById('pn-ex-hepc').value;
    const exToxo = document.getElementById('pn-ex-toxo').value;
    const exCoombs = document.getElementById('pn-ex-coombs').value;
    const exHb = document.getElementById('pn-ex-hb').value.trim();
    const exGj = document.getElementById('pn-ex-gj').value.trim();
    const exEas = document.getElementById('pn-ex-eas').value;
    const exUroc = document.getElementById('pn-ex-uroc').value;
    const exTsh = document.getElementById('pn-ex-tsh').value.trim();
    const t0 = document.getElementById('pn-totg-0').value.trim();
    const t1 = document.getElementById('pn-totg-1').value.trim();
    const t2 = document.getElementById('pn-totg-2').value.trim();

    const trSif = document.getElementById('prenatal-sif-tr').value;
    const vdrlSif = document.getElementById('prenatal-sif-vdrl').value.trim();

    // Dados da sub-aba DMG
    const dmgGj1 = document.getElementById('dmg-gj1').value.trim();
    const dmgT0 = document.getElementById('dmg-totg-0').value.trim();
    const dmgT1 = document.getElementById('dmg-totg-1').value.trim();
    const dmgT2 = document.getElementById('dmg-totg-2').value.trim();
    const dmgAdesao = Array.from(state.checks.dmg.adesao);
    const dmgCondutas = Array.from(state.checks.dmg.condutas);
    const dmgNotas = document.getElementById('dmg-notas').value.trim();

    S.push(`CONSULTA DE PRE NATAL ${gpa ? gpa + ' ' : ''}${state.prenatalIGText ? 'IG DUM ' + state.prenatalIGText : ''}${igUsg ? ' IG USG ' + igUsg : ''}`);
    if (state.prenatalDPPText) S.push(`DPP ${state.prenatalDPPText}`);
    if (queixas.length) S.push(`EVOLUCAO E QUEIXAS: ${queixas.join(', ')}`);
    if (comorb.length) S.push(`ANTECEDENTES PESSOAIS: ${comorb.join(', ')}`);
    if (previas.length) S.push(`GESTACOES PREVIAS: ${previas.join(', ')}`);
    if (drogas.length) S.push(`HABITOS E SUBSTANCIAS: ${drogas.join(', ')}`);
    if (social.length) S.push(`CONTEXTO SOCIAL: ${social.join(', ')}`);
    if (dmgAdesao.length) S.push(`ACOMPANHAMENTO DMG: ${dmgAdesao.join(', ')}`);
    if (sNotas) S.push(sNotas);
    if (dmgNotas) S.push(dmgNotas);
    if (alarme.length) S.push(`SINAIS DE ALARME OBSTETRICO: ${alarme.join(', ')}`);

    O.push('EXAME FISICO OBSTETRICO REGISTRADO EM CAMPO PROPRIO DO PEC');
    if (abo) O.push(`TIPAGEM SANGUINEA ${abo}`);

    const pnAnalysis = typeof getPrenatalActiveLabAnalysis === 'function' ? getPrenatalActiveLabAnalysis() : null;
    const includePnLabsInO = !!document.getElementById('pn-soap-include-labs-o')?.checked;

    const soroList = [
      exHiv ? `HIV ${exHiv}` : '',
      exSif ? `SIFILIS ${exSif}` : (trSif ? `TR SIFILIS ${trSif}` : ''),
      vdrlSif ? `VDRL ${vdrlSif}` : '',
      exHepB ? `HBSAG ${exHepB}` : '',
      exHepC ? `ANTI HCV ${exHepC}` : '',
      exToxo ? `TOXOPLASMOSE ${exToxo}` : '',
      exCoombs ? `COOMBS INDIRETO ${exCoombs}` : ''
    ].filter(Boolean);

    const extraPlaquetas = pnAnalysis && pnAnalysis.labs && pnAnalysis.labs.plaquetas
      ? `PLAQUETAS ${pnAnalysis.labs.plaquetas.toLocaleString('pt-BR')}/MM3`
      : '';
    const labList = [
      exHb ? `HB/HT ${exHb}` : '',
      extraPlaquetas,
      exGj ? `GLICEMIA JEJUM ${exGj} MG/DL` : '',
      exEas ? `EAS ${exEas}` : '',
      exUroc ? `UROCULTURA ${exUroc}` : '',
      exTsh ? `TSH ${exTsh}` : ''
    ].filter(Boolean);

    const hasPnLabs = Boolean(soroList.length || labList.length || t0 || t1 || t2 || (pnAnalysis && pnAnalysis.allEvaluated.length > 0));
    if (hasPnLabs) {
      if (includePnLabsInO) {
        if (soroList.length) O.push(`SOROLOGIAS: ${soroList.join(', ')}`);
        if (labList.length) O.push(`LABORATORIO: ${labList.join(', ')}`);
        if (t0 || t1 || t2) {
          const totgParts = [
            t0 ? `JEJUM ${t0}` : '',
            t1 ? `1H ${t1}` : '',
            t2 ? `2H ${t2}` : ''
          ].filter(Boolean).join(' / ');
          const totgConclusao = state.prenatalTOTGStatus === 'DM_FRANCO'
            ? 'COMPATIVEL COM DM FRANCO'
            : state.prenatalTOTGStatus === 'DMG'
              ? 'ALTERADO COMPATIVEL COM DMG'
              : state.prenatalTOTGStatus === 'NORMAL'
                ? 'NORMAL'
                : '';
          O.push(`TOTG 75G: ${totgParts} MG/DL${totgConclusao ? ' ' + totgConclusao : ''}`);
        }
      } else {
        O.push('EXAMES E SOROLOGIAS DE PRE NATAL AVALIADOS REGISTRADOS EM ABA PROPRIA DO PEC');
      }
    }

    if (examesNotas) O.push(`USG E OUTROS EXAMES: ${examesNotas}`);
    if (dmgGj1 && dmgGj1 !== exGj) O.push(`GLICEMIA JEJUM 1 TRIMESTRE DMG ${dmgGj1} MG/DL`);
    if ((dmgT0 || dmgT1 || dmgT2) && (dmgT0 !== t0 || dmgT1 !== t1 || dmgT2 !== t2)) {
      const dmgTotgParts = [dmgT0 ? `JEJUM ${dmgT0}` : '', dmgT1 ? `1H ${dmgT1}` : '', dmgT2 ? `2H ${dmgT2}` : ''].filter(Boolean).join(' / ');
      O.push(`TOTG 75G DMG: ${dmgTotgParts} MG/DL`);
    }
    if (state.dmgHgtSummaryText) O.push(state.dmgHgtSummaryText);
    if (vacinas.length) O.push(`VACINACAO: ${vacinas.join(', ')}`);

    const effectiveRisco = state.prenatalPNARIndicado ? 'ALTO RISCO COMPARTILHADO PNAR' : risco;
    A.push(`GESTACAO EM ACOMPANHAMENTO DE PRE NATAL ${effectiveRisco}`);
    const dmgEvalText = state.dmgDiagEvalText || state.prenatalDMGEvalText;
    if (dmgEvalText) A.push(dmgEvalText);
    if (state.prenatalPEText) A.push(state.prenatalPEText);
    if (state.prenatalPNARText) A.push(state.prenatalPNARText);
    if (state.prenatalSifEvalText) A.push(state.prenatalSifEvalText);
    if (pnAnalysis && pnAnalysis.activeAltered.length > 0) {
      pnAnalysis.activeAltered.forEach(item => {
        if (item.key === 'glicemia' && dmgEvalText) return;
        if (item.key === 'sifilis' && state.prenatalSifEvalText) return;
        if (item.assessmentTag) A.push(item.assessmentTag);
      });
    }
    if (alarme.length) A.push('PRESENCA DE SINAIS DE ALARME OBSTETRICO COM INDICACAO DE AVALIACAO EM MATERNIDADE');

    if (alarme.length) P.push('ENCAMINHAMENTO IMEDIATO PARA AVALIACAO EM MATERNIDADE DE REFERENCIA E URGENCIA OBSTETRICA');
    const dmgPlanText = state.dmgDiagPlanText || state.prenatalDMGPlanText;
    const pnExtraAltered = ((pnAnalysis && pnAnalysis.activeAltered) || []).filter(item =>
      !(item.key === 'glicemia' && dmgPlanText) &&
      !(item.key === 'sifilis' && state.prenatalSifPlanText)
    );
    const normalNonPending = (pnAnalysis && Array.isArray(pnAnalysis.normal))
      ? pnAnalysis.normal.filter(n => n.shortReason !== 'Pendente' && n.key !== 'abo')
      : [];
    const hasExameConflictOrDup = exames.some(e => {
      const low = e.toLowerCase();
      return low.includes('sem alterações') || low.includes('solicitada rotina');
    });
    if (pnExtraAltered.length > 0) {
      const altLines = pnExtraAltered.map(a => `- ${a.label} ${a.valueText}: ${a.planAction}`).join('\n');
      P.push(`CONDUTA SOBRE ALTERACOES:\n${altLines}`);
    } else if (pnAnalysis && normalNonPending.length >= 2 && pnAnalysis.activeAltered.length === 0 && !dmgPlanText && !state.prenatalSifPlanText && !hasExameConflictOrDup) {
      P.push('EXAMES E SOROLOGIAS DE PRE NATAL CONFERIDOS SEM ALTERACOES');
    }
    const hasToxoInExtra = pnExtraAltered.some(a => a.key === 'toxo');
    if (exToxo && exToxo.includes('SUSCETIVEL') && !hasToxoInExtra) {
      P.push('ORIENTADAS MEDIDAS DE PROFILAXIA CONTRA TOXOPLASMOSE (HIGIENIZAR FRUTAS E VERDURAS, EVITAR CARNE CRUA OU MALPASSADA E CONTATO COM FEZES DE GATO) E REPETICAO TRIMESTRAL DA SOROLOGIA');
    }
    const usgSt = state.prenatalUsgStatus || {};
    const usgSol = [];
    if (usgSt.t1 === 'SOLICITADO') usgSol.push('USG OBSTETRICA 1 TRIMESTRE (8-13S6D)');
    if (usgSt.t2 === 'SOLICITADO') usgSol.push('USG MORFOLOGICA 2 TRIMESTRE (20-24S)');
    if (usgSt.t3 === 'SOLICITADO') usgSol.push('USG OBSTETRICA 3 TRIMESTRE (32-36S)');
    if (usgSol.length) P.push(`SOLICITADA ${usgSol.join(', ')} PELO SUS`);
    if (dmgPlanText) P.push(dmgPlanText);
    if (state.dmgInsulinPlanText) P.push(state.dmgInsulinPlanText);
    if (dmgCondutas.length) P.push(`CONDUTAS DMG: ${dmgCondutas.join(', ')}`);
    if (state.prenatalPNARIndicado) P.push('SOLICITADO ENCAMINHAMENTO E SEGUIMENTO COMPARTILHADO COM PRE NATAL DE ALTO RISCO PNAR');
    if (state.prenatalPEIndicado) P.push('INDICADA PROFILAXIA DE PRE ECLAMPSIA COM AAS 100MG A NOITE DE 12 A 36 SEMANAS');
    if (state.prenatalSifPlanText) P.push(state.prenatalSifPlanText);
    if (sifChecks.length) P.push(`MANEJO SIFILIS: ${sifChecks.join(', ')}`);
    if (exames.length) P.push(`EXAMES: ${exames.join(', ')}`);
    if (meds.length) P.push(`PRESCRICAO E SUPLEMENTACAO: ${meds.join(', ')}`);
    if (condutas.length) P.push(condutas.join(', '));
    else P.push('ORIENTADOS SINAIS DE ALARME OBSTETRICO PREENCHIDA CADERNETA DA GESTANTE E AGENDADO RETORNO');
  } else if (tab === 'vertigem') {
    const sintomas = Array.from(state.checks.vertigem.sintomas);
    const gatilhos = Array.from(state.checks.vertigem.gatilhos);
    const alarme = Array.from(state.checks.vertigem.alarme);
    const ef = Array.from(state.checks.vertigem.ef);
    const condutas = Array.from(state.checks.vertigem.condutas);
    const meds = getSelectedMedsWithDose('vertigem', 'vertigem-meds-outras');
    const duracao = document.getElementById('vertigem-duracao')?.value.trim() || '';
    const hda = document.getElementById('vertigem-hda')?.value.trim() || '';
    const efExtra = document.getElementById('vertigem-ef-extra')?.value.trim() || '';
    const hd = document.getElementById('vertigem-hd')?.value.trim() || '';
    const notas = document.getElementById('vertigem-notas')?.value.trim() || '';
    const epleyRealizada = document.getElementById('vert-epley-realizada')?.value.trim() || '';
    const epleyResp = document.getElementById('vert-epley-resp')?.value.trim() || '';

    S.push(state.vertigemSindrome
      ? `QUADRO DE TONTURA / VERTIGEM CLASSIFICACAO TITRATE ${state.vertigemSindrome}`
      : 'ATENDIMENTO POR QUEIXA DE TONTURA / VERTIGEM');
    if (duracao) S.push(`DURACAO DAS CRISES: ${duracao}`);
    if (sintomas.length) S.push(`SINTOMAS RELATADOS: ${sintomas.join(', ')}`);
    if (gatilhos.length) S.push(`GATILHOS E ASSOCIADOS: ${gatilhos.join(', ')}`);
    if (hda) S.push(hda);
    if (alarme.length) S.push(`SINAIS DE ALARME: ${alarme.join(', ')}`);

    if (ef.length) O.push(`EXAME NEUROLOGICO E OTOSCOPIA: ${ef.join(', ')}`);
    if (efExtra) O.push(efExtra);
    if (state.vertigemHintsSummary) O.push(state.vertigemHintsSummary);
    if (state.vertigemDixSummary) O.push(state.vertigemDixSummary);
    if (epleyRealizada) O.push(`MANOBRA DE EPLEY: ${epleyRealizada}${epleyResp ? ' - ' + epleyResp : ''}`);
    if (state.vertigemOrtoSummary) O.push(state.vertigemOrtoSummary);
    if (!O.length) O.push('EXAME FISICO E NEUROLOGICO REALIZADO EM CONSULTORIO');

    const positiveRF = alarme.filter(t => !t.startsWith('Nega'));
    if (hd) A.push(hd);
    else if (state.vertigemSindrome) A.push(`SINDROME VESTIBULAR (${state.vertigemSindrome}) EM INVESTIGACAO NA APS`);
    else A.push('TONTURA / VERTIGEM EM AVALIACAO CLINICA NA APS');

    if (state.vertigemHintsCentral || state.vertigemDixCentral || positiveRF.length) {
      A.push('SINAIS DE ALERTA PARA SINDROME VESTIBULAR CENTRAL / AVC DE FOSSA POSTERIOR');
    } else if (state.vertigemDixSummary.includes('POSITIVO')) {
      A.push('ACHADOS COMPATIVEIS COM VPPB DE CANAL POSTERIOR');
    }
    if (state.vertigemOrtoPositiva && !hd.toUpperCase().includes('ORTOSTAT')) {
      A.push('HIPOTENSAO ORTOSTATICA DOCUMENTADA AO EXAME');
    }

    if (state.vertigemHintsCentral || state.vertigemDixCentral || positiveRF.length) {
      P.push('ENCAMINHAMENTO IMEDIATO A UPA / EMERGENCIA (SAMU 192) PARA AVALIACAO NEUROLOGICA E NEUROIMAGEM');
    }
    if (meds.length) P.push(`PRESCRICAO E MANEJO: ${meds.join(', ')}`);
    if (condutas.length) P.push(condutas.join(', '));
    if (notas) P.push(notas);
    if (!meds.length && !condutas.length && !notas && !positiveRF.length && !state.vertigemHintsCentral && !state.vertigemDixCentral) {
      P.push('ORIENTADOS SINAIS DE ALARME, PREVENCAO DE QUEDAS E RETORNO SE PIORA OU PERSISTENCIA');
    }
  }

  const { silent = false, preserveManual = false } = opts;
  if (!preserveManual && state.soapManualEdited[tab]) {
    state.soapManualEdited[tab].clear();
  }

  const generated = {
    S: formatPEC(S),
    O: formatPECParagraphs(O),
    A: formatPEC(A),
    P: formatPECParagraphs(P)
  };

  ['S', 'O', 'A', 'P'].forEach(letter => {
    const field = document.getElementById(`soap-${tab}-${letter}`);
    if (!field) return;
    if (preserveManual && state.soapManualEdited[tab] && state.soapManualEdited[tab].has(letter)) {
      return;
    }
    if (field.value !== generated[letter]) {
      field.value = generated[letter];
      if (state.soapCopied[tab]) state.soapCopied[tab].delete(letter);
    }
  });

  state.soapDirty[tab] = false;
  if (typeof renderSuggestedCodes === 'function') renderSuggestedCodes(tab);
  if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tab);
  if (typeof scheduleSaveDraft === 'function') scheduleSaveDraft();
  if (!silent) showToast('SOAP gerado com sucesso!');
}

const autoSoapTimers = {};
function onTabContentChanged(tab) {
  if (!tab || tab === 'inicio') return;
  const targetTab = tab === 'dmg' ? 'prenatal' : tab;
  state.soapDirty[targetTab] = true;
  if (typeof scheduleSaveDraft === 'function') scheduleSaveDraft();
  clearTimeout(autoSoapTimers[targetTab]);
  autoSoapTimers[targetTab] = setTimeout(() => {
    generateSOAP(targetTab, { silent: true, preserveManual: true });
  }, 250);
}

function appendUniqueToSOAPField(tab, letter, text) {
  const field = document.getElementById(`soap-${tab}-${letter}`);
  if (!field || !text) return false;
  const formatted = formatPEC([text]);
  if (!formatted) return false;
  const current = field.value.trim();
  if (current && current.includes(formatted)) {
    return false;
  }
  field.value = current ? `${current}. ${formatted}` : formatted;
  if (state.soapCopied[tab]) state.soapCopied[tab].delete(letter);
  if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tab);
  if (typeof scheduleSaveDraft === 'function') scheduleSaveDraft();
  return true;
}

function copySOAP(tab, letter, btnEl) {
  const textarea = document.getElementById(`soap-${tab}-${letter}`);
  if (!textarea) return;
  if (!textarea.value.trim() || state.soapDirty[tab]) {
    generateSOAP(tab, { silent: true, preserveManual: true });
  }
  const text = textarea.value.trim();
  if (!text) {
    showToast(`Campo ${letter} está vazio. Preencha algum dado antes de copiar.`);
    return;
  }
  copyToClipboard(
    text,
    () => {
      if (state.soapCopied[tab]) {
        state.soapCopied[tab].clear();
        state.soapCopied[tab].add(letter);
      }
      if (letter === 'P' && typeof recordSoapHistoryFromTab === 'function') {
        recordSoapHistoryFromTab(tab);
      }
      if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tab);
      showToast(`${letter} copiado para o PEC!`);
    },
    () => showToast(`Falha ao copiar ${letter}. Selecione o texto e use Ctrl+C.`)
  );
}

function quickCopySOAP(letter) {
  const tab = state.currentTab;
  if (!tab || tab === 'inicio') return;
  const blockBtn = document.getElementById(`soap-copy-btn-${tab}-${letter}`);
  copySOAP(tab, letter, blockBtn);
}

function getNextSOAPLetter(tab) {
  const order = ['S', 'O', 'A', 'P'];
  const copiedSet = (state.soapCopied && state.soapCopied[tab]) || new Set();
  for (let i = order.length - 1; i >= 0; i--) {
    if (copiedSet.has(order[i])) {
      return order[(i + 1) % order.length];
    }
  }
  return 'S';
}

function quickCopyNextSOAP() {
  const tab = state.currentTab;
  if (!tab || tab === 'inicio') return;
  const nextLetter = getNextSOAPLetter(tab);
  quickCopySOAP(nextLetter);
}

function copyAllSOAP(tab) {
  if (!tab || tab === 'inicio') return;
  const sEl = document.getElementById(`soap-${tab}-S`);
  const oEl = document.getElementById(`soap-${tab}-O`);
  const aEl = document.getElementById(`soap-${tab}-A`);
  const pEl = document.getElementById(`soap-${tab}-P`);
  if (!sEl || !oEl || !aEl || !pEl) return;

  if (state.soapDirty[tab] || (!sEl.value.trim() && !oEl.value.trim() && !aEl.value.trim() && !pEl.value.trim())) {
    generateSOAP(tab, { silent: true, preserveManual: true });
  }
  const s = sEl.value.trim();
  const o = oEl.value.trim();
  const a = aEl.value.trim();
  const p = pEl.value.trim();
  if (!s && !o && !a && !p) {
    showToast('Preencha algum dado ou clique em Gerar SOAP primeiro.');
    return;
  }
  const full = `S: ${s}\n\nO: ${o}\n\nA: ${a}\n\nP: ${p}`;
  copyToClipboard(
    full,
    () => {
      if (state.soapCopied[tab]) {
        ['S', 'O', 'A', 'P'].forEach(l => state.soapCopied[tab].add(l));
      }
      if (typeof recordSoapHistoryFromTab === 'function') recordSoapHistoryFromTab(tab);
      if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tab);
      showToast('SOAP completo copiado!');
    },
    () => showToast('Não foi possível copiar o SOAP automaticamente.')
  );
}

function clearTab(tab, showMsg = true) {
  const section = document.getElementById(`tab-${tab}`);
  if (!section) return;

  if (showMsg && typeof recordSoapHistoryFromTab === 'function') {
    recordSoapHistoryFromTab(tab);
  }
  if (showMsg && typeof captureTabSnapshot === 'function') {
    state.lastCleared = {
      tab,
      snapshot: captureTabSnapshot(tab)
    };
  }

  section.querySelectorAll('input[type="text"], input[type="number"], input[type="date"], textarea').forEach(el => {
    if (el.id === 'fibro-eva-num') el.value = '5';
    else if (el.id === 'acr-wpi') el.value = '0';
    else if (el.id === 'pueri-idade-input') el.value = '6';
    else el.value = '';
  });
  section.querySelectorAll('input[type="checkbox"]').forEach(el => {
    el.checked = (el.id === 'acr-3meses');
  });
  section.querySelectorAll('.chip-btn').forEach(btn => {
    btn.classList.remove('active', 'active-danger', 'active-violet', 'active-teal', 'active-indigo', 'active-rose', 'active-pink', 'active-sky', 'active-cyan');
  });
  if (state.checks[tab]) {
    Object.keys(state.checks[tab]).forEach(g => state.checks[tab][g].clear());
  }
  if (state.soapCopied[tab]) state.soapCopied[tab].clear();
  if (state.soapManualEdited[tab]) state.soapManualEdited[tab].clear();
  state.soapDirty[tab] = false;

  if (tab === 'dm2') {
    document.getElementById('glargina-output').classList.add('hidden');
    state.glarginaPlanText = '';
    state.dm2ParsedLabs = {};
    state.dm2DisabledAlerts.clear();
    const labSum = document.getElementById('dm2-lab-summary');
    if (labSum) {
      labSum.classList.add('hidden');
      labSum.innerHTML = '';
    }
  }
  if (tab === 'has') {
    document.getElementById('has-pa-badge').classList.add('hidden');
    document.getElementById('cv-output').classList.add('hidden');
    state.cvEvalText = '';
    state.cvPlanText = '';
    state.hasParsedLabs = {};
    if (state.hasDisabledAlerts) state.hasDisabledAlerts.clear();
    const hasLabSum = document.getElementById('has-lab-summary');
    if (hasLabSum) {
      hasLabSum.classList.add('hidden');
      hasLabSum.innerHTML = '';
    }
  }
  if (tab === 'sm') {
    ['phq2-q1', 'phq2-q2', 'gad2-q1', 'gad2-q2', 'phq9-q3', 'phq9-q4', 'phq9-q5', 'phq9-q6', 'phq9-q7', 'phq9-q8', 'phq9-q9'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '0';
    });
    const phq9Panel = document.getElementById('phq9-panel');
    if (phq9Panel) phq9Panel.classList.add('hidden');
    const phq9Btn = document.getElementById('phq9-toggle-btn');
    if (phq9Btn) phq9Btn.textContent = 'Expandir PHQ-9';
    calcSMTriagem(true);
    updateSMAlert();
  }
  if (tab === 'renovacao' && typeof updateRenovacaoSmVisibility === 'function') {
    updateRenovacaoSmVisibility();
  }
  if (tab === 'fibro') {
    syncEVA('num');
    ['acr-fadiga', 'acr-sono', 'acr-cog', 'acr-soma'].forEach(id => document.getElementById(id).value = '0');
    calcACR();
    renderTenderPoints();
    updateFibroAlert();
    state.acrEvalText = '';
  }
  if (tab === 'puericultura') {
    selectPueriAge(6, true);
    document.getElementById('pueri-paracetamol-badge').classList.add('hidden');
  }
  if (tab === 'demanda') {
    updateDemandaAlert();
  }
  if (tab === 'prenatal') {
    document.getElementById('prenatal-ig-badge').classList.add('hidden');
    document.getElementById('prenatal-abo').value = '';
    document.getElementById('prenatal-risco').value = 'RISCO HABITUAL';
    state.prenatalUsgStatus = { t1: '', t2: '', t3: '' };
    state.prenatalWeeks = null;
    if (typeof syncPrenatalUsgUI === 'function') syncPrenatalUsgUI();
    if (typeof updatePrenatalUsgHighlight === 'function') updatePrenatalUsgHighlight();
    if (typeof syncPrenatalToxoQuickUI === 'function') syncPrenatalToxoQuickUI();
    document.getElementById('prenatal-sif-estagio').value = '';
    document.getElementById('prenatal-sif-tr').value = '';
    ['pn-ex-hiv', 'pn-ex-sifilis', 'pn-ex-hepb', 'pn-ex-hepc', 'pn-ex-toxo', 'pn-ex-coombs', 'pn-ex-eas', 'pn-ex-uroc'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    state.prenatalIGText = '';
    state.prenatalDPPText = '';
    state.checks.dmg.adesao.clear();
    state.checks.dmg.condutas.clear();
    document.getElementById('dmg-hgt-pos-ref').value = '1h';
    document.getElementById('dmg-ins-padrao').value = 'misto';
    document.getElementById('dmg-ins-fator').value = '0.3';
    document.getElementById('dmg-ins-output').classList.add('hidden');
    state.dmgDiagEvalText = '';
    state.dmgDiagPlanText = '';
    state.dmgHgtSummaryText = '';
    state.dmgInsulinPlanText = '';
    state.prenatalParsedLabs = {};
    state.prenatalDisabledAlerts.clear();
    const pnLabSum = document.getElementById('pn-lab-summary');
    if (pnLabSum) {
      pnLabSum.classList.add('hidden');
      pnLabSum.innerHTML = '';
    }
    switchPrenatalSubtab('rotina');
    selectPrenatalTrimestre(1);
    updatePrenatalAlert();
    evalPrenatalRisk();
    evalPrenatalSifilis();
    evalPrenatalGlicemia();
    evalDMGDiag();
    evalDMGHGT();
  }
  if (tab === 'vertigem') {
    ['vertigem-duracao', 'vert-hints-hi', 'vert-hints-nist', 'vert-hints-skew', 'vert-hints-audicao', 'vert-dix-result', 'vert-epley-realizada'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    state.vertigemSindrome = '';
    state.vertigemHintsSummary = '';
    state.vertigemHintsCentral = false;
    state.vertigemDixSummary = '';
    state.vertigemDixCentral = false;
    state.vertigemOrtoSummary = '';
    state.vertigemOrtoPositiva = false;
    if (typeof selectVertigemSindrome === 'function') selectVertigemSindrome('', true);
    if (typeof evalVertigemHints === 'function') evalVertigemHints(true);
    if (typeof evalVertigemDix === 'function') evalVertigemDix(true);
    if (typeof calcVertigemOrtostatica === 'function') calcVertigemOrtostatica(true);
    if (typeof updateVertigemAlert === 'function') updateVertigemAlert();
  }

  // Restaurar doses padrão nas medicações que possuem defaultDose
  if (Array.isArray(MEDS_WITH_DOSE[tab])) {
    MEDS_WITH_DOSE[tab].forEach((m, idx) => {
      if (typeof m === 'object' && m.defaultDose) {
        const dEl = document.getElementById(`${tab}-med-dose-${idx}`);
        if (dEl) dEl.value = m.defaultDose;
      }
    });
  }

  if (typeof syncAllMedRowStyles === 'function') syncAllMedRowStyles(tab);
  if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tab);
  if (typeof scheduleSaveDraft === 'function') scheduleSaveDraft();

  if (showMsg) {
    showToast('Aba limpa!', {
      duration: 7000,
      actionLabel: 'Desfazer',
      onAction: () => {
        if (typeof undoLastClear === 'function') undoLastClear();
      }
    });
  }
}

/* =====================================================================
   8. SUGESTÕES DE CIAP-2 / CID-10 (CÓPIA EM 1 CLIQUE NO BLOCO A)
   ===================================================================== */
function getSuggestedCodesForTab(tab) {
  const codes = [];
  const add = (ciap, cid, label) => {
    if (!codes.some(c => c.ciap === ciap && c.cid === cid)) {
      codes.push({ ciap, cid, label });
    }
  };

  if (tab === 'dm2') {
    add('T90', 'E11', 'DM2');
    const a = typeof getDM2ActiveLabAnalysis === 'function' ? getDM2ActiveLabAnalysis() : null;
    if (a && a.activeAltered.some(x => x.key === 'ldl' || x.key === 'tg' || x.key === 'ct')) add('T93', 'E78', 'Dislipidemia');
    if (a && a.activeAltered.some(x => x.key === 'tfg' || x.key === 'rac')) add('U99', 'N18', 'DRC');
  } else if (tab === 'has') {
    add('K86', 'I10', 'HAS');
    const a = typeof getHASActiveLabAnalysis === 'function' ? getHASActiveLabAnalysis() : null;
    if (a && a.activeAltered.some(x => x.key === 'ldl' || x.key === 'tg' || x.key === 'ct')) add('T93', 'E78', 'Dislipidemia');
  } else if (tab === 'sm') {
    const s = state.checks.sm.sintomas;
    if (s.has('Ansiedade / preocupação excessiva')) add('P74', 'F41', 'Ansiedade');
    if (s.has('Humor deprimido') || s.has('Anedonia')) add('P76', 'F32', 'Depressão');
    if (!codes.length) {
      add('P74', 'F41', 'Ansiedade');
      add('P76', 'F32', 'Depressão');
    }
  } else if (tab === 'renovacao') {
    add('A50', 'Z76.0', 'Renovação');
    const comorb = state.checks.renovacao.comorb;
    const smDiag = state.checks.renovacao.smDiag || new Set();
    if (comorb.has('HAS')) add('K86', 'I10', 'HAS');
    if (comorb.has('DM2')) add('T90', 'E11', 'DM2');
    if (comorb.has('Hipotireoidismo')) add('T86', 'E03', 'Hipotireo.');
    if (smDiag.has('Ansiedade')) add('P74', 'F41', 'Ansiedade');
    if (smDiag.has('Depressão')) add('P76', 'F32', 'Depressão');
    if (smDiag.has('TAB')) add('P73', 'F31', 'TAB');
    if (smDiag.has('Esquizofrenia')) add('P72', 'F20', 'Esquizofrenia');
  } else if (tab === 'fibro') {
    add('L18', 'M79.7', 'Fibromialgia');
  } else if (tab === 'puericultura') {
    add('A98', 'Z00.1', 'Puericultura');
  } else if (tab === 'prenatal') {
    add('W78', 'Z34', 'Pré-Natal');
    if (state.dmgDiagEvalText || state.prenatalDMGEvalText) add('W85', 'O24.4', 'DMG');
    if (state.prenatalSifEvalText) add('X70', 'O98.1', 'Sífilis Gest.');
  } else if (tab === 'vertigem') {
    if (state.vertigemDixSummary && state.vertigemDixSummary.includes('POSITIVO')) add('H82', 'H81.1', 'VPPB');
    else add('N17', 'R42', 'Vertigem/Tontura');
  } else if (tab === 'demanda') {
    const q = state.checks.demanda.queixas;
    if (q.has('IVAS / Síndrome Gripal')) add('R74', 'J06.9', 'IVAS');
    if (q.has('ITU / Disúria')) add('U71', 'N39.0', 'ITU');
    if (q.has('Lombalgia / Dor Osteomuscular Aguda')) add('L03', 'M54.5', 'Lombalgia');
    if (q.has('GECA / Diarreia e Vômitos')) add('D73', 'A09', 'GECA');
    if (q.has('Suspeita de Dengue / Arbovirose')) add('A77', 'A90', 'Dengue');
  }
  return codes;
}

function renderSuggestedCodes(tab) {
  const box = document.getElementById(`soap-codes-${tab}`);
  if (!box) return;
  const codes = getSuggestedCodesForTab(tab);
  if (!codes.length) {
    box.innerHTML = '';
    return;
  }
  box.innerHTML = `<span class="text-[10px] font-bold text-slate-500 uppercase mr-1">CIAP/CID:</span>` + codes.map(c => `
    <button type="button" onclick="copyTextQuick('${c.ciap}', 'CIAP ${c.ciap} copiado!')" title="Clique para copiar CIAP-2 (${c.ciap})" class="px-1.5 py-0.5 rounded-md bg-emerald-50 hover:bg-[#0f5132] hover:text-white text-[#0f5132] border border-emerald-200 text-[10px] font-extrabold transition-colors">
      ${c.ciap}
    </button>
    <button type="button" onclick="copyTextQuick('${c.cid}', 'CID ${c.cid} copiado!')" title="Clique para copiar CID-10 (${c.cid}) — ${c.label}" class="px-1.5 py-0.5 rounded-md bg-slate-100 hover:bg-slate-700 hover:text-white text-slate-700 border border-slate-200 text-[10px] font-bold transition-colors mr-1">
      ${c.cid} (${c.label})
    </button>
  `).join('');
}

/* =====================================================================
   9. HISTÓRICO RÁPIDO DOS ÚLTIMOS 5 SOAPS DO TURNO (SESSIONSTORAGE)
   ===================================================================== */
const SOAP_HISTORY_KEY = 'hub_aps_soap_history_v1';

function getSoapHistory() {
  try {
    return JSON.parse(sessionStorage.getItem(SOAP_HISTORY_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function recordSoapHistoryFromTab(tab) {
  if (!tab || tab === 'inicio') return;
  const s = document.getElementById(`soap-${tab}-S`)?.value.trim() || '';
  const o = document.getElementById(`soap-${tab}-O`)?.value.trim() || '';
  const a = document.getElementById(`soap-${tab}-A`)?.value.trim() || '';
  const p = document.getElementById(`soap-${tab}-P`)?.value.trim() || '';
  if (!s && !o && !a && !p) return;

  const list = getSoapHistory();
  const sig = `${tab}|${s}|${o}|${a}|${p}`;
  if (list.length && list[0].sig === sig) return;

  const now = new Date();
  const hora = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const tabLabels = {
    demanda: 'Demanda', dm2: 'DM2', has: 'HAS', sm: 'Saúde Mental',
    renovacao: 'Renovação', fibro: 'Fibromialgia', puericultura: 'Puericultura',
    prenatal: 'Pré-Natal', vertigem: 'Vertigem'
  };
  list.unshift({ id: Date.now(), tab, label: tabLabels[tab] || tab, hora, s, o, a, p, sig });
  try {
    sessionStorage.setItem(SOAP_HISTORY_KEY, JSON.stringify(list.slice(0, 5)));
  } catch (e) {}
}

function openSoapHistoryModal() {
  const modal = document.getElementById('soap-history-modal');
  const container = document.getElementById('soap-history-list');
  if (!modal || !container) return;
  const list = getSoapHistory();
  if (!list.length) {
    container.innerHTML = `<div class="text-center py-8 text-xs text-slate-500">Nenhum SOAP registrado neste turno ainda.<br/>Os SOAPs são salvos automaticamente ao copiar o <strong>P</strong>, clicar em <strong>Copiar Tudo</strong> ou <strong>Limpar Aba</strong>.</div>`;
  } else {
    container.innerHTML = list.map((item, idx) => `
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-slate-800">${escapeHtml(item.label)} • ${escapeHtml(item.hora)}</span>
          <div class="flex flex-wrap gap-1">
            <button type="button" onclick="copyHistoryField(${idx}, 's')" class="px-2 py-0.5 rounded-md bg-white border border-slate-300 hover:bg-[#0f5132] hover:text-white text-[11px] font-bold">S</button>
            <button type="button" onclick="copyHistoryField(${idx}, 'o')" class="px-2 py-0.5 rounded-md bg-white border border-slate-300 hover:bg-[#0f5132] hover:text-white text-[11px] font-bold">O</button>
            <button type="button" onclick="copyHistoryField(${idx}, 'a')" class="px-2 py-0.5 rounded-md bg-white border border-slate-300 hover:bg-[#0f5132] hover:text-white text-[11px] font-bold">A</button>
            <button type="button" onclick="copyHistoryField(${idx}, 'p')" class="px-2 py-0.5 rounded-md bg-white border border-slate-300 hover:bg-[#0f5132] hover:text-white text-[11px] font-bold">P</button>
            <button type="button" onclick="copyHistoryField(${idx}, 'all')" class="px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 hover:bg-[#0f5132] hover:text-white text-[#0f5132] text-[11px] font-bold">Tudo</button>
          </div>
        </div>
        <p class="text-[11px] text-slate-600 line-clamp-2 uppercase"><strong>A:</strong> ${escapeHtml(item.a || '-')} | <strong>P:</strong> ${escapeHtml(item.p || '-')}</p>
      </div>
    `).join('');
  }
  modal.classList.remove('hidden');
}

function closeSoapHistoryModal() {
  const modal = document.getElementById('soap-history-modal');
  if (modal) modal.classList.add('hidden');
}

function copyHistoryField(idx, field) {
  const list = getSoapHistory();
  const item = list[idx];
  if (!item) return;
  const text = field === 'all'
    ? `S: ${item.s}\n\nO: ${item.o}\n\nA: ${item.a}\n\nP: ${item.p}`
    : (item[field] || '');
  if (!text) return;
  copyTextQuick(text, field === 'all' ? 'SOAP do histórico copiado!' : `${field.toUpperCase()} do histórico copiado!`);
}

function clearSoapHistory() {
  try { sessionStorage.removeItem(SOAP_HISTORY_KEY); } catch (e) {}
  openSoapHistoryModal();
  showToast('Histórico do turno limpo.');
}
