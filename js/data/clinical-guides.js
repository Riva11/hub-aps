/* =====================================================================
   DADOS CLÍNICOS — TENDER POINTS, PUERICULTURA, PRÉ-NATAL E PRESETS
   ===================================================================== */
const TENDER_POINTS = [
  { id: 'occipital', label: 'Occipital (base do crânio)' },
  { id: 'cervical', label: 'Cervical baixo (C5–C7 anterior)' },
  { id: 'trapezio', label: 'Trapézio (borda superior)' },
  { id: 'supra', label: 'Supraespinhal (acima da escápula)' },
  { id: 'costela', label: '2ª Costela (junção costocondral)' },
  { id: 'epicondilo', label: 'Epicôndilo lateral (cotovelo)' },
  { id: 'gluteo', label: 'Glúteo (quadrante súpero-externo)' },
  { id: 'trocanter', label: 'Trocânter maior (quadril)' },
  { id: 'joelho', label: 'Joelho (coxim gorduroso medial)' }
];

const PUERI_DATA = {
  1: {
    title: 'Consulta de 1 mês',
    marcos: ['Fixa o olhar no rosto', 'Responde a sons / voz', 'Eleva brevemente o queixo em prono', 'Reflexos primitivos presentes (Moro, sucção, preensão)'],
    alim: 'Aleitamento materno exclusivo (AME) em livre demanda. Não oferecer água, chás ou outros líquidos. Avaliar pega, posição e ganho ponderal (esperado ~20–30 g/dia).',
    vac: 'Conferir BCG e 1ª dose de Hepatite B (maternidade). Orientar retorno aos 2 meses para vacinas de rotina.',
    supl: 'Vitamina D 400 UI/dia (2 gotas de 200 UI/gota) a partir da 1ª semana de vida. Ferro profilático apenas se prematuro ou baixo peso ao nascer (< 2.500g) a partir de 30 dias.',
    prev: 'Dormir sempre de barriga para cima (decúbito dorsal), colchão firme, sem travesseiros/cobertores soltos. Bebê conforto de costas no banco traseiro. Alertar: febre ≥ 37,8°C em < 3 meses é urgência.'
  },
  2: {
    title: 'Consulta de 2 meses',
    marcos: ['Sorriso social', 'Emite sons guturais (arrulha)', 'Acompanha objetos com o olhar', 'Sustenta melhor a cabeça em prono (45°)'],
    alim: 'Manter Aleitamento Materno Exclusivo (AME) em livre demanda. Reforçar apoio à nutriz, hidratação materna e sinais de saciedade do bebê.',
    vac: '2 meses (PNI/SUS): Pentavalente (1ª dose), VIP (1ª dose), Pneumo-10 (1ª dose) e Rotavírus (1ª dose — idade máxima 3m15d).',
    supl: 'Manter Vitamina D 400 UI/dia (2 gotas). Ferro profilático apenas se prematuro ou baixo peso (< 2.500g).',
    prev: 'Não deixar o bebê sozinho em superfícies altas (trocador/cama). Testar temperatura do banho. Alertar para febre, prostração, recusa alimentar ou esforço respiratório.'
  },
  4: {
    title: 'Consulta de 4 meses',
    marcos: ['Sustenta completamente a cabeça', 'Ri alto / vocaliza em resposta', 'Leva as mãos e objetos à boca', 'Segura objetos colocados na mão'],
    alim: 'Manter Aleitamento Materno Exclusivo (AME) até os 6 meses. Orientar ordenha e armazenamento do leite materno caso a mãe retorne ao trabalho.',
    vac: '4 meses (PNI/SUS): Pentavalente (2ª dose), VIP (2ª dose), Pneumo-10 (2ª dose) e Rotavírus (2ª dose). Conferir Meningo C (3 meses).',
    supl: 'Manter Vitamina D 400 UI/dia (2 gotas). Orientar que o 1º ciclo de Sulfato Ferroso (PNSF) iniciará aos 6 meses.',
    prev: 'Atenção redobrada com quedas (começa a rolar) e objetos pequenos pelo risco de engasgo. Evitar andador infantil (contraindicado pela SBP).'
  },
  6: {
    title: 'Consulta de 6 meses',
    marcos: ['Senta com apoio (ou brevemente sem apoio)', 'Rola nos dois sentidos', 'Transfere objetos de uma mão para outra', 'Vira a cabeça em direção ao som / balbucia'],
    alim: 'Início da Introdução Alimentar (IA) oportuna mantendo aleitamento materno! Oferecer frutas amassadas e comida da família amassada com garfo (nunca liquidificar/peneirar), com 1 cereal/tubérculo, 1 leguminosa, 1 carne/ovo e 1 legume/verdura. Oferecer água potável nos intervalos. ZERO açúcar e ultraprocessados até 2 anos; ZERO mel até 1 ano.',
    vac: '6 meses (PNI/SUS): Pentavalente (3ª dose), VIP (3ª dose), COVID-19 (conforme calendário vigente) e Influenza (sazonal a partir dos 6m). Conferir Meningo C (5 meses).',
    supl: 'Vitamina D 400 UI/dia. NOVO PNSF (MS): Iniciar 1º ciclo de Sulfato Ferroso profilático (6 a 9 meses) — 10 a 12,5 mg de ferro elementar/dia (ex: 10 gotas de Sulfato Ferroso 25 mg/mL 1x/dia, longe das refeições).',
    prev: 'Cadeirão com cinto de segurança durante as refeições. Atenção a alimentos duros/arredondados (risco de engasgo). Proteger tomadas e produtos de limpeza.'
  },
  9: {
    title: 'Consulta de 9 meses',
    marcos: ['Senta sem apoio com firmeza', 'Engatinha ou se arrasta', 'Faz pinça polegar-indicador', 'Estranha desconhecidos / brinca de esconde-achou'],
    alim: '2 refeições principais (almoço e jantar) + 2 lanches de frutas + aleitamento materno. Evoluir consistência para alimentos bem picados/desfiados, estimulando autonomia e mastigação. Manter zero açúcar, mel e ultraprocessados.',
    vac: '9 meses (PNI/SUS): Febre Amarela (1ª dose). Conferir atrasos anteriores.',
    supl: 'Vitamina D 400 UI/dia. NOVO PNSF (MS): Concluir o 1º ciclo de Sulfato Ferroso aos 9 meses e iniciar PAUSA programada de 3 meses (9 a 12 meses), retornando no 2º ciclo aos 12 meses.',
    prev: 'Bebê já se locomove: instalar grades em escadas, travas em gavetas/janelas, manter cabos de panela voltados para dentro e baldes vazios (risco de afogamento).'
  },
  12: {
    title: 'Consulta de 12 meses (1 ano)',
    marcos: ['Dá primeiros passos com ou sem apoio', 'Fala 1 a 3 palavras com significado', 'Aponta para o que deseja', 'Bate palmas / dá tchau'],
    alim: 'Alimentação da família com consistência normal (sem sal em excesso), 3 refeições principais + 2 lanches de frutas. Manter aleitamento materno até 2 anos ou mais. Evitar telas durante as refeições e manter zero açúcar até 2 anos.',
    vac: '12 meses (PNI/SUS): Tríplice Viral (1ª dose), Pneumo-10 (reforço) e Meningo C (reforço).',
    supl: 'Vitamina D 600 UI/dia (3 gotas de 200 UI/gota) de 12 a 24 meses (SBP). NOVO PNSF (MS): Iniciar 2º ciclo de Sulfato Ferroso profilático (12 a 15 meses) — 10 a 12,5 mg de ferro elementar/dia por 3 meses.',
    prev: 'Escovação dentária com creme dental fluoretado (≥ 1.000 ppm, quantidade de meio grão de arroz cru). Atenção a queimaduras, medicamentos e produtos químicos. Evitar telas (< 2 anos).'
  },
  18: {
    title: 'Consulta de 18 meses',
    marcos: ['Anda bem sozinho / corre desajeitado', 'Fala cerca de 10 a 20 palavras', 'Identifica partes do corpo / obedece comandos simples', 'Imita atividades cotidianas'],
    alim: 'Comida da família com variedade de grupos alimentares. Respeitar apetite fisiologicamente menor nesta fase (não forçar nem oferecer recompensas/doces). Manter aleitamento materno se desejado.',
    vac: 'Conferir vacinas de 15 meses (DTP 1º reforço, VOP/VIP reforço, Hepatite A, Tetra Viral). Atualizar caderneta.',
    supl: 'Manter Vitamina D 600 UI/dia até 24 meses. Ciclos de ferro profilático (PNSF 6–9m e 12–15m) concluídos — avaliar dieta rica em ferro.',
    prev: 'Aplicar triagem M-CHAT-R/F para sinais precoces de TEA (18–24 meses). Prevenção de quedas, afogamento e intoxicações. Zero telas até 2 anos.'
  },
  24: {
    title: 'Consulta de 24 meses (2 anos)',
    marcos: ['Corre bem e sobe degraus com apoio', 'Forma frases de 2 palavras', 'Brinca de faz de conta', 'Retira peças simples de roupa'],
    alim: '5 refeições diárias equilibradas com a família. Evitar ultraprocessados, refrigerantes e excesso de doces. Estimular consumo de água e frutas in natura.',
    vac: 'Conferir toda a caderneta (próximos reforços de rotina aos 4 anos: DTP, VOP, Varicela e Febre Amarela).',
    supl: 'Vitamina D concluída aos 24 meses (manter apenas se risco específico). Ciclos de ferro PNSF concluídos.',
    prev: 'Avaliar prontidão para desfralde sem pressão. Limitar telas (se usar, máx. 1h/dia supervisionada). Higiene bucal 2x/dia e acompanhamento odontológico anual.'
  }
};

