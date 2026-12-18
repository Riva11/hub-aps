/* =====================================================================
   ABA: PRÉ-NATAL E SUB-ABAS
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.prenatal = `
<!-- ================================================================= -->
<!-- ABA 9: PRÉ-NATAL (ACOMPANHAMENTO GESTACIONAL NA APS)              -->
<!-- ================================================================= -->
<section id="tab-prenatal" class="tab-panel hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900">Pré-Natal (Acompanhamento Gestacional na APS)</h2>
      <p class="text-xs text-slate-600">Cálculo de IG/DPP, rotina de exames por trimestre, vacinas, suplementação SUS, PDF e SOAP.</p>
    </div>
    <button onclick="printDocument('guia_prenatal', false)" class="px-3.5 py-2 rounded-xl bg-pink-700 hover:bg-pink-800 text-white text-xs font-bold flex items-center gap-1.5">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
      Imprimir / Salvar PDF — Guia da Gestante (A4)
    </button>
  </div>

  <!-- Sub-abas Internas do Pré-Natal -->
  <div class="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 p-2 shadow-xs">
    <div class="flex flex-wrap items-center gap-2">
      <button type="button" id="pn-subnav-rotina" onclick="switchPrenatalSubtab('rotina')" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-pink-700 text-white shadow-xs transition-colors">
        Consulta de Rotina
      </button>
      <button type="button" id="pn-subnav-sifilis" onclick="switchPrenatalSubtab('sifilis')" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-900 transition-colors flex items-center gap-1.5">
        <span>Sífilis na Gestação (PCDT-IST)</span>
        <span id="pn-subnav-sif-dot" class="hidden w-2 h-2 rounded-full bg-amber-500"></span>
      </button>
      <button type="button" id="pn-subnav-dmg" onclick="switchPrenatalSubtab('dmg')" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-900 transition-colors flex items-center gap-1.5">
        <span>DM Gestacional (DMG)</span>
        <span id="pn-subnav-dmg-dot" class="hidden w-2 h-2 rounded-full bg-sky-600"></span>
      </button>
    </div>
    <span class="text-[11px] font-semibold text-slate-500 px-2">Tudo vai para o mesmo SOAP unificado abaixo</span>
  </div>

  <!-- Banner de Alerta Obstétrico -->
  <div id="prenatal-alert-banner" class="hidden bg-red-600 text-white rounded-2xl p-4 shadow-md flex items-start gap-3">
    <svg class="w-6 h-6 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
    <div>
      <h3 class="text-sm font-extrabold uppercase">Alerta Obstétrico — Avaliar Encaminhamento Imediato à Maternidade</h3>
      <p class="text-xs text-red-50 mt-0.5">
        Sinal de alarme obstétrico marcado. Avaliar estabilidade materna e vitalidade fetal (PA, BCF) e encaminhar imediatamente para Maternidade de Referência / Urgência Obstétrica (ou SAMU 192 se gravidade).
      </p>
    </div>
  </div>

  <!-- SUB-ABA 1: CONSULTA DE ROTINA DO PRÉ-NATAL -->
  <div id="pn-subtab-rotina" class="space-y-5">

  <!-- Modelos Rápidos de 1 Clique Pré-Natal -->
  <div class="bg-pink-50/70 rounded-2xl border border-pink-200 p-3.5 sm:p-4 shadow-xs space-y-2">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-extrabold text-pink-800 uppercase tracking-wide">Modelos Rápidos (1 clique)</span>
      <span class="text-[11px] text-pink-800/80 hidden sm:inline">Pré-preenche rotina e atualiza o SOAP</span>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" onclick="applyPrenatalPreset('primeira')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-pink-700 hover:text-white text-pink-800 border border-pink-200 text-xs font-bold transition-colors">1ª Consulta (Abertura)</button>
      <button type="button" onclick="applyPrenatalPreset('retorno')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-pink-700 hover:text-white text-pink-800 border border-pink-200 text-xs font-bold transition-colors">Retorno Risco Habitual</button>
      <button type="button" onclick="applyPrenatalPreset('segundoTri')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-pink-700 hover:text-white text-pink-800 border border-pink-200 text-xs font-bold transition-colors">2º Trimestre (TOTG + dTpa)</button>
    </div>
  </div>

  <!-- Identificação Obstétrica e Calculadora de IG / DPP -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-pink-700 uppercase tracking-wide">Identificação Obstétrica, IG e DPP</h3>
      <span id="prenatal-ig-badge" class="hidden text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-800"></span>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <div class="col-span-2 sm:col-span-1">
        <label class="block text-xs font-semibold text-slate-600 mb-1">Nome da Gestante (p/ PDF)</label>
        <input id="prenatal-nome" type="text" placeholder="Ex: Ana Paula" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">G / P / A</label>
        <input id="prenatal-gpa" type="text" placeholder="Ex: G2P1A0" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">DUM</label>
        <input id="prenatal-dum" type="date" onchange="calcPrenatalIG()" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">IG pela USG (opcional)</label>
        <input id="prenatal-ig-usg" type="text" oninput="updatePrenatalUsgHighlight()" placeholder="Ex: 24s3d" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Tipagem ABO / Rh</label>
        <select id="prenatal-abo" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
          <option value="">Selecionar</option>
          <option value="A POSITIVO">A+</option>
          <option value="A NEGATIVO">A-</option>
          <option value="B POSITIVO">B+</option>
          <option value="B NEGATIVO">B-</option>
          <option value="AB POSITIVO">AB+</option>
          <option value="AB NEGATIVO">AB-</option>
          <option value="O POSITIVO">O+</option>
          <option value="O NEGATIVO">O-</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Risco Gestacional</label>
        <select id="prenatal-risco" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600">
          <option value="RISCO HABITUAL">Risco Habitual</option>
          <option value="ALTO RISCO COMPARTILHADO PNAR">Alto Risco (PNAR)</option>
        </select>
      </div>
    </div>

    <!-- Status Rápido de Toxoplasmose (sincronizado com Exames e Plano P) -->
    <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold text-amber-900 uppercase tracking-wide">Toxoplasmose na Gestação</span>
        <div class="flex flex-wrap gap-1.5" id="pn-toxo-quick-btns">
          <button type="button" data-toxo="IGG POSITIVO / IGM NEGATIVO (IMUNE)" onclick="setPrenatalToxoQuick('IGG POSITIVO / IGM NEGATIVO (IMUNE)')" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-emerald-50 text-slate-700 text-[11px] font-bold transition-colors">Imune (IgG+ / IgM-)</button>
          <button type="button" data-toxo="IGG NEGATIVO / IGM NEGATIVO (SUSCETIVEL)" onclick="setPrenatalToxoQuick('IGG NEGATIVO / IGM NEGATIVO (SUSCETIVEL)')" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-amber-100 text-slate-700 text-[11px] font-bold transition-colors">Suscetível (IgG- / IgM-)</button>
          <button type="button" data-toxo="IGM POSITIVO - INICIAR ESPIRAMICINA E AVIDEZ" onclick="setPrenatalToxoQuick('IGM POSITIVO - INICIAR ESPIRAMICINA E AVIDEZ')" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-red-100 text-slate-700 text-[11px] font-bold transition-colors">IgM+ (Aguda)</button>
          <button type="button" data-toxo="PENDENTE" onclick="setPrenatalToxoQuick('PENDENTE')" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-600 text-[11px] font-semibold transition-colors">Pendente</button>
        </div>
      </div>
      <p id="pn-toxo-quick-note" class="hidden text-[11px] font-semibold text-amber-900 bg-amber-100/80 border border-amber-300 rounded-lg px-2.5 py-1.5"></p>
    </div>

    <!-- Controle de Ultrassom pelo SUS (Janelas por Semanas — sem campo de laudo) -->
    <div class="rounded-xl border border-pink-200 bg-pink-50/40 p-3.5 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-extrabold text-pink-800 uppercase tracking-wide">Ultrassom pelo SUS — Controle de Semanas</span>
          <span class="text-[11px] text-slate-500 ml-1.5 hidden sm:inline">Marque o status para não perder a janela (resultado vai direto no PEC)</span>
        </div>
        <span id="pn-usg-ig-hint" class="text-[11px] font-bold text-pink-800"></span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        <div id="pn-usg-card-t1" class="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1.5 transition-all">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-extrabold text-slate-800">1º Trim (8–13s6d)</span>
            <span id="pn-usg-badge-t1" class="hidden text-[10px] font-extrabold px-2 py-0.5 rounded-full"></span>
          </div>
          <p class="text-[11px] text-slate-500">Datação (CCN), vitalidade, TN (11–13s6d)</p>
          <div class="flex gap-1 pt-0.5">
            <button type="button" data-usg="t1" data-st="FEITO" onclick="setPrenatalUsgStatus('t1','FEITO')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-emerald-50">Feito</button>
            <button type="button" data-usg="t1" data-st="SOLICITADO" onclick="setPrenatalUsgStatus('t1','SOLICITADO')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-amber-50">Solicitado</button>
            <button type="button" data-usg="t1" data-st="PENDENTE" onclick="setPrenatalUsgStatus('t1','PENDENTE')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-rose-50">Pendente</button>
          </div>
        </div>
        <div id="pn-usg-card-t2" class="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1.5 transition-all">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-extrabold text-slate-800">Morfológica (20–24s)</span>
            <span id="pn-usg-badge-t2" class="hidden text-[10px] font-extrabold px-2 py-0.5 rounded-full"></span>
          </div>
          <p class="text-[11px] text-slate-500">Anatomia fetal, placenta, colo uterino</p>
          <div class="flex gap-1 pt-0.5">
            <button type="button" data-usg="t2" data-st="FEITO" onclick="setPrenatalUsgStatus('t2','FEITO')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-emerald-50">Feito</button>
            <button type="button" data-usg="t2" data-st="SOLICITADO" onclick="setPrenatalUsgStatus('t2','SOLICITADO')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-amber-50">Solicitado</button>
            <button type="button" data-usg="t2" data-st="PENDENTE" onclick="setPrenatalUsgStatus('t2','PENDENTE')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-rose-50">Pendente</button>
          </div>
        </div>
        <div id="pn-usg-card-t3" class="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1.5 transition-all">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-extrabold text-slate-800">3º Trim (32–36s)</span>
            <span id="pn-usg-badge-t3" class="hidden text-[10px] font-extrabold px-2 py-0.5 rounded-full"></span>
          </div>
          <p class="text-[11px] text-slate-500">Crescimento fetal, ILA, apresentação</p>
          <div class="flex gap-1 pt-0.5">
            <button type="button" data-usg="t3" data-st="FEITO" onclick="setPrenatalUsgStatus('t3','FEITO')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-emerald-50">Feito</button>
            <button type="button" data-usg="t3" data-st="SOLICITADO" onclick="setPrenatalUsgStatus('t3','SOLICITADO')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-amber-50">Solicitado</button>
            <button type="button" data-usg="t3" data-st="PENDENTE" onclick="setPrenatalUsgStatus('t3','PENDENTE')" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-rose-50">Pendente</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Guia Rápido do Trimestre -->
    <div class="bg-pink-50/70 rounded-xl border border-pink-200 p-3.5 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold text-pink-800 uppercase tracking-wide">Rotina Rápida por Trimestre (MS / SUS)</span>
        <div class="flex items-center gap-1.5">
          <button type="button" id="pn-tri-btn-1" onclick="selectPrenatalTrimestre(1)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-pink-700 text-white transition-colors">1º Trim</button>
          <button type="button" id="pn-tri-btn-2" onclick="selectPrenatalTrimestre(2)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-pink-50 transition-colors">2º Trim</button>
          <button type="button" id="pn-tri-btn-3" onclick="selectPrenatalTrimestre(3)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-pink-50 transition-colors">3º Trim</button>
        </div>
      </div>
      <p id="pn-tri-guide" class="text-xs text-slate-700 leading-relaxed"></p>
    </div>
  </div>

  <!-- Queixas Comuns, Antecedentes (S Completo) e Sinais de Alarme Obstétrico -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-pink-700 uppercase tracking-wide">Anamnese da Consulta (Subjetivo — S)</h3>
    <div>
      <p class="text-xs font-semibold text-slate-600 mb-2">Sintomas / Evolução Gestacional</p>
      <div id="prenatal-chk-queixas" class="flex flex-wrap gap-2"></div>
    </div>
    <details class="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <summary class="text-xs font-bold text-slate-700 cursor-pointer select-none">
        Antecedentes Pessoais, Gestações Prévias, Hábitos e Contexto Social (expandir na 1ª consulta)
      </summary>
      <div class="mt-3 space-y-3 pt-2 border-t border-slate-200">
        <div>
          <p class="text-xs font-semibold text-slate-600 mb-2">Comorbidades / Antecedentes Pessoais</p>
          <div id="prenatal-chk-comorb" class="flex flex-wrap gap-2"></div>
        </div>
        <div class="pt-2 border-t border-slate-200">
          <p class="text-xs font-semibold text-slate-600 mb-2">Doenças / Intercorrências em Gestações Prévias</p>
          <div id="prenatal-chk-previas" class="flex flex-wrap gap-2"></div>
        </div>
        <div class="pt-2 border-t border-slate-200">
          <p class="text-xs font-semibold text-slate-600 mb-2">Hábitos e Uso de Substâncias / Drogas</p>
          <div id="prenatal-chk-drogas" class="flex flex-wrap gap-2"></div>
        </div>
        <div class="pt-2 border-t border-slate-200">
          <p class="text-xs font-semibold text-slate-600 mb-2">Contexto Social e Rede de Apoio</p>
          <div id="prenatal-chk-social" class="flex flex-wrap gap-2"></div>
        </div>
      </div>
    </details>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Informações do Subjetivo (comorbidades, medicações prévias, social)</label>
      <textarea id="prenatal-s-notas" rows="2" placeholder="Ex: Nega alergias, mora com companheiro, trabalho em pé, cesárea prévia há 4 anos sem intercorrências..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600"></textarea>
    </div>
    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-bold text-red-700 mb-2">Sinais de Alarme Obstétrico (Urgência / Maternidade)</p>
      <div id="prenatal-chk-alarme" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  <!-- Rastreio Automático: Profilaxia de Pré-Eclâmpsia e PNAR -->
  <details class="bg-pink-50/60 rounded-2xl border border-pink-200 p-4 sm:p-5 shadow-sm">
    <summary class="cursor-pointer select-none flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-extrabold text-pink-800 uppercase tracking-wide inline">Rastreio: Profilaxia de Pré-Eclâmpsia (AAS) e Alto Risco (PNAR)</h3>
        <p class="text-xs text-slate-600 mt-0.5">Clique para expandir os fatores de risco de AAS (12–36s) e encaminhamento ao PNAR.</p>
      </div>
    </summary>
    <div class="mt-4 space-y-4">

    <div class="space-y-3">
      <div>
        <p class="text-xs font-bold text-pink-900 mb-1.5">Pré-Eclâmpsia — Fatores de Alto Risco (≥ 1 indica AAS 100–150mg/noite 12–36s)</p>
        <div id="prenatal-chk-pe-alto" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div class="pt-2 border-t border-pink-200/70">
        <p class="text-xs font-bold text-pink-900 mb-1.5">Pré-Eclâmpsia — Fatores de Risco Moderado (≥ 2 indica AAS 100–150mg/noite 12–36s)</p>
        <div id="prenatal-chk-pe-mod" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div class="pt-2 border-t border-pink-200/70">
        <p class="text-xs font-bold text-pink-900 mb-1.5">Outros Critérios de Encaminhamento ao PNAR (Ministério da Saúde)</p>
        <div id="prenatal-chk-pnar" class="flex flex-wrap gap-1.5"></div>
      </div>
    </div>

    <!-- Resultado em Tempo Real do Rastreio -->
    <div class="bg-white rounded-xl border border-pink-200 p-3.5 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="space-y-1">
          <div class="text-xs font-bold text-slate-800">
            Profilaxia Pré-Eclâmpsia: <span id="pn-pe-badge" class="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 ml-1">Sem indicação de AAS</span>
          </div>
          <div class="text-xs font-bold text-slate-800">
            Estratificação PNAR: <span id="pn-pnar-badge" class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 ml-1">Risco Habitual (Seguimento na UBS)</span>
          </div>
        </div>
        <button type="button" onclick="applyPrenatalRiskCondutas()" class="px-3.5 py-2 rounded-xl bg-pink-700 hover:bg-pink-800 text-white text-xs font-bold shrink-0 transition-colors">
          Aplicar Condutas no Plano
        </button>
      </div>
      <p id="pn-risk-detail" class="text-[11px] text-slate-600 leading-relaxed"></p>
    </div>
    </div>
  </details>

  <!-- Exames de Rotina e Vacinação (SUS) -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-bold text-pink-700 uppercase tracking-wide">Exames de Rotina, Sorologias e TOTG 75g</h3>
        <p class="text-xs text-slate-500 mt-0.5">Cole direto do PEC para preencher automaticamente — apenas as alterações vão para o Plano (P).</p>
      </div>
    </div>

    <!-- Organizador Rápido de Exames Colados do PEC (100% local) -->
    <div class="rounded-2xl border border-pink-200 bg-pink-50/50 p-3.5 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-extrabold text-pink-800 uppercase tracking-wide">Colar Exames do PEC</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-pink-800 border border-pink-200">100% local • LGPD</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="pastePrenatalPecFromClipboard()" class="px-2.5 py-1 rounded-lg bg-pink-700 hover:bg-pink-800 text-white text-[11px] font-bold transition-colors">
            Colar do PEC
          </button>
          <button type="button" onclick="parsePrenatalPecExams({ fillFields: true })" class="px-2.5 py-1 rounded-lg bg-white hover:bg-pink-100 text-pink-800 border border-pink-300 text-[11px] font-bold transition-colors">
            Organizar
          </button>
          <button type="button" onclick="clearPrenatalPecPaste()" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 text-[11px] font-semibold transition-colors">
            Limpar
          </button>
        </div>
      </div>
      <textarea id="pn-pec-paste" rows="3" onpaste="schedulePrenatalPecParse()" placeholder="Cole aqui direto da tela Exames Avaliados do PEC ou laudo (Ctrl+V organiza sorologias, ABO/Rh, Hb/Ht, GJ, TOTG, EAS, Urocultura e TSH e envia só as alterações ao Plano P)..." class="w-full rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-pink-600"></textarea>
      <div id="pn-lab-summary" class="hidden rounded-xl border border-slate-200 bg-white p-3 space-y-2.5"></div>
    </div>

    <!-- Bloco 1: Sorologias / Testes Rápidos -->
    <div class="space-y-2.5">
      <p class="text-xs font-bold text-slate-700 uppercase tracking-wide">1. Sorologias e Testes Rápidos</p>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">HIV</label>
          <select id="pn-ex-hiv" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="NAO REAGENTE">Não Reagente</option>
            <option value="REAGENTE">Reagente</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Sífilis (TR / Sorologia)</label>
          <select id="pn-ex-sifilis" onchange="syncPrenatalSifilisTR(); refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="NAO REAGENTE">Não Reagente</option>
            <option value="REAGENTE">Reagente (abrir sub-aba)</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Hepatite B (HBsAg)</label>
          <select id="pn-ex-hepb" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="NAO REAGENTE">Não Reagente</option>
            <option value="REAGENTE">Reagente</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Hepatite C (Anti-HCV)</label>
          <select id="pn-ex-hepc" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="NAO REAGENTE">Não Reagente</option>
            <option value="REAGENTE">Reagente</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Toxoplasmose</label>
          <select id="pn-ex-toxo" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="IGG NEGATIVO E IGM NEGATIVO (SUSCETIVEL)">IgG- / IgM- (Suscetível)</option>
            <option value="IGG POSITIVO E IGM NEGATIVO (IMUNE)">IgG+ / IgM- (Imune)</option>
            <option value="IGM POSITIVO (INVESTIGAR AVIDEZ / AGUDA)">IgM+ (Investigar/Aguda)</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Coombs Indireto (se Rh-)</label>
          <select id="pn-ex-coombs" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não aplicável</option>
            <option value="NEGATIVO">Negativo</option>
            <option value="POSITIVO">Positivo (PNAR)</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Bloco 2: Laboratório Geral -->
    <div class="pt-3 border-t border-slate-200 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-xs font-bold text-slate-700 uppercase tracking-wide">2. Laboratório Geral</p>
        <span id="pn-gj-badge" class="hidden text-[11px] font-bold px-2.5 py-0.5 rounded-full"></span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Hb / Ht</label>
          <input id="pn-ex-hb" type="text" oninput="refreshPrenatalLabSummary()" placeholder="Ex: 12.1 / 36%" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Glicemia Jejum (mg/dL)</label>
          <input id="pn-ex-gj" type="number" oninput="syncGlicemiaFromRotinaToDMG()" placeholder="Ex: 84" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">EAS / Urina I</label>
          <select id="pn-ex-eas" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="NORMAL">Normal</option>
            <option value="ALTERADO (LEUCOCITURIA / NITRITO)">Alterado</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Urocultura</label>
          <select id="pn-ex-uroc" onchange="refreshPrenatalLabSummary()" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors">
            <option value="">Não informado</option>
            <option value="NEGATIVA">Negativa</option>
            <option value="POSITIVA">Positiva (tratar)</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">TSH (mUI/L)</label>
          <input id="pn-ex-tsh" type="text" oninput="refreshPrenatalLabSummary()" placeholder="Ex: 1.8" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-pink-600 transition-colors" />
        </div>
      </div>
    </div>

    <!-- Bloco 3: TOTG 75g (24-28 semanas) com Interpretação Automática -->
    <div class="bg-pink-50/60 rounded-xl border border-pink-200 p-3.5 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p class="text-xs font-extrabold text-pink-900 uppercase tracking-wide">3. TOTG 75g (24–28 semanas) — Critérios OMS / FEBRASGO / MS</p>
          <p class="text-[11px] text-slate-600">Valores de corte para DMG: <strong>Jejum ≥ 92</strong> | <strong>1h ≥ 180</strong> | <strong>2h ≥ 153 mg/dL</strong> (1 valor alterado fecha diagnóstico).</p>
        </div>
        <span id="pn-totg-badge" class="hidden text-xs font-bold px-3 py-1 rounded-full"></span>
      </div>

      <div class="grid grid-cols-3 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Jejum (mg/dL)</label>
          <input id="pn-totg-0" type="number" oninput="syncGlicemiaFromRotinaToDMG()" placeholder="< 92" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-pink-600" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">1 hora (mg/dL)</label>
          <input id="pn-totg-1" type="number" oninput="syncGlicemiaFromRotinaToDMG()" placeholder="< 180" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-pink-600" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">2 horas (mg/dL)</label>
          <input id="pn-totg-2" type="number" oninput="syncGlicemiaFromRotinaToDMG()" placeholder="< 153" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-pink-600" />
        </div>
      </div>
      <p id="pn-totg-detail" class="hidden text-[11.5px] font-medium text-slate-700"></p>
    </div>

    <!-- Bloco 4: USG, Solicitações Rápidas e Vacinação -->
    <div class="pt-2 border-t border-slate-200 space-y-3">
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Solicitações / Conferência Rápida de Rotina</p>
        <div id="prenatal-chk-exames" class="flex flex-wrap gap-1.5"></div>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">USG Obstétrica / Outros Resultados (campo livre)</label>
        <textarea id="prenatal-exames-notas" rows="2" placeholder="Ex: USG morfológica sem alterações, placenta anterior grau I, ILA normal, PFE percentil 50..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600"></textarea>
      </div>
      <div class="pt-2 border-t border-slate-200">
        <p class="text-xs font-semibold text-slate-600 mb-2">Vacinação da Gestante (PNI / SUS)</p>
        <div id="prenatal-chk-vacinas" class="flex flex-wrap gap-2"></div>
      </div>
    </div>
  </div>

  <!-- Suplementação e Medicações do Pré-Natal (SUS) -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <h3 class="text-sm font-bold text-pink-700 uppercase tracking-wide">Suplementação e Medicações (SUS)</h3>
    <div id="prenatal-meds-list" class="grid grid-cols-1 xl:grid-cols-2 gap-2.5"></div>
    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Outras Medicações (campo livre)</label>
      <input id="prenatal-meds-outras" type="text" placeholder="Ex: Insulina NPH, Levotiroxina, creme vaginal..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-600" />
    </div>
    <div class="pt-2 border-t border-slate-200">
      <p class="text-xs font-semibold text-slate-600 mb-2">Condutas Rápidas (Plano — P)</p>
      <div id="prenatal-chk-condutas" class="flex flex-wrap gap-2"></div>
    </div>
  </div>

  </div> <!-- Fim SUB-ABA 1: Consulta de Rotina -->

  <!-- SUB-ABA 2: MANEJO E TRATAMENTO DE SÍFILIS NA GESTAÇÃO (PCDT-IST / MS) -->
  <div id="pn-subtab-sifilis" class="hidden space-y-5">
  <div class="bg-amber-50/70 rounded-2xl border border-amber-300 p-4 sm:p-5 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-extrabold text-amber-900 uppercase tracking-wide">Manejo de Sífilis na Gestação (PCDT-IST / Ministério da Saúde)</h3>
        <p class="text-xs text-slate-600 mt-0.5">Estadiamento clínico, esquema de Penicilina G Benzatina, regra de intervalo na gestação, parceiros, VDRL mensal e SINAN.</p>
      </div>
      <span id="pn-sif-badge" class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">Sem sífilis ativa selecionada</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="sm:col-span-2">
        <label class="block text-xs font-semibold text-slate-700 mb-1">Estadiamento Clínico (MS)</label>
        <select id="prenatal-sif-estagio" onchange="evalPrenatalSifilis()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-amber-600">
          <option value="">Não aplicável / Sem sífilis ativa</option>
          <option value="recente">Sífilis Recente (Primária, Secundária ou Latente &lt; 1 ano)</option>
          <option value="tardia">Sífilis Tardia (Latente &gt; 1 ano, Duração Ignorada ou Terciária)</option>
          <option value="cicatriz">Cicatriz Sorológica (tratamento prévio adequado documentado)</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Teste Rápido (TR)</label>
        <select id="prenatal-sif-tr" onchange="evalPrenatalSifilis()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-amber-600">
          <option value="">Não informado</option>
          <option value="REAGENTE">Reagente</option>
          <option value="NAO REAGENTE">Não Reagente</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">VDRL / Titulação Atual</label>
        <input id="prenatal-sif-vdrl" type="text" oninput="evalPrenatalSifilis()" placeholder="Ex: 1:16 ou Não reag." class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-600" />
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3">
      <label class="inline-flex items-center gap-2 text-xs font-bold text-red-700 cursor-pointer">
        <input id="prenatal-sif-alergia" type="checkbox" onchange="evalPrenatalSifilis()" class="rounded w-4 h-4 text-red-600" />
        Alergia grave / comprovada à Penicilina (indica dessensibilização hospitalar)
      </label>
      <button type="button" onclick="switchPrenatalSubtab('rotina')" class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold transition-colors">
        ← Voltar para Consulta de Rotina
      </button>
    </div>

    <!-- Painel Dinâmico de Conduta segundo Linhas de Cuidado do MS -->
    <div id="pn-sif-output" class="hidden bg-white rounded-xl border border-amber-200 p-4 space-y-2.5 text-xs text-slate-700 leading-relaxed">
      <div id="pn-sif-esquema" class="font-bold text-slate-900"></div>
      <div id="pn-sif-regras" class="space-y-1 text-[11.5px]"></div>
    </div>

    <div class="pt-2 border-t border-amber-200/80">
      <p class="text-xs font-semibold text-slate-700 mb-2">Checklist de Condutas na Consulta (Sífilis — MS)</p>
      <div id="prenatal-chk-sifilis" class="flex flex-wrap gap-2"></div>
    </div>
  </div>
  </div> <!-- Fim SUB-ABA 2: Sífilis na Gestação -->

  <!-- SUB-ABA 3: DIABETES MELLITUS GESTACIONAL (DMG) -->
  <div id="pn-subtab-dmg" class="hidden space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 bg-sky-50/80 border border-sky-200 rounded-2xl p-3.5">
      <div>
        <h3 class="text-sm font-extrabold text-sky-900 uppercase tracking-wide">Diabetes Mellitus Gestacional (DMG)</h3>
        <p class="text-xs text-slate-600">Diagnóstico (GJ / TOTG 75g), metas de glicemia capilar pós-refeições e início de insulinização (NPH/Regular).</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="printDocument('glicemia_dmg', false)" class="px-3 py-1.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
          Tabela HGT Gestante (A4)
        </button>
        <button type="button" onclick="printDocument('planilha_insulina_dmg', false)" class="px-3 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
          Planilha Investigação Insulina (A4)
        </button>
        <button type="button" onclick="switchPrenatalSubtab('rotina')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-sky-100 text-sky-900 border border-sky-300 text-xs font-bold transition-colors">
          ← Voltar p/ Rotina
        </button>
      </div>
    </div>

    <!-- 1. COMO DIAGNOSTICAR (PROTOCOLO OMS / FEBRASGO / SBD / MS) -->
    <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-sm font-bold text-sky-800 uppercase tracking-wide">1. Como Diagnosticar (Critérios OMS / FEBRASGO / MS)</h4>
          <p class="text-xs text-slate-500 mt-0.5">Preencha os valores abaixo para classificação automática de Normalidade, DMG ou DM Franco (Overt DM).</p>
        </div>
        <span id="dmg-diag-badge" class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">Aguardando exames</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="rounded-xl border border-sky-200 bg-sky-50/70 p-3 space-y-1">
          <div class="font-extrabold text-sky-900">1ª Consulta (1º Trimestre) — Glicemia de Jejum</div>
          <p class="text-slate-700">• <strong>&lt; 92 mg/dL:</strong> Normal → solicitar TOTG 75g entre <strong>24 e 28 semanas</strong>.</p>
          <p class="text-slate-700">• <strong>92 a 125 mg/dL:</strong> <span class="font-bold text-amber-700">DMG confirmado</span> (não precisa fazer TOTG).</p>
          <p class="text-slate-700">• <strong>≥ 126 mg/dL:</strong> <span class="font-bold text-red-700">DM Franco (pré-gestacional / Overt DM)</span>.</p>
        </div>
        <div class="rounded-xl border border-sky-200 bg-sky-50/70 p-3 space-y-1">
          <div class="font-extrabold text-sky-900">24 a 28 Semanas — TOTG 75g (basta 1 valor alterado)</div>
          <p class="text-slate-700">• <strong>Jejum:</strong> ≥ 92 mg/dL (DMG) | ≥ 126 mg/dL (DM Franco).</p>
          <p class="text-slate-700">• <strong>1 hora após 75g:</strong> ≥ 180 mg/dL (DMG).</p>
          <p class="text-slate-700">• <strong>2 horas após 75g:</strong> ≥ 153 mg/dL (DMG) | ≥ 200 mg/dL (DM Franco).</p>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">GJ 1º Tri (mg/dL)</label>
          <input id="dmg-gj1" type="number" oninput="syncGlicemiaFromDMGToRotina()" placeholder="< 92" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">TOTG Jejum</label>
          <input id="dmg-totg-0" type="number" oninput="syncGlicemiaFromDMGToRotina()" placeholder="< 92" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">TOTG 1 hora</label>
          <input id="dmg-totg-1" type="number" oninput="syncGlicemiaFromDMGToRotina()" placeholder="< 180" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">TOTG 2 horas</label>
          <input id="dmg-totg-2" type="number" oninput="syncGlicemiaFromDMGToRotina()" placeholder="< 153" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
        </div>
      </div>

      <p id="dmg-diag-detail" class="hidden text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3"></p>
    </div>

    <!-- 2. METAS DE GLICEMIA CAPILAR (HGT) E PERFIL GLICÊMICO -->
    <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-sm font-bold text-sky-800 uppercase tracking-wide">2. Metas de Glicemia Capilar (HGT) na Gestação</h4>
          <p class="text-xs text-slate-500 mt-0.5">Avaliar perfil glicêmico após 1 a 2 semanas de dieta + atividade física (mínimo 4 medidas/dia).</p>
        </div>
        <span id="dmg-hgt-badge" class="hidden text-xs font-bold px-3 py-1 rounded-full"></span>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
          <div class="text-[11px] font-bold text-emerald-900 uppercase">Jejum</div>
          <div class="text-base font-extrabold text-emerald-700">&lt; 95 mg/dL</div>
        </div>
        <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
          <div class="text-[11px] font-bold text-emerald-900 uppercase">Pré-prandial</div>
          <div class="text-base font-extrabold text-emerald-700">&lt; 100 mg/dL</div>
        </div>
        <div class="rounded-xl border border-sky-200 bg-sky-50 p-2.5">
          <div class="text-[11px] font-bold text-sky-900 uppercase">1h Pós-Refeição</div>
          <div class="text-base font-extrabold text-sky-700">&lt; 140 mg/dL</div>
        </div>
        <div class="rounded-xl border border-sky-200 bg-sky-50 p-2.5">
          <div class="text-[11px] font-bold text-sky-900 uppercase">2h Pós-Refeição</div>
          <div class="text-base font-extrabold text-sky-700">&lt; 120 mg/dL</div>
        </div>
      </div>

      <div class="space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-semibold text-slate-700">Conferência Rápida do Mapa de HGT da Paciente (valores habituais/médios):</span>
          <select id="dmg-hgt-pos-ref" onchange="evalDMGHGT()" class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-sky-800 outline-none focus:ring-2 focus:ring-sky-600">
            <option value="1h" selected>Medindo 1h após refeições (meta &lt; 140)</option>
            <option value="2h">Medindo 2h após refeições (meta &lt; 120)</option>
          </select>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-1">HGT Jejum (&lt; 95)</label>
            <input id="dmg-hgt-jejum" type="number" oninput="evalDMGHGT()" placeholder="Ex: 98" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-1">Pós-Café</label>
            <input id="dmg-hgt-cafe" type="number" oninput="evalDMGHGT()" placeholder="Ex: 132" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-1">Pós-Almoço</label>
            <input id="dmg-hgt-almoco" type="number" oninput="evalDMGHGT()" placeholder="Ex: 148" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-1">Pós-Jantar</label>
            <input id="dmg-hgt-jantar" type="number" oninput="evalDMGHGT()" placeholder="Ex: 135" class="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-sky-600" />
          </div>
        </div>
        <p id="dmg-hgt-detail" class="hidden text-xs font-medium text-slate-700 bg-amber-50 border border-amber-200 rounded-xl p-2.5"></p>
      </div>
    </div>

    <!-- 3. COMO INICIAR A INSULINIZAÇÃO (PROTOCOLO SUS — NPH E REGULAR) -->
    <div class="bg-sky-50/70 rounded-2xl border border-sky-200 p-4 sm:p-5 shadow-sm space-y-4">
      <div>
        <h4 class="text-sm font-extrabold text-sky-900 uppercase tracking-wide">3. Como Iniciar a Insulinização na Gestação (SUS — NPH e Regular)</h4>
        <p class="text-xs text-slate-600 mt-0.5">
          <strong>Indicação:</strong> falha de MEV após 1–2 semanas (<strong>≥ 30% das glicemias acima da meta</strong>) ou <strong>CA fetal ≥ p75</strong> na USG (29–33s). 1ª escolha: <strong>Insulina Humana NPH e Regular</strong> (seguras na gestação e disponíveis no SUS).
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Peso Atual da Gestante (kg)</label>
          <input id="dmg-ins-peso" type="number" step="0.1" min="35" max="180" oninput="calcDMGInsulin()" placeholder="Ex: 74" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-sky-900 outline-none focus:ring-2 focus:ring-sky-600" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Padrão de Hiperglicemia</label>
          <select id="dmg-ins-padrao" onchange="calcDMGInsulin()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-sky-600">
            <option value="jejum">Apenas Jejum alterado (≥ 95)</option>
            <option value="misto" selected>Jejum + Pós-prandiais alterados</option>
            <option value="pos">Apenas Pós-prandiais alterados</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Dose Total Inicial (DTI)</label>
          <select id="dmg-ins-fator" onchange="calcDMGInsulin()" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-sky-600">
            <option value="0.3" selected>0,3 UI/kg/dia (início conservador / 1º–2º tri)</option>
            <option value="0.4">0,4 UI/kg/dia (intermediário)</option>
            <option value="0.5">0,5 UI/kg/dia (padrão SBD/FEBRASGO)</option>
            <option value="0.7">0,7 UI/kg/dia (3º trimestre / maior resistência)</option>
          </select>
        </div>
      </div>

      <div id="dmg-ins-output" class="hidden bg-white rounded-xl border border-sky-200 p-4 space-y-2.5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="space-y-1">
            <div id="dmg-ins-title" class="text-sm font-extrabold text-sky-900"></div>
            <div id="dmg-ins-esquema" class="text-xs font-semibold text-slate-800 leading-relaxed"></div>
            <div id="dmg-ins-titulacao" class="text-[11.5px] text-slate-600 leading-relaxed"></div>
          </div>
          <button type="button" onclick="sendDMGInsulinToPlan()" class="px-3.5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold shrink-0">
            Enviar para Plano (P)
          </button>
        </div>
      </div>

      <div class="bg-white/90 rounded-xl border border-sky-200 p-3.5 text-[11.5px] text-slate-700 space-y-1.5 leading-relaxed">
        <p class="font-extrabold text-sky-900 uppercase text-xs">Regras Práticas de Titulação e Seguimento (SBD / FEBRASGO / MS)</p>
        <p>• <strong>Jejum alterado isolado:</strong> iniciar <strong>NPH ao deitar (22h)</strong> com 0,1–0,2 UI/kg (ou 6–10 UI) e ajustar ±2 UI a cada 2–3 dias até jejum &lt; 95 mg/dL.</p>
        <p>• <strong>Jejum + Pós-prandiais alterados:</strong> iniciar DTI 0,3–0,5 UI/kg/dia. Opção A (NPH 2x/dia): <strong>2/3 manhã + 1/3 noite (ao deitar)</strong>. Opção B (Basal-Bolus): <strong>50% NPH + 50% Regular</strong> dividida 30 min antes das refeições alteradas.</p>
        <p>• <strong>Apenas pós-prandial alterado:</strong> Insulina <strong>Regular</strong> 30 min antes da(s) refeição(ões) alterada(s) (início 2–4 UI ou ~0,1 UI/kg/refeição).</p>
        <p>• <strong>Hipoglicemia (&lt; 70 mg/dL):</strong> reduzir em 10–20% a dose da insulina responsável pelo horário e orientar regra dos 15g de carboidrato rápido.</p>
        <p>• <strong>Encaminhamento e Pós-Parto:</strong> toda gestante com DMG em uso de insulina deve manter seguimento compartilhado com <strong>PNAR</strong>. Após o parto, suspender insulina na maioria dos casos de DMG e realizar <strong>TOTG 75g com 6 semanas pós-parto</strong>.</p>
      </div>
    </div>

    <!-- 4. CHECKLISTS DA CONSULTA E ANOTAÇÕES DMG -->
    <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
      <h4 class="text-sm font-bold text-sky-800 uppercase tracking-wide">Checklists Clínicos e Condutas (DMG)</h4>
      <div>
        <p class="text-xs font-semibold text-slate-600 mb-2">Adesão, Dieta e Monitorização</p>
        <div id="dmg-chk-adesao" class="flex flex-wrap gap-2"></div>
      </div>
      <div class="pt-2 border-t border-slate-200">
        <p class="text-xs font-semibold text-slate-600 mb-2">Condutas Rápidas (Plano — P)</p>
        <div id="dmg-chk-condutas" class="flex flex-wrap gap-2"></div>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Anotações Clínicas / Esquema Atual de Insulina</label>
        <textarea id="dmg-notas" rows="2" placeholder="Ex: Em uso de NPH 12 UI manhã e 6 UI ao deitar, sem episódios de hipoglicemia, USG com CA percentil 60..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-600"></textarea>
      </div>
    </div>
  </div> <!-- Fim SUB-ABA 3: Diabetes Gestacional (DMG) -->

  <!-- Gerador de SOAP Pré-Natal Unificado -->
  <div id="soap-container-prenatal"></div>
</section>
`;

// Pré-Natal: IG/DPP, Trimestre, Alertas, Pré-Eclâmpsia/PNAR e Sífilis
function switchPrenatalSubtab(sub) {
  state.prenatalSubtab = sub;
  const pRotina = document.getElementById('pn-subtab-rotina');
  const pSifilis = document.getElementById('pn-subtab-sifilis');
  const pDmg = document.getElementById('pn-subtab-dmg');
  const bRotina = document.getElementById('pn-subnav-rotina');
  const bSifilis = document.getElementById('pn-subnav-sifilis');
  const bDmg = document.getElementById('pn-subnav-dmg');

  if (!pRotina || !pSifilis || !pDmg) return;

  pRotina.classList.toggle('hidden', sub !== 'rotina');
  pSifilis.classList.toggle('hidden', sub !== 'sifilis');
  pDmg.classList.toggle('hidden', sub !== 'dmg');

  if (bRotina) {
    bRotina.className = sub === 'rotina'
      ? 'px-3.5 py-2 rounded-xl text-xs font-bold bg-pink-700 text-white shadow-xs transition-colors'
      : 'px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-pink-50 hover:text-pink-800 transition-colors';
  }
  if (bSifilis) {
    bSifilis.className = sub === 'sifilis'
      ? 'px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white shadow-xs transition-colors flex items-center gap-1.5'
      : 'px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-900 transition-colors flex items-center gap-1.5';
  }
  if (bDmg) {
    bDmg.className = sub === 'dmg'
      ? 'px-3.5 py-2 rounded-xl text-xs font-bold bg-sky-700 text-white shadow-xs transition-colors flex items-center gap-1.5'
      : 'px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-900 transition-colors flex items-center gap-1.5';
  }
}

function selectPrenatalTrimestre(tri) {
  state.prenatalTri = tri;
  [1, 2, 3].forEach(n => {
    const btn = document.getElementById(`pn-tri-btn-${n}`);
    if (!btn) return;
    btn.className = n === tri
      ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-pink-700 text-white transition-colors'
      : 'px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-pink-50 transition-colors';
  });
  const guide = document.getElementById('pn-tri-guide');
  if (guide) guide.textContent = PRENATAL_TRI_GUIDES[tri] || '';
}

function calcPrenatalIG() {
  const dumVal = document.getElementById('prenatal-dum').value;
  const badge = document.getElementById('prenatal-ig-badge');
  if (!dumVal) {
    badge.classList.add('hidden');
    state.prenatalIGText = '';
    state.prenatalDPPText = '';
    state.prenatalWeeks = null;
    if (typeof updatePrenatalUsgHighlight === 'function') updatePrenatalUsgHighlight();
    return;
  }
  const dum = new Date(dumVal + 'T12:00:00');
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const diffDays = Math.floor((today - dum) / (1000 * 60 * 60 * 24));

  if (diffDays < 0 || diffDays > 315) {
    badge.textContent = 'Verifique a DUM informada';
    badge.classList.remove('hidden');
    state.prenatalIGText = '';
    state.prenatalDPPText = '';
    state.prenatalWeeks = null;
    if (typeof updatePrenatalUsgHighlight === 'function') updatePrenatalUsgHighlight();
    return;
  }

  const weeks = Math.floor(diffDays / 7);
  const days = diffDays % 7;
  const dpp = new Date(dum.getTime() + 280 * 24 * 60 * 60 * 1000);
  const dppStr = dpp.toLocaleDateString('pt-BR');

  state.prenatalIGText = `${weeks} SEMANAS E ${days} DIAS`;
  state.prenatalDPPText = dppStr;
  state.prenatalWeeks = weeks;

  badge.textContent = `IG: ${weeks}s${days}d • DPP: ${dppStr}`;
  badge.classList.remove('hidden');

  if (weeks < 14) selectPrenatalTrimestre(1);
  else if (weeks < 28) selectPrenatalTrimestre(2);
  else selectPrenatalTrimestre(3);
  if (typeof updatePrenatalUsgHighlight === 'function') updatePrenatalUsgHighlight();
}

function updatePrenatalAlert() {
  const hasAlarme = state.checks.prenatal.alarme.size > 0;
  document.getElementById('prenatal-alert-banner').classList.toggle('hidden', !hasAlarme);
}

function evalPrenatalRisk() {
  const peAlto = Array.from(state.checks.prenatal.peAlto);
  const peMod = Array.from(state.checks.prenatal.peMod);
  const pnarExtra = Array.from(state.checks.prenatal.pnar);

  const peIndicado = peAlto.length >= 1 || peMod.length >= 2;
  const pnarIndicado = peAlto.length >= 1 || pnarExtra.length >= 1;

  state.prenatalPEIndicado = peIndicado;
  state.prenatalPNARIndicado = pnarIndicado;

  const peBadge = document.getElementById('pn-pe-badge');
  const pnarBadge = document.getElementById('pn-pnar-badge');
  const detail = document.getElementById('pn-risk-detail');

  if (peIndicado) {
    peBadge.textContent = 'INDICADA: AAS 100–150mg/noite (12–36s)';
    peBadge.className = 'inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 ml-1';
    const motivosPE = [...peAlto, ...peMod].join(', ');
    state.prenatalPEText = `RASTREIO POSITIVO PARA RISCO DE PRE ECLAMPSIA (${motivosPE}) COM INDICACAO DE PROFILAXIA COM AAS 100MG A NOITE DE 12 A 36 SEMANAS`;
  } else {
    peBadge.textContent = 'Sem indicação de AAS';
    peBadge.className = 'inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 ml-1';
    state.prenatalPEText = peMod.length === 1
      ? `RASTREIO DE PRE ECLAMPSIA COM 1 FATOR MODERADO (${peMod[0]}) SEM INDICACAO DE AAS NO MOMENTO`
      : 'RASTREIO PARA PROFILAXIA DE PRE ECLAMPSIA NEGATIVO PARA AAS';
  }

  if (pnarIndicado) {
    pnarBadge.textContent = 'ALTO RISCO — Encaminhar / Compartilhar com PNAR';
    pnarBadge.className = 'inline-block px-2.5 py-0.5 rounded-full bg-red-600 text-white ml-1';
    const motivosPNAR = Array.from(new Set([...peAlto, ...pnarExtra])).join(', ');
    state.prenatalPNARText = `CRITERIO PARA PRE NATAL DE ALTO RISCO PNAR (${motivosPNAR})`;
    const riscoEl = document.getElementById('prenatal-risco');
    if (riscoEl) riscoEl.value = 'ALTO RISCO COMPARTILHADO PNAR';
  } else {
    pnarBadge.textContent = 'Risco Habitual (Seguimento na UBS)';
    pnarBadge.className = 'inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 ml-1';
    state.prenatalPNARText = '';
  }

  if (detail) {
    const msgs = [];
    if (peIndicado) msgs.push(`Pré-eclâmpsia: ${peAlto.length} alto risco, ${peMod.length} moderado(s) — iniciar AAS 100–150mg à noite entre 12 e 16 semanas (até 36s). Obs.: FEBRASGO/RBEHG (2026) não recomenda mais cálcio de rotina para prevenção de pré-eclâmpsia.`);
    else msgs.push('Pré-eclâmpsia: sem critério para AAS. Conforme atualização FEBRASGO/RBEHG (2026), a suplementação universal de cálcio não é mais recomendada para prevenção de pré-eclâmpsia.');
    if (pnarIndicado) msgs.push('PNAR: manter cuidado compartilhado entre UBS e ambulatório de Alto Risco.');
    detail.textContent = msgs.join(' ');
  }
}

function applyPrenatalRiskCondutas() {
  evalPrenatalRisk();
  if (state.prenatalPEIndicado) {
    const chkAAS = document.getElementById('prenatal-med-chk-2');
    if (chkAAS) chkAAS.checked = true;
  }
  if (state.prenatalPNARIndicado) {
    document.getElementById('prenatal-risco').value = 'ALTO RISCO COMPARTILHADO PNAR';
    const condContainer = document.getElementById('prenatal-chk-condutas');
    if (condContainer) {
      condContainer.querySelectorAll('.chip-btn').forEach(btn => {
        if (btn.textContent.includes('PNAR')) {
          state.checks.prenatal.condutas.add(btn.textContent);
          btn.classList.add('active-pink');
        }
      });
    }
  }
  syncAllMedRowStyles('prenatal');
  if (typeof onTabContentChanged === 'function') onTabContentChanged('prenatal');
  showToast(state.prenatalPEIndicado || state.prenatalPNARIndicado
    ? 'Condutas de Pré-Eclâmpsia (AAS) / PNAR aplicadas no plano!'
    : 'Risco habitual confirmado — nenhum critério de AAS/PNAR marcado.');
}

function evalPrenatalSifilis() {
  const estagio = document.getElementById('prenatal-sif-estagio').value;
  const tr = document.getElementById('prenatal-sif-tr').value;
  const vdrl = document.getElementById('prenatal-sif-vdrl').value.trim();
  const alergia = document.getElementById('prenatal-sif-alergia').checked;

  const badge = document.getElementById('pn-sif-badge');
  const out = document.getElementById('pn-sif-output');
  const esquemaEl = document.getElementById('pn-sif-esquema');
  const regrasEl = document.getElementById('pn-sif-regras');
  const dot = document.getElementById('pn-subnav-sif-dot');

  if (dot) dot.classList.toggle('hidden', !estagio);

  if (!estagio) {
    badge.textContent = 'Sem sífilis ativa selecionada';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700';
    out.classList.add('hidden');
    state.prenatalSifEvalText = '';
    state.prenatalSifPlanText = '';
    return;
  }

  out.classList.remove('hidden');
  const labInfo = [tr ? `TR SIFILIS ${tr}` : '', vdrl ? `VDRL ${vdrl.toUpperCase()}` : ''].filter(Boolean).join(' E ');

  if (estagio === 'cicatriz') {
    badge.textContent = 'Cicatriz Sorológica — Seguimento';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
    esquemaEl.innerHTML = 'Conduta: <span class="text-emerald-800">NÃO retratar</span> (confirmar documentação de tratamento prévio adequado + queda ≥ 2 diluições + ausência de nova exposição).';
    regrasEl.innerHTML = `
      <p>• <strong>Seguimento:</strong> manter VDRL mensal na gestação para descartar reinfecção (elevação ≥ 2 diluições indica retratamento imediato).</p>
      <p>• <strong>Parceiro:</strong> verificar status sorológico e histórico de tratamento do(s) parceiro(s).</p>
    `;
    state.prenatalSifEvalText = `CICATRIZ SOROLOGICA DE SIFILIS COM TRATAMENTO PREVIO ADEQUADO DOCUMENTADO${labInfo ? ` (${labInfo})` : ''}`;
    state.prenatalSifPlanText = 'MANTIDO SEGUIMENTO COM VDRL MENSAL NA GESTACAO SEM INDICACAO DE RETRATAMENTO NO MOMENTO';
    return;
  }

  const isRecente = estagio === 'recente';
  const doseTexto = isRecente
    ? 'Penicilina G Benzatina 2,4 milhões UI IM, DOSE ÚNICA (1,2 milhão UI em cada glúteo).'
    : 'Penicilina G Benzatina 2,4 milhões UI IM, 1x/semana por 3 semanas (total 7,2 milhões UI — 1,2 milhão UI em cada glúteo por aplicação).';

  if (alergia) {
    badge.textContent = 'ALERGIA — Dessensibilização Obrigatória';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-red-600 text-white';
    esquemaEl.innerHTML = `<span class="text-red-700">ATENÇÃO (PCDT-IST / MS):</span> Na gestação, a <strong>Penicilina G Benzatina é a ÚNICA opção eficaz</strong> para prevenir sífilis congênita. Encaminhar com urgência para <strong>dessensibilização em ambiente hospitalar</strong> (doxiciclina é contraindicada na gestação; ceftriaxona/eritromicina não garantem tratamento fetal adequado).`;
  } else {
    badge.textContent = isRecente ? 'Recente — 1 dose (2,4M UI)' : 'Tardia/Ignorada — 3 doses (7,2M UI)';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-amber-600 text-white';
    esquemaEl.innerHTML = `Esquema de 1ª Escolha (MS): <span class="text-amber-900">${doseTexto}</span>`;
  }

  regrasEl.innerHTML = `
    <p>• <strong>Início imediato:</strong> com apenas 1 teste reagente (ex: TR reagente), iniciar a 1ª dose na UBS sem aguardar VDRL (coletar VDRL no mesmo dia para titulação basal).</p>
    <p>• <strong>Intervalo na gestação:</strong> para esquema de 3 doses, o intervalo ideal é de <strong>7 dias</strong> (se atrasar &gt; 7 dias entre doses, <strong>reiniciar todo o esquema</strong>). Concluir/iniciar até 30 dias antes do parto.</p>
    <p>• <strong>Parceiro(s) sexual(is):</strong> convocar, testar e tratar concomitantemente (mesmo se TR negativo com exposição nos últimos 90 dias — tratar presumidamente com Penicilina Benzatina 2,4M UI IM dose única).</p>
    <p>• <strong>Seguimento &amp; SINAN:</strong> preencher notificação compulsória de Sífilis em Gestante; solicitar <strong>VDRL mensal</strong> até o parto (sucesso = queda ≥ 2 diluições em 3m ou ≥ 4 em 6m); orientar reação de Jarisch-Herxheimer nas primeiras 24h.</p>
  `;

  const estagioLabel = isRecente ? 'SIFILIS RECENTE NA GESTACAO' : 'SIFILIS TARDIA OU DE DURACAO IGNORADA NA GESTACAO';
  state.prenatalSifEvalText = `${estagioLabel}${labInfo ? ` (${labInfo})` : ''}`;
  state.prenatalSifPlanText = alergia
    ? 'ALERGIA A PENICILINA RELATADA ENCAMINHADA COM PRIORIDADE PARA DESSENSIBILIZACAO HOSPITALAR CONFORME PCDT IST MS NOTIFICACAO SINAN CONVOCACAO DE PARCEIRO E VDRL MENSAL'
    : `${isRecente ? 'PRESCRITA PENICILINA G BENZATINA 2,4 MILHOES UI IM DOSE UNICA' : 'PRESCRITA PENICILINA G BENZATINA 2,4 MILHOES UI IM 1X POR SEMANA POR 3 SEMANAS TOTAL 7,2 MILHOES UI COM INTERVALO MAXIMO DE 7 DIAS ENTRE DOSES'} NOTIFICACAO COMPULSORIA SINAN CONVOCACAO E TRATAMENTO DE PARCEIRO SEXUAL VDRL MENSAL DE SEGUIMENTO E ORIENTACAO SOBRE REACAO DE JARISCH HERXHEIMER`;
  if (typeof refreshPrenatalLabSummary === 'function') refreshPrenatalLabSummary();
}

function syncPrenatalSifilisTR() {
  const val = document.getElementById('pn-ex-sifilis').value;
  const sifTr = document.getElementById('prenatal-sif-tr');
  if (sifTr && (val === 'REAGENTE' || val === 'NAO REAGENTE')) {
    sifTr.value = val;
    evalPrenatalSifilis();
  }
  if (val === 'REAGENTE') {
    showToast('Sífilis Reagente marcada — use a sub-aba "Sífilis na Gestação" para estadiar o tratamento.');
  }
}

function evalPrenatalGlicemia() {
  const gj = parseFloat(document.getElementById('pn-ex-gj').value);
  const t0 = parseFloat(document.getElementById('pn-totg-0').value);
  const t1 = parseFloat(document.getElementById('pn-totg-1').value);
  const t2 = parseFloat(document.getElementById('pn-totg-2').value);

  const gjBadge = document.getElementById('pn-gj-badge');
  const totgBadge = document.getElementById('pn-totg-badge');
  const totgDetail = document.getElementById('pn-totg-detail');

  state.prenatalGJStatus = '';
  state.prenatalTOTGStatus = '';
  state.prenatalDMGEvalText = '';
  state.prenatalDMGPlanText = '';

  // 1. Avaliação da Glicemia de Jejum
  if (!isNaN(gj) && gj > 0) {
    gjBadge.classList.remove('hidden');
    if (gj >= 126) {
      state.prenatalGJStatus = 'DM_FRANCO';
      gjBadge.textContent = `GJ ${gj}: DM Pré-Gestacional / Franco (≥ 126)`;
      gjBadge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-600 text-white';
    } else if (gj >= 92) {
      state.prenatalGJStatus = 'DMG';
      gjBadge.textContent = `GJ ${gj}: Critério para DMG (92–125)`;
      gjBadge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500 text-white';
    } else {
      state.prenatalGJStatus = 'NORMAL';
      gjBadge.textContent = `GJ ${gj}: Normal (< 92)`;
      gjBadge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800';
    }
  } else {
    gjBadge.classList.add('hidden');
  }

  // 2. Avaliação do TOTG 75g (Jejum >= 92 | 1h >= 180 | 2h >= 153; Franco: Jejum >= 126 ou 2h >= 200)
  const hasAnyTotg = (!isNaN(t0) && t0 > 0) || (!isNaN(t1) && t1 > 0) || (!isNaN(t2) && t2 > 0);
  if (hasAnyTotg) {
    totgBadge.classList.remove('hidden');
    totgDetail.classList.remove('hidden');

    const isFranco = (!isNaN(t0) && t0 >= 126) || (!isNaN(t2) && t2 >= 200);
    const alterados = [];
    if (!isNaN(t0) && t0 >= 92) alterados.push(`Jejum ${t0} (≥ 92)`);
    if (!isNaN(t1) && t1 >= 180) alterados.push(`1h ${t1} (≥ 180)`);
    if (!isNaN(t2) && t2 >= 153) alterados.push(`2h ${t2} (≥ 153)`);

    if (isFranco) {
      state.prenatalTOTGStatus = 'DM_FRANCO';
      totgBadge.textContent = 'DM Franco / Overt DM';
      totgBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-red-600 text-white';
      totgDetail.textContent = `Critério de DM Franco atingido (${alterados.join(', ')}). Iniciar monitorização glicêmica imediata e encaminhar ao PNAR.`;
    } else if (alterados.length >= 1) {
      state.prenatalTOTGStatus = 'DMG';
      totgBadge.textContent = `DMG Confirmado (${alterados.length} alterado${alterados.length > 1 ? 's' : ''})`;
      totgBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-amber-600 text-white';
      totgDetail.textContent = `Valores alterados: ${alterados.join(', ')}. Orientar dieta fracionada, atividade física se liberada, perfil glicêmico capilar (HGT) e reavaliação em 1–2 semanas (considerar PNAR/insulina se metas não atingidas).`;
    } else if (!isNaN(t0) && !isNaN(t1) && !isNaN(t2)) {
      state.prenatalTOTGStatus = 'NORMAL';
      totgBadge.textContent = 'TOTG 75g Normal';
      totgBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
      totgDetail.textContent = 'Todos os 3 tempos do TOTG 75g estão dentro da normalidade para a gestação.';
    } else {
      state.prenatalTOTGStatus = 'PARCIAL';
      totgBadge.textContent = 'Preenchimento parcial';
      totgBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-200 text-slate-700';
      totgDetail.textContent = 'Valores preenchidos até o momento abaixo dos pontos de corte. Complete os 3 tempos para laudo final.';
    }
  } else {
    totgBadge.classList.add('hidden');
    totgDetail.classList.add('hidden');
  }

  // 3. Consolidar texto para Avaliação (A) e Plano (P)
  if (state.prenatalGJStatus === 'DM_FRANCO' || state.prenatalTOTGStatus === 'DM_FRANCO') {
    state.prenatalDMGEvalText = 'DIABETES MELLITUS FRANCO DIAGNOSTICADO NA GESTACAO';
    state.prenatalDMGPlanText = 'ORIENTADA DIETA PARA GESTANTE COM DIABETES MONITORIZACAO DE GLICEMIA CAPILAR E ENCAMINHAMENTO PRIORITARIO AO PNAR';
  } else if (state.prenatalGJStatus === 'DMG' || state.prenatalTOTGStatus === 'DMG') {
    state.prenatalDMGEvalText = 'DIABETES MELLITUS GESTACIONAL DMG DIAGNOSTICADO CONFORME CRITERIOS OMS FEBRASGO';
    state.prenatalDMGPlanText = 'ORIENTADA DIETA FRACIONADA ATIVIDADE FISICA REGULAR E PERFIL GLICEMICO CAPILAR HGT COM REAVALIACAO PRECOCE PARA DEFINIR NECESSIDADE DE INSULINA E PNAR';
  }
  if (typeof refreshPrenatalLabSummary === 'function') refreshPrenatalLabSummary();
}

// Diabetes Gestacional (DMG): Diagnóstico, Perfil HGT e Insulinização
function updatePrenatalDMGDot() {
  const dot = document.getElementById('pn-subnav-dmg-dot');
  if (!dot) return;
  const hasDmg = Boolean(state.dmgDiagEvalText || state.dmgHgtSummaryText || state.dmgInsulinPlanText);
  dot.classList.toggle('hidden', !hasDmg);
}

function evalDMGDiag() {
  const gj1 = parseFloat(document.getElementById('dmg-gj1').value);
  const t0 = parseFloat(document.getElementById('dmg-totg-0').value);
  const t1 = parseFloat(document.getElementById('dmg-totg-1').value);
  const t2 = parseFloat(document.getElementById('dmg-totg-2').value);

  const badge = document.getElementById('dmg-diag-badge');
  const detail = document.getElementById('dmg-diag-detail');

  state.dmgDiagEvalText = '';
  state.dmgDiagPlanText = '';

  const hasAny = (!isNaN(gj1) && gj1 > 0) || (!isNaN(t0) && t0 > 0) || (!isNaN(t1) && t1 > 0) || (!isNaN(t2) && t2 > 0);
  if (!hasAny) {
    badge.textContent = 'Aguardando exames';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700';
    detail.classList.add('hidden');
    updatePrenatalDMGDot();
    return;
  }

  const isFranco = (!isNaN(gj1) && gj1 >= 126) || (!isNaN(t0) && t0 >= 126) || (!isNaN(t2) && t2 >= 200);
  const alterados = [];
  if (!isNaN(gj1) && gj1 >= 92) alterados.push(`GJ 1º tri ${gj1} mg/dL`);
  if (!isNaN(t0) && t0 >= 92) alterados.push(`TOTG Jejum ${t0} mg/dL`);
  if (!isNaN(t1) && t1 >= 180) alterados.push(`TOTG 1h ${t1} mg/dL`);
  if (!isNaN(t2) && t2 >= 153) alterados.push(`TOTG 2h ${t2} mg/dL`);

  detail.classList.remove('hidden');

  if (isFranco) {
    badge.textContent = 'DM Franco (Overt DM)';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-red-600 text-white';
    detail.textContent = `Critério diagnóstico de Diabetes Mellitus Franco (${alterados.join(', ')}). Iniciar dieta, monitorização glicêmica capilar imediata, avaliar início precoce de insulina e encaminhar ao PNAR.`;
    state.dmgDiagEvalText = `DIABETES MELLITUS FRANCO OVERT DM DIAGNOSTICADO NA GESTACAO (${alterados.join(', ')})`;
    state.dmgDiagPlanText = 'INICIAR MONITORIZACAO GLICEMICA CAPILAR IMEDIATA DIETA PARA GESTANTE E ENCAMINHAMENTO PRIORITARIO AO PNAR';
  } else if (alterados.length >= 1) {
    badge.textContent = 'DMG Confirmado';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-amber-600 text-white';
    detail.textContent = `Critério diagnóstico de Diabetes Mellitus Gestacional atingido (${alterados.join(', ')}). Iniciar dieta fracionada + atividade física + mapa de HGT (4 pontos/dia) e reavaliar em 7–14 dias.`;
    state.dmgDiagEvalText = `DIABETES MELLITUS GESTACIONAL DMG CONFIRMADO (${alterados.join(', ')})`;
    state.dmgDiagPlanText = 'INICIADA TERAPIA NUTRICIONAL ATIVIDADE FISICA REGULAR E AUTOMONITORIZACAO GLICEMICA CAPILAR COM REAVALIACAO EM 7 A 14 DIAS';
  } else {
    badge.textContent = 'Exames dentro da normalidade';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
    detail.textContent = 'Valores informados abaixo dos pontos de corte para DMG. Se apenas GJ do 1º trimestre (< 92 mg/dL), programar TOTG 75g entre 24 e 28 semanas.';
    state.dmgDiagEvalText = 'RASTREIO GLICEMICO GESTACIONAL NORMAL ATE O MOMENTO';
  }
  updatePrenatalDMGDot();
}

function evalDMGHGT() {
  const ref = document.getElementById('dmg-hgt-pos-ref').value;
  const metaPos = ref === '1h' ? 140 : 120;
  const j = parseFloat(document.getElementById('dmg-hgt-jejum').value);
  const c = parseFloat(document.getElementById('dmg-hgt-cafe').value);
  const a = parseFloat(document.getElementById('dmg-hgt-almoco').value);
  const n = parseFloat(document.getElementById('dmg-hgt-jantar').value);

  const badge = document.getElementById('dmg-hgt-badge');
  const detail = document.getElementById('dmg-hgt-detail');

  const entries = [];
  const fora = [];
  if (!isNaN(j) && j > 0) {
    entries.push(`JEJUM ${j}`);
    if (j >= 95) fora.push(`Jejum (${j} ≥ 95)`);
  }
  if (!isNaN(c) && c > 0) {
    entries.push(`POS CAFE ${ref} ${c}`);
    if (c >= metaPos) fora.push(`Pós-café ${ref} (${c} ≥ ${metaPos})`);
  }
  if (!isNaN(a) && a > 0) {
    entries.push(`POS ALMOCO ${ref} ${a}`);
    if (a >= metaPos) fora.push(`Pós-almoço ${ref} (${a} ≥ ${metaPos})`);
  }
  if (!isNaN(n) && n > 0) {
    entries.push(`POS JANTAR ${ref} ${n}`);
    if (n >= metaPos) fora.push(`Pós-jantar ${ref} (${n} ≥ ${metaPos})`);
  }

  if (!entries.length) {
    badge.classList.add('hidden');
    detail.classList.add('hidden');
    state.dmgHgtSummaryText = '';
    updatePrenatalDMGDot();
    return;
  }

  badge.classList.remove('hidden');
  if (fora.length > 0) {
    badge.textContent = `${fora.length} horário(s) acima da meta`;
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-amber-600 text-white';
    detail.classList.remove('hidden');
    detail.textContent = `Fora da meta: ${fora.join(', ')}. Se ≥ 30% das medidas semanais estiverem acima da meta após 1–2 semanas de MEV, está indicado iniciar insulinoterapia.`;
  } else {
    badge.textContent = 'Todas as medidas na meta';
    badge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
    detail.classList.add('hidden');
  }

  state.dmgHgtSummaryText = `PERFIL GLICEMICO CAPILAR: ${entries.join(', ')} MG/DL${fora.length ? ' COM VALORES ACIMA DA META' : ' DENTRO DAS METAS GESTACIONAIS'}`;
  updatePrenatalDMGDot();
}

function calcDMGInsulin() {
  const peso = parseFloat(document.getElementById('dmg-ins-peso').value);
  const padrao = document.getElementById('dmg-ins-padrao').value;
  const fator = parseFloat(document.getElementById('dmg-ins-fator').value) || 0.3;
  const out = document.getElementById('dmg-ins-output');

  if (!peso || peso <= 0) {
    out.classList.add('hidden');
    state.dmgInsulinPlanText = '';
    updatePrenatalDMGDot();
    return;
  }

  const dti = Math.max(6, Math.round(peso * fator));
  const titleEl = document.getElementById('dmg-ins-title');
  const esqEl = document.getElementById('dmg-ins-esquema');
  const titEl = document.getElementById('dmg-ins-titulacao');

  if (padrao === 'jejum') {
    const nphNoite = Math.max(6, Math.round(peso * 0.15));
    titleEl.textContent = `Hiperglicemia de Jejum Isolada — Sugestão Inicial: NPH ${nphNoite} UI ao deitar (22h)`;
    esqEl.textContent = `Insulina NPH ${nphNoite} UI SC 1x/dia ao deitar (~0,15 UI/kg; faixa habitual 0,1 a 0,2 UI/kg).`;
    titEl.textContent = `Titulação: aumentar 2 UI a cada 2–3 dias se jejum persistir ≥ 95 mg/dL. Reduzir 2 UI se hipoglicemia (< 70 mg/dL).`;
    state.dmgInsulinPlanText = `INICIAR INSULINA NPH ${nphNoite} UI SC AO DEITAR 22H PARA CONTROLE DE GLICEMIA DE JEJUM META MENOR QUE 95 MG/DL COM REAVALIACAO DO MAPA DE HGT`;
  } else if (padrao === 'misto') {
    const nphManha = Math.round(dti * (2 / 3));
    const nphNoite = Math.max(4, dti - nphManha);
    const basal50 = Math.round(dti * 0.5);
    const regCada = Math.max(2, Math.round((dti * 0.5) / 3));
    titleEl.textContent = `Esquema Misto (Jejum + Pós-prandiais) — DTI Calculada: ${dti} UI/dia (${fator} UI/kg)`;
    esqEl.innerHTML = `<strong>Opção 1 (NPH 2x/dia):</strong> NPH ${nphManha} UI SC antes do café (2/3) + NPH ${nphNoite} UI SC ao deitar/jantar (1/3).<br/><strong>Opção 2 (Basal-Bolus NPH + Regular):</strong> NPH ${basal50} UI/dia (dividida manhã/noite) + Regular ${regCada} UI SC 30 min antes do café, almoço e jantar.`;
    titEl.textContent = `Ajustar doses a cada 2–3 dias conforme horários fora da meta (Jejum < 95 | 1h pós < 140 | 2h pós < 120 mg/dL) e manter seguimento compartilhado com PNAR.`;
    state.dmgInsulinPlanText = `INICIAR INSULINOTERAPIA PARA DMG DTI ${dti} UI/DIA (${fator} UI/KG) COM INSULINA NPH ${nphManha} UI SC PELA MANHA E ${nphNoite} UI SC AO DEITAR (OU ESQUEMA BASAL BOLUS COM REGULAR PRE PRANDIAL CONFORME MAPA DE HGT) E SEGUIMENTO COMPARTILHADO COM PNAR`;
  } else {
    const regDose = Math.max(2, Math.min(8, Math.round(peso * 0.08)));
    titleEl.textContent = `Hiperglicemia Pós-Prandial Isolada — Sugestão Inicial: Regular ${regDose} UI antes da(s) refeição(ões) alterada(s)`;
    esqEl.textContent = `Insulina Regular ${regDose} UI SC, 30 minutos antes da(s) refeição(ões) com HGT pós-prandial acima da meta (início habitual 2 a 4 UI ou ~0,1 UI/kg por refeição).`;
    titEl.textContent = `Titulação: ajustar 1–2 UI conforme HGT 1h pós (< 140) ou 2h pós (< 120 mg/dL). Atenção a risco de hipoglicemia se atrasar a refeição.`;
    state.dmgInsulinPlanText = `INICIAR INSULINA REGULAR ${regDose} UI SC 30 MINUTOS ANTES DAS REFEICOES COM HIPERGLICEMIA POS PRANDIAL CONFORME MAPA DE HGT E SEGUIMENTO COMPARTILHADO COM PNAR`;
  }

  out.classList.remove('hidden');
  updatePrenatalDMGDot();
}

function sendDMGInsulinToPlan() {
  if (!state.dmgInsulinPlanText) return;
  const added = typeof appendUniqueToSOAPField === 'function'
    ? appendUniqueToSOAPField('prenatal', 'P', state.dmgInsulinPlanText)
    : false;
  showToast(added
    ? 'Esquema de insulina enviado para o Plano (P) do Pré-Natal!'
    : 'Esquema de insulina já está no Plano (P).');
}

let isSyncingPrenatalGlic = false;

function syncGlicemiaFromRotinaToDMG() {
  if (isSyncingPrenatalGlic) return;
  isSyncingPrenatalGlic = true;
  try {
    [
      ['pn-ex-gj', 'dmg-gj1'],
      ['pn-totg-0', 'dmg-totg-0'],
      ['pn-totg-1', 'dmg-totg-1'],
      ['pn-totg-2', 'dmg-totg-2']
    ].forEach(([srcId, dstId]) => {
      const src = document.getElementById(srcId);
      const dst = document.getElementById(dstId);
      if (src && dst && dst.value !== src.value) {
        dst.value = src.value;
      }
    });
    evalPrenatalGlicemia();
    evalDMGDiag();
  } finally {
    isSyncingPrenatalGlic = false;
  }
}

function syncGlicemiaFromDMGToRotina() {
  if (isSyncingPrenatalGlic) return;
  isSyncingPrenatalGlic = true;
  try {
    [
      ['dmg-gj1', 'pn-ex-gj'],
      ['dmg-totg-0', 'pn-totg-0'],
      ['dmg-totg-1', 'pn-totg-1'],
      ['dmg-totg-2', 'pn-totg-2']
    ].forEach(([srcId, dstId]) => {
      const src = document.getElementById(srcId);
      const dst = document.getElementById(dstId);
      if (src && dst && dst.value !== src.value) {
        dst.value = src.value;
      }
    });
    evalDMGDiag();
    evalPrenatalGlicemia();
  } finally {
    isSyncingPrenatalGlic = false;
  }
}

function applyPrenatalPreset(key) {
  const p = PRENATAL_PRESETS[key];
  if (!p) return;

  const keepIds = ['prenatal-nome', 'prenatal-gpa', 'prenatal-dum', 'prenatal-ig-usg', 'prenatal-abo'];
  const kept = {};
  keepIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) kept[id] = el.value;
  });

  clearTab('prenatal', false);

  keepIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && kept[id]) el.value = kept[id];
  });
  if (kept['prenatal-dum']) calcPrenatalIG();
  if (p.tri) selectPrenatalTrimestre(p.tri);

  applyChipsPreset('prenatal-chk-queixas', 'prenatal', 'queixas', p.queixas || []);
  applyChipsPreset('prenatal-chk-comorb', 'prenatal', 'comorb', p.comorb || []);
  applyChipsPreset('prenatal-chk-drogas', 'prenatal', 'drogas', p.drogas || []);
  applyChipsPreset('prenatal-chk-exames', 'prenatal', 'exames', p.exames || []);
  applyChipsPreset('prenatal-chk-vacinas', 'prenatal', 'vacinas', p.vacinas || []);
  applyChipsPreset('prenatal-chk-condutas', 'prenatal', 'condutas', p.condutas || []);

  (p.medIdxs || []).forEach(idx => {
    const chk = document.getElementById(`prenatal-med-chk-${idx}`);
    if (chk) chk.checked = true;
  });

  syncAllMedRowStyles('prenatal');
  onTabContentChanged('prenatal');
  showToast('Modelo Pré-Natal aplicado!');
}

let prenatalPasteTimer = null;

function schedulePrenatalPecParse() {
  if (prenatalPasteTimer) clearTimeout(prenatalPasteTimer);
  prenatalPasteTimer = setTimeout(() => {
    parsePrenatalPecExams({ fillFields: true });
  }, 40);
}

async function pastePrenatalPecFromClipboard() {
  const ta = document.getElementById('pn-pec-paste');
  if (!ta) return;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
      const text = await navigator.clipboard.readText();
      if (!text || !text.trim()) {
        showToast('Área de transferência vazia. Copie os exames do PEC primeiro.');
        ta.focus();
        return;
      }
      ta.value = text;
      parsePrenatalPecExams({ fillFields: true });
    } else {
      ta.focus();
      showToast('Cole com Ctrl+V dentro da caixa de texto.');
    }
  } catch (e) {
    ta.focus();
    showToast('Permissão de colagem bloqueada — clique na caixa e aperte Ctrl+V.');
  }
}

function highlightPrenatalAutoField(el) {
  if (!el) return;
  el.classList.add('ring-2', 'ring-pink-500', 'bg-pink-50/40');
  setTimeout(() => {
    el.classList.remove('ring-2', 'ring-pink-500', 'bg-pink-50/40');
  }, 1300);
}

function parsePrenatalPecExams(opts = {}) {
  const { silent = false, fillFields = true } = opts;
  const ta = document.getElementById('pn-pec-paste');
  const raw = ta ? ta.value : '';

  if (!raw || !raw.trim()) {
    state.prenatalParsedLabs = {};
    refreshPrenatalLabSummary();
    if (!silent) showToast('Cole os exames do PEC ou laudo na caixa antes de organizar.');
    return;
  }

  if (typeof parsePrenatalPecText !== 'function') return;
  const labs = parsePrenatalPecText(raw) || {};
  state.prenatalParsedLabs = labs;
  state.prenatalDisabledAlerts.clear();

  let filledCount = 0;
  let glicChanged = false;
  let sifChanged = false;

  if (fillFields) {
    const setField = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) {
        el.value = val;
        highlightPrenatalAutoField(el);
        filledCount++;
        return true;
      }
      return false;
    };

    if (labs.abo) setField('prenatal-abo', labs.abo);
    if (labs.hiv) setField('pn-ex-hiv', labs.hiv);
    if (labs.sifilis) {
      if (setField('pn-ex-sifilis', labs.sifilis)) sifChanged = true;
      const sifTr = document.getElementById('prenatal-sif-tr');
      if (sifTr && (labs.sifilis === 'REAGENTE' || labs.sifilis === 'NAO REAGENTE')) {
        sifTr.value = labs.sifilis;
      }
    }
    if (labs.vdrl) {
      setField('prenatal-sif-vdrl', labs.vdrl);
      sifChanged = true;
    }
    if (labs.hepb) setField('pn-ex-hepb', labs.hepb);
    if (labs.hepc) setField('pn-ex-hepc', labs.hepc);
    if (labs.toxo) setField('pn-ex-toxo', labs.toxo);
    if (labs.coombs) setField('pn-ex-coombs', labs.coombs);

    if (labs.hb || labs.ht) {
      const hbFmt = labs.hb && labs.ht
        ? `${labs.hb} / ${labs.ht}%`
        : labs.hb
          ? `${labs.hb} g/dL`
          : `Ht ${labs.ht}%`;
      setField('pn-ex-hb', hbFmt);
    }

    if (labs.gj) {
      if (setField('pn-ex-gj', labs.gj)) glicChanged = true;
    }
    if (labs.totg0) {
      if (setField('pn-totg-0', labs.totg0)) glicChanged = true;
    }
    if (labs.totg1) {
      if (setField('pn-totg-1', labs.totg1)) glicChanged = true;
    }
    if (labs.totg2) {
      if (setField('pn-totg-2', labs.totg2)) glicChanged = true;
    }

    if (labs.eas) setField('pn-ex-eas', labs.eas);
    if (labs.uroc) setField('pn-ex-uroc', labs.uroc);
    if (labs.tsh) setField('pn-ex-tsh', labs.tsh);
  }

  if (sifChanged && typeof evalPrenatalSifilis === 'function') evalPrenatalSifilis();
  if (glicChanged && typeof syncGlicemiaFromRotinaToDMG === 'function') syncGlicemiaFromRotinaToDMG();

  const analysis = refreshPrenatalLabSummary();
  if (!silent && typeof onTabContentChanged === 'function') {
    onTabContentChanged('prenatal');
  }

  if (!silent) {
    const total = analysis ? analysis.allEvaluated.length : 0;
    const altCount = analysis ? analysis.activeAltered.length : 0;
    if (total === 0 && filledCount === 0) {
      showToast('Nenhum exame pré-natal reconhecido no texto colado.');
    } else if (altCount > 0) {
      showToast(`${total} exame(s) organizados! ${altCount} alteração(ões) enviada(s) ao Plano (P).`);
    } else {
      showToast(`${total} exame(s) organizados — tudo normal / não reagente!`);
    }
  }
}

function getPrenatalMergedLabs() {
  const base = state.prenatalParsedLabs || {};
  const labs = {
    abo: document.getElementById('prenatal-abo')?.value || '',
    hiv: document.getElementById('pn-ex-hiv')?.value || '',
    sifilis: document.getElementById('pn-ex-sifilis')?.value || '',
    vdrl: document.getElementById('prenatal-sif-vdrl')?.value.trim() || base.vdrl || '',
    hepb: document.getElementById('pn-ex-hepb')?.value || '',
    hepc: document.getElementById('pn-ex-hepc')?.value || '',
    toxo: document.getElementById('pn-ex-toxo')?.value || '',
    coombs: document.getElementById('pn-ex-coombs')?.value || '',
    hb: '',
    ht: base.ht || '',
    hbNum: null,
    plaquetas: base.plaquetas || null,
    gj: document.getElementById('pn-ex-gj')?.value.trim() || '',
    totg0: document.getElementById('pn-totg-0')?.value.trim() || '',
    totg1: document.getElementById('pn-totg-1')?.value.trim() || '',
    totg2: document.getElementById('pn-totg-2')?.value.trim() || '',
    eas: document.getElementById('pn-ex-eas')?.value || '',
    proteinuria: !!base.proteinuria,
    uroc: document.getElementById('pn-ex-uroc')?.value || '',
    urocAgente: base.urocAgente || '',
    tsh: ''
  };

  if (!labs.sifilis && document.getElementById('prenatal-sif-tr')?.value) {
    labs.sifilis = document.getElementById('prenatal-sif-tr').value;
  }

  const hbRaw = document.getElementById('pn-ex-hb')?.value.trim() || '';
  if (hbRaw) {
    const mParts = hbRaw.replace(',', '.').match(/(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?/);
    if (mParts) {
      const hv = parseFloat(mParts[1]);
      if (!isNaN(hv) && hv >= 3 && hv <= 22) {
        labs.hb = hv.toString();
        labs.hbNum = hv;
      }
      if (mParts[2]) {
        const htv = parseFloat(mParts[2]);
        if (!isNaN(htv) && htv >= 15 && htv <= 65) labs.ht = htv.toString();
      }
    }
  } else {
    labs.ht = '';
  }

  const tshRaw = document.getElementById('pn-ex-tsh')?.value.trim() || '';
  if (tshRaw) {
    const mTsh = tshRaw.replace(',', '.').match(/(\d+(?:\.\d+)?)/);
    if (mTsh) {
      const tv = parseFloat(mTsh[1]);
      if (!isNaN(tv) && tv >= 0.005 && tv <= 150) {
        labs.tsh = tv.toString();
        labs.tshNum = tv;
      }
    }
  }

  return labs;
}

function getPrenatalActiveLabAnalysis() {
  if (typeof evaluatePrenatalLabs !== 'function') return null;
  const labs = getPrenatalMergedLabs();
  const res = evaluatePrenatalLabs(labs);
  const disabled = state.prenatalDisabledAlerts || new Set();
  const activeAltered = res.altered.filter(item => !disabled.has(item.key));
  return Object.assign({}, res, { labs, activeAltered });
}

function refreshPrenatalLabSummary() {
  const box = document.getElementById('pn-lab-summary');
  if (!box) return null;

  const analysis = getPrenatalActiveLabAnalysis();
  if (!analysis || analysis.allEvaluated.length === 0) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return analysis;
  }

  const disabled = state.prenatalDisabledAlerts || new Set();
  box.classList.remove('hidden');

  const alteredHTML = analysis.altered.length
    ? `
      <div class="space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold text-red-800 uppercase tracking-wide">
            Principais Alterações (${analysis.activeAltered.length} incluída(s) no Plano P)
          </span>
          <span class="text-[10px] text-slate-500">Clique no chip para incluir ou remover do Plano (P)</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${analysis.altered.map(item => {
            const isOff = disabled.has(item.key);
            const cls = isOff
              ? 'bg-slate-100 border-slate-300 text-slate-500 line-through opacity-75 hover:opacity-100'
              : item.severity === 'critical'
                ? 'bg-red-50 border-red-300 text-red-900 hover:bg-red-100'
                : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100';
            return `
              <button type="button" data-pn-lab-alert="${escapeHtml(item.key)}" onclick="togglePrenatalLabAlert('${escapeHtml(item.key)}')" title="${escapeHtml(item.planAction)}" class="px-2.5 py-1 rounded-xl border text-[11px] font-bold transition-colors text-left ${cls}">
                ${isOff ? '○' : '●'} ${escapeHtml(item.label)}: ${escapeHtml(item.valueText)} <span class="font-semibold opacity-85">(${escapeHtml(item.statusText)})</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `
    : '';

  const normalHTML = analysis.normal.length
    ? `
      <div class="space-y-1">
        <span class="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
          Normais / Não Reagentes (${analysis.normal.length}) — apenas conferência visual
        </span>
        <div class="flex flex-wrap gap-1.5">
          ${analysis.normal.map(item => `
            <span class="px-2 py-0.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-[11px] font-semibold">
              ✓ ${escapeHtml(item.label)}: ${escapeHtml(item.valueText)}
            </span>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const includeO = !!document.getElementById('pn-soap-include-labs-o')?.checked;

  box.innerHTML = `
    ${alteredHTML}
    ${normalHTML}
    <label class="inline-flex items-center gap-2 text-[11px] font-semibold text-slate-600 cursor-pointer pt-2 border-t border-slate-200/80 w-full">
      <input id="pn-soap-include-labs-o" type="checkbox" ${includeO ? 'checked' : ''} onchange="onTabContentChanged('prenatal')" class="rounded text-pink-700 w-3.5 h-3.5" />
      Repetir resultados no O (desmarcado por padrão — o PEC já tem aba própria de exames)
    </label>
  `;

  if (typeof syncPrenatalToxoQuickUI === 'function') syncPrenatalToxoQuickUI();
  return analysis;
}

function togglePrenatalLabAlert(key) {
  if (!key) return;
  if (state.prenatalDisabledAlerts.has(key)) state.prenatalDisabledAlerts.delete(key);
  else state.prenatalDisabledAlerts.add(key);
  refreshPrenatalLabSummary();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('prenatal');
}

function clearPrenatalPecPaste() {
  const ta = document.getElementById('pn-pec-paste');
  if (ta) ta.value = '';
  state.prenatalParsedLabs = {};
  state.prenatalDisabledAlerts.clear();
  refreshPrenatalLabSummary();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('prenatal');
  showToast('Área de colagem do PEC limpa.');
}

function setPrenatalToxoQuick(val) {
  const sel = document.getElementById('pn-ex-toxo');
  if (sel) {
    sel.value = (sel.value === val) ? '' : val;
  }
  syncPrenatalToxoQuickUI();
  refreshPrenatalLabSummary();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('prenatal');
}

function syncPrenatalToxoQuickUI() {
  const sel = document.getElementById('pn-ex-toxo');
  const val = sel ? sel.value : '';
  const container = document.getElementById('pn-toxo-quick-btns');
  if (container) {
    container.querySelectorAll('button[data-toxo]').forEach(btn => {
      const active = btn.dataset.toxo === val && val !== '';
      btn.className = active
        ? (val.includes('IMUNE')
          ? 'px-2.5 py-1 rounded-lg border border-emerald-600 bg-emerald-600 text-white text-[11px] font-extrabold transition-colors'
          : val.includes('SUSCETIVEL')
            ? 'px-2.5 py-1 rounded-lg border border-amber-600 bg-amber-600 text-white text-[11px] font-extrabold transition-colors'
            : val.includes('IGM POSITIVO')
              ? 'px-2.5 py-1 rounded-lg border border-red-600 bg-red-600 text-white text-[11px] font-extrabold transition-colors'
              : 'px-2.5 py-1 rounded-lg border border-slate-600 bg-slate-600 text-white text-[11px] font-extrabold transition-colors')
        : 'px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-bold transition-colors';
    });
  }
  const note = document.getElementById('pn-toxo-quick-note');
  if (note) {
    if (val.includes('SUSCETIVEL')) {
      note.textContent = '⚠ Gestante SUSCETÍVEL: orientação de medidas de prevenção (higienizar frutas/verduras, evitar carne crua e contato com fezes de gato) + repetição trimestral será incluída automaticamente no Plano (P).';
      note.classList.remove('hidden');
    } else if (val.includes('IGM POSITIVO')) {
      note.textContent = '🚨 IgM POSITIVO: iniciar Espiramicina imediatamente, solicitar Avidez de IgG, notificar e encaminhar ao PNAR.';
      note.classList.remove('hidden');
    } else {
      note.classList.add('hidden');
      note.textContent = '';
    }
  }
}

function getPrenatalWeeksNumber() {
  const igUsg = document.getElementById('prenatal-ig-usg')?.value.trim() || '';
  if (igUsg) {
    const m = igUsg.match(/(\d{1,2})/);
    if (m) {
      const w = parseInt(m[1], 10);
      if (w >= 4 && w <= 44) return w;
    }
  }
  return (typeof state.prenatalWeeks === 'number') ? state.prenatalWeeks : null;
}

function setPrenatalUsgStatus(slot, st) {
  if (!state.prenatalUsgStatus) state.prenatalUsgStatus = { t1: '', t2: '', t3: '' };
  state.prenatalUsgStatus[slot] = (state.prenatalUsgStatus[slot] === st) ? '' : st;
  syncPrenatalUsgUI();
  updatePrenatalUsgHighlight();
  if (typeof onTabContentChanged === 'function') onTabContentChanged('prenatal');
}

function syncPrenatalUsgUI() {
  const stMap = state.prenatalUsgStatus || { t1: '', t2: '', t3: '' };
  ['t1', 't2', 't3'].forEach(slot => {
    const cur = stMap[slot] || '';
    document.querySelectorAll(`button[data-usg="${slot}"]`).forEach(btn => {
      const st = btn.dataset.st;
      const active = cur === st;
      if (active) {
        btn.className = st === 'FEITO'
          ? 'flex-1 px-2 py-1 rounded-lg border border-emerald-600 bg-emerald-600 text-white text-[11px] font-extrabold'
          : st === 'SOLICITADO'
            ? 'flex-1 px-2 py-1 rounded-lg border border-amber-600 bg-amber-600 text-white text-[11px] font-extrabold'
            : 'flex-1 px-2 py-1 rounded-lg border border-rose-600 bg-rose-600 text-white text-[11px] font-extrabold';
      } else {
        btn.className = 'flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 hover:bg-slate-100';
      }
    });
  });
}

function updatePrenatalUsgHighlight() {
  const weeks = getPrenatalWeeksNumber();
  const stMap = state.prenatalUsgStatus || { t1: '', t2: '', t3: '' };
  const hint = document.getElementById('pn-usg-ig-hint');
  if (hint) {
    hint.textContent = weeks !== null ? `IG atual: ${weeks} semanas` : '';
  }

  const windows = [
    { slot: 't1', min: 8, max: 13 },
    { slot: 't2', min: 20, max: 24 },
    { slot: 't3', min: 32, max: 36 }
  ];

  windows.forEach(({ slot, min, max }) => {
    const card = document.getElementById(`pn-usg-card-${slot}`);
    const badge = document.getElementById(`pn-usg-badge-${slot}`);
    if (!card || !badge) return;
    const cur = stMap[slot] || '';

    card.classList.remove('ring-2', 'ring-pink-500', 'border-pink-400', 'ring-amber-400', 'border-emerald-300', 'bg-emerald-50/40');
    badge.classList.add('hidden');

    if (cur === 'FEITO') {
      card.classList.add('border-emerald-300', 'bg-emerald-50/40');
      badge.textContent = '✓ Feito';
      badge.className = 'text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800';
      return;
    }

    if (weeks !== null) {
      if (weeks >= min && weeks <= max) {
        card.classList.add('ring-2', 'ring-pink-500', 'border-pink-400');
        badge.textContent = 'NA JANELA AGORA';
        badge.className = 'text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-pink-600 text-white';
      } else if (weeks > max && cur !== 'SOLICITADO') {
        card.classList.add('ring-2', 'ring-amber-400');
        badge.textContent = 'Conferir / Passou';
        badge.className = 'text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900';
      }
    }
  });
}
