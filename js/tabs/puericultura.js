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
      <button type="button" onclick="applyPueriNormalPreset()" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5">
        Consulta Padrão Adequada
      </button>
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
      <div class="flex flex-wrap items-center gap-2">
        <span id="pueri-paracetamol-badge" class="hidden text-xs font-bold px-3 py-1 rounded-full bg-teal-100 text-teal-800"></span>
        <button type="button" onclick="openCalcModal('ped', 'puericultura')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-800 border border-teal-200 text-xs font-bold transition-colors">
          Calc. Doses SUS
        </button>
      </div>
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

    <!-- Teste do Pezinho (exibido automaticamente nas consultas de 0, 1 e 2 meses) -->
    <div id="pueri-pezinho-box" class="hidden bg-amber-50 rounded-xl border border-amber-200 p-3.5 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h4 class="text-xs font-extrabold text-amber-900 uppercase tracking-wide">Triagem Neonatal — Teste do Pezinho (1 e 2 meses)</h4>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">Conferência obrigatória</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Situação do Teste do Pezinho</label>
          <select id="pueri-pezinho" onchange="onTabContentChanged('puericultura')" class="w-full rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500">
            <option value="">Selecionar status...</option>
            <option value="ANALISADO SEM ALTERACOES">Analisado — Sem alterações</option>
            <option value="ANALISADO COM ALTERACOES">Analisado — Com alterações (encaminhar/investigar)</option>
            <option value="COLETADO AGUARDANDO RESULTADO">Coletado — Aguardando resultado</option>
            <option value="PENDENTE DE COLETA">Pendente de coleta (orientar coleta imediata)</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Observação / Data (opcional)</label>
          <input id="pueri-pezinho-obs" type="text" oninput="onTabContentChanged('puericultura')" placeholder="Ex: Coletado no 5º dia, normal" class="w-full rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-amber-500" />
        </div>
      </div>
    </div>

    <!-- M-CHAT-R (exibido automaticamente a partir de 16 meses) -->
    <div id="pueri-mchat-box" class="hidden bg-indigo-50 rounded-xl border border-indigo-200 p-3.5 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h4 class="text-xs font-extrabold text-indigo-900 uppercase tracking-wide">Triagem de TEA — M-CHAT-R (a partir de 16 meses)</h4>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200">16 a 30 meses (MS/SBP)</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Situação do M-CHAT-R</label>
          <select id="pueri-mchat" onchange="onTabContentChanged('puericultura')" class="w-full rounded-xl border border-indigo-300 bg-white px-3 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="">Selecionar status...</option>
            <option value="REALIZADO - BAIXO RISCO (0-2)">Realizado — Baixo risco (0 a 2)</option>
            <option value="REALIZADO - RISCO MODERADO (3-7)">Realizado — Risco moderado (3 a 7)</option>
            <option value="REALIZADO - ALTO RISCO (8-20)">Realizado — Alto risco (8 a 20)</option>
            <option value="PENDENTE DE REALIZACAO">Pendente de realização</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Pontuação / Observação (opcional)</label>
          <input id="pueri-mchat-obs" type="text" oninput="onTabContentChanged('puericultura')" placeholder="Ex: 1 ponto, sem sinais de alerta" class="w-full rounded-xl border border-indigo-300 bg-white px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
      </div>
    </div>

    <!-- Marcos do Desenvolvimento (clicáveis) -->
    <div class="bg-white rounded-xl border border-teal-200 p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h4 class="text-xs font-extrabold text-teal-800 uppercase tracking-wide">Marcos do Desenvolvimento Esperados</h4>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="markAllPueriMarcos('ok')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-800 border border-teal-200 text-[11px] font-bold transition-colors">Marcar todos OK</button>
          <button type="button" onclick="clearPueriMarcos()" class="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-200 text-slate-700 border border-slate-200 text-[11px] font-semibold transition-colors">Limpar</button>
        </div>
      </div>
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
    btn.onclick = () => {
      selectPueriAge(m, true);
      if (typeof onTabContentChanged === 'function') onTabContentChanged('puericultura');
    };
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

  // Mostrar Teste do Pezinho apenas nas consultas iniciais (0, 1 e 2 meses)
  const pezinhoBox = document.getElementById('pueri-pezinho-box');
  if (pezinhoBox) {
    pezinhoBox.classList.toggle('hidden', exact > 2);
  }

  // Mostrar M-CHAT-R a partir de 16 meses
  const mchatBox = document.getElementById('pueri-mchat-box');
  if (mchatBox) {
    mchatBox.classList.toggle('hidden', exact < 16);
  }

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
    row.dataset.marco = marco;
    row.className = 'flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50';
    const span = document.createElement('span');
    span.className = 'text-xs font-medium text-slate-800';
    span.textContent = marco;
    const btns = document.createElement('div');
    btns.className = 'flex items-center gap-1 shrink-0';

    const bOk = document.createElement('button');
    bOk.type = 'button';
    bOk.dataset.role = 'ok';
    bOk.textContent = 'OK';
    bOk.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';

    const bAlt = document.createElement('button');
    bAlt.type = 'button';
    bAlt.dataset.role = 'alerta';
    bAlt.textContent = 'Alerta';
    bAlt.className = 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';

    bOk.onclick = () => {
      if (state.pueriMarcosStatus[marco] === 'ok') {
        delete state.pueriMarcosStatus[marco];
      } else {
        state.pueriMarcosStatus[marco] = 'ok';
      }
      syncPueriMarcosUI();
      if (typeof onTabContentChanged === 'function') onTabContentChanged('puericultura');
    };

    bAlt.onclick = () => {
      if (state.pueriMarcosStatus[marco] === 'alerta') {
        delete state.pueriMarcosStatus[marco];
      } else {
        state.pueriMarcosStatus[marco] = 'alerta';
      }
      syncPueriMarcosUI();
      if (typeof onTabContentChanged === 'function') onTabContentChanged('puericultura');
    };

    btns.appendChild(bOk);
    btns.appendChild(bAlt);
    row.appendChild(span);
    row.appendChild(btns);
    mList.appendChild(row);
  });
}

