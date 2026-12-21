/* =====================================================================
   RASCUNHO AUTOMÁTICO EM SESSIONSTORAGE E DESFAZER LIMPEZA
   ===================================================================== */
const DRAFT_STORAGE_KEY = 'hub_aps_session_draft_v1';
const CLINICAL_TABS = ['demanda', 'dm2', 'has', 'sm', 'renovacao', 'fibro', 'puericultura', 'prenatal', 'vertigem'];

let draftSaveTimer = null;

function captureTabSnapshot(tab) {
  const section = document.getElementById(`tab-${tab}`);
  if (!section) return null;

  const values = {};
  const checks = {};

  section.querySelectorAll('input, textarea, select').forEach(el => {
    if (!el.id) return;
    if (el.type === 'file') return;
    if (el.type === 'checkbox') {
      checks[el.id] = Boolean(el.checked);
    } else {
      values[el.id] = el.value;
    }
  });

  const chipGroups = {};
  if (state.checks[tab]) {
    Object.keys(state.checks[tab]).forEach(g => {
      chipGroups[g] = Array.from(state.checks[tab][g]);
    });
  }

  let dmgChipGroups = null;
  if (tab === 'prenatal' && state.checks.dmg) {
    dmgChipGroups = {};
    Object.keys(state.checks.dmg).forEach(g => {
      dmgChipGroups[g] = Array.from(state.checks.dmg[g]);
    });
  }

  const snap = {
    values,
    checks,
    chipGroups,
    dmgChipGroups,
    soapManualEdited: state.soapManualEdited[tab] ? Array.from(state.soapManualEdited[tab]) : []
  };

  if (tab === 'dm2') {
    snap.dm2DisabledAlerts = Array.from(state.dm2DisabledAlerts || []);
  }
  if (tab === 'puericultura') {
    snap.pueriAgeExact = state.pueriAgeExact;
    snap.pueriMarcosStatus = Object.assign({}, state.pueriMarcosStatus || {});
  }
  if (tab === 'prenatal') {
    snap.prenatalTri = state.prenatalTri;
    snap.prenatalSubtab = state.prenatalSubtab || 'rotina';
    snap.prenatalDisabledAlerts = Array.from(state.prenatalDisabledAlerts || []);
    snap.prenatalUsgStatus = Object.assign({ t1: '', t2: '', t3: '' }, state.prenatalUsgStatus || {});
  }
  if (tab === 'has') {
    snap.hasDisabledAlerts = Array.from(state.hasDisabledAlerts || []);
  }
  if (tab === 'vertigem') {
    snap.vertigemSindrome = state.vertigemSindrome || '';
  }

  return snap;
}