const PRENATAL_TRI_GUIDES = {
  1: '1º Trimestre (até 13s6d): Abertura do pré-natal e Caderneta da Gestante, Testes Rápidos (HIV, Sífilis, Hep B/C), Tipagem ABO/Rh, Hemograma, Glicemia de jejum, EAS + Urocultura, Toxoplasmose IgG/IgM, Citopatológico se indicado, USG precoce. Prescrever Ácido Fólico 5mg/dia + Sulfato Ferroso 40mg Fe/dia. Avaliar risco de pré-eclâmpsia (AAS 100–150mg/noite de 12 a 36s se indicado; FEBRASGO/RBEHG 2026 não indica mais cálcio universal). Pré-natal odontológico e vacinas (Influenza, Hep B, COVID-19). Consultas mensais.',
  2: '2º Trimestre (14s a 27s6d): Aferir PA, peso, Altura Uterina (a partir de 12–16s) e BCF. Entre 24 e 28 semanas solicitar TOTG 75g (rastreio de DMG), repetir Hemograma, EAS/Urocultura, Coombs indireto se Rh negativo e Toxoplasmose se suscetível. Vacina dTpa obrigatória a partir de 20 semanas em toda gestação. Manter Sulfato Ferroso (e AAS até 36s se indicado). Consultas mensais.',
  3: '3º Trimestre (≥ 28 semanas): Consultas quinzenais (28–36s) e semanais (≥ 36s até o parto). Repetir sorologias/TR (HIV, Sífilis, Hep B), Hemograma, Glicemia, EAS/Urocultura e Toxo se suscetível. Avaliar apresentação fetal, movimentação fetal (mobilograma se indicado), sinais de pré-eclâmpsia e trabalho de parto prematuro. Reforçar vinculação à maternidade de referência e orientações de aleitamento materno.'
};

