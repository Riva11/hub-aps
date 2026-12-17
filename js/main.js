/* =====================================================================
   INICIALIZAÇÃO GERAL DO HUB APS — MONTAGEM DAS ABAS E BOOTSTRAP
   ===================================================================== */
const TAB_ORDER = [
  'inicio',
  'dm2',
  'has',
  'sm',
  'renovacao',
  'fibro',
  'puericultura',
  'demanda',
  'prenatal',
  'vertigem'
];

const NAV_TAB_ORDER = [
  'inicio',
  'demanda',
  'dm2',
  'has',
  'sm',
  'renovacao',
  'fibro',
  'puericultura',
  'prenatal',
  'vertigem'
];

function mountTabs() {
  const container = document.getElementById('tabs-container');
  if (!container || !window.HUB_TABS) return;
  container.innerHTML = TAB_ORDER.map((id) => window.HUB_TABS[id] || '').join('\n');
}

function bindAutoTabListeners() {
  const container = document.getElementById('tabs-container');
  if (!container) return;
  const handleFieldEvent = (e) => {
    const target = e.target;
    if (!target || !target.id) return;
    if (target.id.startsWith('soap-')) return;
    const section = target.closest('.tab-panel');
    if (!section || !section.id || !section.id.startsWith('tab-')) return;
    const tab = section.id.slice(4);
    if (tab && tab !== 'inicio' && typeof onTabContentChanged === 'function') {
      onTabContentChanged(tab);
    }
  };
  container.addEventListener('input', handleFieldEvent);
  container.addEventListener('change', handleFieldEvent);
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeConfigModal();
    closePrintModal();
    closeCalcModal();
    return;
  }

  if (e.altKey && !e.ctrlKey && !e.metaKey && ((e.key >= '1' && e.key <= '9') || e.key === '0')) {
    const idx = e.key === '0' ? 9 : parseInt(e.key, 10) - 1;
    if (NAV_TAB_ORDER[idx]) {
      e.preventDefault();
      switchTab(NAV_TAB_ORDER[idx]);
    }
    return;
  }

  if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === 'KeyC' || (e.key && e.key.toLowerCase() === 'c'))) {
    e.preventDefault();
    openCalcModal();
    return;
  }

  if (e.altKey && !e.ctrlKey && !e.metaKey && state.currentTab && state.currentTab !== 'inicio') {
    const k = (e.key || '').toLowerCase();
    if (k === 's' || k === 'o' || k === 'a' || k === 'p') {
      e.preventDefault();
      quickCopySOAP(k.toUpperCase());
      return;
    }
    if (k === 'n') {
      e.preventDefault();
      if (typeof quickCopyNextSOAP === 'function') quickCopyNextSOAP();
      return;
    }
  }

  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    if (state.currentTab && state.currentTab !== 'inicio') {
      e.preventDefault();
      generateSOAP(state.currentTab, { silent: false, preserveManual: false });
      scrollToCurrentSOAP();
    }
  }
});