function restoreTabSnapshot(tab, snap) {
  if (!snap) return;
  const section = document.getElementById(`tab-${tab}`);
  if (!section) return;

  if (tab === 'puericultura' && typeof selectPueriAge === 'function') {
    selectPueriAge(snap.pueriAgeExact ?? 6, true);
  }

  const soapValues = {};
  Object.keys(snap.values || {}).forEach(id => {
    if (id.startsWith(`soap-${tab}-`)) {
      soapValues[id] = snap.values[id];
      return;
    }
    const el = document.getElementById(id);
    if (el) el.value = snap.values[id];
  });

  Object.keys(snap.checks || {}).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(snap.checks[id]);
  });

  // Restaurar chips da aba
  section.querySelectorAll('.chip-btn').forEach(btn => {
    btn.classList.remove('active', 'active-danger', 'active-violet', 'active-teal', 'active-indigo', 'active-rose', 'active-pink', 'active-sky', 'active-cyan');
  });

  const applyChipMap = (groupKey, itemsList, containerSelector) => {
    const set = state.checks[groupKey];
    if (!set || !itemsList) return;
    Object.keys(set).forEach(g => set[g].clear());
    Object.keys(itemsList).forEach(g => {
      const targetSet = set[g];
      if (!targetSet) return;
      (itemsList[g] || []).forEach(v => targetSet.add(v));
    });
  };

  applyChipMap(tab, snap.chipGroups);
  if (tab === 'prenatal' && snap.dmgChipGroups) {
    applyChipMap('dmg', snap.dmgChipGroups);
  }

  // Aplicar classe ativa visual nos chips com base nos conjuntos restaurados
  const syncChipContainer = (containerId, groupStateKey, group) => {
    const cont = document.getElementById(containerId);
    if (!cont || !state.checks[groupStateKey] || !state.checks[groupStateKey][group]) return;
    const targetSet = state.checks[groupStateKey][group];
    cont.querySelectorAll('.chip-btn').forEach(btn => {
      if (targetSet.has(btn.textContent)) {
        btn.classList.add(btn.dataset.activeCls || 'active');
      }
    });
  };

  if (tab === 'dm2') {
    syncChipContainer('dm2-chk-geral', 'dm2', 'geral');
    syncChipContainer('dm2-chk-rastreio', 'dm2', 'rastreio');
    syncChipContainer('dm2-chk-pes', 'dm2', 'pes');
    state.dm2DisabledAlerts = new Set(Array.isArray(snap.dm2DisabledAlerts) ? snap.dm2DisabledAlerts : []);
    const pecPaste = document.getElementById('dm2-pec-paste')?.value || '';
    if (pecPaste.trim() && typeof parsePecLabText === 'function') {
      state.dm2ParsedLabs = parsePecLabText(pecPaste).labs || {};
    } else {
      state.dm2ParsedLabs = {};
    }
    if (typeof refreshDM2LabSummary === 'function') refreshDM2LabSummary();
    if (typeof calcIMC === 'function') calcIMC('dm2');
    if (typeof calcGlargina === 'function') calcGlargina();
  }
  if (tab === 'has') {
    syncChipContainer('has-chk-geral', 'has', 'geral');
    syncChipContainer('has-chk-loa', 'has', 'loa');
    syncChipContainer('has-chk-condutas', 'has', 'condutas');
    if (typeof calcPAMedia === 'function') calcPAMedia();
    if (typeof calcIMC === 'function') calcIMC('has');
    if (typeof calcRiscoCV === 'function') calcRiscoCV();
    if (typeof parseHASPecExams === 'function') {
      const hasPaste = document.getElementById('has-pec-paste');
      if (hasPaste && hasPaste.value.trim()) {
        parseHASPecExams({ fillFields: false, silentIfEmpty: true });
      }
      if (Array.isArray(snap.hasDisabledAlerts)) {
        state.hasDisabledAlerts = new Set(snap.hasDisabledAlerts);
        if (typeof renderHASLabSummary === 'function' && typeof getHASActiveLabAnalysis === 'function') {
          renderHASLabSummary(getHASActiveLabAnalysis());
        }
      }
    }
  }
  if (tab === 'sm') {
    syncChipContainer('sm-chk-sintomas', 'sm', 'sintomas');
    syncChipContainer('sm-chk-urgencia', 'sm', 'urgencia');
    syncChipContainer('sm-chk-condutas', 'sm', 'condutas');
    ['sm-ep-aparencia', 'sm-ep-consciencia', 'sm-ep-humor', 'sm-ep-pensamento', 'sm-ep-senso', 'sm-ep-insight'].forEach(cid => {
      syncChipContainer(cid, 'sm', 'examePsiquico');
    });
    if (typeof calcSMTriagem === 'function') calcSMTriagem();
    if (typeof updateSMAlert === 'function') updateSMAlert();
  }
  if (tab === 'renovacao') {
    syncChipContainer('ren-chk-seguro', 'renovacao', 'seguro');
    syncChipContainer('ren-chk-comorb', 'renovacao', 'comorb');
    syncChipContainer('ren-chk-sm-diag', 'renovacao', 'smDiag');
    ['ren-meds-cv', 'ren-meds-endo', 'ren-meds-sm', 'ren-meds-outros'].forEach(cid => {
      syncChipContainer(cid, 'renovacao', 'meds');
    });
    if (typeof updateRenovacaoSmVisibility === 'function') updateRenovacaoSmVisibility();
  }
  if (tab === 'fibro') {
    syncChipContainer('fibro-chk-sintomas', 'fibro', 'sintomas');
    syncChipContainer('fibro-chk-redflags', 'fibro', 'redflags');
    syncChipContainer('fibro-chk-condutas', 'fibro', 'condutas');
    if (typeof syncEVA === 'function') syncEVA('num');
    if (typeof calcACR === 'function') calcACR();
    if (typeof renderTenderPoints === 'function') renderTenderPoints();
    if (typeof updateFibroAlert === 'function') updateFibroAlert();
  }
  if (tab === 'puericultura') {
    syncChipContainer('pueri-chk-geral', 'puericultura', 'geral');
    syncChipContainer('pueri-chk-ferro', 'puericultura', 'ferro');
    state.pueriMarcosStatus = Object.assign({}, snap.pueriMarcosStatus || {});
    if (typeof syncPueriMarcosUI === 'function') syncPueriMarcosUI();
    if (typeof calcPueriPeso === 'function') calcPueriPeso();
  }
  if (tab === 'demanda') {
    syncChipContainer('demanda-chk-queixas', 'demanda', 'queixas');
    syncChipContainer('demanda-chk-alarme', 'demanda', 'alarme');
    syncChipContainer('demanda-chk-ef', 'demanda', 'ef');
    syncChipContainer('demanda-chk-condutas', 'demanda', 'condutas');
    if (typeof updateDemandaAlert === 'function') updateDemandaAlert();
  }
  if (tab === 'prenatal') {
    syncChipContainer('prenatal-chk-queixas', 'prenatal', 'queixas');
    syncChipContainer('prenatal-chk-comorb', 'prenatal', 'comorb');
    syncChipContainer('prenatal-chk-previas', 'prenatal', 'previas');
    syncChipContainer('prenatal-chk-drogas', 'prenatal', 'drogas');
    syncChipContainer('prenatal-chk-social', 'prenatal', 'social');
    syncChipContainer('prenatal-chk-alarme', 'prenatal', 'alarme');
    syncChipContainer('prenatal-chk-pe-alto', 'prenatal', 'peAlto');
    syncChipContainer('prenatal-chk-pe-mod', 'prenatal', 'peMod');
    syncChipContainer('prenatal-chk-pnar', 'prenatal', 'pnar');
    syncChipContainer('prenatal-chk-exames', 'prenatal', 'exames');
    syncChipContainer('prenatal-chk-vacinas', 'prenatal', 'vacinas');
    syncChipContainer('prenatal-chk-sifilis', 'prenatal', 'sifilis');
    syncChipContainer('prenatal-chk-condutas', 'prenatal', 'condutas');
    syncChipContainer('dmg-chk-adesao', 'dmg', 'adesao');
    syncChipContainer('dmg-chk-condutas', 'dmg', 'condutas');
    if (typeof selectPrenatalTrimestre === 'function') selectPrenatalTrimestre(snap.prenatalTri || 1);
    if (typeof switchPrenatalSubtab === 'function') switchPrenatalSubtab(snap.prenatalSubtab || 'rotina');
    if (typeof calcPrenatalIG === 'function') calcPrenatalIG();
    if (typeof updatePrenatalAlert === 'function') updatePrenatalAlert();
    if (typeof evalPrenatalRisk === 'function') evalPrenatalRisk();
    if (typeof evalPrenatalSifilis === 'function') evalPrenatalSifilis();
    if (typeof evalPrenatalGlicemia === 'function') evalPrenatalGlicemia();
    if (typeof evalDMGDiag === 'function') evalDMGDiag();
    if (typeof evalDMGHGT === 'function') evalDMGHGT();
    if (typeof calcDMGInsulin === 'function') calcDMGInsulin();
    state.prenatalDisabledAlerts = new Set(Array.isArray(snap.prenatalDisabledAlerts) ? snap.prenatalDisabledAlerts : []);
    const pnPaste = document.getElementById('pn-pec-paste')?.value || '';
    if (pnPaste.trim() && typeof parsePrenatalPecText === 'function') {
      state.prenatalParsedLabs = parsePrenatalPecText(pnPaste) || {};
    } else {
      state.prenatalParsedLabs = {};
    }
    if (snap.prenatalUsgStatus && typeof snap.prenatalUsgStatus === 'object') {
      state.prenatalUsgStatus = Object.assign({ t1: '', t2: '', t3: '' }, snap.prenatalUsgStatus);
    }
    if (typeof syncPrenatalUsgUI === 'function') syncPrenatalUsgUI();
    if (typeof updatePrenatalUsgHighlight === 'function') updatePrenatalUsgHighlight();
    if (typeof syncPrenatalToxoQuickUI === 'function') syncPrenatalToxoQuickUI();
    if (typeof refreshPrenatalLabSummary === 'function') refreshPrenatalLabSummary();
  }
  if (tab === 'vertigem') {
    if (typeof selectVertigemSindrome === 'function') selectVertigemSindrome(snap.vertigemSindrome || '', true);
    if (typeof evalVertigemHints === 'function') evalVertigemHints(true);
    if (typeof evalVertigemDix === 'function') evalVertigemDix(true);
    if (typeof calcVertigemOrtostatica === 'function') calcVertigemOrtostatica(true);
    if (typeof updateVertigemAlert === 'function') updateVertigemAlert();
  }

  if (typeof syncAllMedRowStyles === 'function') syncAllMedRowStyles(tab);

  Object.keys(soapValues).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = soapValues[id];
  });

  if (state.soapManualEdited[tab]) {
    state.soapManualEdited[tab].clear();
    (snap.soapManualEdited || []).forEach(l => state.soapManualEdited[tab].add(l));
  }
  state.soapDirty[tab] = false;
  if (typeof syncQuickBarCopyState === 'function') syncQuickBarCopyState(tab);
}

