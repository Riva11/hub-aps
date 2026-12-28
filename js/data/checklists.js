/* =====================================================================
   DADOS CLÍNICOS — CHECKLISTS DE TODAS AS ABAS
   ===================================================================== */
const CHECKLIST_DATA = {
  dm2: {
    geral: [
      'Boa adesão medicamentosa',
      'Adesão irregular às medicações',
      'Segue dieta e atividade física',
      'Sedentário / dieta irregular',
      'Nega sintomas de hiperglicemia',
      'Poliúria / polidipsia / perda ponderal',
      'Nega episódios de hipoglicemia',
      'Relata episódios de hipoglicemia'
    ],
    rastreio: [
      'Fundo de olho em dia',
      'Fundo de olho pendente',
      'Exame dos pés em dia',
      'Creatinina/TFG em dia',
      'RAC (albuminúria) em dia',
      'Exames anuais pendentes'
    ],
    pes: [
      'Sensibilidade protetora preservada',
      'Sensibilidade protetora diminuída',
      'Pulsos pediosos e tibiais presentes',
      'Pulsos periféricos diminuídos',
      'Sem lesões ou úlceras',
      'Presença de calosidade / micose / lesão'
    ]
  },
  has: {
    geral: [
      'Boa adesão medicamentosa',
      'Adesão irregular',
      'Dieta hipossódica',
      'Atividade física regular',
      'Sedentário',
      'Tabagismo ativo',
      'Etilismo'
    ],
    loa: [
      'Nega sintomas de LOA',
      'Cefaleia',
      'Dor torácica',
      'Dispneia',
      'Edema de membros inferiores',
      'Alterações visuais',
      'Déficit neurológico focal'
    ],
    condutas: [
      'Renovo receita de medicações de uso contínuo',
      'Ajuste de dose / esquema anti-hipertensivo',
      'Solicitados exames de rotina anual (Cr, K+, GJ, perfil lipídico, EAS, ECG)',
      'Entregue ficha de controle pressórico domiciliar',
      'Orientadas medidas não farmacológicas (dieta hipossódica e exercício)',
      'Agendado retorno para reavaliação da PA'
    ]
  },
  sm: {
    sintomas: [
      'Humor deprimido',
      'Anedonia',
      'Ansiedade / preocupação excessiva',
      'Insônia',
      'Fadiga',
      'Prejuízo funcional',
      'Boa adesão medicamentosa',
      'Efeitos adversos medicamentosos'
    ],
    urgencia: [
      'Ideação suicida ativa com plano ou intenção',
      'Tentativa recente de suicídio',
      'Heteroagressividade',
      'Sintomas psicóticos agudos'
    ],
    condutas: [
      'Psicoeducação realizada',
      'Orientada higiene do sono',
      'Orientada atividade física regular',
      'Renovo receita de psicofármacos de uso contínuo',
      'Acompanhamento longitudinal na UBS',
      'Encaminhamento / matriciamento CAPS',
      'Encaminhamento para psicologia'
    ]
  },
  examePsiquico: {
    aparencia: ['Aparência cuidada', 'Aparência descuidada', 'Colaborativo', 'Psicomotricidade normal', 'Inquietação psicomotora', 'Lentificação psicomotora'],
    consciencia: ['Vigil', 'Orientado auto e alopsiquicamente', 'Desorientado no tempo/espaço', 'Atenção preservada', 'Hipoprosexia'],
    humor: ['Humor eutímico', 'Humor hipotímico / deprimido', 'Humor ansioso', 'Humor irritável', 'Afeto congruente', 'Afeto embotado / lábil'],
    pensamento: ['Pensamento lógico e coerente', 'Taquipsiquismo / acelerado', 'Bradipsiquismo', 'Ideias ruminativas / catastróficas', 'Sem ideação suicida ativa', 'Linguagem fluente e clara'],
    senso: ['Sem alterações sensoperceptivas', 'Alucinações auditivas/visuais', 'Memória preservada', 'Queixa de esquecimento'],
    insight: ['Juízo crítico preservado', 'Insight adequado', 'Insight parcial / prejudicado']
  },
  renovacao: {
    seguro: [
      'Paciente clinicamente estável',
      'Nega efeitos adversos',
      'Receita anterior conferida',
      'Adesão adequada',
      'Exames de controle verificados',
      'PA e glicemia conferidos'
    ],
    comorb: [
      'HAS',
      'DM2',
      'Dislipidemia',
      'Hipotireoidismo',
      'Asma / DPOC',
      'Saúde Mental',
      'Outras'
    ],
    smDiag: ['Ansiedade', 'Depressão', 'TAB', 'Esquizofrenia'],
    medsCV: ['Losartana 50mg', 'Enalapril 10/20mg', 'Hidroclorotiazida 25mg', 'Anlodipino 5mg', 'Atenolol 50mg', 'Sinvastatina 20/40mg', 'AAS 100mg'],
    medsEndo: ['Metformina 500/850mg', 'Glibenclamida 5mg', 'Gliclazida 30/60mg', 'Insulina NPH', 'Insulina Regular', 'Levotiroxina'],
    medsSM: [
      'Fluoxetina 20mg',
      'Sertralina 50mg',
      'Trazodona 50/100mg',
      'Amitriptilina 25mg',
      'Nortriptilina 25mg',
      'Clonazepam 2mg',
      'Diazepam 5/10mg',
      'Carbonato de Lítio 300mg',
      'Ácido Valproico / Valproato',
      'Carbamazepina 200mg',
      'Lamotrigina',
      'Fenitoína 100mg',
      'Fenobarbital 100mg',
      'Topiramato',
      'Haloperidol',
      'Risperidona',
      'Clorpromazina',
      'Quetiapina',
      'Olanzapina'
    ],
    medsOutros: ['Omeprazol 20mg', 'Salbutamol spray', 'Beclometasona spray', 'Ácido Fólico 5mg', 'Sulfato Ferroso']
  },
  fibro: {
    sintomas: [
      'Dor difusa musculoesquelética > 3 meses',
      'Sono não reparador / insônia',
      'Fadiga crônica',
      'Rigidez matinal < 30 min',
      'Queixas cognitivas (fibrofog)',
      'Parestesias difusas',
      'Cefaleia tensional / enxaqueca',
      'Ansiedade / sintomas depressivos associados',
      'Prejuízo nas atividades diárias / trabalho'
    ],
    redflags: [
      'Sinovite / artrite objetiva (calor, rubor, derrame)',
      'Febre persistente ou perda ponderal inexplicada',
      'Déficit neurológico focal / fraqueza muscular proximal',
      'Dor noturna progressiva que desperta o paciente',
      'Histórico de neoplasia ou imunossupressão'
    ],
    condutas: [
      'Educação em dor crônica realizada',
      'Prescrito exercício aeróbico regular progressivo',
      'Orientada higiene do sono',
      'Encaminhamento para fisioterapia / NASF / eMulti',
      'Encaminhamento para psicologia / grupos de dor',
      'Solicitados exames para exclusão secundária (HMG, VHS/PCR, TSH, CPK)',
      'Entregue Guia Educativo de Fibromialgia e Dor Crônica'
    ]
  },
  puericultura: {
    geral: [
      'Aleitamento materno exclusivo (AME)',
      'Aleitamento materno complementado',
      'Uso de fórmula infantil',
      'Introdução alimentar em curso adequada',
      'Diurese e evacuações preservadas',
      'Sono adequado para a idade',
      'Caderneta da Criança conferida e atualizada',
      'Vacinação em dia (PNI/SUS)',
      'Vacinação atrasada',
      'Desenvolvimento neuropsicomotor adequado para a idade',
      'Crescimento ponderoestatural adequado nas curvas'
    ],
    ferro: [
      'PNSF: Iniciado 1º ciclo de Sulfato Ferroso (6 a 9 meses — 12 gotas VO 1x/dia)',
      'PNSF: Em pausa programada de Sulfato Ferroso (9 a 12 meses)',
      'PNSF: Iniciado 2º ciclo de Sulfato Ferroso (12 a 15 meses — 12 gotas VO 1x/dia)',
      'PNSF: Ciclos de ferro profilático concluídos',
      'Prematuro / Baixo peso — esquema individualizado de ferro (início 30 dias)'
    ]
  },
  demanda: {
    queixas: [
      'IVAS / Síndrome Gripal',
      'Amigdalite / Odinofagia',
      'Otalgia / OMA',
      'Sinusite Aguda',
      'Tosse / Crise de Asma ou DPOC',
      'ITU / Disúria',
      'GECA / Diarreia e Vômitos',
      'Dor Abdominal / Dispepsia',
      'Lombalgia / Dor Osteomuscular Aguda',
      'Cefaleia Aguda',
      'Lesão Cutânea / Dermatite / Celulite',
      'Conjuntivite',
      'Suspeita de Dengue / Arbovirose',
      'Elevação Pressórica / Hiperglicemia'
    ],
    alarme: [
      'Dispneia / tiragem / SpO2 < 94%',
      'Dor torácica típica ou síncope',
      'Sinais de choque / hipotensão / taquicardia importante',
      'Alteração do nível de consciência / déficit focal',
      'Sinais de alarme de Dengue (dor abd. intensa, vômitos persistentes, sangramento)',
      'Sinais de desidratação grave / sepse',
      'Rigidez de nuca / cefaleia em trovoada'
    ],
    ef: [
      'BEG, lúcido, orientado, hidratado, acianótico, anictérico, afebril',
      'AR: MV presente bilateralmente sem ruídos adventícios',
      'AR: Sibilos / roncos / estertores',
      'ACV: RCR em 2T, BNF, sem sopros',
      'Oroscopia sem hiperemia ou exsudato',
      'Oroscopia com hiperemia / exsudato amigdaliano',
      'Otoscopia sem alterações',
      'Abdome flácido, indolor, RHA+, sem visceromegalias ou DB',
      'Giordano negativo',
      'Giordano positivo',
      'Sem sinais de irritação meníngea',
      'Prova do laço negativa'
    ],
    condutas: [
      'Orientados sinais de alarme e retorno imediato / UPA se piora',
      'Hidratação oral vigorosa e repouso relativo',
      'Prescrição de sintomáticos / antibiótico conforme quadro',
      'Atestado médico fornecido conforme necessidade clínica',
      'Notificação epidemiológica realizada',
      'Solicitados exames complementares / teste rápido',
      'Encaminhamento imediato para UPA / Pronto-Socorro'
    ]
  },
  prenatal: {
    queixas: [
      'Assintomática / boa evolução gestacional',
      'Movimentação fetal presente',
      'Náuseas / vômitos leves',
      'Pirose / refluxo',
      'Constipação intestinal',
      'Lombalgia / dor pélvica leve',
      'Edema leve de MMII',
      'Corrimento vaginal / prurido',
      'Disúria / polaciúria',
      'Boa adesão às vitaminas e suplementos'
    ],
    comorb: [
      'Nega comorbidades prévias',
      'HAS crônica',
      'DM pré-gestacional',
      'Obesidade (IMC ≥ 30)',
      'Hipotireoidismo',
      'Asma',
      'Epilepsia',
      'Transtorno ansioso / depressivo',
      'Doença autoimune / renal / trombofilia'
    ],
    previas: [
      'Primigesta',
      'Gestações prévias sem intercorrências',
      'Pré-eclâmpsia / eclâmpsia prévia',
      'Diabetes gestacional prévio',
      'Parto prematuro prévio (< 37s)',
      'Cesárea(s) anterior(es)',
      'Abortamento prévio / perda fetal',
      'Restrição de crescimento / macrossomia prévia'
    ],
    drogas: [
      'Nega tabagismo, etilismo e uso de drogas ilícitas',
      'Tabagismo ativo',
      'Ex-tabagista',
      'Etilismo na gestação',
      'Uso de substâncias psicoativas / drogas ilícitas'
    ],
    social: [
      'Gestação planejada / desejada',
      'Gestação não planejada, porém aceita',
      'Boa rede de apoio familiar / companheiro presente',
      'Vulnerabilidade social / rede de apoio frágil',
      'Situação de violência doméstica (acionar rede de proteção)'
    ],
    alarme: [
      'Sangramento vaginal',
      'Perda de líquido amniótico (amniorrexe)',
      'PA ≥ 140x90 mmHg com cefaleia, escotomas ou epigastralgia',
      'Redução ou ausência de movimentação fetal',
      'Contrações uterinas regulares antes de 37 semanas',
      'Febre alta / sinais de infecção sistêmica'
    ],
    peAlto: [
      'Pré-eclâmpsia em gestação anterior',
      'Gestação múltipla (gemelar)',
      'Hipertensão arterial crônica',
      'Diabetes mellitus pré-gestacional (tipo 1 ou 2)',
      'Doença renal crônica',
      'Doença autoimune (LES / SAF)'
    ],
    peMod: [
      'Nuliparidade (1ª gestação)',
      'Obesidade (IMC ≥ 30 kg/m²)',
      'História familiar de pré-eclâmpsia (mãe/irmã)',
      'Idade materna ≥ 35 anos',
      'Intervalo interpartal > 10 anos',
      'Baixo nível socioeconômico / vulnerabilidade',
      'Recém-nascido prévio pequeno para idade gestacional (PIG)'
    ],
    pnar: [
      'Idade < 15 anos ou > 40 anos com risco associado',
      'Cardiopatia / pneumopatia grave / hepatopatia',
      'Epilepsia / doença neurológica ou psiquiátrica grave',
      'Isoimunização Rh (Coombs indireto positivo)',
      'DMG com necessidade de insulina',
      'Malformação fetal / alteração grave de líquido ou crescimento',
      'Histórico de ≥ 2 abortamentos consecutivos ou óbito fetal prévio',
      'HIV / Hepatite B ou C / Toxoplasmose aguda na gestação'
    ],
    exames: [
      'Solicitada rotina laboratorial de 1º Trimestre',
      'Solicitado TOTG 75g (24–28 semanas)',
      'Solicitada rotina laboratorial de 3º Trimestre',
      'Solicitada USG obstétrica',
      'Citopatológico de colo uterino em dia',
      'Todos os exames da rotina conferidos sem alterações'
    ],
    vacinas: [
      'dTpa em dia (≥ 20 semanas)',
      'dTpa orientada/encaminhada à sala de vacina',
      'Hepatite B em dia',
      'Influenza atualizada',
      'COVID-19 atualizada'
    ],
    sifilis: [
      '1ª dose de Penicilina G Benzatina aplicada hoje na UBS',
      '2ª dose de Penicilina G Benzatina agendada/aplicada (intervalo ≤ 7 dias)',
      '3ª dose de Penicilina G Benzatina agendada/aplicada (intervalo ≤ 7 dias)',
      'Notificação compulsória SINAN (Sífilis em Gestante) preenchida',
      'Parceiro(s) sexual(is) convocado(s) para testagem e tratamento concomitante',
      'Solicitado VDRL mensal para monitoramento de resposta',
      'Orientada reação de Jarisch-Herxheimer e uso de preservativo',
      'Encaminhada para dessensibilização à Penicilina em serviço hospitalar'
    ],
    condutas: [
      'Preenchida Caderneta da Gestante',
      'Encaminhada ao Pré-Natal Odontológico',
      'Orientada vinculação à Maternidade de Referência',
      'Orientados sinais de alarme e trabalho de parto',
      'Entregue Guia Educativo da Gestante',
      'Encaminhamento ao Pré-Natal de Alto Risco (PNAR)',
      'Agendado retorno conforme idade gestacional'
    ]
  },
  dmg: {
    adesao: [
      'Boa adesão à dieta fracionada (6 refeições/dia)',
      'Adesão irregular à dieta',
      'Realiza atividade física regular liberada',
      'Realizando HGT domiciliar conforme orientado',
      'Nega episódios de hipoglicemia (< 70 mg/dL)',
      'Relata episódios de hipoglicemia',
      'Mais de 30% das glicemias acima da meta',
      'Perfil glicêmico dentro das metas',
      'Movimentação fetal presente'
    ],
    condutas: [
      'Orientada dieta fracionada sem açúcares simples e atividade física regular',
      'Solicitado perfil glicêmico capilar (HGT jejum + pós-refeições) com entrega de tabela A4',
      'Fornecidos glicosímetro, tiras reagentes e lancetas via UBS',
      'Iniciada / ajustada insulinoterapia (NPH / Regular) conforme protocolo MS/FEBRASGO',
      'Encaminhamento / seguimento compartilhado com Pré-Natal de Alto Risco (PNAR)',
      'Orientados sinais de hipoglicemia (< 70 mg/dL) e sinais de alarme obstétrico',
      'Agendado retorno em 7 a 14 dias para reavaliação do mapa glicêmico'
    ]
  },
  vertigem: {
    sintomas: [
      'Vertigem rotatória (sensação de o ambiente ou o corpo girar)',
      'Tontura posicional breve (< 1 min) ao deitar ou virar na cama',
      'Instabilidade postural / desequilíbrio sem giro',
      'Pré-síncope / escurecimento visual ao levantar',
      'Náuseas / vômitos associados',
      'Zumbido ou plenitude auricular',
      'Cefaleia / fotofobia / fonofobia associada',
      'Hipoacusia ou perda auditiva súbita unilateral'
    ],
    gatilhos: [
      'Desencadeada por mudança de posição da cabeça (deitar/levantar/olhar para cima)',
      'Espontânea / contínua (sem fator posicional necessário)',
      'Ao assumir ortostase (passar de deitado/sentado para em pé)',
      'Infecção viral / IVAS recente (últimas 2–4 semanas)',
      'Crises recorrentes prévias semelhantes (história de enxaqueca ou vertigem prévia)',
      'Início súbito / abrupto (segundos a minutos)',
      'Uso ou ajuste recente de anti-hipertensivos / diuréticos / psicotrópicos'
    ],
    alarme: [
      'Diplopia, disartria, disfagia ou disfonia',
      'Ataxia troncular grave (incapaz de ficar em pé/andar sem apoio)',
      'Déficit motor, sensitivo ou dismetria focal (index-naso/calcanhar-joelho alterado)',
      'Cefaleia súbita intensa ou dor cervical/occipital aguda (risco dissecção)',
      'Perda auditiva súbita unilateral associada (AVC AICA / HINTS Plus)',
      'HINTS sugestivo de causa CENTRAL (HI normal, nistagmo bidirecional/vertical ou Skew +)',
      'Síncope verdadeira, dor torácica, palpitações ou arritmia',
      'Nega sinais de alarme neurológicos centrais ou cardiovasculares'
    ],
    ef: [
      'Lúcido, orientado, Glasgow 15, fala e linguagem preservadas',
      'Pares cranianos II–XII íntegros, pupilas isocóricas e fotorreagentes',
      'Força muscular grau 5 global e sensibilidade simétrica',
      'Provas cerebelares (index-naso e diadococinesia) normais sem dismetria',
      'Marcha preservada, sem ataxia troncular e Romberg negativo',
      'Otoscopia bilateral normal (MT íntegra, sem hiperemia ou vesículas)',
      'Ausculta cardíaca rítmica, sem sopros ou sinais de instabilidade hemodinâmica'
    ],
    condutas: [
      'Realizada manobra de reposicionamento canalicular (Epley) em consultório',
      'Orientados exercícios de habituação vestibular domiciliar (Brandt-Daroff)',
      'Entregue Guia Educativo de Vertigem e Prevenção de Quedas (PDF/A4)',
      'Orientada prevenção de quedas e evitar dirigir/subir escadas enquanto sintomático',
      'Suspensão ou ajuste de medicações desencadeantes (anti-hipertensivo/sedativo)',
      'Evitar supressores vestibulares contínuos > 72h para não atrasar compensação central',
      'Hidratação oral, levantamento lento em etapas e medidas comportamentais',
      'Encaminhamento IMEDIATO à UPA / Emergência (suspeita de síndrome vestibular central)',
      'Solicitado parecer / encaminhamento para Otorrinolaringologia ou Neurologia',
      'Orientados sinais de alarme para retorno imediato e reavaliação em 7 a 14 dias'
    ]
  }
};