function syncPueriMarcosUI() {
  const mList = document.getElementById('pueri-marcos-list');
  if (!mList) return;
  mList.querySelectorAll('[data-marco]').forEach(row => {
    const marco = row.dataset.marco;
    const status = state.pueriMarcosStatus[marco];
    const bOk = row.querySelector('[data-role="ok"]');
    const bAlt = row.querySelector('[data-role="alerta"]');
    if (bOk) {
      bOk.className = status === 'ok'
        ? 'px-2 py-1 rounded-lg text-[11px] font-bold border border-teal-600 bg-teal-600 text-white'
        : 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';
    }
    if (bAlt) {
      bAlt.className = status === 'alerta'
        ? 'px-2 py-1 rounded-lg text-[11px] font-bold border border-red-600 bg-red-600 text-white'
        : 'px-2 py-1 rounded-lg text-[11px] font-bold border border-slate-300 bg-white text-slate-700';
    }
  });
}

function markAllPueriMarcos(status = 'ok', showFeedback = true) {
  const data = PUERI_DATA[state.pueriAgeKey];
  if (!data || !Array.isArray(data.marcos)) return;
  data.marcos.forEach(m => {
    state.pueriMarcosStatus[m] = status;
  });
  syncPueriMarcosUI();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('puericultura');
  if (showFeedback) showToast('Todos os marcos da idade marcados como OK!');
}

function clearPueriMarcos() {
  state.pueriMarcosStatus = {};
  syncPueriMarcosUI();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('puericultura');
  showToast('Marcos limpos.');
}

function applyPueriNormalPreset() {
  markAllPueriMarcos('ok', false);
  const age = state.pueriAgeExact;
  const geralItems = [
    age < 6 ? 'Aleitamento materno exclusivo (AME)' : 'Aleitamento materno complementado',
    'Diurese e evacuações preservadas',
    'Sono adequado para a idade',
    'Caderneta da Criança conferida e atualizada',
    'Vacinação em dia (PNI/SUS)',
    'Desenvolvimento neuropsicomotor adequado para a idade',
    'Crescimento ponderoestatural adequado nas curvas'
  ];
  if (age >= 6 && age <= 12) {
    geralItems.push('Introdução alimentar em curso adequada');
  }
  applyChipsPreset('pueri-chk-geral', 'puericultura', 'geral', geralItems);

  const ferroItems = [];
  if (age >= 6 && age < 9) ferroItems.push('PNSF: Iniciado 1º ciclo de Sulfato Ferroso (6 a 9 meses — 12 gotas VO 1x/dia)');
  else if (age >= 9 && age < 12) ferroItems.push('PNSF: Em pausa programada de Sulfato Ferroso (9 a 12 meses)');
  else if (age >= 12 && age < 15) ferroItems.push('PNSF: Iniciado 2º ciclo de Sulfato Ferroso (12 a 15 meses — 12 gotas VO 1x/dia)');
  else if (age >= 15) ferroItems.push('PNSF: Ciclos de ferro profilático concluídos');
  if (ferroItems.length) applyChipsPreset('pueri-chk-ferro', 'puericultura', 'ferro', ferroItems);

  if (age <= 24) {
    const vitDChk = document.getElementById('puericultura-med-chk-0');
    const vitDDose = document.getElementById('puericultura-med-dose-0');
    if (vitDChk) vitDChk.checked = true;
    if (vitDDose && age >= 12) vitDDose.value = '3 gotas VO 1x/dia (600 UI)';
  }
  if ((age >= 6 && age < 9) || (age >= 12 && age < 15)) {
    const ferroChk = document.getElementById('puericultura-med-chk-1');
    if (ferroChk) ferroChk.checked = true;
  }

  syncAllMedRowStyles('puericultura');
  onTabContentChanged('puericultura');
  showToast('Consulta padrão adequada marcada!');
}

function onPueriAgeInput() {
  const val = document.getElementById('pueri-idade-input').value;
  selectPueriAge(val, false);
  if (typeof onTabContentChanged === 'function') onTabContentChanged('puericultura');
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
