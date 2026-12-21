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

function switchTab(tabId, opts = {}) {
  const { silentScroll = false, skipSave = false } = opts;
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
    prenatal: 'bg-pink-700 text-white',
    vertigem: 'bg-cyan-700 text-white'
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

  const hdrClear = document.getElementById('hdr-clear-tab-btn');
  if (hdrClear) hdrClear.classList.toggle('hidden', tabId === 'inicio');
  const hdrCompactClear = document.getElementById('hdr-compact-clear-tab-btn');
  if (hdrCompactClear) hdrCompactClear.classList.toggle('hidden', tabId === 'inicio');

  const hdr = document.getElementById('app-header');
  if (hdr) hdr.classList.remove('header-compact');

  if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tabId);
  if (!skipSave && typeof scheduleSaveDraft === 'function') scheduleSaveDraft();

  if (!silentScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function scrollToCurrentSOAP() {
  const el = document.getElementById(`soap-container-${state.currentTab}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initCompactHeader() {
  const hdr = document.getElementById('app-header');
  if (!hdr) return;
  let ticking = false;
  const updateHeader = () => {
    ticking = false;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (y > 90 && maxScroll > 160) hdr.classList.add('header-compact');
    else if (y < 15) hdr.classList.remove('header-compact');
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
}

function syncQuickBarCopyState(tab) {
  const targetTab = tab || state.currentTab;
  if (!targetTab || targetTab === 'inicio') return;
  const copiedSet = (state.soapCopied && state.soapCopied[targetTab]) || new Set();
  ['S', 'O', 'A', 'P'].forEach(letter => {
    const isCopied = copiedSet.has(letter);
    const qBtn = document.getElementById(`qj-copy-${letter}`);
    if (qBtn) {
      qBtn.textContent = isCopied ? `✓ ${letter}` : letter;
      qBtn.classList.toggle('qj-copied', isCopied);
    }
    const blockBtn = document.getElementById(`soap-copy-btn-${targetTab}-${letter}`);
    if (blockBtn) {
      blockBtn.textContent = isCopied ? `✓ Copiado ${letter}` : `Copiar ${letter}`;
      blockBtn.classList.toggle('bg-[#0f5132]', isCopied);
      blockBtn.classList.toggle('text-white', isCopied);
      blockBtn.classList.toggle('bg-slate-100', !isCopied);
      blockBtn.classList.toggle('text-slate-700', !isCopied);
    }
  });
  const nextBtn = document.getElementById('qj-copy-next');
  if (nextBtn && typeof getNextSOAPLetter === 'function') {
    const nxt = getNextSOAPLetter(targetTab);
    nextBtn.textContent = `Próx: ${nxt}`;
  }
}

/* =====================================================================
   4. CLIPBOARD MODERNO, CHECKLISTS, MEDICAÇÕES E TENDER POINTS
   ===================================================================== */
function escapeHtml(str) {
  return (str || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function copyToClipboard(text, onSuccess, onError) {
  if (!text) return;
  const fallbackCopy = () => {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.left = '-9999px';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    tmp.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(tmp);
    if (ok) {
      if (typeof onSuccess === 'function') onSuccess();
    } else if (typeof onError === 'function') {
      onError();
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      if (typeof onSuccess === 'function') onSuccess();
    }).catch(() => {
      fallbackCopy();
    });
  } else {
    fallbackCopy();
  }
}

function copyTextQuick(text, toastMsg = 'Copiado!') {
  if (!text) return;
  copyToClipboard(
    text,
    () => showToast(toastMsg),
    () => showToast('Não foi possível copiar automaticamente. Selecione e use Ctrl+C.')
  );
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
    sky: 'active-sky',
    cyan: 'active-cyan'
  };
  const cls = activeClassMap[theme] || 'active';

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 text-left';
    btn.textContent = item;
    btn.dataset.activeCls = cls;
    btn.onclick = () => {
      const set = state.checks[tab][group];
      if (set.has(item)) {
        set.delete(item);
        btn.classList.remove('active', 'active-danger', 'active-violet', 'active-teal', 'active-indigo', 'active-rose', 'active-pink', 'active-sky', 'active-cyan');
      } else {
        set.add(item);
        btn.classList.add(cls);
      }
      if (tab === 'renovacao' && group === 'comorb') {
        if (item === 'Saúde Mental' && !set.has('Saúde Mental')) {
          state.checks.renovacao.smDiag.clear();
          const smCont = document.getElementById('ren-chk-sm-diag');
          if (smCont) {
            smCont.querySelectorAll('.chip-btn').forEach(b => {
              b.classList.remove('active', 'active-danger', 'active-violet', 'active-teal', 'active-indigo', 'active-rose', 'active-pink', 'active-sky', 'active-cyan');
            });
          }
        }
        if (typeof updateRenovacaoSmVisibility === 'function') updateRenovacaoSmVisibility();
      }
      if (tab === 'renovacao' && group === 'meds' && containerId === 'ren-meds-sm' && set.has(item)) {
        if (!state.checks.renovacao.comorb.has('Saúde Mental')) {
          state.checks.renovacao.comorb.add('Saúde Mental');
          const comCont = document.getElementById('ren-chk-comorb');
          if (comCont) {
            comCont.querySelectorAll('.chip-btn').forEach(b => {
              if (b.textContent === 'Saúde Mental') b.classList.add(b.dataset.activeCls || 'active');
            });
          }
        }
        if (typeof updateRenovacaoSmVisibility === 'function') updateRenovacaoSmVisibility();
      }
      if (tab === 'sm' && group === 'urgencia') updateSMAlert();
      if (tab === 'fibro' && group === 'redflags') updateFibroAlert();
      if (tab === 'demanda' && group === 'alarme') updateDemandaAlert();
      if (tab === 'prenatal' && group === 'alarme') updatePrenatalAlert();
      if (tab === 'prenatal' && (group === 'peAlto' || group === 'peMod' || group === 'pnar')) evalPrenatalRisk();
      if (tab === 'vertigem' && group === 'alarme') updateVertigemAlert();
      if (typeof onTabContentChanged === 'function') onTabContentChanged(tab === 'dmg' ? 'prenatal' : tab);
    };
    container.appendChild(btn);
  });
}

function applyChipsPreset(containerId, tab, group, list) {
  const cont = document.getElementById(containerId);
  if (!cont || !Array.isArray(list)) return;
  const set = state.checks[tab] && state.checks[tab][group];
  if (!set) return;
  cont.querySelectorAll('.chip-btn').forEach(btn => {
    if (list.includes(btn.textContent)) {
      set.add(btn.textContent);
      btn.classList.add(btn.dataset.activeCls || 'active');
    }
  });
}

function updateMedRowStyle(tab, idx) {
  const row = document.getElementById(`${tab}-med-row-${idx}`);
  const chk = document.getElementById(`${tab}-med-chk-${idx}`);
  if (row && chk) {
    row.classList.toggle('med-row-active', chk.checked);
  }
}

function syncAllMedRowStyles(tab) {
  const meds = MEDS_WITH_DOSE[tab] || [];
  meds.forEach((_, idx) => updateMedRowStyle(tab, idx));
}

function renderMedsWithDose(containerId, tab, meds) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  meds.forEach((medItem, idx) => {
    const medName = typeof medItem === 'string' ? medItem : medItem.name;
    const defaultDose = typeof medItem === 'string' ? '' : (medItem.defaultDose || '');
    const row = document.createElement('div');
    row.id = `${tab}-med-row-${idx}`;
    row.className = 'flex flex-wrap sm:flex-nowrap items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50/70 transition-colors';
    row.innerHTML = `
      <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer shrink-0">
        <input type="checkbox" id="${tab}-med-chk-${idx}" data-med="${escapeHtml(medName)}" class="w-4 h-4 rounded text-[#0f5132]" />
        <span>${escapeHtml(medName)}</span>
      </label>
      <input type="text" id="${tab}-med-dose-${idx}" value="${escapeHtml(defaultDose)}" placeholder="Posologia / dose" class="flex-1 min-w-[120px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs outline-none focus:ring-1 focus:ring-[#0f5132]" />
    `;
    container.appendChild(row);

    const chk = document.getElementById(`${tab}-med-chk-${idx}`);
    const doseEl = document.getElementById(`${tab}-med-dose-${idx}`);
    if (chk) {
      chk.addEventListener('change', () => {
        updateMedRowStyle(tab, idx);
        if (typeof onTabContentChanged === 'function') onTabContentChanged(tab);
      });
    }
    if (doseEl) {
      doseEl.addEventListener('input', () => {
        if (chk && doseEl.value.trim().length > 0 && !chk.checked) {
          chk.checked = true;
          updateMedRowStyle(tab, idx);
        }
        if (typeof onTabContentChanged === 'function') onTabContentChanged(tab);
      });
    }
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
   TOAST DE FEEDBACK (COM SUPORTE A BOTÃO DE AÇÃO / DESFAZER)
   ===================================================================== */
let toastTimer = null;
function showToast(msg, options = {}) {
  const box = document.getElementById('toast-box');
  if (!box) return;
  const msgEl = document.getElementById('toast-msg');
  const actionEl = document.getElementById('toast-action');
  const duration = options.duration || 2400;

  if (msgEl) msgEl.textContent = msg;
  else box.textContent = msg;

  if (actionEl) {
    if (options.actionLabel && typeof options.onAction === 'function') {
      actionEl.textContent = options.actionLabel;
      actionEl.classList.remove('hidden');
      actionEl.onclick = () => {
        clearTimeout(toastTimer);
        box.classList.add('hidden');
        actionEl.classList.add('hidden');
        options.onAction();
      };
    } else {
      actionEl.classList.add('hidden');
      actionEl.onclick = null;
    }
  }

  box.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add('hidden');
    if (actionEl) actionEl.classList.add('hidden');
  }, duration);
}
