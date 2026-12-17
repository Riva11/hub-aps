/* =====================================================================
   ABA: HIPERTENSÃO ARTERIAL (HAS)
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.has = `
<!-- ================================================================= -->
<!-- ABA 3: HAS                                                        -->
<!-- ================================================================= -->
<section id="tab-has" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Hipertensão Arterial Sistêmica (HAS)</h2>
      <p class="text-xs text-slate-600">Aferições seriadas, estratificação de risco CV, ficha pressórica e SOAP.</p>
    </div>
    <button onclick="printDocument('pressao', false)" class="px-4 py-2 rounded-xl bg-[#005ca9] hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
      Imprimir Ficha de Controle Pressórico (A4)
    </button>
  </div>

  <!-- Modelos Rápidos de 1 Clique HAS -->
  <div class="bg-blue-50/70 rounded-2xl border border-blue-200 p-3.5 sm:p-4 shadow-xs space-y-2">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-extrabold text-[#005ca9] uppercase tracking-wide">Modelos Rápidos (1 clique)</span>
      <span class="text-[11px] text-blue-800/80 hidden sm:inline">Pré-preenche rotina e atualiza o SOAP</span>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" onclick="applyHASPreset('rotina')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-[#005ca9] hover:text-white text-[#005ca9] border border-blue-200 text-xs font-bold transition-colors">HAS Controlada (Rotina)</button>
      <button type="button" onclick="applyHASPreset('descompensada')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-[#005ca9] hover:text-white text-[#005ca9] border border-blue-200 text-xs font-bold transition-colors">HAS Descompensada (Ajuste)</button>
      <button type="button" onclick="applyHASPreset('anual')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-[#005ca9] hover:text-white text-[#005ca9] border border-blue-200 text-xs font-bold transition-colors">HAS + Rotina Anual</button>
    </div>
  </div>

  <!-- Checklists Clínicos HAS -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-[#005ca9] uppercase tracking-wide">Checklists Clínicos</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Adesão e Hábitos de Vida</p>
      <div id="has-chk-geral" class="flex flex-wrap gap-2"></div>
    </div>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Sintomas de Lesão de Órgão-Alvo (LOA)</p>
      <div id="has-chk-loa" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Aferições de PA e Dados Antropométricos -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-[#005ca9] uppercase tracking-wide">Aferições de Pressão Arterial e Exame Físico</h3>
      <span id="has-pa-badge" class="hidden text-xs font-bold px-3 py-1 rounded-full"></span>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA 1 — PAS</label>
        <input id="has-pas1" type="number" oninput="calcPAMedia()" placeholder="Ex: 140" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA 1 — PAD</label>
        <input id="has-pad1" type="number" oninput="calcPAMedia()" placeholder="Ex: 90" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA 2 — PAS</label>
        <input id="has-pas2" type="number" oninput="calcPAMedia()" placeholder="Ex: 136" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA 2 — PAD</label>
        <input id="has-pad2" type="number" oninput="calcPAMedia()" placeholder="Ex: 86" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA 3 — PAS</label>
        <input id="has-pas3" type="number" oninput="calcPAMedia()" placeholder="Ex: 134" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA 3 — PAD</label>
        <input id="has-pad3" type="number" oninput="calcPAMedia()" placeholder="Ex: 84" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">FC (bpm)</label>
        <input id="has-fc" type="number" placeholder="Ex: 72" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Peso (kg)</label>
        <input id="has-peso" type="number" step="0.1" oninput="calcIMC('has')" placeholder="Ex: 82" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Altura (cm ou m)</label>
        <input id="has-altura" type="number" step="0.01" oninput="calcIMC('has')" placeholder="Ex: 172 ou 1.72" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">IMC (auto)</label>
        <input id="has-imc" type="text" readonly placeholder="Automático" class="w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700" />
      </div>
    </div>

    <!-- Organizador Rápido de Exames Colados do PEC (100% local) -->
    <div class="rounded-2xl border border-blue-200 bg-blue-50/50 p-3.5 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-extrabold text-[#005ca9] uppercase tracking-wide">Colar Exames do PEC</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-[#005ca9] border border-blue-200">100% local • LGPD</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="pasteHASPecFromClipboard()" class="px-2.5 py-1 rounded-lg bg-[#005ca9] hover:bg-blue-800 text-white text-[11px] font-bold transition-colors">
            Colar do PEC
          </button>
          <button type="button" onclick="parseHASPecExams({ fillFields: true })" class="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-100 text-[#005ca9] border border-blue-300 text-[11px] font-bold transition-colors">
            Organizar
          </button>
          <button type="button" onclick="clearHASPecPaste()" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 text-[11px] font-semibold transition-colors">
            Limpar
          </button>
        </div>
      </div>
      <textarea id="has-pec-paste" rows="3" onpaste="scheduleHASPecParse()" placeholder="Cole aqui direto da tela Exames Avaliados do PEC (preenche CT/HDL no Risco CV e envia só as alterações ao Plano P)..." class="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-[#005ca9]"></textarea>
      <div id="has-lab-summary" class="hidden rounded-xl border border-slate-200 bg-white p-3 space-y-2.5"></div>
    </div>

    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Exames Complementares e Anotações Livres</label>
      <textarea id="has-notas" rows="2" placeholder="Ex: ECG sem sobrecarga, K+ 4.2, Cr 0.9, LDL 115..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]"></textarea>
    </div>
  </div>

  <!-- Medicações do SUS - HAS -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-[#005ca9] uppercase tracking-wide">Medicações em Uso / Prescrição (SUS)</h3>
    <div id="has-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Medicações (campo livre)</label>
      <input id="has-meds-outras" type="text" placeholder="Ex: Clortalidona 25mg..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#005ca9]" />
    </div>
    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-semibold text-slate-600 mb-2">Condutas Rápidas (Plano — P)</p>
      <div id="has-chk-condutas" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Calculadora de Risco Cardiovascular (Framingham 10 anos / SBC) -->
  <div class="bg-blue-50/70 rounded-2xl border border-blue-200 p-5 shadow-sm space-y-4">
    <div>
      <h3 class="text-sm font-extrabold text-[#005ca9] uppercase tracking-wide">Calculadora de Risco Cardiovascular (Framingham 10 anos / SBC)</h3>
      <p class="text-xs text-slate-600 mt-0.5">Estimativa de risco cardiovascular global em 10 anos com estratificação SBC e meta de LDL-c.</p>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Sexo</label>
        <select id="cv-sexo" onchange="calcRiscoCV()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="M">Masculino</option>
          <option value="F">Feminino</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Idade (30–79 anos)</label>
        <input id="cv-idade" type="number" min="30" max="79" oninput="calcRiscoCV()" placeholder="Ex: 58" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Colesterol Total (mg/dL)</label>
        <input id="cv-ct" type="number" oninput="calcRiscoCV()" placeholder="Ex: 210" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">HDL-c (mg/dL)</label>
        <input id="cv-hdl" type="number" oninput="calcRiscoCV()" placeholder="Ex: 45" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">PAS (mmHg)</label>
        <input id="cv-pas" type="number" oninput="calcRiscoCV()" placeholder="Ex: 142" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Em tratamento p/ HAS?</label>
        <select id="cv-trat" onchange="calcRiscoCV()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="sim">Sim</option>
          <option value="nao">Não</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Tabagismo</label>
        <select id="cv-fumo" onchange="calcRiscoCV()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="nao">Não</option>
          <option value="sim">Sim</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Diabetes</label>
        <select id="cv-dm" onchange="calcRiscoCV()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="nao">Não</option>
          <option value="sim">Sim</option>
        </select>
      </div>
    </div>

    <div class="flex flex-wrap gap-4 pt-1">
      <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
        <input id="cv-atero" type="checkbox" onchange="calcRiscoCV()" class="rounded w-4 h-4 text-[#005ca9]" />
        Doença aterosclerótica prévia (IAM / AVC / DAOP)
      </label>
      <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
        <input id="cv-drc" type="checkbox" onchange="calcRiscoCV()" class="rounded w-4 h-4 text-[#005ca9]" />
        DRC (TFG &lt; 60 mL/min)
      </label>
      <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
        <input id="cv-ldl190" type="checkbox" onchange="calcRiscoCV()" class="rounded w-4 h-4 text-[#005ca9]" />
        LDL-c ≥ 190 mg/dL
      </label>
    </div>

    <div id="cv-output" class="hidden bg-white rounded-xl border border-blue-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="space-y-1">
        <div class="text-sm font-extrabold text-slate-900">
          Risco em 10 anos: <span id="cv-pct" class="text-[#005ca9]">--</span> • Estratificação: <span id="cv-cat">--</span>
        </div>
        <div class="text-xs font-semibold text-slate-600">
          Meta sugerida de LDL-c (SBC): <strong id="cv-meta" class="text-slate-900">--</strong>
        </div>
      </div>
      <button onclick="sendCVToSOAP()" class="px-4 py-2 rounded-xl bg-[#005ca9] hover:bg-blue-800 text-white text-xs font-bold shrink-0">
        Enviar para Avaliação/Plano
      </button>
    </div>
  </div>

  <!-- Gerador de SOAP HAS -->
  <div id="soap-container-has"></div>
</section>
`;

// HAS: Média da PA e Risco CV
function calcPAMedia() {
  const pairs = [
    [parseFloat(document.getElementById('has-pas1').value), parseFloat(document.getElementById('has-pad1').value)],
    [parseFloat(document.getElementById('has-pas2').value), parseFloat(document.getElementById('has-pad2').value)],
    [parseFloat(document.getElementById('has-pas3').value), parseFloat(document.getElementById('has-pad3').value)]
  ].filter(([s, d]) => s > 0 && d > 0);

  const badge = document.getElementById('has-pa-badge');
  if (!pairs.length) {
    badge.classList.add('hidden');
    return null;
  }

  const pas = Math.round(pairs.reduce((acc, [s]) => acc + s, 0) / pairs.length);
  const pad = Math.round(pairs.reduce((acc, [, d]) => acc + d, 0) / pairs.length);

  let cls = 'Normal';
  let color = 'bg-emerald-100 text-emerald-800';
  if (pas >= 180 || pad >= 110) {
    cls = 'HAS Estágio 3';
    color = 'bg-red-100 text-red-800';
  } else if (pas >= 160 || pad >= 100) {
    cls = 'HAS Estágio 2';
    color = 'bg-orange-100 text-orange-800';
  } else if (pas >= 140 || pad >= 90) {
    cls = 'HAS Estágio 1';
    color = 'bg-amber-100 text-amber-800';
  } else if (pas >= 120 || pad >= 80) {
    cls = 'Pré-hipertensão';
    color = 'bg-blue-100 text-blue-800';
  }

  badge.textContent = `Média: ${pas}x${pad} mmHg — ${cls}`;
  badge.className = `text-xs font-bold px-3 py-1 rounded-full ${color}`;
  badge.classList.remove('hidden');
  return { pas, pad, cls };
}

function calcRiscoCV() {
  const sexo = document.getElementById('cv-sexo').value;
  const idade = parseFloat(document.getElementById('cv-idade').value);
  const ct = parseFloat(document.getElementById('cv-ct').value);
  const hdl = parseFloat(document.getElementById('cv-hdl').value);
  const pas = parseFloat(document.getElementById('cv-pas').value);
  const trat = document.getElementById('cv-trat').value === 'sim';
  const fumo = document.getElementById('cv-fumo').value === 'sim';
  const dm = document.getElementById('cv-dm').value === 'sim';
  const atero = document.getElementById('cv-atero').checked;
  const drc = document.getElementById('cv-drc').checked;
  const ldl190 = document.getElementById('cv-ldl190').checked;
  const out = document.getElementById('cv-output');

  if (!atero && !drc && !ldl190 && (!idade || !ct || !hdl || !pas)) {
    out.classList.add('hidden');
    state.cvEvalText = '';
    state.cvPlanText = '';
    return;
  }

  let pct = 0;
  if (idade >= 30 && idade <= 79 && ct > 0 && hdl > 0 && pas > 0) {
    const lnAge = Math.log(idade);
    const lnTC = Math.log(ct);
    const lnHDL = Math.log(hdl);
    const lnSBP = Math.log(pas);

    if (sexo === 'M') {
      const sum = 3.06117 * lnAge + 1.12370 * lnTC - 0.93263 * lnHDL
        + (trat ? 1.99881 : 1.93303) * lnSBP
        + (fumo ? 0.65451 : 0) + (dm ? 0.57367 : 0);
      pct = (1 - Math.pow(0.88936, Math.exp(sum - 23.9802))) * 100;
    } else {
      const sum = 2.32888 * lnAge + 1.20904 * lnTC - 0.70833 * lnHDL
        + (trat ? 2.82263 : 2.76157) * lnSBP
        + (fumo ? 0.52873 : 0) + (dm ? 0.69154 : 0);
      pct = (1 - Math.pow(0.95012, Math.exp(sum - 26.1931))) * 100;
    }
    pct = Math.max(1, Math.min(99, pct));
  }

  let cat = 'Baixo Risco';
  let meta = '< 130 mg/dL';

  if (atero) {
    cat = 'Muito Alto Risco';
    meta = '< 50 mg/dL';
  } else if (drc || ldl190 || (sexo === 'M' && pct > 20) || (sexo === 'F' && pct > 10)) {
    cat = 'Alto Risco';
    meta = '< 70 mg/dL';
  } else if (pct >= 5) {
    cat = 'Risco Intermediário';
    meta = '< 100 mg/dL';
  }

  const pctText = pct > 0 ? `${pct.toFixed(1)}%` : 'Estratificação direta';
  document.getElementById('cv-pct').textContent = pctText;
  document.getElementById('cv-cat').textContent = cat;
  document.getElementById('cv-meta').textContent = meta;
  out.classList.remove('hidden');

  state.cvEvalText = `RISCO CARDIOVASCULAR ${cat.toUpperCase()}${pct > 0 ? ` FRAMINGHAM ${pct.toFixed(1)}% EM 10 ANOS` : ''}`;
  state.cvPlanText = `META DE LDL-C ${meta.toUpperCase()} CONFORME ESTRATIFICACAO DE RISCO CARDIOVASCULAR`;
}

function sendCVToSOAP() {
  if (!state.cvEvalText) return;
  const addedA = appendUniqueToSOAPField('has', 'A', state.cvEvalText);
  const addedP = appendUniqueToSOAPField('has', 'P', state.cvPlanText);
  showToast((addedA || addedP)
    ? 'Risco CV enviado para Avaliação (A) e Plano (P)!'
    : 'Risco CV já está presente na Avaliação e no Plano.');
}

function applyHASPreset(key) {
  const p = HAS_PRESETS[key];
  if (!p) return;
  clearTab('has', false);

  applyChipsPreset('has-chk-geral', 'has', 'geral', p.geral || []);
  applyChipsPreset('has-chk-loa', 'has', 'loa', p.loa || []);
  applyChipsPreset('has-chk-condutas', 'has', 'condutas', p.condutas || []);

  (p.medIdxs || []).forEach(idx => {
    const chk = document.getElementById(`has-med-chk-${idx}`);
    if (chk) chk.checked = true;
    if (p.medDoses && p.medDoses[idx]) {
      const dEl = document.getElementById(`has-med-dose-${idx}`);
      if (dEl) dEl.value = p.medDoses[idx];
    }
  });
  if (p.notas) {
    const notasEl = document.getElementById('has-notas');
    if (notasEl) notasEl.value = p.notas;
  }

  syncAllMedRowStyles('has');
  onTabContentChanged('has');
  showToast('Modelo HAS aplicado!');
}

let hasPasteTimer = null;
function scheduleHASPecParse() {
  clearTimeout(hasPasteTimer);
  hasPasteTimer = setTimeout(() => {
    parseHASPecExams({ fillFields: true, silentIfEmpty: true });
  }, 60);
}

async function pasteHASPecFromClipboard() {
  const ta = document.getElementById('has-pec-paste');
  if (!ta) return;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
      const text = await navigator.clipboard.readText();
      if (!text || !text.trim()) {
        showToast('Área de transferência vazia. Copie os exames no PEC primeiro.');
        ta.focus();
        return;
      }
      ta.value = text;
      parseHASPecExams({ fillFields: true });
      return;
    }
  } catch (e) {
    // Fallback para Ctrl+V
  }
  ta.focus();
  showToast('Use Ctrl+V dentro da caixa para colar os exames do PEC.');
}

function getHASActiveLabAnalysis() {
  if (typeof evaluateDM2Labs !== 'function') return null;
  const labs = Object.assign({}, state.hasParsedLabs || {});
  if (!Object.keys(labs).length) return null;
  const evalRes = evaluateDM2Labs(labs, {});
  const disabled = state.hasDisabledAlerts || new Set();
  const activeAltered = evalRes.altered.filter(item => !disabled.has(item.key));
  return { ...evalRes, activeAltered };
}

function renderHASLabSummary(analysis) {
  const box = document.getElementById('has-lab-summary');
  if (!box) return;
  if (!analysis || !analysis.allEvaluated.length) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }

  const prevIncludeO = !!document.getElementById('has-soap-include-labs-o')?.checked;
  const disabled = state.hasDisabledAlerts || new Set();
  const totalCount = analysis.allEvaluated.length;
  const altCount = analysis.altered.length;
  const activeCount = analysis.activeAltered.length;

  const altHtml = altCount > 0 ? `
    <div class="space-y-1.5">
      <div class="flex flex-wrap items-center justify-between gap-1">
        <span class="text-[11px] font-extrabold text-red-700 uppercase">Alterações para o Plano P (${activeCount}/${altCount} ativas)</span>
        <span class="text-[10px] text-slate-500">Clique no chip para incluir/retirar do SOAP</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${analysis.altered.map(item => {
          const isOff = disabled.has(item.key);
          const tone = isOff
            ? 'bg-slate-100 text-slate-400 border-slate-200 line-through'
            : (item.severity === 'critical'
              ? 'bg-red-100 text-red-900 border-red-300'
              : item.severity === 'high'
                ? 'bg-rose-50 text-rose-800 border-rose-300'
                : 'bg-amber-50 text-amber-900 border-amber-300');
          return `<button type="button" onclick="toggleHASLabAlert('${item.key}')" title="${escapeHtml(item.planAction)}" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${tone}">
            ${isOff ? '○' : '●'} ${escapeHtml(item.label)}: ${escapeHtml(item.valueText)} — ${escapeHtml(item.shortReason)}
          </button>`;
        }).join('')}
      </div>
    </div>
  ` : `<div class="text-xs font-bold text-[#005ca9] bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1.5">✓ Todos os exames identificados estão dentro das metas esperadas.</div>`;

  const normHtml = analysis.normal.length > 0 ? `
    <div>
      <span class="text-[10px] font-bold text-slate-500 uppercase block mb-1">Dentro da meta / normais (${analysis.normal.length})</span>
      <div class="flex flex-wrap gap-1">
        ${analysis.normal.map(item => `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold">✓ ${escapeHtml(item.label)}: ${escapeHtml(item.valueText)}</span>`).join('')}
      </div>
    </div>
  ` : '';

  box.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
      <span class="text-xs font-extrabold text-slate-800">${totalCount} exame(s) organizado(s) do PEC</span>
      <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 cursor-pointer select-none">
        <input id="has-soap-include-labs-o" type="checkbox" ${prevIncludeO ? 'checked' : ''} onchange="onTabContentChanged('has')" class="rounded border-slate-300 text-[#005ca9] focus:ring-[#005ca9]" />
        Incluir resultados brutos no O
      </label>
    </div>
    ${altHtml}
    ${normHtml}
  `;
  box.classList.remove('hidden');
}

function toggleHASLabAlert(key) {
  if (!state.hasDisabledAlerts) state.hasDisabledAlerts = new Set();
  if (state.hasDisabledAlerts.has(key)) state.hasDisabledAlerts.delete(key);
  else state.hasDisabledAlerts.add(key);
  renderHASLabSummary(getHASActiveLabAnalysis());
  onTabContentChanged('has');
}

function parseHASPecExams(opts = {}) {
  const { fillFields = true, silentIfEmpty = false } = opts;
  const ta = document.getElementById('has-pec-paste');
  if (!ta || typeof parsePecLabText !== 'function') return;
  const raw = ta.value.trim();
  if (!raw) {
    state.hasParsedLabs = {};
    renderHASLabSummary(null);
    if (!silentIfEmpty) showToast('Cole o texto dos exames do PEC antes de organizar.');
    return;
  }

  const parsed = parsePecLabText(raw);
  const labs = parsed.labs || {};
  state.hasParsedLabs = labs;
  if (state.hasDisabledAlerts) state.hasDisabledAlerts.clear();

  if (fillFields) {
    let cvChanged = false;
    if (labs.ct) {
      const ctEl = document.getElementById('cv-ct');
      if (ctEl) { ctEl.value = Math.round(labs.ct.value); cvChanged = true; }
    }
    if (labs.hdl) {
      const hdlEl = document.getElementById('cv-hdl');
      if (hdlEl) { hdlEl.value = Math.round(labs.hdl.value); cvChanged = true; }
    }
    if (cvChanged && typeof calcRiscoCV === 'function') calcRiscoCV();
  }

  const analysis = getHASActiveLabAnalysis();
  renderHASLabSummary(analysis);
  onTabContentChanged('has');

  const count = analysis ? analysis.allEvaluated.length : 0;
  const altCount = analysis ? analysis.altered.length : 0;
  if (count > 0) {
    showToast(`${count} exame(s) organizado(s) na aba HAS (${altCount} alteração(ões) no Plano P).`);
  } else {
    showToast('Nenhum exame reconhecido no texto colado.');
  }
}

function clearHASPecPaste() {
  const ta = document.getElementById('has-pec-paste');
  if (ta) ta.value = '';
  state.hasParsedLabs = {};
  if (state.hasDisabledAlerts) state.hasDisabledAlerts.clear();
  renderHASLabSummary(null);
  onTabContentChanged('has');
}
