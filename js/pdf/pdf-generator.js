/* =====================================================================
   8. IMPRESSÃO E VISUALIZAÇÃO PDF A4 (6 DOCUMENTOS OFICIAIS)
   ===================================================================== */
function printDocument(type, useHomeFields) {
  const nomeHome = document.getElementById('home-print-nome') ? document.getElementById('home-print-nome').value.trim() : '';
  const cnsHome = document.getElementById('home-print-cns') ? document.getElementById('home-print-cns').value.trim() : '';
  const dataHome = document.getElementById('home-print-data') ? document.getElementById('home-print-data').value.trim() : '';
  const data = dataHome || new Date().toLocaleDateString('pt-BR');

  let nome = nomeHome;
  if (!useHomeFields && (type === 'guia_puericultura' || type === 'guia_ia')) {
    const pueriNome = document.getElementById('pueri-nome') ? document.getElementById('pueri-nome').value.trim() : '';
    nome = pueriNome || nomeHome;
  } else if (!useHomeFields && (type === 'guia_prenatal' || type === 'glicemia_dmg' || type === 'planilha_insulina_dmg')) {
    const pnNome = document.getElementById('prenatal-nome') ? document.getElementById('prenatal-nome').value.trim() : '';
    nome = pnNome || nomeHome;
  } else if (!useHomeFields && type === 'guia_vertigem') {
    const vertNome = document.getElementById('vertigem-nome') ? document.getElementById('vertigem-nome').value.trim() : '';
    nome = vertNome || nomeHome;
  }

  const pueriAge = useHomeFields
    ? (parseInt(document.getElementById('home-print-pueri-idade')?.value, 10) || 6)
    : (state.pueriAgeKey || 6);

  state.lastPrintContext = { type, useHomeFields, pueriAge };

  const prevNome = document.getElementById('preview-print-nome');
  const prevCns = document.getElementById('preview-print-cns');
  const prevData = document.getElementById('preview-print-data');
  if (prevNome) prevNome.value = nome;
  if (prevCns) prevCns.value = cnsHome;
  if (prevData) prevData.value = data;

  const fullHTML = buildPrintDocumentHTML(type, { nome, cns: cnsHome, data, pueriAge });
  document.getElementById('print-area').innerHTML = fullHTML;
  document.getElementById('print-preview-content').innerHTML = fullHTML;
  document.getElementById('print-preview-modal').classList.remove('hidden');
}

function updatePrintPreviewPatient() {
  const ctx = state.lastPrintContext || {};
  if (!ctx.type) return;
  const nome = (document.getElementById('preview-print-nome')?.value || '').trim();
  const cns = (document.getElementById('preview-print-cns')?.value || '').trim();
  const data = (document.getElementById('preview-print-data')?.value || '').trim();
  const fullHTML = buildPrintDocumentHTML(ctx.type, {
    nome,
    cns,
    data,
    pueriAge: ctx.pueriAge || 6
  });
  document.getElementById('print-area').innerHTML = fullHTML;
  document.getElementById('print-preview-content').innerHTML = fullHTML;
}