const DEMANDA_PRESETS = {
  ivas: {
    queixas: ['IVAS / Síndrome Gripal'],
    tempo: '3 dias',
    hda: 'Coriza hialina, obstrução nasal, tosse seca leve e odinofagia discreta. Nega dispneia, dor torácica ou alergias.',
    ef: ['BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril', 'AR: MV presente bilateralmente sem ruídos adventícios', 'Oroscopia sem hiperemia ou exsudato'],
    medIdxs: [0, 4, 7],
    hd: 'Infecção aguda das vias aéreas superiores (J06)',
    condutas: ['Orientados sinais de alarme e retorno imediato / UPA se piora', 'Hidratação oral vigorosa e repouso relativo', 'Prescrição de sintomáticos / antibiótico conforme quadro']
  },
  amigdalite: {
    queixas: ['Amigdalite / Odinofagia'],
    tempo: '2 dias',
    hda: 'Odinofagia intensa, febre aferida e adenomegalia cervical anterior dolorosa. Nega tosse ou coriza.',
    ef: ['BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril', 'AR: MV presente bilateralmente sem ruídos adventícios', 'Oroscopia com hiperemia / exsudato amigdaliano'],
    medIdxs: [0, 2, 9],
    hd: 'Amigdalite aguda bacteriana (J03)',
    condutas: ['Orientados sinais de alarme e retorno imediato / UPA se piora', 'Hidratação oral vigorosa e repouso relativo', 'Prescrição de sintomáticos / antibiótico conforme quadro']
  },
  itu: {
    queixas: ['ITU / Disúria'],
    tempo: '2 dias',
    hda: 'Disúria, polaciúria e urgência miccional. Nega febre, dor lombar, náuseas ou corrimento vaginal.',
    ef: ['BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril', 'Abdome flácido, indolor, RHA+, sem visceromegalias ou DB', 'Giordano negativo'],
    medIdxs: [0, 13],
    hd: 'Infecção do trato urinário baixo não complicada / Cistite aguda (N39.0)',
    condutas: ['Orientados sinais de alarme e retorno imediato / UPA se piora', 'Hidratação oral vigorosa e repouso relativo', 'Prescrição de sintomáticos / antibiótico conforme quadro']
  },
  geca: {
    queixas: ['GECA / Diarreia e Vômitos'],
    tempo: '2 dias',
    hda: 'Episódios de diarreia aquosa sem sangue/muco e náuseas. Nega febre alta ou sinais de desidratação grave.',
    ef: ['BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril', 'Abdome flácido, indolor, RHA+, sem visceromegalias ou DB'],
    medIdxs: [0, 5, 6],
    hd: 'Gastroenterite aguda infecciosa (A09)',
    condutas: ['Orientados sinais de alarme e retorno imediato / UPA se piora', 'Hidratação oral vigorosa e repouso relativo', 'Prescrição de sintomáticos / antibiótico conforme quadro']
  },
  lombalgia: {
    queixas: ['Lombalgia / Dor Osteomuscular Aguda'],
    tempo: '3 dias',
    hda: 'Dor lombar mecânica após esforço físico, sem irradiação radicular. Nega perda de força, parestesia ou alteração esfincteriana.',
    ef: ['BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril', 'Giordano negativo'],
    medIdxs: [0, 2],
    hd: 'Lombalgia mecânica aguda (M54.5)',
    condutas: ['Orientados sinais de alarme e retorno imediato / UPA se piora', 'Prescrição de sintomáticos / antibiótico conforme quadro']
  },
  asma: {
    queixas: ['Tosse / Crise de Asma ou DPOC'],
    tempo: '1 dia',
    hda: 'Tosse, chiado no peito e dispneia leve. Nega febre alta ou cianose.',
    ef: ['BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril', 'AR: Sibilos / roncos / estertores'],
    medIdxs: [3, 8],
    hd: 'Exacerbação leve de asma brônquica (J45)',
    condutas: ['Orientados sinais de alarme e retorno imediato / UPA se piora', 'Prescrição de sintomáticos / antibiótico conforme quadro']
  }
};

