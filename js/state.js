/* =====================================================================
   ESTADO GLOBAL E CONFIGURAÇÕES PADRÃO
   ===================================================================== */
const DEFAULT_CFG = {
  medico: 'Dr. Rivadávia Fernandes',
  crm: 'CRM-ES 23626',
  logoSerra: '',
  logoSus: ''
};

const PUERI_AGES = [1, 2, 4, 6, 9, 12, 18, 24];

const state = {
  checks: {
    dm2: { geral: new Set(), rastreio: new Set(), pes: new Set() },
    has: { geral: new Set(), loa: new Set(), condutas: new Set() },
    sm: { sintomas: new Set(), urgencia: new Set(), condutas: new Set(), examePsiquico: new Set() },
    renovacao: { seguro: new Set(), comorb: new Set(), smDiag: new Set(), meds: new Set() },
    fibro: { sintomas: new Set(), redflags: new Set(), condutas: new Set(), tenderPoints: new Set() },
    puericultura: { geral: new Set(), ferro: new Set() },
    demanda: { queixas: new Set(), alarme: new Set(), ef: new Set(), condutas: new Set() },
    prenatal: {
      queixas: new Set(),
      comorb: new Set(),
      previas: new Set(),
      drogas: new Set(),
      social: new Set(),
      alarme: new Set(),
      peAlto: new Set(),
      peMod: new Set(),
      pnar: new Set(),
      exames: new Set(),
      vacinas: new Set(),
      sifilis: new Set(),
      condutas: new Set()
    },
    dmg: {
      adesao: new Set(),
      condutas: new Set()
    },
    vertigem: {
      sintomas: new Set(),
      gatilhos: new Set(),
      alarme: new Set(),
      ef: new Set(),
      condutas: new Set()
    }
  },
  glarginaPlanText: '',
  dm2ParsedLabs: {},
  dm2DisabledAlerts: new Set(),
  cvEvalText: '',
  cvPlanText: '',
  acrEvalText: '',
  pueriAgeKey: 6,
  pueriAgeExact: 6,
  pueriMarcosStatus: {},
  prenatalIGText: '',
  prenatalDPPText: '',
  prenatalTri: 1,
  prenatalPEIndicado: false,
  prenatalPNARIndicado: false,
  prenatalPEText: '',
  prenatalPNARText: '',
  prenatalSifEvalText: '',
  prenatalSifPlanText: '',
  prenatalGJStatus: '',
  prenatalTOTGStatus: '',
  prenatalDMGEvalText: '',
  prenatalDMGPlanText: '',
  dmgDiagEvalText: '',
  dmgDiagPlanText: '',
  dmgHgtSummaryText: '',
  dmgInsulinPlanText: '',
  prenatalParsedLabs: {},
  prenatalDisabledAlerts: new Set(),
  prenatalUsgStatus: { t1: '', t2: '', t3: '' },
  prenatalWeeks: null,
  hasParsedLabs: {},
  hasDisabledAlerts: new Set(),
  vertigemSindrome: '',
  vertigemHintsSummary: '',
  vertigemHintsCentral: false,
  vertigemDixSummary: '',
  vertigemDixCentral: false,
  vertigemOrtoSummary: '',
  vertigemOrtoPositiva: false,
  currentTab: 'inicio',
  lastPrintTitle: 'Documento — URS Serra Dourada',
  soapCopied: {
    demanda: new Set(),
    dm2: new Set(),
    has: new Set(),
    sm: new Set(),
    renovacao: new Set(),
    fibro: new Set(),
    puericultura: new Set(),
    prenatal: new Set(),
    vertigem: new Set()
  },
  soapManualEdited: {
    demanda: new Set(),
    dm2: new Set(),
    has: new Set(),
    sm: new Set(),
    renovacao: new Set(),
    fibro: new Set(),
    puericultura: new Set(),
    prenatal: new Set(),
    vertigem: new Set()
  },
  soapDirty: {},
  lastCleared: null,
  calcSourceTab: null,
  prenatalSubtab: 'rotina',
  lastPrintContext: { type: null, useHomeFields: false, pueriAge: 6 }
};