function buildPrintDocumentHTML(type, { nome = '', cns = '', data = '', pueriAge = 6 } = {}) {
  const cfg = getConfig();
  const logoSerraSrc = getSafePrintLogo('serra');
  const logoSusSrc = getSafePrintLogo('sus');

  const headerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:2px solid #0f5132; padding-bottom:8px; margin-bottom:10px; gap:12px;">
      <img src="${logoSerraSrc}" alt="Prefeitura da Serra" style="max-height:42px; width:auto; object-fit:contain;" />
      <div style="text-align:center; flex:1; line-height:1.25;">
        <div style="font-size:10.5pt; font-weight:800; color:#0f5132;">PREFEITURA MUNICIPAL DA SERRA</div>
        <div style="font-size:8.8pt; font-weight:700;">SECRETARIA MUNICIPAL DE SAÚDE — SESA</div>
        <div style="font-size:9.2pt; font-weight:800;">URS SERRA DOURADA • ATENÇÃO PRIMÁRIA À SAÚDE</div>
      </div>
      <img src="${logoSusSrc}" alt="SUS" style="max-height:38px; width:auto; object-fit:contain;" />
    </div>
  `;

  const patientHTML = `
    <div style="display:flex; gap:10px; font-size:8.8pt; margin-bottom:10px;">
      <div style="flex:2; border-bottom:1px solid #000; padding-bottom:2px;"><strong>Paciente:</strong> ${escapeHtml(nome)}</div>
      <div style="flex:1.2; border-bottom:1px solid #000; padding-bottom:2px;"><strong>Cartão SUS / CPF:</strong> ${escapeHtml(cns)}</div>
      <div style="flex:0.8; border-bottom:1px solid #000; padding-bottom:2px;"><strong>Data:</strong> ${escapeHtml(data)}</div>
    </div>
  `;

  const footerHTML = `
    <div style="margin-top:12px; padding-top:8px; border-top:1px dashed #444; display:flex; justify-content:space-between; align-items:flex-end; font-size:8.2pt;">
      <div>URS Serra Dourada • Serra - ES • Sistema Único de Saúde (SUS)</div>
      <div style="text-align:right; line-height:1.3;">
        <strong>${escapeHtml(cfg.medico || '____________________________________')}</strong><br/>
        <span>${escapeHtml(cfg.crm || 'Carimbo / CRM')}</span>
      </div>
    </div>
  `;

  let bodyHTML = '';

  if (type === 'glicemia') {
    state.lastPrintTitle = 'Tabela de Controle Glicêmico — URS Serra Dourada';
    const rows = Array.from({ length: 15 }).map(() => `<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('');
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase;">Tabela de Controle Glicêmico Capilar (HGT)</h1>
      ${patientHTML}
      <table class="print-table">
        <thead>
          <tr>
            <th style="width:11%;">Data</th>
            <th style="width:12%;">Jejum</th>
            <th style="width:14%;">Antes Almoço</th>
            <th style="width:14%;">2h Pós-Almoço</th>
            <th style="width:14%;">Antes Jantar</th>
            <th style="width:14%;">2h Pós-Jantar</th>
            <th style="width:21%;">Observações</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="margin-top:8px; border:1px solid #000; padding:6px 8px; font-size:8pt; line-height:1.35;">
        <strong>METAS HABITUAIS:</strong> Jejum e pré-prandial: 80 a 130 mg/dL | 2h após refeições: &lt; 180 mg/dL.<br/>
        <strong>HIPOGLICEMIA (&lt; 70 mg/dL):</strong> Ingerir 15g de carboidrato rápido (1 colher de sopa de açúcar em água ou 150 mL de suco comum) e repetir a glicemia em 15 minutos. Traga esta ficha na próxima consulta.
      </div>
    `;
  } else if (type === 'pressao') {
    state.lastPrintTitle = 'Ficha de Controle Pressórico — URS Serra Dourada';
    const rows = Array.from({ length: 15 }).map(() => `<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('');
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase;">Ficha de Controle Pressórico (Pressão Arterial)</h1>
      ${patientHTML}
      <div style="border:1px solid #000; padding:5px 8px; margin-bottom:8px; font-size:8pt; line-height:1.35;">
        <strong>INSTRUÇÕES DE AFERIÇÃO:</strong> Repousar sentado por 5 minutos em local calmo; bexiga vazia; não ingerir café, álcool nem fumar 30 minutos antes; manter costas apoiadas, pernas descruzadas e braço apoiado na altura do coração.
      </div>
      <table class="print-table">
        <thead>
          <tr>
            <th style="width:13%;">Data</th>
            <th style="width:12%;">Horário</th>
            <th style="width:16%;">PA Manhã</th>
            <th style="width:16%;">PA Noite</th>
            <th style="width:10%;">FC</th>
            <th style="width:33%;">Sintomas / Observações</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  } else if (type === 'guia_ia') {
    state.lastPrintTitle = 'Guia de Introdução Alimentar — URS Serra Dourada';
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase; color:#0f5132;">Guia de Introdução Alimentar (A partir dos 6 Meses)</h1>
      ${patientHTML}
      <div class="print-box">
        <div class="print-box-title">1. Princípios Fundamentais (Ministério da Saúde / SBP)</div>
        <ul class="print-list">
          <li><strong>Manter o aleitamento materno</strong> em livre demanda até 2 anos ou mais.</li>
          <li><strong>Consistência:</strong> amassar os alimentos com o garfo (NUNCA bater no liquidificador ou passar na peneira). Evoluir gradualmente para pedaços bem picados aos 8–9 meses e comida da família aos 12 meses.</li>
          <li><strong>Água potável:</strong> oferecer em copinho aberto ou de transição nos intervalos das refeições.</li>
          <li><strong>Respeitar sinais de fome e saciedade:</strong> não forçar a criança a comer e evitar telas (TV/celular) durante as refeições.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title">2. Como Montar o Pratinho Completo (Almoço e Jantar)</div>
        <ul class="print-list">
          <li><strong>1 Cereal ou Tubérculo:</strong> arroz, batata, aipim, inhame, abóbora, aveia ou macarrão.</li>
          <li><strong>1 Leguminosa:</strong> feijão, lentilha, grão-de-bico ou ervilha.</li>
          <li><strong>1 Proteína (origem animal):</strong> carne bovina, frango, peixe (sem espinhas) ou ovo bem cozido.</li>
          <li><strong>1 Legume + 1 Verdura:</strong> cenoura, chuchu, abobrinha, beterraba, couve, brócolis, espinafre.</li>
          <li><strong>Temperos naturais:</strong> alho, cebola, cheiro-verde, azeite. Evitar sal em excesso e nunca usar temperos prontos.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title">3. Alimentos Proibidos e Cuidados</div>
        <ul class="print-list">
          <li><strong>ZERO açúcar até os 2 anos:</strong> doces, biscoitos recheados, achocolatados, gelatinas, sucos artificiais e ultraprocessados.</li>
          <li><strong>ZERO mel até 1 ano de idade</strong> (risco de botulismo infantil).</li>
          <li><strong>Evitar suco de frutas antes de 1 ano:</strong> oferecer sempre a fruta in natura amassada ou em cortes seguros.</li>
          <li><strong>Prevenção de engasgos:</strong> cortar uvas, tomates-cereja e salsichas (não recomendadas) no sentido do comprimento; não oferecer oleaginosas inteiras ou pipoca.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title">4. Suplementação Profilática (SUS / PNSF Atualizado)</div>
        <ul class="print-list">
          <li><strong>Vitamina D:</strong> manter uso diário conforme prescrição médica (400 UI/dia até 12m; 600 UI/dia de 12 a 24m).</li>
          <li><strong>Sulfato Ferroso (Novo Esquema PNSF):</strong> 1º ciclo de <strong>6 a 9 meses</strong>, pausa programada de 9 a 12 meses e 2º ciclo de <strong>12 a 15 meses</strong> (10 a 12,5 mg de ferro elementar/dia, longe das refeições ou com fruta cítrica).</li>
        </ul>
      </div>
    `;
  } else if (type === 'guia_puericultura') {
    const pData = PUERI_DATA[pueriAge] || PUERI_DATA[6];
    state.lastPrintTitle = `Guia de Puericultura (${pData.title}) — URS Serra Dourada`;
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase; color:#0f5132;">Guia de Orientações de Puericultura — ${escapeHtml(pData.title)}</h1>
      ${patientHTML}
      <div class="print-box">
        <div class="print-box-title">Marcos do Desenvolvimento Esperados Nesta Fase</div>
        <ul class="print-list">
          ${pData.marcos.map(m => `<li>${escapeHtml(m)}</li>`).join('')}
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title">Orientação Alimentar</div>
        <p style="margin:0; font-size:8.3pt; line-height:1.38;">${escapeHtml(pData.alim)}</p>
      </div>
      <div class="print-box">
        <div class="print-box-title">Calendário Vacinal SUS (PNI)</div>
        <p style="margin:0; font-size:8.3pt; line-height:1.38;">${escapeHtml(pData.vac)}</p>
      </div>
      <div class="print-box">
        <div class="print-box-title">Suplementação Profilática (Vitamina D e Ferro PNSF)</div>
        <p style="margin:0; font-size:8.3pt; line-height:1.38;">${escapeHtml(pData.supl)}</p>
      </div>
      <div class="print-box">
        <div class="print-box-title">Prevenção de Acidentes e Sinais de Alerta</div>
        <p style="margin:0; font-size:8.3pt; line-height:1.38;">${escapeHtml(pData.prev)}</p>
      </div>
    `;
  } else if (type === 'guia_fibro') {
    state.lastPrintTitle = 'Guia de Fibromialgia e Dor Crônica — URS Serra Dourada';
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase; color:#5b21b6;">Guia Educativo — Fibromialgia e Dor Crônica</h1>
      ${patientHTML}
      <div class="print-box">
        <div class="print-box-title" style="color:#5b21b6;">1. Entendendo a Fibromialgia</div>
        <p style="margin:0; font-size:8.3pt; line-height:1.38;">A fibromialgia é uma condição real de dor crônica causada por uma maior sensibilidade do sistema nervoso no processamento da dor. Ela <strong>não causa deformidades nas articulações</strong> e não é uma doença progressiva incapacitante, mas exige cuidado contínuo e multidisciplinar.</p>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#5b21b6;">2. O Pilar Principal do Tratamento: Movimento</div>
        <ul class="print-list">
          <li><strong>Exercício físico regular é o tratamento com maior eficácia comprovada:</strong> caminhada, hidroginástica, bicicleta, alongamento ou fortalecimento leve.</li>
          <li><strong>Comece devagar e progrida aos poucos:</strong> 10–15 minutos por dia, 3x/semana, aumentando gradualmente até 30–40 minutos, 3 a 5x/semana.</li>
          <li><strong>Evite repouso prolongado:</strong> ficar parado piora a rigidez muscular e aumenta a percepção da dor.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#5b21b6;">3. Higiene do Sono e Saúde Emocional</div>
        <ul class="print-list">
          <li>Mantenha horários regulares para dormir e acordar; evite celular/TV na cama e cafeína após as 15h.</li>
          <li>Estresse, ansiedade e sobrecarga emocional amplificam a dor — busque apoio psicológico, técnicas de respiração e pausas programadas no dia.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#5b21b6;">4. Uso Correto das Medicações e Sinais de Alerta</div>
        <ul class="print-list">
          <li>As medicações prescritas modulam a dor no sistema nervoso e podem levar <strong>2 a 4 semanas</strong> para atingir efeito pleno — não interrompa por conta própria.</li>
          <li>Evite automedicação frequente com anti-inflamatórios (risco renal e gástrico).</li>
          <li><strong>Procure avaliação médica se:</strong> febre persistente, inchaço/vermelhidão em articulações, perda de peso inexplicada ou perda de força/sensibilidade em membros.</li>
        </ul>
      </div>
    `;
  } else if (type === 'guia_prenatal') {
    state.lastPrintTitle = 'Guia da Gestante — Pré-Natal — URS Serra Dourada';
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase; color:#9d174d;">Guia de Orientações da Gestante — Pré-Natal</h1>
      ${patientHTML}
      <div class="print-box">
        <div class="print-box-title" style="color:#9d174d;">1. Acompanhamento e Caderneta da Gestante</div>
        <ul class="print-list">
          <li><strong>Leve sempre sua Caderneta da Gestante</strong> e exames em todas as consultas e em caso de ida à Maternidade.</li>
          <li><strong>Frequência das consultas:</strong> mensais até 28 semanas, quinzenais de 28 a 36 semanas e semanais de 36 semanas até o parto.</li>
          <li>Realize também o <strong>Pré-Natal Odontológico</strong> na UBS (tratamento dentário é seguro e importante na gestação).</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#9d174d;">2. Vacinas e Suplementação no SUS</div>
        <ul class="print-list">
          <li><strong>Vacinas recomendadas:</strong> dTpa (obrigatória a partir de 20 semanas em toda gestação), Hepatite B, Influenza e COVID-19.</li>
          <li><strong>Suplementos:</strong> Ácido Fólico no 1º trimestre e Sulfato Ferroso durante toda a gestação até 3 meses após o parto (tomar longe de café/leite, preferencialmente com água ou fruta cítrica).</li>
          <li><strong>Prevenção de Pré-Eclâmpsia:</strong> se indicado pelo médico (fatores de risco), usar AAS 100 mg à noite de 12 a 36 semanas.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#9d174d;">3. Hábitos Saudáveis na Gestação</div>
        <ul class="print-list">
          <li>Alimentação variada com frutas, verduras, legumes, carnes bem cozidas e boa hidratação (≥ 2L água/dia). Lavar muito bem frutas e hortaliças (prevenção de toxoplasmose).</li>
          <li>Não consumir álcool, cigarro ou medicações sem prescrição médica.</li>
        </ul>
      </div>
      <div class="print-box" style="border-color:#dc2626;">
        <div class="print-box-title" style="color:#dc2626;">4. Sinais de Alarme — Procurar a Maternidade Imediatamente</div>
        <ul class="print-list">
          <li><strong>Sangramento vaginal</strong> em qualquer quantidade ou <strong>perda de líquido</strong> pela vagina (bolsa rota).</li>
          <li><strong>Dor de cabeça forte</strong>, visão turva/pontos brilhantes, dor na boca do estômago ou inchaço súbito de rosto/mãos (sinais de pressão alta).</li>
          <li><strong>Bebê mexendo menos</strong> do que o habitual ou parado por várias horas.</li>
          <li><strong>Contrações rítmicas e dolorosas</strong> (barriga endurecendo a cada 5–10 minutos), febre alta ou ardência para urinar com dor lombar.</li>
        </ul>
      </div>
    `;
  } else if (type === 'glicemia_dmg') {
    state.lastPrintTitle = 'Tabela de Controle Glicêmico — DM Gestacional — URS Serra Dourada';
    const rows = Array.from({ length: 14 }).map(() => `<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('');
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase; color:#0369a1;">Mapa de Controle Glicêmico da Gestante (DMG)</h1>
      ${patientHTML}
      <div style="border:1.5px solid #0369a1; border-radius:6px; padding:6px 8px; margin-bottom:8px; font-size:8.2pt; line-height:1.38; background-color:#f0f9ff;">
        <strong>METAS DE GLICEMIA NA GESTAÇÃO (FEBRASGO / SBD / MS):</strong><br/>
        • <strong>Jejum:</strong> menor que <strong>95 mg/dL</strong> &nbsp;|&nbsp;
        • <strong>1 hora após o início da refeição:</strong> menor que <strong>140 mg/dL</strong> &nbsp;|&nbsp;
        • <strong>2 horas após o início da refeição:</strong> menor que <strong>120 mg/dL</strong>.<br/>
        <em>Atenção: contar o tempo (1h ou 2h) a partir do <strong>início</strong> da refeição, conforme orientação da equipe.</em>
      </div>
      <table class="print-table">
        <thead>
          <tr>
            <th style="width:13%;">Data</th>
            <th style="width:14%;">Jejum<br/><span style="font-weight:500;">(&lt; 95)</span></th>
            <th style="width:17%;">Pós-Café<br/><span style="font-weight:500;">(1h &lt;140 / 2h &lt;120)</span></th>
            <th style="width:17%;">Pós-Almoço<br/><span style="font-weight:500;">(1h &lt;140 / 2h &lt;120)</span></th>
            <th style="width:17%;">Pós-Jantar<br/><span style="font-weight:500;">(1h &lt;140 / 2h &lt;120)</span></th>
            <th style="width:22%;">Insulina / Observações</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="margin-top:8px; border:1px solid #000; padding:6px 8px; font-size:8pt; line-height:1.35;">
        <strong>HIPOGLICEMIA (&lt; 70 mg/dL):</strong> Ingerir 15g de carboidrato rápido (1 colher de sopa de açúcar em água ou 150 mL de suco) e repetir o HGT em 15 minutos. <strong>Traga este mapa e o glicosímetro em todas as consultas de Pré-Natal.</strong>
      </div>
    `;
  } else if (type === 'planilha_insulina_dmg') {
    state.lastPrintTitle = 'Planilha de Investigação da Necessidade de Insulina na Gestante — URS Serra Dourada';
    const igInfo = state.prenatalIGText ? state.prenatalIGText.toLowerCase() : '';
    const rows14 = Array.from({ length: 14 }).map((_, i) => `
      <tr>
        <td style="height:21px; font-weight:700; background-color:#f8fafc;">Dia ${i + 1}</td>
        <td style="height:21px;"></td>
        <td style="height:21px;"></td>
        <td style="height:21px;"></td>
        <td style="height:21px;"></td>
        <td style="height:21px;"></td>
        <td style="height:21px;"></td>
      </tr>
    `).join('');
    bodyHTML = `
      <h1 style="text-align:center; font-size:11pt; font-weight:800; margin:0 0 6px 0; text-transform:uppercase; color:#1e3a8a;">
        Planilha de Investigação da Necessidade de Insulina na Gestante (DMG)
      </h1>
      <div style="display:flex; gap:10px; font-size:8.5pt; margin-bottom:6px;">
        <div style="flex:2; border-bottom:1px solid #000; padding-bottom:2px;"><strong>Gestante:</strong> ${escapeHtml(nome)}</div>
        <div style="flex:1; border-bottom:1px solid #000; padding-bottom:2px;"><strong>IG / DPP:</strong> ${escapeHtml(igInfo)}</div>
        <div style="flex:0.8; border-bottom:1px solid #000; padding-bottom:2px;"><strong>Início:</strong> ${escapeHtml(data)}</div>
      </div>
      <div style="border:1.5px solid #1e3a8a; border-radius:6px; padding:5px 8px; margin-bottom:6px; font-size:7.8pt; line-height:1.35; background-color:#eff6ff;">
        <strong>TESTE TERAPÊUTICO (DIETA + ATIVIDADE FÍSICA — 7 A 14 DIAS) • METAS (FEBRASGO / SBD / MS):</strong><br/>
        • <strong>Jejum:</strong> &lt; 95 mg/dL &nbsp;|&nbsp;
        • <strong>1h pós-início da refeição:</strong> &lt; 140 mg/dL &nbsp;(ou <strong>2h pós:</strong> &lt; 120 mg/dL) &nbsp;|&nbsp;
        <strong>Atenção:</strong> circular os valores acima da meta.
      </div>
      <table class="print-table">
        <thead>
          <tr>
            <th style="width:9%; font-size:8pt;">Dia</th>
            <th style="width:12%; font-size:8pt;">Data</th>
            <th style="width:13%; font-size:8pt;">Jejum<br/><span style="font-weight:500;">(&lt; 95)</span></th>
            <th style="width:15%; font-size:8pt;">Pós-Café<br/><span style="font-weight:500;">1h &lt;140 / 2h &lt;120</span></th>
            <th style="width:15%; font-size:8pt;">Pós-Almoço<br/><span style="font-weight:500;">1h &lt;140 / 2h &lt;120</span></th>
            <th style="width:15%; font-size:8pt;">Pós-Jantar<br/><span style="font-weight:500;">1h &lt;140 / 2h &lt;120</span></th>
            <th style="width:21%; font-size:8pt;">Dieta / Exercício / Obs.</th>
          </tr>
        </thead>
        <tbody>${rows14}</tbody>
      </table>
      <div style="margin-top:7px; border:1.5px solid #0f5132; border-radius:6px; padding:6px 8px; font-size:7.9pt; line-height:1.45; background-color:#f8fafc;">
        <div style="font-weight:800; color:#0f5132; text-transform:uppercase; margin-bottom:3px;">
          Avaliação Médica — Critério de Indicação de Insulinoterapia (Regra dos 30%)
        </div>
        <div>
          <strong>Total de medidas:</strong> ________ &nbsp;|&nbsp;
          <strong>Acima da meta:</strong> ________ ( ______% ) &nbsp;|&nbsp;
          <strong>USG (CA fetal):</strong> [ &nbsp; ] &lt; p75 &nbsp; [ &nbsp; ] ≥ p75
        </div>
        <div>
          <strong>Padrão predominante de alteração:</strong> &nbsp;
          [ &nbsp; ] Apenas Jejum (NPH ao deitar) &nbsp;&nbsp;
          [ &nbsp; ] Apenas Pós-prandial (Regular pré-refeição) &nbsp;&nbsp;
          [ &nbsp; ] Misto (NPH 2x/dia ou Basal-Bolus)
        </div>
        <div>
          <strong>Decisão Clínica:</strong> &nbsp;
          [ &nbsp; ] <strong>&lt; 30% alteradas:</strong> manter MEV + HGT &nbsp;&nbsp;|&nbsp;&nbsp;
          [ &nbsp; ] <strong>≥ 30% alteradas ou CA ≥ p75:</strong> <strong>INICIAR INSULINA</strong> + compartilhar com <strong>PNAR</strong>
        </div>
        <div style="margin-top:2px;">
          <strong>Esquema prescrito / Retorno:</strong> _______________________________________________________________________________
        </div>
      </div>
    `;
  } else if (type === 'guia_vertigem') {
    state.lastPrintTitle = 'Guia de Vertigem e Exercícios de Brandt-Daroff — URS Serra Dourada';
    bodyHTML = `
      <h1 style="text-align:center; font-size:11.5pt; font-weight:800; margin:0 0 8px 0; text-transform:uppercase; color:#0e7490;">Guia Educativo — Vertigem, Tontura e Exercícios de Brandt-Daroff</h1>
      ${patientHTML}
      <div class="print-box">
        <div class="print-box-title" style="color:#0e7490;">1. Entendendo a Tontura / VPPB ("Cristais do Labirinto")</div>
        <ul class="print-list">
          <li><strong>O que causa a vertigem posicional (VPPB)?</strong> Pequenos cristais de cálcio dentro do ouvido interno deslocam-se para os canais do equilíbrio, gerando crises rápidas de tontura giratória ao deitar, levantar ou virar na cama.</li>
          <li><strong>Tratamento principal:</strong> manobra de reposicionamento realizada pelo médico no consultório (Manobra de Epley) e exercícios vestibulares domiciliares quando orientados.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#0e7490;">2. Exercícios de Brandt-Daroff (Fazer somente se orientado pelo médico)</div>
        <p style="margin:0 0 4px 0; font-size:8pt; color:#334155;"><em>Realizar na beira da cama, 1 a 2 vezes ao dia (5 repetições para cada lado), até ficar 2 dias seguidos sem tontura:</em></p>
        <ul class="print-list">
          <li><strong>Passo 1 (Sentado):</strong> Sente-se na borda da cama mantendo as pernas para fora e a cabeça reta.</li>
          <li><strong>Passo 2 (Deitar de lado):</strong> Deite-se rapidamente sobre um dos lados, girando a cabeça 45° para cima (olhando em direção ao teto). Permaneça por <strong>30 segundos</strong> ou até a tontura passar.</li>
          <li><strong>Passo 3 (Voltar a sentar):</strong> Sente-se novamente e aguarde <strong>30 segundos</strong> com a cabeça reta.</li>
          <li><strong>Passo 4 (Outro lado):</strong> Repita o mesmo movimento deitando-se para o lado oposto com o rosto voltado 45° para cima por <strong>30 segundos</strong>, e retorne à posição sentada.</li>
        </ul>
      </div>
      <div class="print-box">
        <div class="print-box-title" style="color:#0e7490;">3. Prevenção de Quedas e Uso Seguro de Medicações</div>
        <ul class="print-list">
          <li><strong>Levante-se em etapas:</strong> ao acordar ou sair da cama, sente-se primeiro na beira por 1 a 2 minutos antes de ficar em pé.</li>
          <li><strong>Segurança:</strong> evite dirigir, operar máquinas, subir em escadas/banquetas ou caminhar em locais escuros enquanto persistirem as crises.</li>
          <li><strong>Cuidado com remédios para tontura:</strong> medicações como dimenidrinato ("Dramin") ou meclizina devem ser usadas apenas por <strong>2 a 3 dias</strong> na crise intensa; o uso prolongado atrapalha a recuperação natural do labirinto.</li>
        </ul>
      </div>
      <div class="print-box" style="border-color:#dc2626;">
        <div class="print-box-title" style="color:#dc2626;">4. Sinais de Alarme — Procurar a UPA / Emergência (SAMU 192) Imediatamente</div>
        <ul class="print-list">
          <li><strong>Alterações neurológicas novas:</strong> visão dupla, fala enrolada/arrastada, dificuldade para engolir, fraqueza ou formigamento no rosto, braço ou perna.</li>
          <li><strong>Desequilíbrio grave:</strong> incapacidade súbita de ficar em pé ou caminhar sem apoio, ou falta de coordenação nos braços.</li>
          <li><strong>Dor súbita intensa</strong> na cabeça/nuca, <strong>perda auditiva súbita</strong> em um ouvido, desmaio, dor no peito ou palpitações.</li>
        </ul>
      </div>
    `;
  }

  const fullHTML = headerHTML + bodyHTML + footerHTML;
  return fullHTML;
}

