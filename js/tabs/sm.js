/* =====================================================================
   ABA: ANSIEDADE E DEPRESSÃO (SM)
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.sm = `
<!-- ================================================================= -->
<!-- ABA 4: ANSIEDADE E DEPRESSÃO                                      -->
<!-- ================================================================= -->
<section id="tab-sm" class="tab-panel hidden space-y-5">
  <div>
    <h2 class="text-xl font-extrabold text-slate-900">Ansiedade e Depressão (Saúde Mental na APS)</h2>
    <p class="text-xs text-slate-600">Avaliação clínica, triagem PHQ-2/GAD-2, segurança psiquiátrica, psicofármacos do SUS e SOAP.</p>
  </div>

  <!-- Modelos Rápidos de 1 Clique Saúde Mental -->
  <div class="bg-indigo-50/70 rounded-2xl border border-indigo-200 p-3.5 sm:p-4 shadow-xs space-y-2">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-extrabold text-indigo-800 uppercase tracking-wide">Modelos Rápidos (1 clique)</span>
      <span class="text-[11px] text-indigo-800/80 hidden sm:inline">Pré-preenche sintomas, conduta e psicofármaco</span>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" onclick="applySMPreset('ansiedadeEstavel')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-700 hover:text-white text-indigo-800 border border-indigo-200 text-xs font-bold transition-colors">Ansiedade Estável (Seguimento)</button>
      <button type="button" onclick="applySMPreset('depressaoSeguimento')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-700 hover:text-white text-indigo-800 border border-indigo-200 text-xs font-bold transition-colors">Depressão (Seguimento)</button>
      <button type="button" onclick="applySMPreset('inicioIsrs')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-700 hover:text-white text-indigo-800 border border-indigo-200 text-xs font-bold transition-colors">Início de ISRS + Psicoeducação</button>
    </div>
  </div>

  <!-- Banner de Alerta de Urgência Psiquiátrica -->
  <div id="sm-alert-banner" class="hidden bg-red-600 text-white rounded-2xl p-4 shadow-md flex items-start gap-3">
    <svg class="w-6 h-6 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
    <div>
      <h3 class="text-sm font-extrabold uppercase">Alerta de Urgência Psiquiátrica</h3>
      <p class="text-xs text-red-50 mt-0.5">
        Sinal de risco grave marcado. Realizar avaliação imediata de segurança, acionar suporte familiar/rede de apoio e considerar encaminhamento imediato para UPA / CAPS / urgência psiquiátrica.
      </p>
    </div>
  </div>

  <!-- Checklists Clínicos e Bloco de Segurança -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-indigo-700 uppercase tracking-wide">Checklists Clínicos</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Sintomas, Adesão e Funcionalidade</p>
      <div id="sm-chk-sintomas" class="flex flex-wrap gap-2"></div>
    </div>
    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-bold text-red-700 mb-2">Bloco de Segurança / Urgência Psiquiátrica</p>
      <div id="sm-chk-urgencia" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Triagem Rápida PHQ-2 e GAD-2 -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <!-- PHQ-2 -->
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-indigo-700">Triagem PHQ-2 (Depressão — últimas 2 semanas)</h3>
        <span id="phq2-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">0/6 (Negativo)</span>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">1. Pouco interesse ou prazer em fazer as coisas</label>
        <select id="phq2-q1" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option>
          <option value="1">1 — Vários dias</option>
          <option value="2">2 — Mais da metade dos dias</option>
          <option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">2. Sentir-se para baixo, deprimido ou sem esperança</label>
        <select id="phq2-q2" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option>
          <option value="1">1 — Vários dias</option>
          <option value="2">2 — Mais da metade dos dias</option>
          <option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div class="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
        <span id="phq2-hint" class="text-[11px] text-slate-500">Se PHQ-2 ≥ 3 (positivo), aplicar PHQ-9 completo (itens 3 a 9).</span>
        <button type="button" id="phq9-toggle-btn" onclick="togglePHQ9Panel()" class="px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold transition-colors">
          Expandir PHQ-9
        </button>
      </div>
    </div>

    <!-- GAD-2 -->
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-indigo-700">Triagem GAD-2 (Ansiedade — últimas 2 semanas)</h3>
        <span id="gad2-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">0/6 (Negativo)</span>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">1. Sentir-se nervoso, ansioso ou muito tenso</label>
        <select id="gad2-q1" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option>
          <option value="1">1 — Vários dias</option>
          <option value="2">2 — Mais da metade dos dias</option>
          <option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">2. Não conseguir impedir ou controlar as preocupações</label>
        <select id="gad2-q2" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option>
          <option value="1">1 — Vários dias</option>
          <option value="2">2 — Mais da metade dos dias</option>
          <option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
    </div>
  </div>

  <!-- PHQ-9 Completo (Itens 3 a 9 — abre automático se PHQ-2 >= 3) -->
  <div id="phq9-panel" class="hidden bg-indigo-50/50 rounded-2xl border border-indigo-200 p-5 shadow-sm space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-extrabold text-indigo-800">PHQ-9 Completo (Depressão — Itens 3 a 9)</h3>
        <p class="text-[11px] text-slate-600">Soma automática com os itens 1 e 2 do PHQ-2 (escore total de 0 a 27).</p>
      </div>
      <span id="phq9-badge" class="text-xs font-bold px-3 py-1 rounded-full bg-white border border-indigo-200 text-indigo-800">0/27 (Mínima)</span>
    </div>
    <div id="phq9-risk-alert" class="hidden rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs font-bold text-red-800">
      ⚠ Item 9 positivo (pensamentos de morte/autoextermínio): avaliar risco de suicídio imediatamente e acionar Bloco de Segurança.
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">3. Dificuldade para pegar no sono, manter o sono ou dormir demais</label>
        <select id="phq9-q3" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">4. Sentir-se cansado ou com pouca energia</label>
        <select id="phq9-q4" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">5. Falta de apetite ou comer demais</label>
        <select id="phq9-q5" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">6. Sentir-se mal consigo mesmo ou que é um fracasso</label>
        <select id="phq9-q6" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">7. Dificuldade para se concentrar (ler jornal, ver TV)</label>
        <select id="phq9-q7" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">8. Lentidão para se mover/falar ou agitação/inquietação</label>
        <select id="phq9-q8" onchange="calcSMTriagem()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
      <div class="md:col-span-2">
        <label class="block text-xs font-bold text-red-700 mb-1">9. Pensar que seria melhor estar morto ou ferir-se de alguma maneira</label>
        <select id="phq9-q9" onchange="calcSMTriagem()" class="w-full rounded-xl border border-red-200 bg-white px-3 py-2 text-xs sm:text-sm">
          <option value="0">0 — Nenhuma vez</option><option value="1">1 — Vários dias</option><option value="2">2 — Mais da metade dos dias</option><option value="3">3 — Quase todos os dias</option>
        </select>
      </div>
    </div>
  </div>

  <!-- Exame Psíquico (Súmula Psicopatológica) -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-bold text-indigo-700 uppercase tracking-wide">Exame Psíquico (Súmula Psicopatológica — gera o "O")</h3>
        <p class="text-xs text-slate-500 mt-0.5">Marque os achados observados na consulta para compor automaticamente o campo Objetivo (O) do SOAP.</p>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" onclick="applyNormalExamePsiquico()" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition-colors">
          Marcar Padrão Normal
        </button>
        <button type="button" onclick="clearExamePsiquico()" class="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors">
          Limpar
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Aparência e Psicomotricidade</p>
        <div id="sm-ep-aparencia" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Consciência e Orientação</p>
        <div id="sm-ep-consciencia" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Humor e Afeto</p>
        <div id="sm-ep-humor" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Pensamento e Linguagem</p>
        <div id="sm-ep-pensamento" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Sensopercepção e Cognição</p>
        <div id="sm-ep-senso" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Juízo Crítico e Insight</p>
        <div id="sm-ep-insight" class="flex flex-wrap gap-1.5"></div>
      </div>
    </div>
  </div>

  <!-- Psicofármacos do SUS -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-indigo-700 uppercase tracking-wide">Psicofármacos (SUS)</h3>
    <div id="sm-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outros Psicofármacos (campo livre)</label>
      <input id="sm-meds-outras" type="text" placeholder="Ex: Escitalopram 10mg 1x/dia..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-600" />
    </div>
  </div>

  <!-- Condutas Rápidas e Anotações -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-indigo-700 uppercase tracking-wide">Condutas Rápidas e Anotações</h3>
    <div id="sm-chk-condutas" class="flex flex-wrap gap-2"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Anotações Clínicas Livres</label>
      <textarea id="sm-notas" rows="2" placeholder="Contexto psicossocial, fatores desencadeantes, exame psíquico..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-600"></textarea>
    </div>
  </div>

  <!-- Gerador de SOAP Saúde Mental -->
  <div id="soap-container-sm"></div>
</section>
`;

// Saúde Mental: Alerta, PHQ-2/GAD-2 e Exame Psíquico
function updateSMAlert() {
  const hasDanger = state.checks.sm.urgencia.size > 0;
  document.getElementById('sm-alert-banner').classList.toggle('hidden', !hasDanger);
}

function togglePHQ9Panel() {
  const panel = document.getElementById('phq9-panel');
  const btn = document.getElementById('phq9-toggle-btn');
  if (!panel) return;
  const isHidden = panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !isHidden);
  if (btn) btn.textContent = isHidden ? 'Ocultar PHQ-9' : 'Expandir PHQ-9';
}

function getPHQ9Summary() {
  const q1 = parseInt(document.getElementById('phq2-q1')?.value || '0', 10);
  const q2 = parseInt(document.getElementById('phq2-q2')?.value || '0', 10);
  const phq2 = q1 + q2;
  let extra = 0;
  for (let n = 3; n <= 9; n++) {
    extra += parseInt(document.getElementById(`phq9-q${n}`)?.value || '0', 10);
  }
  const q9 = parseInt(document.getElementById('phq9-q9')?.value || '0', 10);
  const total = phq2 + extra;
  const sev = total >= 20 ? 'Grave'
    : total >= 15 ? 'Moderadamente grave'
      : total >= 10 ? 'Moderada'
        : total >= 5 ? 'Leve'
          : 'Mínima';
  return { phq2, extra, total, q9, sev, hasExtra: extra > 0 };
}

function calcSMTriagem(skipNotify = false) {
  const info = getPHQ9Summary();
  const gad = parseInt(document.getElementById('gad2-q1')?.value || '0', 10) + parseInt(document.getElementById('gad2-q2')?.value || '0', 10);

  const phqBadge = document.getElementById('phq2-badge');
  if (phqBadge) {
    phqBadge.textContent = `${info.phq2}/6 (${info.phq2 >= 3 ? 'Positivo' : 'Negativo'})`;
    phqBadge.className = `text-xs font-bold px-2.5 py-1 rounded-full ${info.phq2 >= 3 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`;
  }

  const gadBadge = document.getElementById('gad2-badge');
  if (gadBadge) {
    gadBadge.textContent = `${gad}/6 (${gad >= 3 ? 'Positivo' : 'Negativo'})`;
    gadBadge.className = `text-xs font-bold px-2.5 py-1 rounded-full ${gad >= 3 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`;
  }

  const panel = document.getElementById('phq9-panel');
  const toggleBtn = document.getElementById('phq9-toggle-btn');
  if (panel && (info.phq2 >= 3 || info.hasExtra)) {
    panel.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = 'Ocultar PHQ-9';
  }

  const phq9Badge = document.getElementById('phq9-badge');
  if (phq9Badge) {
    phq9Badge.textContent = `${info.total}/27 (${info.sev})`;
    phq9Badge.className = `text-xs font-bold px-3 py-1 rounded-full ${info.total >= 15 ? 'bg-red-100 text-red-800 border border-red-300' : info.total >= 10 ? 'bg-amber-100 text-amber-900 border border-amber-300' : info.total >= 5 ? 'bg-yellow-50 text-yellow-800 border border-yellow-300' : 'bg-white border border-indigo-200 text-indigo-800'}`;
  }

  const riskAlert = document.getElementById('phq9-risk-alert');
  if (riskAlert) riskAlert.classList.toggle('hidden', info.q9 <= 0);

  if (!skipNotify && typeof onTabContentChanged === 'function') {
    onTabContentChanged('sm');
  }
}

function applyNormalExamePsiquico() {
  clearExamePsiquico(false);
  const defaults = [
    'Aparência cuidada', 'Colaborativo', 'Psicomotricidade normal',
    'Vigil', 'Orientado auto e alopsiquicamente', 'Atenção preservada',
    'Humor eutímico', 'Afeto congruente',
    'Pensamento lógico e coerente', 'Sem ideação suicida ativa', 'Linguagem fluente e clara',
    'Sem alterações sensoperceptivas', 'Memória preservada',
    'Juízo crítico preservado', 'Insight adequado'
  ];
  const epContainers = ['sm-ep-aparencia', 'sm-ep-consciencia', 'sm-ep-humor', 'sm-ep-pensamento', 'sm-ep-senso', 'sm-ep-insight'];
  epContainers.forEach(cid => {
    const cont = document.getElementById(cid);
    if (!cont) return;
    cont.querySelectorAll('.chip-btn').forEach(btn => {
      if (defaults.includes(btn.textContent)) {
        state.checks.sm.examePsiquico.add(btn.textContent);
        btn.classList.add('active-indigo');
      }
    });
  });
  if (typeof onTabContentChanged === 'function') onTabContentChanged('sm');
  showToast('Padrão normal do exame psíquico marcado!');
}

function clearExamePsiquico(toast = true) {
  state.checks.sm.examePsiquico.clear();
  ['sm-ep-aparencia', 'sm-ep-consciencia', 'sm-ep-humor', 'sm-ep-pensamento', 'sm-ep-senso', 'sm-ep-insight'].forEach(cid => {
    const cont = document.getElementById(cid);
    if (!cont) return;
    cont.querySelectorAll('.chip-btn').forEach(btn => btn.classList.remove('active-indigo'));
  });
  if (toast) {
    if (typeof onTabContentChanged === 'function') onTabContentChanged('sm');
    showToast('Exame psíquico limpo.');
  }
}

function applySMPreset(key) {
  const p = SM_PRESETS[key];
  if (!p) return;
  clearTab('sm', false);

  applyChipsPreset('sm-chk-sintomas', 'sm', 'sintomas', p.sintomas || []);
  applyChipsPreset('sm-chk-condutas', 'sm', 'condutas', p.condutas || []);

  (p.medIdxs || []).forEach(idx => {
    const chk = document.getElementById(`sm-med-chk-${idx}`);
    if (chk) chk.checked = true;
    if (p.medDoses && p.medDoses[idx]) {
      const dEl = document.getElementById(`sm-med-dose-${idx}`);
      if (dEl) dEl.value = p.medDoses[idx];
    }
  });

  syncAllMedRowStyles('sm');
  calcSMTriagem();
  updateSMAlert();
  onTabContentChanged('sm');
  showToast('Modelo de Saúde Mental aplicado!');
}