function initApp() {
  mountTabs();

  applyLogosFromConfig();
  updateClock();
  setInterval(updateClock, 1000);

  // DM2
  renderChips('dm2-chk-geral', 'dm2', 'geral', CHECKLIST_DATA.dm2.geral);
  renderChips('dm2-chk-rastreio', 'dm2', 'rastreio', CHECKLIST_DATA.dm2.rastreio);
  renderChips('dm2-chk-pes', 'dm2', 'pes', CHECKLIST_DATA.dm2.pes);

  // HAS
  renderChips('has-chk-geral', 'has', 'geral', CHECKLIST_DATA.has.geral);
  renderChips('has-chk-loa', 'has', 'loa', CHECKLIST_DATA.has.loa);
  renderChips('has-chk-condutas', 'has', 'condutas', CHECKLIST_DATA.has.condutas);

  // Saúde Mental
  renderChips('sm-chk-sintomas', 'sm', 'sintomas', CHECKLIST_DATA.sm.sintomas, 'indigo');
  renderChips('sm-chk-urgencia', 'sm', 'urgencia', CHECKLIST_DATA.sm.urgencia, 'danger');
  renderChips('sm-chk-condutas', 'sm', 'condutas', CHECKLIST_DATA.sm.condutas, 'indigo');
  renderChips('sm-ep-aparencia', 'sm', 'examePsiquico', CHECKLIST_DATA.examePsiquico.aparencia, 'indigo');
  renderChips('sm-ep-consciencia', 'sm', 'examePsiquico', CHECKLIST_DATA.examePsiquico.consciencia, 'indigo');
  renderChips('sm-ep-humor', 'sm', 'examePsiquico', CHECKLIST_DATA.examePsiquico.humor, 'indigo');
  renderChips('sm-ep-pensamento', 'sm', 'examePsiquico', CHECKLIST_DATA.examePsiquico.pensamento, 'indigo');
  renderChips('sm-ep-senso', 'sm', 'examePsiquico', CHECKLIST_DATA.examePsiquico.senso, 'indigo');
  renderChips('sm-ep-insight', 'sm', 'examePsiquico', CHECKLIST_DATA.examePsiquico.insight, 'indigo');

  // Renovação
  renderChips('ren-chk-seguro', 'renovacao', 'seguro', CHECKLIST_DATA.renovacao.seguro);
  renderChips('ren-chk-comorb', 'renovacao', 'comorb', CHECKLIST_DATA.renovacao.comorb);
  renderChips('ren-chk-sm-diag', 'renovacao', 'smDiag', CHECKLIST_DATA.renovacao.smDiag, 'indigo');
  renderChips('ren-meds-cv', 'renovacao', 'meds', CHECKLIST_DATA.renovacao.medsCV);
  renderChips('ren-meds-endo', 'renovacao', 'meds', CHECKLIST_DATA.renovacao.medsEndo);
  renderChips('ren-meds-sm', 'renovacao', 'meds', CHECKLIST_DATA.renovacao.medsSM);
  renderChips('ren-meds-outros', 'renovacao', 'meds', CHECKLIST_DATA.renovacao.medsOutros);

  // Fibromialgia
  renderChips('fibro-chk-sintomas', 'fibro', 'sintomas', CHECKLIST_DATA.fibro.sintomas, 'violet');
  renderChips('fibro-chk-redflags', 'fibro', 'redflags', CHECKLIST_DATA.fibro.redflags, 'danger');
  renderChips('fibro-chk-condutas', 'fibro', 'condutas', CHECKLIST_DATA.fibro.condutas, 'violet');
  renderTenderPoints();
  syncEVA('num');
  calcACR();

  // Puericultura
  renderChips('pueri-chk-geral', 'puericultura', 'geral', CHECKLIST_DATA.puericultura.geral, 'teal');
  renderChips('pueri-chk-ferro', 'puericultura', 'ferro', CHECKLIST_DATA.puericultura.ferro, 'teal');
  selectPueriAge(6, true);

  // Demanda Espontânea
  renderChips('demanda-chk-queixas', 'demanda', 'queixas', CHECKLIST_DATA.demanda.queixas, 'rose');
  renderChips('demanda-chk-alarme', 'demanda', 'alarme', CHECKLIST_DATA.demanda.alarme, 'danger');
  renderChips('demanda-chk-ef', 'demanda', 'ef', CHECKLIST_DATA.demanda.ef, 'rose');
  renderChips('demanda-chk-condutas', 'demanda', 'condutas', CHECKLIST_DATA.demanda.condutas, 'rose');

  // Pré-Natal
  renderChips('prenatal-chk-queixas', 'prenatal', 'queixas', CHECKLIST_DATA.prenatal.queixas, 'pink');
  renderChips('prenatal-chk-comorb', 'prenatal', 'comorb', CHECKLIST_DATA.prenatal.comorb, 'pink');
  renderChips('prenatal-chk-previas', 'prenatal', 'previas', CHECKLIST_DATA.prenatal.previas, 'pink');
  renderChips('prenatal-chk-drogas', 'prenatal', 'drogas', CHECKLIST_DATA.prenatal.drogas, 'pink');
  renderChips('prenatal-chk-social', 'prenatal', 'social', CHECKLIST_DATA.prenatal.social, 'pink');
  renderChips('prenatal-chk-alarme', 'prenatal', 'alarme', CHECKLIST_DATA.prenatal.alarme, 'danger');
  renderChips('prenatal-chk-pe-alto', 'prenatal', 'peAlto', CHECKLIST_DATA.prenatal.peAlto, 'pink');
  renderChips('prenatal-chk-pe-mod', 'prenatal', 'peMod', CHECKLIST_DATA.prenatal.peMod, 'pink');
  renderChips('prenatal-chk-pnar', 'prenatal', 'pnar', CHECKLIST_DATA.prenatal.pnar, 'pink');
  renderChips('prenatal-chk-exames', 'prenatal', 'exames', CHECKLIST_DATA.prenatal.exames, 'pink');
  renderChips('prenatal-chk-vacinas', 'prenatal', 'vacinas', CHECKLIST_DATA.prenatal.vacinas, 'pink');
  renderChips('prenatal-chk-sifilis', 'prenatal', 'sifilis', CHECKLIST_DATA.prenatal.sifilis, 'pink');
  renderChips('prenatal-chk-condutas', 'prenatal', 'condutas', CHECKLIST_DATA.prenatal.condutas, 'pink');
  selectPrenatalTrimestre(1);
  evalPrenatalRisk();
  evalPrenatalSifilis();

  // Diabetes Gestacional (DMG)
  renderChips('dmg-chk-adesao', 'dmg', 'adesao', CHECKLIST_DATA.dmg.adesao, 'sky');
  renderChips('dmg-chk-condutas', 'dmg', 'condutas', CHECKLIST_DATA.dmg.condutas, 'sky');

  // Medicações com dose
  renderMedsWithDose('dm2-meds-list', 'dm2', MEDS_WITH_DOSE.dm2);
  renderMedsWithDose('has-meds-list', 'has', MEDS_WITH_DOSE.has);
  renderMedsWithDose('sm-meds-list', 'sm', MEDS_WITH_DOSE.sm);
  renderMedsWithDose('fibro-meds-list', 'fibro', MEDS_WITH_DOSE.fibro);
  renderMedsWithDose('pueri-meds-list', 'puericultura', MEDS_WITH_DOSE.puericultura);
  renderMedsWithDose('demanda-meds-list', 'demanda', MEDS_WITH_DOSE.demanda);
  renderMedsWithDose('prenatal-meds-list', 'prenatal', MEDS_WITH_DOSE.prenatal);

  // Vertigem na APS
  renderChips('vertigem-chk-sintomas', 'vertigem', 'sintomas', CHECKLIST_DATA.vertigem.sintomas, 'cyan');
  renderChips('vertigem-chk-gatilhos', 'vertigem', 'gatilhos', CHECKLIST_DATA.vertigem.gatilhos, 'cyan');
  renderChips('vertigem-chk-alarme', 'vertigem', 'alarme', CHECKLIST_DATA.vertigem.alarme, 'danger');
  renderChips('vertigem-chk-ef', 'vertigem', 'ef', CHECKLIST_DATA.vertigem.ef, 'cyan');
  renderChips('vertigem-chk-condutas', 'vertigem', 'condutas', CHECKLIST_DATA.vertigem.condutas, 'cyan');
  renderMedsWithDose('vertigem-meds-list', 'vertigem', MEDS_WITH_DOSE.vertigem);
  evalVertigemHints(true);
  evalVertigemDix(true);
  updateVertigemAlert();

  // Blocos SOAP
  renderSOAPBlocks();

  // Auto-SOAP, cabeçalho compacto e restauração de rascunho da sessão
  bindAutoTabListeners();
  initCompactHeader();
  if (typeof restoreSessionDraft === 'function') restoreSessionDraft();
  syncQuickBarCopyState(state.currentTab);
}

document.addEventListener('DOMContentLoaded', initApp);
