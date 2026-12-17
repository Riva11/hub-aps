/* =====================================================================
   ABA: DIABETES MELLITUS TIPO 2 (DM2)
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.dm2 = `
<!-- ================================================================= -->
<!-- ABA 2: DM2                                                        -->
<!-- ================================================================= -->
<section id="tab-dm2" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Diabetes Mellitus Tipo 2 (DM2)</h2>
      <p class="text-xs text-slate-600">Acompanhamento longitudinal, transição de insulina e geração de SOAP.</p>
    </div>
    <button onclick="printDocument('glicemia', false)" class="px-4 py-2 rounded-xl bg-[#0f5132] hover:bg-[#146c43] text-white text-xs font-bold flex items-center gap-2">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
      Imprimir Tabela de Controle Glicêmico (A4)
    </button>
  </div>

  <!-- Checklists Clínicos DM2 -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-[#0f5132] uppercase tracking-wide">Checklists Clínicos</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Anamnese, Adesão e Sintomas</p>
      <div id="dm2-chk-geral" class="flex flex-wrap gap-2"></div>
    </div>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Rastreio Anual de Complicações</p>
      <div id="dm2-chk-rastreio" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Exames, Dados Clínicos e Exame dos Pés -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-[#0f5132] uppercase tracking-wide">Dados Clínicos, Exames e Exame dos Pés</h3>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Glicemia Jejum (mg/dL)</label>
        <input id="dm2-gj" type="text" placeholder="Ex: 118" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">HbA1c (%)</label>
        <input id="dm2-hba1c" type="text" placeholder="Ex: 7.4" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Creatinina / TFG</label>
        <input id="dm2-cr" type="text" placeholder="Ex: 0.9 / >90" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">RAC (Albuminúria)</label>
        <input id="dm2-rac" type="text" placeholder="Ex: <30 mg/g" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Peso (kg)</label>
        <input id="dm2-peso" type="number" step="0.1" oninput="calcIMC('dm2')" placeholder="Ex: 78.5" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Altura (cm ou m)</label>
        <input id="dm2-altura" type="number" step="0.01" oninput="calcIMC('dm2')" placeholder="Ex: 170 ou 1.70" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">IMC (auto)</label>
        <input id="dm2-imc" type="text" readonly placeholder="Automático" class="w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA (mmHg)</label>
        <input id="dm2-pa" type="text" placeholder="Ex: 130x80" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
    </div>

    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Exame dos Pés</p>
      <div id="dm2-chk-pes" class="flex flex-wrap gap-2"></div>
    </div>

    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Anotações Clínicas Livres</label>
      <textarea id="dm2-notas" rows="2" placeholder="Outras queixas, achados de exame físico ou orientações específicas..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]"></textarea>
    </div>
  </div>

  <!-- Medicações do SUS - DM2 -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-[#0f5132] uppercase tracking-wide">Medicações em Uso / Prescrição (SUS)</h3>
    <div id="dm2-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Medicações (campo livre)</label>
      <input id="dm2-meds-outras" type="text" placeholder="Ex: Empagliflozina 10mg 1x/dia..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
    </div>
  </div>

  <!-- Calculadora de Transição NPH -> Glargina -->
  <div class="bg-emerald-50/70 rounded-2xl border border-emerald-200 p-5 shadow-sm space-y-4">
    <div>
      <h3 class="text-sm font-extrabold text-[#0f5132] uppercase tracking-wide">Calculadora de Transição: Insulina NPH → Glargina</h3>
      <p class="text-xs text-slate-600 mt-0.5">Regra: NPH 1x/dia sem risco de hipoglicemia mantém 100% (1:1). NPH ≥ 2x/dia ou presença de risco de hipoglicemia reduz 20% (80% da dose diária total).</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">NPH Manhã (UI)</label>
        <input id="nph-manha" type="number" min="0" oninput="calcGlargina()" placeholder="0" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">NPH Almoço / Tarde (UI)</label>
        <input id="nph-tarde" type="number" min="0" oninput="calcGlargina()" placeholder="0" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">NPH Noite / Deitar (UI)</label>
        <input id="nph-noite" type="number" min="0" oninput="calcGlargina()" placeholder="0" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Esquema Atual NPH</label>
        <select id="nph-esquema" onchange="calcGlargina()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]">
          <option value="1x">1x ao dia</option>
          <option value="2x" selected>2 ou mais vezes ao dia</option>
        </select>
      </div>
    </div>

    <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
      <input id="nph-risco-hipo" type="checkbox" onchange="calcGlargina()" class="rounded text-[#0f5132] w-4 h-4" />
      Risco aumentado de hipoglicemia (idoso, DRC, hipoglicemias recentes ou HbA1c próxima da meta)
    </label>

    <div id="glargina-output" class="hidden bg-white rounded-xl border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="space-y-1">
        <div class="text-xs font-semibold text-slate-600">
          Dose Diária Total NPH: <strong id="glargina-dtd" class="text-slate-900">0 UI</strong> • Fator aplicado: <strong id="glargina-fator" class="text-[#0f5132]">80%</strong>
        </div>
        <div class="text-lg font-extrabold text-[#0f5132]">
          Dose Inicial Sugerida de Glargina: <span id="glargina-dose">0</span> UI SC 1x/dia
        </div>
        <p id="glargina-resumo" class="text-xs text-slate-600"></p>
      </div>
      <button onclick="sendGlarginaToPlan()" class="px-4 py-2 rounded-xl bg-[#0f5132] hover:bg-[#146c43] text-white text-xs font-bold shrink-0">
        Enviar para Plano (P)
      </button>
    </div>
  </div>

  <!-- Gerador de SOAP DM2 -->
  <div id="soap-container-dm2"></div>
</section>
`;

// DM2: Transição NPH -> Glargina
function calcGlargina() {
  const m = parseFloat(document.getElementById('nph-manha').value) || 0;
  const t = parseFloat(document.getElementById('nph-tarde').value) || 0;
  const n = parseFloat(document.getElementById('nph-noite').value) || 0;
  const esquema = document.getElementById('nph-esquema').value;
  const riscoHipo = document.getElementById('nph-risco-hipo').checked;
  const dtd = m + t + n;
  const out = document.getElementById('glargina-output');

  if (dtd <= 0) {
    out.classList.add('hidden');
    state.glarginaPlanText = '';
    return;
  }

  const manter100 = (esquema === '1x' && !riscoHipo);
  const fator = manter100 ? 1.0 : 0.8;
  const doseGlargina = Math.round(dtd * fator);

  document.getElementById('glargina-dtd').textContent = `${dtd} UI`;
  document.getElementById('glargina-fator').textContent = manter100 ? '100% (1:1)' : '80% (redução de 20%)';
  document.getElementById('glargina-dose').textContent = doseGlargina;
  document.getElementById('glargina-resumo').textContent = manter100
    ? `Transição 1:1 de NPH ${dtd} UI/dia para Glargina ${doseGlargina} UI SC 1x/dia, mantendo monitorização de HGT.`
    : `Transição com redução de 20% de NPH ${dtd} UI/dia para Glargina ${doseGlargina} UI SC 1x/dia, com titulação conforme glicemia de jejum.`;

  state.glarginaPlanText = `INICIAR TRANSICAO DE INSULINA NPH ${dtd} UI/DIA PARA INSULINA GLARGINA ${doseGlargina} UI SC 1X/DIA COM MONITORIZACAO DE GLICEMIA DE JEJUM PARA TITULACAO`;
  out.classList.remove('hidden');
}

function sendGlarginaToPlan() {
  if (!state.glarginaPlanText) return;
  const pField = document.getElementById('soap-dm2-P');
  const current = pField.value.trim();
  pField.value = current ? `${current}. ${state.glarginaPlanText}` : state.glarginaPlanText;
  showToast('Conduta de Glargina enviada para o Plano (P)!');
}