const DM2_PRESETS = {
  controlado: {
    geral: ['Boa adesão medicamentosa', 'Segue dieta e atividade física', 'Nega sintomas de hiperglicemia', 'Nega episódios de hipoglicemia'],
    rastreio: ['Fundo de olho em dia', 'Exame dos pés em dia', 'Creatinina/TFG em dia', 'RAC (albuminúria) em dia'],
    pes: ['Sensibilidade protetora preservada', 'Pulsos pediosos e tibiais presentes', 'Sem lesões ou úlceras'],
    medIdxs: [0],
    medDoses: { 0: '850mg VO 2x/dia após refeições' },
    notas: 'Sem queixas agudas no momento.'
  },
  descompensado: {
    geral: ['Adesão irregular às medicações', 'Sedentário / dieta irregular', 'Poliúria / polidipsia / perda ponderal', 'Nega episódios de hipoglicemia'],
    rastreio: ['Exames anuais pendentes'],
    pes: ['Sensibilidade protetora preservada', 'Pulsos pediosos e tibiais presentes', 'Sem lesões ou úlceras'],
    medIdxs: [0, 2],
    medDoses: { 0: '850mg VO 2 a 3x/dia', 2: '30mg/60mg VO 1x/dia antes do café' },
    notas: 'Refere dificuldade para manter dieta e horários das medicações.'
  },
  insulinizado: {
    geral: ['Boa adesão medicamentosa', 'Nega sintomas de hiperglicemia', 'Nega episódios de hipoglicemia'],
    rastreio: ['Fundo de olho em dia', 'Exame dos pés em dia', 'Creatinina/TFG em dia'],
    pes: ['Sensibilidade protetora preservada', 'Pulsos pediosos e tibiais presentes', 'Sem lesões ou úlceras'],
    medIdxs: [0, 3],
    medDoses: { 0: '850mg VO 2x/dia', 3: 'conforme mapa de HGT (manhã / ao deitar)' },
    notas: 'Realiza monitorização de HGT domiciliar; nega sintomas de hipoglicemia.'
  }
};

