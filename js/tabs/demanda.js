/* =====================================================================
   ABA: DEMANDA ESPONTÂNEA
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.demanda = `
<!-- ================================================================= -->
<!-- ABA 8: DEMANDA ESPONTÂNEA (QUEIXAS AGUDAS NA APS)                 -->
<!-- ================================================================= -->
<section id="tab-demanda" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Demanda Espontânea (Atendimento Agudo na APS)</h2>
      <p class="text-xs text-slate-600">Acolhimento rápido de queixas agudas, triagem de gravidade, exame físico dirigido, prescrição SUS e SOAP.</p>
    </div>
  </div>

  <!-- Modelos Rápidos de 1 Clique (QoL para agilizar o plantão/acolhimento) -->
  <div class="bg-rose-50/70 rounded-2xl border border-rose-200 p-3.5 sm:p-4 shadow-xs space-y-2">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-extrabold text-rose-800 uppercase tracking-wide">Modelos Rápidos (1 clique — pré-preenche o caso)</span>
      <span class="text-[11px] text-rose-700/80 hidden sm:inline">Você pode ajustar qualquer item antes de gerar o SOAP</span>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" onclick="applyDemandaPreset('ivas')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-600 hover:text-white text-rose-800 border border-rose-200 text-xs font-bold transition-colors">IVAS / Gripe</button>
      <button type="button" onclick="applyDemandaPreset('amigdalite')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-600 hover:text-white text-rose-800 border border-rose-200 text-xs font-bold transition-colors">Amigdalite</button>
      <button type="button" onclick="applyDemandaPreset('itu')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-600 hover:text-white text-rose-800 border border-rose-200 text-xs font-bold transition-colors">ITU Não Complicada</button>
      <button type="button" onclick="applyDemandaPreset('geca')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-600 hover:text-white text-rose-800 border border-rose-200 text-xs font-bold transition-colors">GECA / Diarreia</button>
      <button type="button" onclick="applyDemandaPreset('lombalgia')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-600 hover:text-white text-rose-800 border border-rose-200 text-xs font-bold transition-colors">Lombalgia Aguda</button>
      <button type="button" onclick="applyDemandaPreset('asma')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-600 hover:text-white text-rose-800 border border-rose-200 text-xs font-bold transition-colors">Crise de Asma Leve</button>
    </div>
  </div>

  <!-- Banner de Alerta de Gravidade / UPA -->
  <div id="demanda-alert-banner" class="hidden bg-red-600 text-white rounded-2xl p-4 shadow-md flex items-start gap-3">
    <svg class="w-6 h-6 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
    <div>
      <h3 class="text-sm font-extrabold uppercase">Alerta de Gravidade — Avaliar Encaminhamento Imediato (UPA / SAMU 192)</h3>
      <p class="text-xs text-red-50 mt-0.5">
        Sinal de alarme marcado. Priorizar estabilização clínica na sala de observação, monitorização de sinais vitais e acionamento de transporte/encaminhamento para serviço de urgência e emergência.
      </p>
    </div>
  </div>

  <!-- Queixa Principal / Síndrome Clínica e Sinais de Alarme -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-rose-700 uppercase tracking-wide">Queixa Principal / Síndrome Aguda</h3>
    <div id="demanda-chk-queixas" class="flex flex-wrap gap-2"></div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Tempo de Evolução</label>
        <input id="demanda-tempo" type="text" placeholder="Ex: 3 dias" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
      <div class="sm:col-span-2">
        <label class="block text-xs font-semibold text-slate-600 mb-1">História da Doença Atual (HDA) / Sintomas Associados</label>
        <input id="demanda-hda" type="text" placeholder="Ex: Febre não aferida, odinofagia, nega dispneia, nega alergias medicamentosas..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
    </div>

    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-bold text-red-700 mb-2">Sinais de Alarme / Bandeiras Vermelhas</p>
      <div id="demanda-chk-alarme" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Sinais Vitais e Exame Físico Dirigido -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-rose-700 uppercase tracking-wide">Sinais Vitais e Exame Físico Dirigido</h3>
      <button type="button" onclick="applyNormalEFDemanda()" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors">
        Marcar Exame Normal
      </button>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">PA (mmHg)</label>
        <input id="demanda-pa" type="text" placeholder="120x80" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">FC (bpm)</label>
        <input id="demanda-fc" type="number" placeholder="78" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">FR (irpm)</label>
        <input id="demanda-fr" type="number" placeholder="16" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Tax (°C)</label>
        <input id="demanda-tax" type="text" placeholder="36.6" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">SpO2 (%)</label>
        <input id="demanda-spo2" type="number" placeholder="98" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">HGT (mg/dL)</label>
        <input id="demanda-hgt" type="number" placeholder="105" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
      </div>
    </div>

    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Achados do Exame Físico</p>
      <div id="demanda-chk-ef" class="flex flex-wrap gap-2"></div>
    </div>

    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outros Achados de Exame Físico / Testes Rápidos</label>
      <input id="demanda-ef-extra" type="text" placeholder="Ex: Teste rápido COVID/Dengue negativo, oroscopia sem exsudato..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
    </div>
  </div>

  <!-- Medicações Agudas (SUS) -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-rose-700 uppercase tracking-wide">Medicações Agudas / Sintomáticos e Antibióticos (SUS)</h3>
    <div id="demanda-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Medicações (campo livre)</label>
      <input id="demanda-meds-outras" type="text" placeholder="Ex: Fosfomicina 3g dose única, colírio lubrificante..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
    </div>
  </div>

  <!-- Hipótese Diagnóstica e Condutas Rápidas -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-rose-700 uppercase tracking-wide">Hipótese Diagnóstica e Condutas</h3>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Hipótese Diagnóstica / CID (opcional — vai para o "A")</label>
      <input id="demanda-hd" type="text" placeholder="Ex: Infecção de vias aéreas superiores (J06), ITU não complicada (N39.0)..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-600" />
    </div>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Condutas Rápidas (Plano — P)</p>
      <div id="demanda-chk-condutas" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Gerador de SOAP Demanda Espontânea -->
  <div id="soap-container-demanda"></div>
</section>
`;

// Demanda Espontânea: Alertas, Exame Normal e Presets
function updateDemandaAlert() {
  const hasAlarme = state.checks.demanda.alarme.size > 0;
  document.getElementById('demanda-alert-banner').classList.toggle('hidden', !hasAlarme);
}

function applyNormalEFDemanda() {
  const defaults = [
    'BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril',
    'AR: MV presente bilateralmente sem ruídos adventícios',
    'ACV: RCR em 2T, BNF, sem sopros',
    'Abdome flácido, indolor, RHA+, sem visceromegalias ou DB'
  ];
  const cont = document.getElementById('demanda-chk-ef');
  if (!cont) return;
  cont.querySelectorAll('.chip-btn').forEach(btn => {
    if (defaults.includes(btn.textContent)) {
      state.checks.demanda.ef.add(btn.textContent);
      btn.classList.add('active-rose');
    }
  });
  showToast('Exame físico normal marcado!');
}

function applyDemandaPreset(key) {
  const p = DEMANDA_PRESETS[key];
  if (!p) return;
  clearTab('demanda', false);

  document.getElementById('demanda-tempo').value = p.tempo || '';
  document.getElementById('demanda-hda').value = p.hda || '';
  document.getElementById('demanda-hd').value = p.hd || '';

  const markChips = (containerId, group, list) => {
    const cont = document.getElementById(containerId);
    if (!cont) return;
    cont.querySelectorAll('.chip-btn').forEach(btn => {
      if (list.includes(btn.textContent)) {
        state.checks.demanda[group].add(btn.textContent);
        btn.classList.add('active-rose');
      }
    });
  };

  markChips('demanda-chk-queixas', 'queixas', p.queixas || []);
  markChips('demanda-chk-ef', 'ef', p.ef || []);
  markChips('demanda-chk-condutas', 'condutas', p.condutas || []);

  (p.medIdxs || []).forEach(idx => {
    const chk = document.getElementById(`demanda-med-chk-${idx}`);
    if (chk) chk.checked = true;
  });
  showToast('Modelo rápido aplicado! Ajuste o que precisar e clique em Gerar SOAP.');
}