function triggerPrintNow() {
  window.print();
}

function openPrintInNewTab() {
  const content = document.getElementById('print-area').innerHTML;
  const win = window.open('', '_blank');
  if (!win) {
    showToast('Pop-up bloqueado pelo navegador. Use o botão "Imprimir / Salvar PDF".');
    return;
  }
  win.document.write(`<!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(state.lastPrintTitle)}</title>
      <style>
        @page { size: A4 portrait; margin: 10mm; }
        body { font-family: Arial, sans-serif; color: #000; margin: 12px; }
        .print-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
        .print-table th, .print-table td { border: 1px solid #000; padding: 4px 5px; text-align: center; font-size: 8.5pt; }
        .print-table th { background-color: #e5e7eb; font-weight: 700; }
        .print-table td { height: 27px; }
        .print-box { border: 1px solid #1e293b; border-radius: 6px; padding: 6px 8px; margin-bottom: 6px; break-inside: avoid; }
        .print-box-title { font-size: 8.8pt; font-weight: 800; text-transform: uppercase; margin: 0 0 3px 0; color: #0f5132; }
        .print-list { margin: 0; padding-left: 15px; font-size: 8.2pt; line-height: 1.32; }
        .print-list li { margin-bottom: 2px; }
      </style>
    </head>
    <body>${content}</body>
    </html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}

function closePrintModal() {
  document.getElementById('print-preview-modal').classList.add('hidden');
}