const HAS_PRESETS = {
  rotina: {
    geral: ['Boa adesão medicamentosa', 'Dieta hipossódica', 'Atividade física regular'],
    loa: ['Nega sintomas de LOA'],
    condutas: ['Renovo receita de medicações de uso contínuo', 'Orientadas medidas não farmacológicas (dieta hipossódica e exercício)', 'Agendado retorno para reavaliação da PA'],
    medIdxs: [0],
    medDoses: { 0: '1 cp VO 12/12h' }
  },
  descompensada: {
    geral: ['Adesão irregular', 'Sedentário'],
    loa: ['Nega sintomas de LOA'],
    condutas: ['Ajuste de dose / esquema anti-hipertensivo', 'Entregue ficha de controle pressórico domiciliar', 'Orientadas medidas não farmacológicas (dieta hipossódica e exercício)', 'Agendado retorno para reavaliação da PA'],
    medIdxs: [0, 3],
    medDoses: { 0: '1 cp VO 12/12h', 3: '1 cp VO pela manhã' }
  },
  anual: {
    geral: ['Boa adesão medicamentosa', 'Dieta hipossódica'],
    loa: ['Nega sintomas de LOA'],
    condutas: ['Renovo receita de medicações de uso contínuo', 'Solicitados exames de rotina anual (Cr, K+, GJ, perfil lipídico, EAS, ECG)', 'Orientadas medidas não farmacológicas (dieta hipossódica e exercício)', 'Agendado retorno para reavaliação da PA'],
    medIdxs: [0],
    medDoses: { 0: '1 cp VO 12/12h' }
  }
};

const PRENATAL_PRESETS = {
  primeira: {
    tri: 1,
    queixas: ['Assintomática / boa evolução gestacional'],
    comorb: ['Nega comorbidades prévias'],
    drogas: ['Nega tabagismo, etilismo e uso de drogas ilícitas'],
    exames: ['Solicitada rotina laboratorial de 1º Trimestre', 'Solicitada USG obstétrica'],
    condutas: ['Preenchida Caderneta da Gestante', 'Encaminhada ao Pré-Natal Odontológico', 'Orientados sinais de alarme e trabalho de parto', 'Entregue Guia Educativo da Gestante', 'Agendado retorno conforme idade gestacional'],
    medIdxs: [0, 1]
  },
  retorno: {
    queixas: ['Assintomática / boa evolução gestacional', 'Movimentação fetal presente', 'Boa adesão às vitaminas e suplementos'],
    exames: ['Todos os exames da rotina conferidos sem alterações'],
    condutas: ['Preenchida Caderneta da Gestante', 'Orientada vinculação à Maternidade de Referência', 'Orientados sinais de alarme e trabalho de parto', 'Agendado retorno conforme idade gestacional'],
    medIdxs: [1]
  },
  segundoTri: {
    tri: 2,
    queixas: ['Assintomática / boa evolução gestacional', 'Movimentação fetal presente', 'Boa adesão às vitaminas e suplementos'],
    exames: ['Solicitado TOTG 75g (24–28 semanas)', 'Solicitada USG obstétrica'],
    vacinas: ['dTpa orientada/encaminhada à sala de vacina', 'Influenza atualizada'],
    condutas: ['Preenchida Caderneta da Gestante', 'Orientados sinais de alarme e trabalho de parto', 'Agendado retorno conforme idade gestacional'],
    medIdxs: [1]
  }
};

