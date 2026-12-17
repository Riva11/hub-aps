/* =====================================================================
   3. RELÓGIO, NAVEGAÇÃO POR ABAS E BARRA FLUTUANTE
   ===================================================================== */
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR', { hour12: false });
  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
  const tEl = document.getElementById('clock-time');
  const dEl = document.getElementById('clock-date');
  if (tEl) tEl.textContent = timeStr;
  if (dEl) dEl.textContent = dateStr;
}

function switchTab(tabId) {
  state.currentTab = tabId;
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(`tab-${tabId}`);
  if (target) target.classList.remove('hidden');

  const tabActiveStyle = {
    inicio: 'bg-[#0f5132] text-white',
    demanda: 'bg-rose-600 text-white',
    dm2: 'bg-[#0f5132] text-white',
    has: 'bg-[#005ca9] text-white',
    sm: 'bg-indigo-700 text-white',
    renovacao: 'bg-amber-600 text-white',
    fibro: 'bg-violet-700 text-white',
    puericultura: 'bg-teal-600 text-white',
    prenatal: 'bg-pink-700 text-white'
  };

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.className = 'nav-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors text-slate-700 hover:bg-slate-100';
  });
  const active = document.getElementById(`nav-${tabId}`);
  if (active) {
    active.className = `nav-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shadow-xs ${tabActiveStyle[tabId] || 'bg-[#0f5132] text-white'}`;
  }

  const jumpBar = document.getElementById('quick-jump-bar');
  if (jumpBar) jumpBar.classList.toggle('hidden', tabId === 'inicio');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToCurrentSOAP() {
  const el = document.getElementById(`soap-container-${state.currentTab}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* =====================================================================
   4. RENDERIZAÇÃO DE CHECKLISTS, MEDICAÇÕES E TENDER POINTS
   ===================================================================== */
function escapeHtml(str) {
  return (str || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function renderChips(containerId, tab, group, items, theme = 'default') {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const activeClassMap = {
    default: 'active',
    danger: 'active-danger',
    violet: 'active-violet',
    teal: 'active-teal',
    indigo: 'active-indigo',
    rose: 'active-rose',
    pink: 'active-pink',
    sky: 'active-sky'
  };
  const cls = activeClassMap[theme] || 'active';

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 text-left';
    btn.textContent = item;
    btn.onclick = () => {
      const set = state.checks[tab][group];
      if (set.has(item)) {
        set.delete(item);
        btn.classList.remove('active', 'active-danger', 'active-violet', 'active-teal', 'active-indigo', 'active-rose', 'active-pink', 'active-sky');
      } else {
        set.add(item);
        btn.classList.add(cls);
      }
      if (tab === 'sm' && group === 'urgencia') updateSMAlert();
      if (tab === 'fibro' && group === 'redflags') updateFibroAlert();
      if (tab === 'demanda' && group === 'alarme') updateDemandaAlert();
      if (tab === 'prenatal' && group === 'alarme') updatePrenatalAlert();
      if (tab === 'prenatal' && (group === 'peAlto' || group === 'peMod' || group === 'pnar')) evalPrenatalRisk();
    };
    container.appendChild(btn);
  });
}

function renderMedsWithDose(containerId, tab, meds) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  meds.forEach((medItem, idx) => {
    const medName = typeof medItem === 'string' ? medItem : medItem.name;
    const defaultDose = typeof medItem === 'string' ? '' : (medItem.defaultDose || '');
    const row = document.createElement('div');
    row.className = 'flex flex-wrap sm:flex-nowrap items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50/70';
    row.innerHTML = `
      <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer shrink-0">
        <input type="checkbox" id="${tab}-med-chk-${idx}" data-med="${escapeHtml(medName)}" class="w-4 h-4 rounded text-[#0f5132]" />
        <span>${escapeHtml(medName)}</span>
      </label>
      <input type="text" id="${tab}-med-dose-${idx}" value="${escapeHtml(defaultDose)}" placeholder="Posologia / dose" class="flex-1 min-w-[120px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs outline-none focus:ring-1 focus:ring-[#0f5132]" />
    `;
    container.appendChild(row);
  });
}

function getSelectedMedsWithDose(tab, extraInputId) {
  const list = [];
  const meds = MEDS_WITH_DOSE[tab] || [];
  meds.forEach((medItem, idx) => {
    const medName = typeof medItem === 'string' ? medItem : medItem.name;
    const chk = document.getElementById(`${tab}-med-chk-${idx}`);
    const doseEl = document.getElementById(`${tab}-med-dose-${idx}`);
    const dose = doseEl ? doseEl.value.trim() : '';
    if (chk && chk.checked) {
      list.push(dose ? `${medName} ${dose}` : medName);
    }
  });
  const extraEl = document.getElementById(extraInputId);
  const extra = extraEl ? extraEl.value.trim() : '';
  if (extra) list.push(extra);
  return list;
}

/* =====================================================================
   5. CALCULADORAS E LÓGICA ESPECÍFICA DE CADA ABA
   ===================================================================== */
function calcIMC(prefix) {
  const peso = parseFloat(document.getElementById(`${prefix}-peso`).value);
  let alt = parseFloat(document.getElementById(`${prefix}-altura`).value);
  const imcInput = document.getElementById(`${prefix}-imc`);
  if (!peso || !alt || peso <= 0 || alt <= 0) {
    imcInput.value = '';
    return;
  }
  if (alt > 3) alt = alt / 100;
  const imc = peso / (alt * alt);
  imcInput.value = `${imc.toFixed(1)} kg/m²`;
}

/* =====================================================================
   TOAST DE FEEDBACK
   ===================================================================== */
let toastTimer = null;
function showToast(msg) {
  const box = document.getElementById('toast-box');
  if (!box) return;
  box.textContent = msg;
  box.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.add('hidden'), 2400);
}
