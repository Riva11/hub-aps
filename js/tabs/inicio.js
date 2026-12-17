/* =====================================================================
   ABA: INÍCIO
   ===================================================================== */
window.HUB_TABS = window.HUB_TABS || {};

window.HUB_TABS.inicio = `
<!-- ================================================================= -->
<!-- ABA 1: INÍCIO                                                     -->
<!-- ================================================================= -->
<section id="tab-inicio" class="tab-panel space-y-5">
  <!-- Card Principal com Data e Relógio -->
  <div class="bg-gradient-to-br from-[#0f5132] via-[#146c43] to-[#005ca9] text-white rounded-2xl p-4 sm:p-6 shadow-md space-y-4">
    <!-- Faixa Institucional com Logos Oficiais na Página Principal -->
    <div class="bg-white/95 rounded-xl px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-3 shadow-xs">
      <img id="home-logo-serra" alt="Prefeitura Municipal da Serra" class="h-8 sm:h-10 w-auto object-contain" />
      <div class="text-center flex-1 min-w-[150px]">
        <p class="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0f5132]">
          URS Serra Dourada • Atenção Primária à Saúde
        </p>
        <p class="text-[10px] font-semibold text-slate-500">
          Secretaria Municipal de Saúde — SESA • Serra / ES
        </p>
      </div>
      <img id="home-logo-sus" alt="Sistema Único de Saúde - SUS" class="h-7 sm:h-9 w-auto object-contain" />
    </div>

    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div>
        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Painel de Atendimento Clínico</h2>
        <p class="text-emerald-50/90 text-xs sm:text-sm mt-1 max-w-2xl">
          Ferramenta de apoio à consulta na APS (otimizada para meia tela ao lado do PEC) com checklists, medicações do SUS, calculadoras, gerador de SOAP e PDFs oficiais em A4.
        </p>
      </div>
      <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-4 py-3 min-w-[200px] text-left lg:text-right">
        <div id="clock-time" class="text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight">--:--:--</div>
        <div id="clock-date" class="text-xs sm:text-sm font-medium text-emerald-100 mt-0.5 capitalize">Carregando data...</div>
      </div>
    </div>
  </div>

  <!-- 7 Cards de Atalho Clínico -->
  <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
    <button onclick="switchTab('demanda')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-rose-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-rose-600 group-hover:text-white transition-colors">DE</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Demanda Espontânea</h3>
      <p class="text-xs text-slate-600 mt-1">Queixas agudas, sinais de alarme/UPA, sinais vitais, exame dirigido, prescrição SUS e SOAP.</p>
    </button>

    <button onclick="switchTab('dm2')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-[#0f5132] transition-all group">
      <div class="w-9 h-9 rounded-xl bg-emerald-100 text-[#0f5132] flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-[#0f5132] group-hover:text-white transition-colors">DM2</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Diabetes Mellitus 2</h3>
      <p class="text-xs text-slate-600 mt-1">Checklists, exames, transição NPH → Glargina, tabela HGT e SOAP.</p>
    </button>

    <button onclick="switchTab('has')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-[#005ca9] transition-all group">
      <div class="w-9 h-9 rounded-xl bg-blue-100 text-[#005ca9] flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-[#005ca9] group-hover:text-white transition-colors">HAS</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Hipertensão Arterial</h3>
      <p class="text-xs text-slate-600 mt-1">Média de 3 PAs, Risco CV (Framingham/SBC), ficha PA e SOAP.</p>
    </button>

    <button onclick="switchTab('sm')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-indigo-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">SM</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Ansiedade e Depressão</h3>
      <p class="text-xs text-slate-600 mt-1">Alerta de urgência, PHQ-2, GAD-2, exame psíquico, psicofármacos SUS e SOAP.</p>
    </button>

    <button onclick="switchTab('renovacao')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-amber-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-amber-600 group-hover:text-white transition-colors">RX</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Renovação Contínua</h3>
      <p class="text-xs text-slate-600 mt-1">Checklist seguro, tipo/validade de receita, medicações SUS e SOAP.</p>
    </button>

    <button onclick="switchTab('fibro')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-violet-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-violet-600 group-hover:text-white transition-colors">DOR</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Fibromialgia e Dor Crônica</h3>
      <p class="text-xs text-slate-600 mt-1">EVA, critérios ACR 2016, tender points, manejo SUS, guia A4 e SOAP.</p>
    </button>

    <button onclick="switchTab('puericultura')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-teal-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-teal-600 group-hover:text-white transition-colors">PED</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Puericultura</h3>
      <p class="text-xs text-slate-600 mt-1">Consultas 1 a 24m, marcos, vacinas SUS, Vit D/Ferro PNSF, PDFs A4 e SOAP.</p>
    </button>

    <button onclick="switchTab('prenatal')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-pink-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-pink-700 group-hover:text-white transition-colors">PN</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Pré-Natal</h3>
      <p class="text-xs text-slate-600 mt-1">IG/DPP, exames/TOTG, sub-abas de Sífilis e DM Gestacional, PDFs A4 e SOAP unificado.</p>
    </button>

    <button onclick="switchTab('vertigem')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-cyan-600 transition-all group">
      <div class="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-extrabold text-xs mb-2.5 group-hover:bg-cyan-700 group-hover:text-white transition-colors">VRT</div>
      <h3 class="text-sm sm:text-base font-bold text-slate-900">Vertigem na APS</h3>
      <p class="text-xs text-slate-600 mt-1">TiTrATE, bandeiras vermelhas, HINTS Plus, Dix-Hallpike + Epley, ortostase e guia A4.</p>
    </button>
  </div>

  <!-- Seção de Impressos Rápidos A4 -->
  <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
    <div>
      <h3 class="text-base font-bold text-slate-900">Impressos e PDFs Rápidos A4 — URS Serra Dourada</h3>
      <p class="text-xs text-slate-500 mt-0.5">Preencha opcionalmente os dados do paciente abaixo (ou deixe em branco para preenchimento manual) e clique para imprimir ou salvar em PDF (1 página A4).</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Nome do Paciente (opcional)</label>
        <input id="home-print-nome" type="text" placeholder="Ex: Maria da Silva" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Cartão SUS / CPF (opcional)</label>
        <input id="home-print-cns" type="text" placeholder="Ex: 7000 0000 0000 000" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Data (opcional)</label>
        <input id="home-print-data" type="text" placeholder="Ex: 16/12/2026" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0f5132]" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Idade p/ Guia Puericultura</label>
        <select id="home-print-pueri-idade" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600">
          <option value="1">1 mês</option>
          <option value="2">2 meses</option>
          <option value="4">4 meses</option>
          <option value="6" selected>6 meses</option>
          <option value="9">9 meses</option>
          <option value="12">12 meses</option>
          <option value="18">18 meses</option>
          <option value="24">24 meses</option>
        </select>
      </div>
    </div>
    <div class="flex flex-wrap gap-2.5 pt-1">
      <button onclick="printDocument('glicemia', true)" class="px-4 py-2.5 rounded-xl bg-[#0f5132] hover:bg-[#146c43] text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Tabela de Controle Glicêmico (A4)
      </button>
      <button onclick="printDocument('pressao', true)" class="px-4 py-2.5 rounded-xl bg-[#005ca9] hover:bg-blue-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Ficha de Controle Pressórico (A4)
      </button>
      <button onclick="printDocument('guia_ia', true)" class="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Guia de Introdução Alimentar (PDF/A4)
      </button>
      <button onclick="printDocument('guia_puericultura', true)" class="px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Guia de Puericultura por Idade (PDF/A4)
      </button>
      <button onclick="printDocument('guia_fibro', true)" class="px-4 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Guia de Fibromialgia e Dor Crônica (PDF/A4)
      </button>
      <button onclick="printDocument('guia_prenatal', true)" class="px-4 py-2.5 rounded-xl bg-pink-700 hover:bg-pink-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Guia da Gestante — Pré-Natal (PDF/A4)
      </button>
      <button onclick="printDocument('glicemia_dmg', true)" class="px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Tabela HGT — DM Gestacional (PDF/A4)
      </button>
      <button onclick="printDocument('planilha_insulina_dmg', true)" class="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Planilha Investigação Insulina Gestante (PDF/A4)
      </button>
      <button onclick="printDocument('guia_vertigem', true)" class="px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-12 0h12v4H6v-4z"/></svg>
        Guia de Vertigem e Brandt-Daroff (PDF/A4)
      </button>
    </div>
  </div>
</section>
`;