const RENOVACAO_PRESETS = {
  hasDm2: {
    seguro: ['Paciente clinicamente estável', 'Nega efeitos adversos', 'Receita anterior conferida', 'Adesão adequada'],
    comorb: ['HAS', 'DM2'],
    tipo: 'RECEITA SIMPLES',
    validade: '90 DIAS',
    meds: ['Losartana 50mg', 'Metformina 500/850mg']
  },
  smC1: {
    seguro: ['Paciente clinicamente estável', 'Nega efeitos adversos', 'Receita anterior conferida', 'Adesão adequada'],
    comorb: ['Saúde Mental'],
    smDiag: ['Ansiedade'],
    tipo: 'RECEITA DE CONTROLE ESPECIAL C1',
    validade: '60 DIAS',
    meds: ['Sertralina 50mg']
  },
  hipotireo: {
    seguro: ['Paciente clinicamente estável', 'Nega efeitos adversos', 'Receita anterior conferida', 'Exames de controle verificados'],
    comorb: ['Hipotireoidismo'],
    tipo: 'RECEITA SIMPLES',
    validade: '90 DIAS',
    meds: ['Levotiroxina']
  }
};

const SM_PRESETS = {
  ansiedadeEstavel: {
    sintomas: ['Ansiedade / preocupação excessiva', 'Boa adesão medicamentosa'],
    condutas: ['Psicoeducação realizada', 'Orientada higiene do sono', 'Orientada atividade física regular', 'Renovo receita de psicofármacos de uso contínuo', 'Acompanhamento longitudinal na UBS'],
    medIdxs: [1],
    medDoses: { 1: '50mg VO pela manhã' }
  },
  depressaoSeguimento: {
    sintomas: ['Humor deprimido', 'Insônia', 'Boa adesão medicamentosa'],
    condutas: ['Psicoeducação realizada', 'Orientada higiene do sono', 'Renovo receita de psicofármacos de uso contínuo', 'Acompanhamento longitudinal na UBS'],
    medIdxs: [0],
    medDoses: { 0: '20mg VO pela manhã' }
  },
  inicioIsrs: {
    sintomas: ['Humor deprimido', 'Ansiedade / preocupação excessiva', 'Insônia', 'Prejuízo funcional'],
    condutas: ['Psicoeducação realizada', 'Orientada higiene do sono', 'Orientada atividade física regular', 'Acompanhamento longitudinal na UBS', 'Encaminhamento para psicologia'],
    medIdxs: [1],
    medDoses: { 1: '25mg VO 7 dias, após 50mg VO pela manhã' }
  }
};

const VERTIGEM_SYNDROME_GUIDES = {
  'SVE-D': {
    code: 'SVE-D',
    title: 'Síndrome Vestibular Episódica Desencadeada (SVE-D)',
    badge: 'Segundos a < 1 min com gatilho',
    causes: 'Principais causas: VPPB (canal posterior é a mais frequente) e Hipotensão Ortostática.',
    action: 'Realizar manobra de Dix-Hallpike bilateral (para vertigem) + medir PA deitado e em pé (para pré-síncope).',
    cls: 'border-cyan-200 bg-cyan-50/70 text-cyan-950'
  },
  'SVE-E': {
    code: 'SVE-E',
    title: 'Síndrome Vestibular Episódica Espontânea (SVE-E)',
    badge: 'Minutos a horas sem gatilho posicional',
    causes: 'Principais causas: Enxaqueca Vestibular, Doença de Ménière, AIT vertebrobasilar ou arritmia/síncope.',
    action: 'Avaliar cefaleia/fotofobia, zumbido/hipoacusia flutuante e risco cardiovascular (ECG / ABCD2).',
    cls: 'border-teal-200 bg-teal-50/70 text-teal-950'
  },
  SVA: {
    code: 'SVA',
    title: 'Síndrome Vestibular Aguda (SVA)',
    badge: 'Contínua ≥ 24h + náuseas + nistagmo',
    causes: 'Diagnóstico diferencial crítico: Neurite Vestibular / Labirintite vs. AVC de fossa posterior.',
    action: 'Obrigatório aplicar protocolo HINTS + HINTS Plus (audição) e testar marcha/ataxia de tronco antes de liberar.',
    cls: 'border-amber-300 bg-amber-50/80 text-amber-950'
  },
  SVC: {
    code: 'SVC',
    title: 'Síndrome Vestibular Crônica (SVC)',
    badge: 'Semanas a meses',
    causes: 'Principais causas: Tontura Perceptual Postural Persistente (TPPP), iatrogenia medicamentosa, vestibulopatia bilateral.',
    action: 'Desprescrever supressores vestibulares crônicos, revisar polifarmácia, iniciar reabilitação vestibular e encaminhar se refratário.',
    cls: 'border-slate-300 bg-slate-50 text-slate-900'
  }
};

