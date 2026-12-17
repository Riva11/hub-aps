/* =====================================================================
   ABA 10: VERTIGEM E TONTURA NA APS
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.vertigem = `
<!-- ================================================================= -->
<!-- ABA 10: VERTIGEM E TONTURA NA APS                                 -->
<!-- ================================================================= -->
<section id="tab-vertigem" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Vertigem e Tontura na APS</h2>
      <p class="text-xs text-slate-600">Abordagem TiTrATE, bandeiras vermelhas, protocolo HINTS Plus, Dix-Hallpike + Epley, ortostase e guia A4.</p>
    </div>
    <button type="button" onclick="printDocument('guia_vertigem', false)" class="px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold flex items-center gap-2 transition-colors">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
      Imprimir / Salvar PDF — Guia de Vertigem e Brandt-Daroff (A4)
    </button>
  </div>

  <!-- Modelos Rápidos de 1 Clique -->
  <div class="bg-cyan-50/70 rounded-2xl border border-cyan-200 p-3.5 sm:p-4 shadow-xs space-y-2">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-extrabold text-cyan-800 uppercase tracking-wide">Modelos Rápidos (1 clique — pré-preenche o caso)</span>
      <span class="text-[11px] text-cyan-700/80 hidden sm:inline">Você pode ajustar qualquer item antes de gerar o SOAP</span>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" onclick="applyVertigemPreset('vppb')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-cyan-700 hover:text-white text-cyan-800 border border-cyan-200 text-xs font-bold transition-colors">VPPB (Canal Posterior)</button>
      <button type="button" onclick="applyVertigemPreset('neurite')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-cyan-700 hover:text-white text-cyan-800 border border-cyan-200 text-xs font-bold transition-colors">Neurite Vestibular (SVA)</button>
      <button type="button" onclick="applyVertigemPreset('enxaqueca')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-cyan-700 hover:text-white text-cyan-800 border border-cyan-200 text-xs font-bold transition-colors">Enxaqueca Vestibular</button>
      <button type="button" onclick="applyVertigemPreset('ortostatica')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-cyan-700 hover:text-white text-cyan-800 border border-cyan-200 text-xs font-bold transition-colors">Hipotensão Ortostática</button>
    </div>
  </div>

  <!-- Banner de Alerta: Suspeita Central / AVC / Bandeira Vermelha -->
  <div id="vertigem-alert-banner" class="hidden bg-red-600 text-white rounded-2xl p-4 shadow-md flex items-start gap-3">
    <svg class="w-6 h-6 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
    <div>
      <h3 class="text-sm font-extrabold uppercase">Alerta Vermelho — Suspeita de Síndrome Vestibular Central / AVC / Urgência</h3>
      <p id="vertigem-alert-msg" class="text-xs text-red-50 mt-0.5">
        Sinal de alarme ou padrão central detectado. Priorizar estabilização clínica, ECG/glicemia capilar se indicado e encaminhamento IMEDIATO à UPA / Emergência (SAMU 192) para neuroimagem e avaliação neurológica.
      </p>
    </div>
  </div>

  <!-- Card 1: Classificação TiTrATE, Sintomas, Gatilhos e Bandeiras Vermelhas -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-cyan-800 uppercase tracking-wide">1. Classificação TiTrATE, Anamnese e Sinais de Alarme</h3>
      <span class="text-[11px] font-semibold text-slate-500">Timing (tempo) + Triggers (gatilhos) &rarr; Exame Dirigido</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Nome do Paciente (opcional — preenche o PDF A4)</label>
        <input id="vertigem-nome" type="text" placeholder="Ex: Maria da Silva" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Duração Típica das Crises (Timing)</label>
        <select id="vertigem-duracao" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600">
          <option value="">Selecionar duração...</option>
          <option value="Segundos (< 1 minuto)">Segundos (&lt; 1 minuto)</option>
          <option value="Segundos a minutos ao levantar">Segundos a minutos ao levantar</option>
          <option value="Minutos a horas">Minutos a horas</option>
          <option value="Contínua (≥ 24 horas)">Contínua (&ge; 24 horas)</option>
          <option value="Semanas a meses (crônica)">Semanas a meses (crônica)</option>
        </select>
      </div>
    </div>

    <!-- Síndrome TiTrATE -->
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Síndrome Vestibular (TiTrATE)</p>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <button type="button" id="vert-sind-btn-SVE-D" onclick="selectVertigemSindrome('SVE-D')" class="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-cyan-50 text-left transition-colors">
          <div class="text-xs font-extrabold text-slate-900">SVE-D</div>
          <div class="text-[11px] text-slate-600 leading-tight mt-0.5">Episódica Desencadeada</div>
        </button>
        <button type="button" id="vert-sind-btn-SVE-E" onclick="selectVertigemSindrome('SVE-E')" class="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-cyan-50 text-left transition-colors">
          <div class="text-xs font-extrabold text-slate-900">SVE-E</div>
          <div class="text-[11px] text-slate-600 leading-tight mt-0.5">Episódica Espontânea</div>
        </button>
        <button type="button" id="vert-sind-btn-SVA" onclick="selectVertigemSindrome('SVA')" class="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-cyan-50 text-left transition-colors">
          <div class="text-xs font-extrabold text-slate-900">SVA</div>
          <div class="text-[11px] text-slate-600 leading-tight mt-0.5">Vestibular Aguda (&ge;24h)</div>
        </button>
        <button type="button" id="vert-sind-btn-SVC" onclick="selectVertigemSindrome('SVC')" class="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-cyan-50 text-left transition-colors">
          <div class="text-xs font-extrabold text-slate-900">SVC</div>
          <div class="text-[11px] text-slate-600 leading-tight mt-0.5">Vestibular Crônica</div>
        </button>
      </div>
      <div id="vert-sind-guide" class="hidden mt-2.5 rounded-xl border p-3 text-xs space-y-1"></div>
    </div>

    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Características dos Sintomas</p>
      <div id="vertigem-chk-sintomas" class="flex flex-wrap gap-2"></div>
    </div>

    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Gatilhos e Fatores Associados</p>
      <div id="vertigem-chk-gatilhos" class="flex flex-wrap gap-2"></div>
    </div>

    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">História Complementar / Medicações em Uso (HDA)</label>
      <input id="vertigem-hda" type="text" placeholder="Ex: Tontura rotatória ao virar na cama há 2 dias, HAS em uso de losartana + hidroclorotiazida..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
    </div>

    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-bold text-red-700 mb-2">Bandeiras Vermelhas (Sinais de Alarme — AVC Fossa Posterior / Emergência)</p>
      <div id="vertigem-chk-alarme" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Card 2: Exames Dirigidos à Beira-Leito (HINTS Plus, Dix-Hallpike/Epley, Ortostase) -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-5">
    <h3 class="text-sm font-bold text-cyan-800 uppercase tracking-wide">2. Exames Dirigidos à Beira-Leito</h3>

    <!-- 2A. HINTS Plus -->
    <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-xs font-extrabold text-slate-900 uppercase">Protocolo HINTS + HINTS Plus (para Síndrome Vestibular Aguda — SVA contínua)</h4>
          <p class="text-[11px] text-slate-600">Regra INFARCT (sugere AVC): <strong>I</strong>mpulse <strong>N</strong>ormal, <strong>F</strong>ast-phase <strong>A</strong>lternating (nistagmo bidirecional/vertical) ou <strong>R</strong>efixation on <strong>C</strong>over <strong>T</strong>est (Skew +).</p>
        </div>
        <span id="vert-hints-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">Não avaliado</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">1. Head Impulse (HIT)</label>
          <select id="vert-hints-hi" onchange="evalVertigemHints()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-cyan-600">
            <option value="">Não realizado</option>
            <option value="alterado">Alterado — sacada corretiva (Periférico)</option>
            <option value="normal">Normal — sem sacada (ATENÇÃO: Central)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">2. Nistagmo Espontâneo</label>
          <select id="vert-hints-nist" onchange="evalVertigemHints()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-cyan-600">
            <option value="">Não avaliado</option>
            <option value="unidirecional">Horizontal unidirecional (Periférico)</option>
            <option value="central">Bidirecional / Vertical / Puro (Central!)</option>
            <option value="ausente">Ausente</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">3. Test of Skew (Cover Alternado)</label>
          <select id="vert-hints-skew" onchange="evalVertigemHints()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-cyan-600">
            <option value="">Não avaliado</option>
            <option value="ausente">Ausente — alinhamento normal (Periférico)</option>
            <option value="presente">Presente — desvio vertical (Central!)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">4. HINTS Plus: Audição Bilateral</label>
          <select id="vert-hints-audicao" onchange="evalVertigemHints()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-cyan-600">
            <option value="">Não testada</option>
            <option value="preservada">Preservada / simétrica</option>
            <option value="perda-subita">Perda auditiva súbita unilateral (AVC AICA!)</option>
          </select>
        </div>
      </div>
      <div id="vert-hints-detail" class="text-xs text-slate-600 hidden"></div>
    </div>

    <!-- 2B. Dix-Hallpike + Epley -->
    <div class="rounded-xl border border-cyan-200/80 bg-cyan-50/40 p-3.5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-xs font-extrabold text-cyan-900 uppercase">Manobra de Dix-Hallpike &amp; Reposição Canalicular de Epley (Canal Posterior)</h4>
          <p class="text-[11px] text-slate-600">Indicada na SVE-D posicional: positivo quando gera vertigem + nistagmo torsional/geotrópico com latência (2–20s), duração &lt; 60s e fadiga.</p>
        </div>
        <span id="vert-dix-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">Não realizada</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Resultado Dix-Hallpike</label>
          <select id="vert-dix-result" onchange="evalVertigemDix()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-cyan-600">
            <option value="">Não realizada</option>
            <option value="neg">Negativa bilateralmente</option>
            <option value="pos-d">Positiva à DIREITA (VPPB posterior D)</option>
            <option value="pos-e">Positiva à ESQUERDA (VPPB posterior E)</option>
            <option value="central">Atípica — imediata / sem fadiga / vertical (Central!)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Manobra de Epley Realizada?</label>
          <select id="vert-epley-realizada" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-cyan-600">
            <option value="">Não realizada</option>
            <option value="Sim — realizada com melhora imediata">Sim — melhora imediata</option>
            <option value="Sim — realizada com melhora parcial">Sim — melhora parcial</option>
            <option value="Sim — realizada sem melhora imediata">Sim — sem melhora imediata</option>
            <option value="Não tolerada (náuseas/vômitos intensos)">Não tolerada pelo paciente</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Observações da Manobra</label>
          <input id="vert-epley-resp" type="text" placeholder="Ex: Tolerou bem 1 ciclo, nistagmo cessou..." class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-cyan-600" />
        </div>
      </div>

      <!-- Passo a passo interativo da Manobra de Epley -->
      <div id="vert-epley-guide" class="hidden rounded-xl border border-cyan-300 bg-white p-3 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span id="vert-epley-title" class="text-xs font-extrabold text-cyan-800 uppercase">Passo a Passo — Manobra de Epley</span>
          <span class="text-[11px] font-semibold text-slate-500">Manter cada posição por 30–60s</span>
        </div>
        <div id="vert-epley-steps" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2"></div>
      </div>
    </div>

    <!-- 2C. Pesquisa de Hipotensão Ortostática -->
    <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-xs font-extrabold text-slate-900 uppercase">Pesquisa de Hipotensão Ortostática (PA Deitado &rarr; Em Pé 1–3 min)</h4>
          <p class="text-[11px] text-slate-600">Critério positivo: queda de PAS &ge; 20 mmHg ou PAD &ge; 10 mmHg após ortostase.</p>
        </div>
        <span id="vert-orto-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">Aguardando medidas</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">PAS Deitado (mmHg)</label>
          <input id="vert-pas-deit" type="number" oninput="calcVertigemOrtostatica()" placeholder="120" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">PAD Deitado (mmHg)</label>
          <input id="vert-pad-deit" type="number" oninput="calcVertigemOrtostatica()" placeholder="80" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">PAS Em Pé (mmHg)</label>
          <input id="vert-pas-pe" type="number" oninput="calcVertigemOrtostatica()" placeholder="100" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">PAD Em Pé (mmHg)</label>
          <input id="vert-pad-pe" type="number" oninput="calcVertigemOrtostatica()" placeholder="68" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
        </div>
      </div>
    </div>
  </div>

  <!-- Card 3: Exame Neurológico e Físico Dirigido -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-cyan-800 uppercase tracking-wide">3. Exame Neurológico e Otoscopia</h3>
      <button type="button" onclick="applyNormalEFVertigem()" class="px-3 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-bold transition-colors">
        Marcar Exame Neuro Normal
      </button>
    </div>
    <div id="vertigem-chk-ef" class="flex flex-wrap gap-2"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Achados Complementares do Exame Físico / Vitais</label>
      <input id="vertigem-ef-extra" type="text" placeholder="Ex: PA 120x80, FC 76 bpm, Tax 36.5°C, sem alterações na otoscopia ou pares cranianos..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
    </div>
  </div>

  <!-- Card 4: Medicações SUS e Cuidados -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-cyan-800 uppercase tracking-wide">4. Medicações Sintomáticas / Manejo Farmacológico</h3>
    <div class="rounded-xl border border-amber-300 bg-amber-50/80 p-3 text-xs text-amber-950">
      <strong>Atenção ao uso de supressores vestibulares (Dimenidrinato, Meclizina, Benzodiazepínicos):</strong> utilizar apenas na fase aguda intensa por no máximo <strong>48–72 horas</strong>. O uso crônico retarda a compensação vestibular central; na VPPB, o tratamento definitivo é a manobra de reposicionamento.
    </div>
    <div id="vertigem-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Prescrições / Ajustes (campo livre)</label>
      <input id="vertigem-meds-outras" type="text" placeholder="Ex: Suspenso anlodipino noturno, reduzido diurético..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
    </div>
  </div>

  <!-- Card 5: Hipótese Diagnóstica, Condutas e Seguimento -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-cyan-800 uppercase tracking-wide">5. Hipótese Diagnóstica e Condutas</h3>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Hipótese Diagnóstica (CID-10 / Descrição)</label>
      <input id="vertigem-hd" type="text" placeholder="Ex: VPPB de canal posterior direito (CID H81.1) / Neurite vestibular (H81.2) / Hipotensão ortostática..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600" />
    </div>
    <div id="vertigem-chk-condutas" class="flex flex-wrap gap-2"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Observações e Orientações Complementares</label>
      <textarea id="vertigem-notas" rows="2" placeholder="Ex: Orientados exercícios de Brandt-Daroff 2x/dia e retorno em 7 dias se recorrência..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-600"></textarea>
    </div>
  </div>

  <!-- Gerador de SOAP Vertigem -->
  <div id="soap-container-vertigem"></div>
</section>
`;

function selectVertigemSindrome(code, silent = false) {
  const keys = ['SVE-D', 'SVE-E', 'SVA', 'SVC'];
  const next = (code && state.vertigemSindrome === code && !silent) ? '' : (code || '');
  state.vertigemSindrome = next;

  keys.forEach(k => {
    const btn = document.getElementById(`vert-sind-btn-${k}`);
    if (!btn) return;
    if (k === next) {
      btn.className = 'px-3 py-2 rounded-xl border border-cyan-700 bg-cyan-700 text-white text-left transition-colors shadow-xs';
      const sub = btn.querySelectorAll('div')[1];
      if (sub) sub.className = 'text-[11px] text-cyan-50 leading-tight mt-0.5';
      const tit = btn.querySelectorAll('div')[0];
      if (tit) tit.className = 'text-xs font-extrabold text-white';
    } else {
      btn.className = 'px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-cyan-50 text-left transition-colors';
      const sub = btn.querySelectorAll('div')[1];
      if (sub) sub.className = 'text-[11px] text-slate-600 leading-tight mt-0.5';
      const tit = btn.querySelectorAll('div')[0];
      if (tit) tit.className = 'text-xs font-extrabold text-slate-900';
    }
  });

  const guideEl = document.getElementById('vert-sind-guide');
  if (guideEl) {
    const g = next ? VERTIGEM_SYNDROME_GUIDES[next] : null;
    if (!g) {
      guideEl.classList.add('hidden');
      guideEl.innerHTML = '';
    } else {
      guideEl.className = `mt-2.5 rounded-xl border p-3 text-xs space-y-1 ${g.cls}`;
      guideEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-extrabold">${escapeHtml(g.title)}</span>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/70">${escapeHtml(g.badge)}</span>
        </div>
        <div><strong>Diagnósticos diferenciais:</strong> ${escapeHtml(g.causes)}</div>
        <div><strong>Conduta imediata à beira-leito:</strong> ${escapeHtml(g.action)}</div>
      `;
    }
  }

  if (!silent && typeof onTabContentChanged === 'function') onTabContentChanged('vertigem');
}

function updateVertigemAlert() {
  const banner = document.getElementById('vertigem-alert-banner');
  const msgEl = document.getElementById('vertigem-alert-msg');
  if (!banner) return;

  const positiveRedFlags = Array.from(state.checks.vertigem.alarme).filter(t => !t.startsWith('Nega'));
  const hasRF = positiveRedFlags.length > 0;
  const hasCentral = hasRF || state.vertigemHintsCentral || state.vertigemDixCentral;
  banner.classList.toggle('hidden', !hasCentral);

  if (msgEl && hasCentral) {
    const reasons = [];
    if (state.vertigemHintsCentral) reasons.push('Protocolo HINTS / HINTS Plus sugestivo de causa CENTRAL');
    if (state.vertigemDixCentral) reasons.push('Dix-Hallpike com achado atípico/central');
    if (hasRF) reasons.push(`${positiveRedFlags.length} bandeira(s) vermelha(s) selecionada(s)`);
    msgEl.textContent = `${reasons.join(' • ')}. Priorizar estabilização clínica, ECG/HGT e encaminhamento IMEDIATO à UPA / Emergência (SAMU 192) para neuroimagem e avaliação neurológica.`;
  }
}

function evalVertigemHints(silent = false) {
  const hi = document.getElementById('vert-hints-hi')?.value || '';
  const nist = document.getElementById('vert-hints-nist')?.value || '';
  const skew = document.getElementById('vert-hints-skew')?.value || '';
  const audicao = document.getElementById('vert-hints-audicao')?.value || '';
  const badge = document.getElementById('vert-hints-badge');
  const detail = document.getElementById('vert-hints-detail');

  state.vertigemHintsCentral = false;
  state.vertigemHintsSummary = '';

  const anySelected = hi || nist || skew || audicao;
  if (!anySelected) {
    if (badge) {
      badge.textContent = 'Não avaliado';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700';
    }
    if (detail) {
      detail.classList.add('hidden');
      detail.textContent = '';
    }
    updateVertigemAlert();
    return;
  }

  const isCentral = (hi === 'normal') || (nist === 'central') || (skew === 'presente') || (audicao === 'perda-subita');
  const allThreePeripheral = (hi === 'alterado' && nist === 'unidirecional' && skew === 'ausente' && audicao !== 'perda-subita');

  const parts = [];
  if (hi) parts.push(`HIT ${hi.toUpperCase()}`);
  if (nist) parts.push(`NISTAGMO ${nist.toUpperCase()}`);
  if (skew) parts.push(`SKEW ${skew.toUpperCase()}`);
  if (audicao) parts.push(`AUDICAO ${audicao === 'perda-subita' ? 'PERDA SUBITA UNILATERAL' : 'PRESERVADA'}`);

  if (isCentral) {
    state.vertigemHintsCentral = true;
    state.vertigemHintsSummary = `HINTS PLUS SUGESTIVO DE CAUSA CENTRAL INFARCT POSITIVO (${parts.join(', ')}) INDICADA URGENCIA/NEUROIMAGEM`;
    if (badge) {
      badge.textContent = 'ALERTA: Padrão CENTRAL (Risco de AVC)';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-red-600 text-white';
    }
    if (detail) {
      detail.className = 'text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg p-2.5';
      detail.textContent = 'Um único componente central no HINTS/HINTS Plus (HIT normal na SVA, nistagmo bidirecional/vertical, Skew presente ou perda auditiva súbita) indica suspeita de AVC de fossa posterior até prova em contrário.';
    }
  } else if (allThreePeripheral) {
    state.vertigemHintsSummary = `HINTS PERIFERICO (${parts.join(', ')})`;
    if (badge) {
      badge.textContent = 'HINTS Periférico (Sugere Neurite Vestibular)';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
    }
    if (detail) {
      detail.className = 'text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5';
      detail.textContent = 'Tríade HINTS periférica completa (e sem perda auditiva aguda): favorece vestibulopatia periférica (ex: neurite vestibular), sempre mantendo avaliação da marcha/ataxia de tronco.';
    }
  } else {
    state.vertigemHintsSummary = `HINTS PARCIAL (${parts.join(', ')})`;
    if (badge) {
      badge.textContent = 'Avaliação HINTS parcial';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800';
    }
    if (detail) {
      detail.className = 'text-xs text-slate-700 bg-white border border-slate-200 rounded-lg p-2.5';
      detail.textContent = 'Complete os 3 testes do HINTS + audição caso o paciente esteja em Síndrome Vestibular Aguda (vertigem contínua com nistagmo espontâneo).';
    }
  }

  updateVertigemAlert();
  if (!silent && typeof onTabContentChanged === 'function') onTabContentChanged('vertigem');
}

function evalVertigemDix(silent = false) {
  const res = document.getElementById('vert-dix-result')?.value || '';
  const badge = document.getElementById('vert-dix-badge');
  const guide = document.getElementById('vert-epley-guide');
  const title = document.getElementById('vert-epley-title');
  const stepsEl = document.getElementById('vert-epley-steps');

  state.vertigemDixCentral = false;
  state.vertigemDixSummary = '';

  if (!res) {
    if (badge) {
      badge.textContent = 'Não realizada';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700';
    }
    if (guide) guide.classList.add('hidden');
    updateVertigemAlert();
    return;
  }

  if (res === 'pos-d' || res === 'pos-e') {
    const side = res === 'pos-d' ? 'D' : 'E';
    const sideName = side === 'D' ? 'DIREITA' : 'ESQUERDA';
    state.vertigemDixSummary = `DIX HALLPIKE POSITIVO A ${sideName} (VPPB CANAL POSTERIOR ${side})`;
    if (badge) {
      badge.textContent = `Positiva à ${sideName} — VPPB`;
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-cyan-700 text-white';
    }
    if (guide && stepsEl) {
      guide.classList.remove('hidden');
      if (title) title.textContent = `Passo a Passo — Manobra de Epley (Canal Posterior ${sideName})`;
      const steps = VERTIGEM_EPLEY_STEPS[side] || [];
      stepsEl.innerHTML = steps.map(s => `
        <div class="rounded-lg border border-cyan-200 bg-cyan-50/50 p-2.5 space-y-1">
          <div class="text-[11px] font-extrabold text-cyan-900">${escapeHtml(s.step)}</div>
          <p class="text-[11px] text-slate-700 leading-snug">${escapeHtml(s.desc)}</p>
        </div>
      `).join('');
    }
  } else if (res === 'central') {
    state.vertigemDixCentral = true;
    state.vertigemDixSummary = 'DIX HALLPIKE ATIPICO SUGESTIVO DE CAUSA CENTRAL (SEM LATENCIA OU VERTICAL PURO)';
    if (badge) {
      badge.textContent = 'ALERTA: Padrão atípico/central';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-red-600 text-white';
    }
    if (guide) guide.classList.add('hidden');
  } else {
    state.vertigemDixSummary = 'DIX HALLPIKE NEGATIVO BILATERALMENTE';
    if (badge) {
      badge.textContent = 'Negativa bilateralmente';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-800';
    }
    if (guide) guide.classList.add('hidden');
  }

  updateVertigemAlert();
  if (!silent && typeof onTabContentChanged === 'function') onTabContentChanged('vertigem');
}

function calcVertigemOrtostatica(silent = false) {
  const pasD = parseFloat(document.getElementById('vert-pas-deit')?.value);
  const padD = parseFloat(document.getElementById('vert-pad-deit')?.value);
  const pasP = parseFloat(document.getElementById('vert-pas-pe')?.value);
  const padP = parseFloat(document.getElementById('vert-pad-pe')?.value);
  const badge = document.getElementById('vert-orto-badge');

  state.vertigemOrtoPositiva = false;
  state.vertigemOrtoSummary = '';

  const hasPas = !isNaN(pasD) && !isNaN(pasP);
  const hasPad = !isNaN(padD) && !isNaN(padP);

  if (!hasPas && !hasPad) {
    if (badge) {
      badge.textContent = 'Aguardando medidas';
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700';
    }
    return;
  }

  const dPas = hasPas ? Math.round(pasD - pasP) : 0;
  const dPad = hasPad ? Math.round(padD - padP) : 0;
  const positiva = (hasPas && dPas >= 20) || (hasPad && dPad >= 10);
  state.vertigemOrtoPositiva = positiva;

  const paDeitStr = `${hasPas ? Math.round(pasD) : '?'}x${hasPad ? Math.round(padD) : '?'}`;
  const paPeStr = `${hasPas ? Math.round(pasP) : '?'}x${hasPad ? Math.round(padP) : '?'}`;
  const deltaParts = [];
  if (hasPas) deltaParts.push(`ΔPAS ${dPas > 0 ? '-' + dPas : '+' + Math.abs(dPas)} mmHg`);
  if (hasPad) deltaParts.push(`ΔPAD ${dPad > 0 ? '-' + dPad : '+' + Math.abs(dPad)} mmHg`);

  if (positiva) {
    state.vertigemOrtoSummary = `HIPOTENSAO ORTOSTATICA POSITIVA (DEITADO ${paDeitStr} PARA EM PE ${paPeStr} MMHG - QUEDA PAS ${dPas} / PAD ${dPad} MMHG)`;
    if (badge) {
      badge.textContent = `POSITIVA (${deltaParts.join(' | ')})`;
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-amber-600 text-white';
    }
  } else {
    state.vertigemOrtoSummary = `PESQUISA ORTOSTATICA NEGATIVA (DEITADO ${paDeitStr} PARA EM PE ${paPeStr} MMHG)`;
    if (badge) {
      badge.textContent = `Negativa (${deltaParts.join(' | ')})`;
      badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
    }
  }

  if (!silent && typeof onTabContentChanged === 'function') onTabContentChanged('vertigem');
}

function applyNormalEFVertigem() {
  const cont = document.getElementById('vertigem-chk-ef');
  if (!cont) return;
  const items = CHECKLIST_DATA.vertigem.ef || [];
  cont.querySelectorAll('.chip-btn').forEach(btn => {
    if (items.includes(btn.textContent)) {
      state.checks.vertigem.ef.add(btn.textContent);
      btn.classList.add('active-cyan');
    }
  });
  if (typeof onTabContentChanged === 'function') onTabContentChanged('vertigem');
  showToast('Exame neurológico normal marcado!');
}

function applyVertigemPreset(key) {
  const p = VERTIGEM_PRESETS[key];
  if (!p) return;
  clearTab('vertigem', false);

  if (p.sindrome) selectVertigemSindrome(p.sindrome, true);
  const durEl = document.getElementById('vertigem-duracao');
  if (durEl) durEl.value = p.duracao || '';
  const hdEl = document.getElementById('vertigem-hd');
  if (hdEl) hdEl.value = p.hd || '';
  const efExtraEl = document.getElementById('vertigem-ef-extra');
  if (efExtraEl) efExtraEl.value = p.efExtra || '';

  applyChipsPreset('vertigem-chk-sintomas', 'vertigem', 'sintomas', p.sintomas || []);
  applyChipsPreset('vertigem-chk-gatilhos', 'vertigem', 'gatilhos', p.gatilhos || []);
  applyChipsPreset('vertigem-chk-alarme', 'vertigem', 'alarme', p.alarme || []);
  applyChipsPreset('vertigem-chk-condutas', 'vertigem', 'condutas', p.condutas || []);

  if (p.normalEF) {
    applyChipsPreset('vertigem-chk-ef', 'vertigem', 'ef', CHECKLIST_DATA.vertigem.ef || []);
  }

  if (p.hints) {
    const hiEl = document.getElementById('vert-hints-hi');
    const nistEl = document.getElementById('vert-hints-nist');
    const skewEl = document.getElementById('vert-hints-skew');
    const audEl = document.getElementById('vert-hints-audicao');
    if (hiEl) hiEl.value = p.hints.hi || '';
    if (nistEl) nistEl.value = p.hints.nist || '';
    if (skewEl) skewEl.value = p.hints.skew || '';
    if (audEl) audEl.value = p.hints.audicao || '';
    evalVertigemHints(true);
  }

  if (p.dixResult) {
    const dixEl = document.getElementById('vert-dix-result');
    const epleyEl = document.getElementById('vert-epley-realizada');
    const epleyRespEl = document.getElementById('vert-epley-resp');
    if (dixEl) dixEl.value = p.dixResult;
    if (epleyEl) epleyEl.value = p.epleyRealizada || '';
    if (epleyRespEl) epleyRespEl.value = p.epleyResp || '';
    evalVertigemDix(true);
  }

  if (p.orto) {
    const pasD = document.getElementById('vert-pas-deit');
    const padD = document.getElementById('vert-pad-deit');
    const pasP = document.getElementById('vert-pas-pe');
    const padP = document.getElementById('vert-pad-pe');
    if (pasD) pasD.value = p.orto.pasDeit || '';
    if (padD) padD.value = p.orto.padDeit || '';
    if (pasP) pasP.value = p.orto.pasPe || '';
    if (padP) padP.value = p.orto.padPe || '';
    calcVertigemOrtostatica(true);
  }

  (p.medIdxs || []).forEach(idx => {
    const chk = document.getElementById(`vertigem-med-chk-${idx}`);
    if (chk) chk.checked = true;
  });

  syncAllMedRowStyles('vertigem');
  updateVertigemAlert();
  onTabContentChanged('vertigem');
  showToast('Modelo rápido de Vertigem aplicado!');
}
