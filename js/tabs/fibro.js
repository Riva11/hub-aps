/* =====================================================================
   ABA: FIBROMIALGIA E DOR CRÔNICA
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.fibro = `
<!-- ================================================================= -->
<!-- ABA 6: FIBROMIALGIA E DOR CRÔNICA                                 -->
<!-- ================================================================= -->
<section id="tab-fibro" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Fibromialgia e Dor Crônica</h2>
      <p class="text-xs text-slate-600">Avaliação multidimensional, EVA, critérios ACR 2016, bandeiras vermelhas, manejo SUS e guia A4.</p>
    </div>
    <button onclick="printDocument('guia_fibro', false)" class="px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-bold flex items-center gap-2">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
      Imprimir / Salvar PDF — Guia de Fibromialgia e Dor Crônica (A4)
    </button>
  </div>

  <!-- Banner de Alerta Bandeiras Vermelhas -->
  <div id="fibro-alert-banner" class="hidden bg-red-600 text-white rounded-2xl p-4 shadow-md flex items-start gap-3">
    <svg class="w-6 h-6 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
    <div>
      <h3 class="text-sm font-extrabold uppercase">Alerta: Bandeira Vermelha em Dor Crônica</h3>
      <p class="text-xs text-red-50 mt-0.5">
        Sinal de alerta marcado. Investigar causas secundárias (doença inflamatória/reumatológica, infecciosa, neoplásica ou neurológica) antes de atribuir o quadro exclusivamente à fibromialgia.
      </p>
    </div>
  </div>

  <!-- Checklists Sintomas e Bandeiras Vermelhas -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-violet-700 uppercase tracking-wide">Checklists Clínicos</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Sintomas e Impacto Funcional</p>
      <div id="fibro-chk-sintomas" class="flex flex-wrap gap-2"></div>
    </div>
    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-bold text-red-700 mb-2">Bandeiras Vermelhas (Sinais de Alerta)</p>
      <div id="fibro-chk-redflags" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Escalas Clínicas Integradas: EVA + ACR 2016 -->
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <!-- EVA -->
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-violet-700 uppercase tracking-wide">Escala Visual Analógica de Dor (EVA)</h3>
        <span id="fibro-eva-badge" class="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">EVA 5/10 — Moderada</span>
      </div>
      <div class="flex items-center gap-3">
        <input id="fibro-eva-slider" type="range" min="0" max="10" value="5" oninput="syncEVA('slider')" class="flex-1 accent-violet-700 cursor-pointer" />
        <input id="fibro-eva-num" type="number" min="0" max="10" value="5" oninput="syncEVA('num')" class="w-16 rounded-xl border border-slate-300 px-2.5 py-1.5 text-center text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-violet-600" />
      </div>
      <div class="flex justify-between text-[11px] font-semibold text-slate-500">
        <span>0 — Sem dor</span>
        <span>1–3 Leve</span>
        <span>4–6 Moderada</span>
        <span>7–10 Intensa</span>
      </div>
    </div>

    <!-- Critérios ACR 2016 -->
    <div class="bg-violet-50/70 rounded-2xl border border-violet-200 p-5 shadow-sm space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm font-extrabold text-violet-800 uppercase tracking-wide">Critérios ACR (2016) — Fibromialgia</h3>
        <span id="acr-status-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">Aguardando dados</span>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">WPI — Regiões (0–19)</label>
          <input id="acr-wpi" type="number" min="0" max="19" value="0" oninput="calcACR()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Fadiga (0–3)</label>
          <select id="acr-fadiga" onchange="calcACR()" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs">
            <option value="0">0 — Ausente</option>
            <option value="1">1 — Leve</option>
            <option value="2">2 — Moderada</option>
            <option value="3">3 — Grave</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Sono não reparador (0–3)</label>
          <select id="acr-sono" onchange="calcACR()" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs">
            <option value="0">0 — Ausente</option>
            <option value="1">1 — Leve</option>
            <option value="2">2 — Moderada</option>
            <option value="3">3 — Grave</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Sintomas cognitivos (0–3)</label>
          <select id="acr-cog" onchange="calcACR()" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs">
            <option value="0">0 — Ausente</option>
            <option value="1">1 — Leve</option>
            <option value="2">2 — Moderada</option>
            <option value="3">3 — Grave</option>
          </select>
        </div>
        <div class="col-span-2">
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Cefaleia / Dor abd. / Depressão (0–3)</label>
          <select id="acr-soma" onchange="calcACR()" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs">
            <option value="0">0 — Nenhum</option>
            <option value="1">1 — 1 sintoma</option>
            <option value="2">2 — 2 sintomas</option>
            <option value="3">3 — 3 sintomas</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input id="acr-3meses" type="checkbox" checked onchange="calcACR()" class="rounded w-4 h-4 text-violet-700" />
          Dor presente há ≥ 3 meses
        </label>
        <button onclick="sendACRToEval()" class="px-3.5 py-1.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-bold">
          Enviar para Avaliação (A)
        </button>
      </div>
      <p id="acr-summary" class="text-xs font-semibold text-slate-700">WPI: 0/19 • SSS: 0/12</p>
    </div>
  </div>

  <!-- Pontos Dolorosos (Trigger / Tender Points — 18 pontos clássicos) -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-bold text-violet-700 uppercase tracking-wide">Pontos Dolorosos (Trigger / Tender Points — 18 Pontos)</h3>
        <p class="text-xs text-slate-500 mt-0.5">Selecione Direito (D), Esquerdo (E) ou Bilateral para registrar no exame físico e no SOAP (O).</p>
      </div>
      <div class="flex items-center gap-2">
        <span id="fibro-tp-badge" class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">0/18 pontos</span>
        <button type="button" onclick="clearTenderPoints()" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700">
          Limpar Pontos
        </button>
      </div>
    </div>
    <div id="fibro-tp-grid" class="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-2.5"></div>
  </div>

  <!-- Medicações SUS / Manejo Farmacológico -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-violet-700 uppercase tracking-wide">Medicações do SUS / Manejo Farmacológico</h3>
    <div id="fibro-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Medicações (campo livre)</label>
      <input id="fibro-meds-outras" type="text" placeholder="Ex: Duloxetina 30/60mg, Pregabalina 75mg, Gabapentina 300mg..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-600" />
    </div>
  </div>

  <!-- Condutas Não Farmacológicas e Anotações -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-violet-700 uppercase tracking-wide">Condutas Não Farmacológicas e Anotações</h3>
    <div id="fibro-chk-condutas" class="flex flex-wrap gap-2"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Anotações Clínicas Livres</label>
      <textarea id="fibro-notas" rows="2" placeholder="Exame osteoarticular, pontos dolorosos, gatilhos, impacto no trabalho..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-600"></textarea>
    </div>
  </div>

  <!-- Gerador de SOAP Fibromialgia -->
  <div id="soap-container-fibro"></div>
</section>
`;

// Fibromialgia: Alerta, EVA, ACR 2016 e Tender Points
function updateFibroAlert() {
  const hasRF = state.checks.fibro.redflags.size > 0;
  document.getElementById('fibro-alert-banner').classList.toggle('hidden', !hasRF);
}

function syncEVA(source) {
  const slider = document.getElementById('fibro-eva-slider');
  const num = document.getElementById('fibro-eva-num');
  let val = parseInt(source === 'slider' ? slider.value : num.value, 10);
  if (isNaN(val)) val = 0;
  val = Math.max(0, Math.min(10, val));
  slider.value = val;
  num.value = val;

  const badge = document.getElementById('fibro-eva-badge');
  let cls = 'Sem dor';
  let color = 'bg-emerald-100 text-emerald-800';
  if (val >= 7) {
    cls = 'Intensa';
    color = 'bg-red-100 text-red-800';
  } else if (val >= 4) {
    cls = 'Moderada';
    color = 'bg-amber-100 text-amber-800';
  } else if (val >= 1) {
    cls = 'Leve';
    color = 'bg-blue-100 text-blue-800';
  }
  badge.textContent = `EVA ${val}/10 — ${cls}`;
  badge.className = `text-xs font-bold px-3 py-1 rounded-full ${color}`;
}

function calcACR() {
  const wpi = Math.max(0, Math.min(19, parseInt(document.getElementById('acr-wpi').value, 10) || 0));
  const fadiga = parseInt(document.getElementById('acr-fadiga').value, 10) || 0;
  const sono = parseInt(document.getElementById('acr-sono').value, 10) || 0;
  const cog = parseInt(document.getElementById('acr-cog').value, 10) || 0;
  const soma = parseInt(document.getElementById('acr-soma').value, 10) || 0;
  const dur3m = document.getElementById('acr-3meses').checked;
  const sss = fadiga + sono + cog + soma;

  const preenche = dur3m && ((wpi >= 7 && sss >= 5) || (wpi >= 4 && wpi <= 6 && sss >= 9));
  const badge = document.getElementById('acr-status-badge');
  const summary = document.getElementById('acr-summary');

  if (wpi === 0 && sss === 0) {
    badge.textContent = 'Aguardando dados';
    badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700';
    state.acrEvalText = '';
  } else if (preenche) {
    badge.textContent = 'Preenche critérios ACR 2016';
    badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-violet-700 text-white';
    state.acrEvalText = `CRITERIOS ACR 2016 POSITIVOS PARA FIBROMIALGIA WPI ${wpi} DE 19 E SSS ${sss} DE 12`;
  } else {
    badge.textContent = 'Não preenche critérios ACR 2016';
    badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800';
    state.acrEvalText = `CRITERIOS ACR 2016 WPI ${wpi} DE 19 E SSS ${sss} DE 12 NAO PREENCHE CRITERIOS COMPLETOS NO MOMENTO`;
  }
  if (summary) summary.textContent = `WPI: ${wpi}/19 • SSS: ${sss}/12`;
}

function sendACRToEval() {
  calcACR();
  if (!state.acrEvalText) return;
  const added = appendUniqueToSOAPField('fibro', 'A', state.acrEvalText);
  showToast(added ? 'Critérios ACR 2016 enviados para Avaliação (A)!' : 'Critérios ACR 2016 já estão na Avaliação (A).');
}

function renderTenderPoints() {
  const grid = document.getElementById('fibro-tp-grid');
  if (!grid) return;
  grid.innerHTML = '';
  TENDER_POINTS.forEach(tp => {
    const keyD = `${tp.label} (D)`;
    const keyE = `${tp.label} (E)`;
    const hasD = state.checks.fibro.tenderPoints.has(keyD);
    const hasE = state.checks.fibro.tenderPoints.has(keyE);
    const card = document.createElement('div');
    card.className = 'flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50/80';
    card.innerHTML = `
      <span class="text-xs font-semibold text-slate-800 leading-tight">${escapeHtml(tp.label)}</span>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" onclick="toggleTenderPoint('${tp.id}', 'D')" class="px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors ${hasD ? 'bg-violet-700 text-white border-violet-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-violet-50'}">D</button>
        <button type="button" onclick="toggleTenderPoint('${tp.id}', 'E')" class="px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors ${hasE ? 'bg-violet-700 text-white border-violet-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-violet-50'}">E</button>
        <button type="button" onclick="toggleTenderPoint('${tp.id}', 'B')" class="px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors ${hasD && hasE ? 'bg-violet-900 text-white border-violet-900' : 'bg-white text-violet-700 border-violet-200 hover:bg-violet-50'}">Bilat.</button>
      </div>
    `;
    grid.appendChild(card);
  });
  updateTenderPointsBadge();
}

function toggleTenderPoint(id, side) {
  const tp = TENDER_POINTS.find(t => t.id === id);
  if (!tp) return;
  const set = state.checks.fibro.tenderPoints;
  const keyD = `${tp.label} (D)`;
  const keyE = `${tp.label} (E)`;
  if (side === 'D') {
    if (set.has(keyD)) set.delete(keyD); else set.add(keyD);
  } else if (side === 'E') {
    if (set.has(keyE)) set.delete(keyE); else set.add(keyE);
  } else {
    if (set.has(keyD) && set.has(keyE)) {
      set.delete(keyD);
      set.delete(keyE);
    } else {
      set.add(keyD);
      set.add(keyE);
    }
  }
  renderTenderPoints();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('fibro');
}

function clearTenderPoints() {
  state.checks.fibro.tenderPoints.clear();
  renderTenderPoints();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('fibro');
}

function updateTenderPointsBadge() {
  const count = state.checks.fibro.tenderPoints.size;
  const badge = document.getElementById('fibro-tp-badge');
  if (!badge) return;
  badge.textContent = `${count}/18 pontos${count >= 11 ? ' (≥ 11/18)' : ''}`;
  badge.className = `text-xs font-bold px-3 py-1 rounded-full ${count >= 11 ? 'bg-violet-700 text-white' : count > 0 ? 'bg-violet-100 text-violet-800' : 'bg-slate-100 text-slate-700'}`;
}