const VERTIGEM_EPLEY_STEPS = {
  D: [
    { step: '1. Posição Inicial (Dix-Hallpike D)', desc: 'Paciente sentado na maca com cabeça rodada 45° à DIREITA; deitar rapidamente mantendo cabeça estendida ~20° além da borda. Aguardar 30–60s até cessar o nistagmo.' },
    { step: '2. Rotação Contralateral', desc: 'Sem elevar a cabeça, girar 90° lentamente para a ESQUERDA (ficando 45° à esquerda). Manter por 30–60s.' },
    { step: '3. Decúbito Lateral Esquerdo', desc: 'Paciente gira corpo e cabeça mais 90° para decúbito lateral ESQUERDO (nariz apontando ~45° para baixo, rumo ao chão). Manter por 30–60s.' },
    { step: '4. Sentar Lentamente', desc: 'Mantendo o queixo inclinado para o ombro esquerdo, auxiliar o paciente a sentar-se na borda da maca e repousar cabeça neutra por 1–2 min (cuidado com queda súbita).' }
  ],
  E: [
    { step: '1. Posição Inicial (Dix-Hallpike E)', desc: 'Paciente sentado na maca com cabeça rodada 45° à ESQUERDA; deitar rapidamente mantendo cabeça estendida ~20° além da borda. Aguardar 30–60s até cessar o nistagmo.' },
    { step: '2. Rotação Contralateral', desc: 'Sem elevar a cabeça, girar 90° lentamente para a DIREITA (ficando 45° à direita). Manter por 30–60s.' },
    { step: '3. Decúbito Lateral Direito', desc: 'Paciente gira corpo e cabeça mais 90° para decúbito lateral DIREITO (nariz apontando ~45° para baixo, rumo ao chão). Manter por 30–60s.' },
    { step: '4. Sentar Lentamente', desc: 'Mantendo o queixo inclinado para o ombro direito, auxiliar o paciente a sentar-se na borda da maca e repousar cabeça neutra por 1–2 min (cuidado com queda súbita).' }
  ]
};

