/* =====================================================================
   ABA: PUERICULTURA
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.puericultura = `
<!-- ================================================================= -->
<!-- ABA 7: PUERICULTURA                                               -->
<!-- ================================================================= -->
<section id="tab-puericultura" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Puericultura (Acompanhamento Infantil na APS)</h2>
      <p class="text-xs text-slate-600">Consultas programadas (1 a 24 meses), marcos, alimentação, vacinas SUS, suplementação e PDFs A4.</p>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <button onclick="printDocument('guia_puericultura', false)" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Imprimir / Salvar PDF — Guia de Consulta (<span id="btn-pueri-age-lbl">6 meses</span>)
      </button>
      <button onclick="printDocument('guia_ia', false)" class="px-3.5 py-2 rounded-xl bg-[#0f5132] hover:bg-[#146c43] text-white text-xs font-bold flex items-center gap-1.5">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Imprimir / Salvar PDF — Guia de Introdução Alimentar (A4)
      </button>
    </div>
  </div>

  <!-- Seletor de Idade e Antropometria -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-teal-700 uppercase tracking-wide">Idade da Criança e Antropometria</h3>
      <span id="pueri-paracetamol-badge" class="hidden text-xs font-bold px-3 py-1 rounded-full bg-teal-100 text-teal-800"></span>
    </div>

    <!-- Botões rápidos das 8 consultas-chave do MS -->
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Consultas-chave do Ministério da Saúde</p>
      <div id="pueri-age-buttons" class="flex flex-wrap gap-2"></div>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Idade (meses, 0–36)</label>
        <input id="pueri-idade-input" type="number" min="0" max="36" value="6" oninput="onPueriAgeInput()" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-teal-800 outline-none focus:ring-2 focus:ring-teal-600" />
      </div>
      <div class="col-span-2 sm:col-span-1">
        <label class="block text-xs font-semibold text-slate-600 mb-1">Nome da Criança (p/ PDF)</label>
        <input id="pueri-nome" type="text" placeholder="Ex: Lucas Silva" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Peso (kg)</label>
        <input id="pueri-peso" type="number" step="0.01" oninput="calcPueriPeso()" placeholder="Ex: 7.8" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Estatura / Comp. (cm)</label>
        <input id="pueri-estatura" type="number" step="0.1" placeholder="Ex: 67.5" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Perím. Cefálico (cm)</label>
        <input id="pueri-pc" type="number" step="0.1" placeholder="Ex: 43.0" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600" />
      </div>
    </div>
  </div>

  <!-- Painel Dinâmico da Consulta por Idade -->
  <div class="bg-teal-50/70 rounded-2xl border border-teal-200 p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 id="pueri-panel-title" class="text-base font-extrabold text-teal-900">Consulta de 6 meses</h3>
        <p class="text-xs text-teal-800/80">Clique nos marcos do desenvolvimento abaixo para marcar como atingido ou alerta de atraso no SOAP.</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span id="pueri-ferro-badge" class="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">Ferro PNSF: 1º Ciclo Ativo (6–9m)</span>
        <span id="pueri-marco-tag" class="text-xs font-bold px-3 py-1 rounded-full bg-teal-700 text-white">Marco: 6 meses</span>
      </div>
    </div>

    <!-- Marcos do Desenvolvimento (clicáveis) -->
    <div class="bg-white rounded-xl border border-teal-200 p-4 space-y-2.5">
      <h4 class="text-xs font-extrabold text-teal-800 uppercase tracking-wide">Marcos do Desenvolvimento Esperados</h4>
      <div id="pueri-marcos-list" class="grid grid-cols-1 md:grid-cols-2 gap-2"></div>
    </div>

    <!-- Grid de 4 Cards Informativos da Idade -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div class="bg-white rounded-xl border border-teal-200 p-4">
        <h4 class="text-xs font-extrabold text-teal-800 uppercase tracking-wide mb-1.5">Orientação Alimentar</h4>
        <p id="pueri-info-alim" class="text-xs text-slate-700 leading-relaxed"></p>
      </div>
      <div class="bg-white rounded-xl border border-teal-200 p-4">
        <h4 class="text-xs font-extrabold text-teal-800 uppercase tracking-wide mb-1.5">Calendário Vacinal SUS (PNI)</h4>
        <p id="pueri-info-vac" class="text-xs text-slate-700 leading-relaxed"></p>
      </div>
      <div class="bg-white rounded-xl border border-teal-200 p-4">
        <h4 class="text-xs font-extrabold text-teal-800 uppercase tracking-wide mb-1.5">Suplementação Profilática (SUS/PNSF e SBP)</h4>
        <p id="pueri-info-supl" class="text-xs text-slate-700 leading-relaxed"></p>
      </div>
      <div class="bg-white rounded-xl border border-teal-200 p-4">
        <h4 class="text-xs font-extrabold text-teal-800 uppercase tracking-wide mb-1.5">Prevenção de Acidentes e Sinais de Alerta</h4>
        <p id="pueri-info-prev" class="text-xs text-slate-700 leading-relaxed"></p>
      </div>
    </div>
  </div>

  <!-- Checklists da Consulta de Puericultura -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-teal-700 uppercase tracking-wide">Checklists da Consulta de Puericultura</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Avaliação Geral</p>
      <div id="pueri-chk-geral" class="flex flex-wrap gap-2"></div>
    </div>
    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-semibold text-slate-600 mb-2">Conduta do Ferro Profilático (Novo Esquema PNSF: 6–9m e 12–15m)</p>
      <div id="pueri-chk-ferro" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Prescrição Rápida de Puericultura -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-teal-700 uppercase tracking-wide">Prescrição Rápida de Puericultura</h3>
    <div id="pueri-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Prescrições / Orientações (campo livre)</label>
      <input id="pueri-meds-outras" type="text" placeholder="Ex: Dipirona gotas, fórmula infantil, encaminhamento..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600" />
    </div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Anotações Clínicas Livres</label>
      <textarea id="pueri-notas" rows="2" placeholder="Achados do exame físico, curvas de crescimento (Z-score), dúvidas dos pais..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600"></textarea>
    </div>
  </div>

  <!-- Gerador de SOAP Puericultura -->
  <div id="soap-container-puericultura"></div>
</section>
`;

// Puericultura: Idades, Marcos, Ferro PNSF e Paracetamol
function getClosestPueriKey(ageMonths) {
  let closest = PUERI_AGES[0];
  let minDiff = Math.abs(ageMonths - closest);
  for (const a of PUERI_AGES) {
    const diff = Math.abs(ageMonths - a);
    if (diff < minDiff) {
      minDiff = diff;
      closest = a;
    }
  }
  return closest;
}

function renderPueriAgeButtons() {
  const cont = document.getElementById('pueri-age-buttons');
  if (!cont) return;
  cont.innerHTML = '';
  PUERI_AGES.forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `pueri-age-btn-${m}`;
    btn.onclick = () => selectPueriAge(m, true);
    btn.className = `px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${state.pueriAgeKey === m ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-teal-50'}`;
    btn.textContent = m === 1 ? '1 mês' : `${m} meses`;
    cont.appendChild(btn);
  });
}

function selectPueriAge(ageMonths, updateInput = true) {
  const exact = Math.max(0, Math.min(36, parseInt(ageMonths, 10) || 0));
  const key = getClosestPueriKey(exact);
  state.pueriAgeExact = exact;
  state.pueriAgeKey = key;
  state.pueriMarcosStatus = {};

  if (updateInput) {
    const inp = document.getElementById('pueri-idade-input');
    if (inp) inp.value = exact;
  }

  renderPueriAgeButtons();

  const data = PUERI_DATA[key];
  const lbl = exact === 1 ? '1 mês' : `${exact} meses`;
  document.getElementById('btn-pueri-age-lbl').textContent = key === 1 ? '1 mês' : `${key} meses`;
  document.getElementById('pueri-panel-title').textContent = exact === key ? data.title : `Idade: ${lbl} (Referência: ${data.title})`;
  document.getElementById('pueri-marco-tag').textContent = `Marco: ${key === 1 ? '1 mês' : key + ' meses'}`;

  document.getElementById('pueri-info-alim').textContent = data.alim;
  document.getElementById('pueri-info-vac').textContent = data.vac;
  document.getElementById('pueri-info-supl').textContent = data.supl;
  document.getElementById('pueri-info-prev').textContent = data.prev;

  // Badge Ferro PNSF (6-9m e 12-15m)
  const ferroBadge = document.getElementById('pueri-ferro-badge');
  if (exact < 6) {
    ferroBadge.textContent = 'Ferro PNSF: Inicia aos 6m (se termo)';
    ferroBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-200 text-slate-700';
  } else if (exact >= 6 && exact < 9) {
    ferroBadge.textContent = 'Ferro PNSF: 1º Ciclo Ativo (6–9m)';
    ferroBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
  } else if (exact >= 9 && exact < 12) {
    ferroBadge.textContent = 'Ferro PNSF: Pausa Programada (9–12m)';
    ferroBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800';
  } else if (exact >= 12 && exact < 15) {
    ferroBadge.textContent = 'Ferro PNSF: 2º Ciclo Ativo (12–15m)';
    ferroBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
  } else {
    ferroBadge.textContent = 'Ferro PNSF: Ciclos Concluídos (>15m)';
    ferroBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-200 text-slate-700';
  }

  // Render Marcos clicáveis
  const mList = document.getElementById('pueri-marcos-list');
  mList.innerHTML = '';
  data.marcos.forEach(marco => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50';
    const span = document.createElement('span');
    span.className = 'text-xs font-medium text-slate-800';
    span.textContent = marco;
    const btns = document.createElement('div');
    btns.className = 'flex items-center gap-1 shrink-0';

    const bOk = document.createElement('button');
    bOk.type = 'button';
    bOk.textContent = 'OK';
    bOk.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';

    const bAlt = document.createElement('button');
    bAlt.type = 'button';
    bAlt.textContent = 'Alerta';
    bAlt.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';

    bOk.onclick = () => {
      if (state.pueriMarcosStatus[marco] === 'ok') {
        delete state.pueriMarcosStatus[marco];
        bOk.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';
      } else {
        state.pueriMarcosStatus[marco] = 'ok';
        bOk.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-teal-600 bg-teal-600 text-white';
        bAlt.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';
      }
    };

    bAlt.onclick = () => {
      if (state.pueriMarcosStatus[marco] === 'alerta') {
        delete state.pueriMarcosStatus[marco];
        bAlt.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';
      } else {
        state.pueriMarcosStatus[marco] = 'alerta';
        bAlt.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-red-600 bg-red-600 text-white';
        bOk.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';
      }
    };

    btns.appendChild(bOk);
    btns.appendChild(bAlt);
    row.appendChild(span);
    row.appendChild(btns);
    mList.appendChild(row);
  });
}

function onPueriAgeInput() {
  const val = document.getElementById('pueri-idade-input').value;
  selectPueriAge(val, false);
}

function calcPueriPeso() {
  const peso = parseFloat(document.getElementById('pueri-peso').value);
  const badge = document.getElementById('pueri-paracetamol-badge');
  if (!peso || peso <= 0) {
    badge.classList.add('hidden');
    return;
  }
  const gotas = Math.min(35, Math.round(peso));
  badge.textContent = `Paracetamol 200mg/mL: ~${gotas} gotas (1 gt/kg até 6/6h)`;
  badge.classList.remove('hidden');
}