function isTabSnapshotMeaningful(tab, snap) {
  if (!snap) return false;
  if (Object.values(snap.chipGroups || {}).some(arr => arr && arr.length > 0)) return true;
  if (Object.values(snap.dmgChipGroups || {}).some(arr => arr && arr.length > 0)) return true;
  if (Object.keys(snap.pueriMarcosStatus || {}).length > 0) return true;
  if (tab === 'puericultura' && snap.pueriAgeExact !== 6) return true;
  if (tab === 'prenatal' && snap.prenatalSubtab && snap.prenatalSubtab !== 'rotina') return true;
  if (tab === 'vertigem' && snap.vertigemSindrome) return true;

  for (const [id, checked] of Object.entries(snap.checks || {})) {
    if (id === 'acr-3meses') {
      if (!checked) return true;
    } else if (checked) {
      return true;
    }
  }

  for (const [id, val] of Object.entries(snap.values || {})) {
    if (id === 'fibro-eva-num' && val !== '5') return true;
    if (id === 'fibro-eva-slider' && val !== '5') return true;
    if (id === 'acr-wpi' && val !== '0') return true;
    if (id === 'pueri-idade-input' && val !== '6') return true;
    if (['phq2-q1', 'phq2-q2', 'gad2-q1', 'gad2-q2', 'phq9-q3', 'phq9-q4', 'phq9-q5', 'phq9-q6', 'phq9-q7', 'phq9-q8', 'phq9-q9', 'acr-fadiga', 'acr-sono', 'acr-cog', 'acr-soma'].includes(id) && val !== '0') return true;
    if (id === 'nph-esquema' && val !== '2x') return true;
    if (id === 'cv-sexo' && val !== 'M') return true;
    if ((id === 'cv-trat') && val !== 'sim') return true;
    if ((id === 'cv-fumo' || id === 'cv-dm') && val !== 'nao') return true;
    if (id === 'ren-tipo' && val !== 'RECEITA SIMPLES') return true;
    if (id === 'ren-validade' && val !== '90 DIAS') return true;
    if (id === 'prenatal-risco' && val !== 'RISCO HABITUAL') return true;
    if (id === 'dmg-hgt-pos-ref' && val !== '1h') return true;
    if (id === 'dmg-ins-padrao' && val !== 'misto') return true;
    if (id === 'dmg-ins-fator' && val !== '0.3') return true;

    const el = document.getElementById(id);
    if (id.includes('-med-dose-')) {
      const mIdx = parseInt(id.split('-med-dose-')[1], 10);
      const medItem = (MEDS_WITH_DOSE[tab] || [])[mIdx];
      const defDose = (typeof medItem === 'object' && medItem && medItem.defaultDose) ? medItem.defaultDose : '';
      if (val !== defDose) return true;
      continue;
    }

    if (
      ![
        'fibro-eva-num', 'fibro-eva-slider', 'acr-wpi', 'pueri-idade-input',
        'phq2-q1', 'phq2-q2', 'gad2-q1', 'gad2-q2', 'phq9-q3', 'phq9-q4', 'phq9-q5', 'phq9-q6', 'phq9-q7', 'phq9-q8', 'phq9-q9', 'acr-fadiga', 'acr-sono', 'acr-cog', 'acr-soma',
        'nph-esquema', 'cv-sexo', 'cv-trat', 'cv-fumo', 'cv-dm', 'ren-tipo', 'ren-validade',
        'prenatal-risco', 'dmg-hgt-pos-ref', 'dmg-ins-padrao', 'dmg-ins-fator'
      ].includes(id) &&
      String(val || '').trim() !== ''
    ) {
      if (el && el.readOnly) continue;
      return true;
    }
  }

  return false;
}