const VERTIGEM_PRESETS = {
  vppb: {
    sindrome: 'SVE-D',
    duracao: 'Segundos (< 1 minuto)',
    sintomas: [
      'Vertigem rotatória (sensação de o ambiente ou o corpo girar)',
      'Tontura posicional breve (< 1 min) ao deitar ou virar na cama',
      'Náuseas / vômitos associados'
    ],
    gatilhos: [
      'Desencadeada por mudança de posição da cabeça (deitar/levantar/olhar para cima)'
    ],
    alarme: [
      'Nega sinais de alarme neurológicos centrais ou cardiovasculares'
    ],
    dixResult: 'pos-d',
    epleyRealizada: 'Sim — realizada com melhora imediata',
    epleyResp: 'Boa tolerância ao reposicionamento canalicular; orientado repouso relativo breve após manobra.',
    normalEF: true,
    efExtra: 'Dix-Hallpike à direita positivo com latência de ~3s, nistagmo geotrópico torsional para cima, duração < 60s e fatigável.',
    hd: 'Vertigem Posicional Paroxística Benigna (VPPB) de canal posterior — CID H81.1',
    condutas: [
      'Realizada manobra de reposicionamento canalicular (Epley) em consultório',
      'Orientados exercícios de habituação vestibular domiciliar (Brandt-Daroff)',
      'Entregue Guia Educativo de Vertigem e Prevenção de Quedas (PDF/A4)',
      'Evitar supressores vestibulares contínuos > 72h para não atrasar compensação central',
      'Orientados sinais de alarme para retorno imediato e reavaliação em 7 a 14 dias'
    ],
    medIdxs: [2]
  },
  neurite: {
    sindrome: 'SVA',
    duracao: 'Contínua (≥ 24 horas)',
    sintomas: [
      'Vertigem rotatória (sensação de o ambiente ou o corpo girar)',
      'Náuseas / vômitos associados'
    ],
    gatilhos: [
      'Espontânea / contínua (sem fator posicional necessário)',
      'Infecção viral / IVAS recente (últimas 2–4 semanas)',
      'Início súbito / abrupto (segundos a minutos)'
    ],
    alarme: [
      'Nega sinais de alarme neurológicos centrais ou cardiovasculares'
    ],
    hints: {
      hi: 'alterado',
      nist: 'unidirecional',
      skew: 'ausente',
      audicao: 'preservada'
    },
    normalEF: true,
    efExtra: 'Protocolo HINTS periférico: Head Impulse alterado (sacada corretiva unilateral), nistagmo horizontal unidirecional, Test of Skew ausente e audição preservada.',
    hd: 'Neurite Vestibular Aguda (Síndrome Vestibular Aguda Periférica) — CID H81.2',
    condutas: [
      'Orientados exercícios de habituação vestibular domiciliar (Brandt-Daroff)',
      'Entregue Guia Educativo de Vertigem e Prevenção de Quedas (PDF/A4)',
      'Orientada prevenção de quedas e evitar dirigir/subir escadas enquanto sintomático',
      'Evitar supressores vestibulares contínuos > 72h para não atrasar compensação central',
      'Orientados sinais de alarme para retorno imediato e reavaliação em 7 a 14 dias'
    ],
    medIdxs: [0, 5]
  },
  enxaqueca: {
    sindrome: 'SVE-E',
    duracao: 'Minutos a horas',
    sintomas: [
      'Vertigem rotatória (sensação de o ambiente ou o corpo girar)',
      'Náuseas / vômitos associados',
      'Cefaleia / fotofobia / fonofobia associada'
    ],
    gatilhos: [
      'Espontânea / contínua (sem fator posicional necessário)',
      'Crises recorrentes prévias semelhantes (história de enxaqueca ou vertigem prévia)'
    ],
    alarme: [
      'Nega sinais de alarme neurológicos centrais ou cardiovasculares'
    ],
    normalEF: true,
    efExtra: 'Exame neurológico completo sem déficits focais, pares cranianos e provas cerebelares preservadas.',
    hd: 'Enxaqueca Vestibular / Migrânea Vestibular — CID G43.1',
    condutas: [
      'Entregue Guia Educativo de Vertigem e Prevenção de Quedas (PDF/A4)',
      'Evitar supressores vestibulares contínuos > 72h para não atrasar compensação central',
      'Hidratação oral, levantamento lento em etapas e medidas comportamentais',
      'Solicitado parecer / encaminhamento para Otorrinolaringologia ou Neurologia',
      'Orientados sinais de alarme para retorno imediato e reavaliação em 7 a 14 dias'
    ],
    medIdxs: [2, 6]
  },
  ortostatica: {
    sindrome: 'SVE-D',
    duracao: 'Segundos a minutos ao levantar',
    sintomas: [
      'Pré-síncope / escurecimento visual ao levantar',
      'Instabilidade postural / desequilíbrio sem giro'
    ],
    gatilhos: [
      'Ao assumir ortostase (passar de deitado/sentado para em pé)',
      'Uso ou ajuste recente de anti-hipertensivos / diuréticos / psicotrópicos'
    ],
    alarme: [
      'Nega sinais de alarme neurológicos centrais ou cardiovasculares'
    ],
    orto: {
      pasDeit: '130',
      padDeit: '80',
      pasPe: '102',
      padPe: '66'
    },
    normalEF: true,
    efExtra: 'Queda pressórica ortostática significativa ao assumir ortostase com reprodução de tontura pré-sincopal; exame neurológico sem déficits focais.',
    hd: 'Hipotensão Ortostática (revisar anti-hipertensivos e hidratação) — CID I95.1',
    condutas: [
      'Suspensão ou ajuste de medicações desencadeantes (anti-hipertensivo/sedativo)',
      'Hidratação oral, levantamento lento em etapas e medidas comportamentais',
      'Orientada prevenção de quedas e evitar dirigir/subir escadas enquanto sintomático',
      'Orientados sinais de alarme para retorno imediato e reavaliação em 7 a 14 dias'
    ],
    medIdxs: [7]
  }
};

