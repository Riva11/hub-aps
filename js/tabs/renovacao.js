/* =====================================================================
   ABA: RENOVAÇÃO CONTÍNUA
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.renovacao = `
<!-- ================================================================= -->
<!-- ABA 5: RENOVAÇÃO DE MEDICAÇÃO DE USO CONTÍNUO                     -->
<!-- ================================================================= -->
<section id="tab-renovacao" class="tab-panel hidden space-y-5">
  <div>
    <h2 class="text-xl font-extrabold text-slate-900">Renovação de Medicação de Uso Contínuo</h2>
    <p class="text-xs text-slate-600">Conferência segura de receitas contínuas, seleção rápida de medicações do SUS e SOAP.</p>
  </div>

  <!-- Checklist de Renovação Segura e Comorbidades -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-amber-700 uppercase tracking-wide">Checklist de Renovação Segura e Comorbidades</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Critérios de Segurança</p>
      <div id="ren-chk-seguro" class="flex flex-wrap gap-2"></div>
    </div>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Comorbidades Principais</p>
      <div id="ren-chk-comorb" class="flex flex-wrap gap-2"></div>
    </div>
    <div id="ren-sm-diag-box" class="hidden rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 space-y-2">
      <p class="text-xs font-bold text-indigo-800">Saúde Mental — Especificar Diagnóstico:</p>
      <div id="ren-chk-sm-diag" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Parâmetros da Receita e Sinais Vitais -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-amber-700 uppercase tracking-wide">Parâmetros da Receita e Dados Rápidos</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo de Receita</label>
        <select id="ren-tipo" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="RECEITA SIMPLES">Receita Simples</option>
          <option value="RECEITA DE CONTROLE ESPECIAL C1">Controle Especial (C1)</option>
          <option value="NOTIFICACAO DE RECEITA B1">Notificação B1</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Validade / Duração</label>
        <select id="ren-validade" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="30 DIAS">30 dias</option>
          <option value="60 DIAS">60 dias</option>
          <option value="90 DIAS" selected>90 dias</option>
          <option value="180 DIAS">180 dias</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA (mmHg)</label>
        <input id="ren-pa" type="text" placeholder="Ex: 128x80" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Glicemia / HGT (mg/dL)</label>
        <input id="ren-hgt" type="text" placeholder="Ex: 112" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
      </div>
    </div>
  </div>

  <!-- Medicações Contínuas do SUS por Grupo -->
  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-amber-700 uppercase tracking-wide">Medicações Contínuas do SUS (Seleção Rápida)</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <p class="text-xs font-bold text-slate-700 mb-2">Cardiovascular</p>
        <div id="ren-meds-cv" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-bold text-slate-700 mb-2">Endócrino / Metabólico</p>
        <div id="ren-meds-endo" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-bold text-slate-700 mb-2">Saúde Mental</p>
        <div id="ren-meds-sm" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <p class="text-xs font-bold text-slate-700 mb-2">Outros</p>
        <div id="ren-meds-outros" class="flex flex-wrap gap-1.5"></div>
      </div>
    </div>

    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Lista de Posologias e Observações (campo livre)</label>
      <textarea id="ren-posologia" rows="3" placeholder="Ex: Losartana 50mg 12/12h, Metformina 850mg 2x/dia, Levotiroxina 50mcg em jejum..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-600"></textarea>
    </div>
  </div>

  <!-- Gerador de SOAP Renovação -->
  <div id="soap-container-renovacao"></div>
</section>
`;

function updateRenovacaoSmVisibility() {
  const box = document.getElementById('ren-sm-diag-box');
  if (!box) return;
  const hasSm = state.checks.renovacao.comorb.has('Saúde Mental') || state.checks.renovacao.smDiag.size > 0;
  box.classList.toggle('hidden', !hasSm);
}