function saveSessionDraft() {
  try {
    const tabs = {};
    CLINICAL_TABS.forEach(tab => {
      const snap = captureTabSnapshot(tab);
      if (isTabSnapshotMeaningful(tab, snap)) {
        tabs[tab] = snap;
      }
    });
    const payload = {
      currentTab: state.currentTab || 'inicio',
      tabs
    };
    sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function scheduleSaveDraft() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = setTimeout(saveSessionDraft, 200);
}

function restoreSessionDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') return;

    let restoredAny = false;
    const tabs = saved.tabs || {};
    CLINICAL_TABS.forEach(tab => {
      if (tabs[tab]) {
        restoreTabSnapshot(tab, tabs[tab]);
        restoredAny = true;
      }
    });

    if (saved.currentTab && saved.currentTab !== 'inicio' && document.getElementById(`tab-${saved.currentTab}`)) {
      switchTab(saved.currentTab, { silentScroll: true, skipSave: true });
    }

    if (restoredAny) {
      showToast('Rascunho da sessão restaurado');
    }
  } catch (e) {}
}

function undoLastClear() {
  if (!state.lastCleared || !state.lastCleared.tab || !state.lastCleared.snapshot) return;
  const { tab, snapshot } = state.lastCleared;
  state.lastCleared = null;
  restoreTabSnapshot(tab, snapshot);
  saveSessionDraft();
  showToast('Consulta restaurada!');
}
