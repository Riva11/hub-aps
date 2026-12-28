/* =====================================================================
   DADOS CLÍNICOS — MEDICAÇÕES DO SUS COM POSOLOGIA
   ===================================================================== */
const MEDS_WITH_DOSE = {
  dm2: [
    'Metformina 500mg/850mg',
    'Glibenclamida 5mg',
    'Gliclazida 30mg/60mg',
    'Insulina NPH',
    'Insulina Regular',
    'Dapagliflozina (CEAF)',
    'Sinvastatina',
    'AAS'
  ],
  has: [
    'Losartana 50mg',
    'Enalapril 10/20mg',
    'Captopril 25mg',
    'Hidroclorotiazida 25mg',
    'Anlodipino 5mg',
    'Atenolol 25/50mg',
    'Propranolol 40mg',
    'Espironolactona 25mg',
    'Furosemida 40mg',
    'Metildopa 250mg',
    'Hidralazina',
    'Sinvastatina',
    'AAS'
  ],
  sm: [
    'Fluoxetina 20mg',
    'Sertralina 50mg',
    'Amitriptilina 25mg',
    'Nortriptilina 25mg',
    'Clonazepam 2mg/gotas',
    'Diazepam 5/10mg',
    'Carbonato de Lítio 300mg',
    'Carbamazepina 200mg',
    'Ácido Valproico',
    'Haloperidol',
    'Risperidona',
    'Clorpromazina',
    'Trazodona 50/100mg',
    'Lamotrigina',
    'Fenitoína 100mg',
    'Fenobarbital 100mg',
    'Quetiapina',
    'Olanzapina'
  ],
  fibro: [
    'Amitriptilina 25mg',
    'Nortriptilina 25mg',
    'Fluoxetina 20mg',
    'Sertralina 50mg',
    'Carbamazepina 200mg',
    'Paracetamol 500mg',
    'Dipirona 500mg',
    'Ibuprofeno 600mg (uso pontual)',
    'Ciclobenzaprina 5/10mg'
  ],
  puericultura: [
    { name: 'Vitamina D (Colecalciferol 200 UI/gota)', defaultDose: '2 gotas VO 1x/dia (400 UI)' },
    { name: 'Sulfato Ferroso 25 mg/mL (PNSF)', defaultDose: '12 gotas VO 1x/dia longe das refeições' },
    { name: 'Soro Fisiológico 0,9% nasal', defaultDose: 'Lavagem nasal com seringa conforme necessidade' },
    { name: 'Pomada para prevenção de assaduras', defaultDose: 'Aplicar camada fina a cada troca de fraldas' },
    { name: 'Paracetamol gotas 200 mg/mL', defaultDose: '1 gota/kg VO até 6/6h se febre ou dor' }
  ],
  demanda: [
    { name: 'Dipirona 500mg', defaultDose: '1 a 2 cp VO 6/6h se dor ou febre' },
    { name: 'Paracetamol 500mg', defaultDose: '1 cp VO 6/6h se dor ou febre' },
    { name: 'Ibuprofeno 600mg', defaultDose: '1 cp VO 8/8h após refeições por 3-5 dias' },
    { name: 'Prednisona 20mg', defaultDose: '2 cp VO pela manhã por 5 dias' },
    { name: 'Loratadina 10mg / Dexclorfeniramina', defaultDose: '1 cp VO 1x/dia' },
    { name: 'Metoclopramida 10mg / Ondansetrona', defaultDose: '1 cp VO 8/8h se náuseas ou vômitos' },
    { name: 'Sais de Reidratação Oral (SRO)', defaultDose: 'Diluir 1 envelope em 1L de água filtrada' },
    { name: 'Soro Fisiológico 0,9% nasal', defaultDose: 'Lavagem nasal com seringa 3-4x/dia' },
    { name: 'Salbutamol spray 100mcg', defaultDose: '2 a 4 jatos com espaçador até 4/4h' },
    { name: 'Amoxicilina 500mg', defaultDose: '1 cp VO 8/8h por 7-10 dias' },
    { name: 'Amoxicilina + Clavulanato 500/125mg', defaultDose: '1 cp VO 8/8h por 7 dias' },
    { name: 'Azitromicina 500mg', defaultDose: '1 cp VO 1x/dia por 3-5 dias' },
    { name: 'Cefalexina 500mg', defaultDose: '1 cp VO 6/6h por 7 dias' },
    { name: 'Nitrofurantoína 100mg / SMX+TMP', defaultDose: '1 cp VO 6/6h por 5 dias' }
  ],
  prenatal: [
    { name: 'Ácido Fólico 5mg', defaultDose: '1 cp VO 1x/dia (1º trimestre)' },
    { name: 'Sulfato Ferroso 40mg Fe elementar', defaultDose: '1 cp VO 1x/dia longe das refeições (até 3m pós-parto)' },
    { name: 'AAS 100mg (se risco de pré-eclâmpsia)', defaultDose: '1 cp VO à noite (12 a 36 semanas)' },
    { name: 'Carbonato de Cálcio 500mg (indicação específica)', defaultDose: '1 cp VO 2x/dia longe do ferro (não universal — FEBRASGO 2026)' },
    { name: 'Metoclopramida 10mg / Ondansetrona', defaultDose: '1 cp VO 8/8h se náuseas ou vômitos' },
    { name: 'Paracetamol 500mg', defaultDose: '1 cp VO 6/6h se dor ou febre' },
    { name: 'Cefalexina 500mg (ITU gestacional)', defaultDose: '1 cp VO 6/6h por 7 dias' },
    { name: 'Metildopa 250mg (HAS gestacional)', defaultDose: '1 cp VO 8/8h ou 12/12h conforme PA' }
  ],
  vertigem: [
    { name: 'Dimenidrinato 50mg (Dramin)', defaultDose: '1 cp VO 8/8h por no máximo 48–72h se vertigem/náusea intensa' },
    { name: 'Metoclopramida 10mg', defaultDose: '1 cp VO 8/8h por até 48–72h se náuseas ou vômitos' },
    { name: 'Ondansetrona 4mg / 8mg', defaultDose: '1 cp VO 8/8h se náuseas/vômitos (evitar sedação excessiva)' },
    { name: 'Meclizina 25mg (Meclin)', defaultDose: '1 cp VO 8/8h ou 12/12h por até 72h na fase aguda' },
    { name: 'Betaistina 16mg / 24mg', defaultDose: '16mg VO 8/8h ou 24mg 12/12h (considerar em Ménière / recorrência; não indicada na VPPB isolada)' },
    { name: 'Prednisona 20mg (Neurite vestibular < 72h)', defaultDose: '60mg/dia (3 cp) VO por 5 dias, seguido de desmame (se neurite aguda sem contraindicação)' },
    { name: 'Sumatriptana 50mg / Naproxeno 500mg', defaultDose: '1 cp VO na crise se enxaqueca vestibular associada a cefaleia' },
    { name: 'Soro de Reidratação Oral / Hidratação rigorosa', defaultDose: 'Ingesta hídrica 2–2,5 L/dia + elevação gradual ao levantar (hipotensão ortostática)' }
  ]
};
