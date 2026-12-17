/* =====================================================================
   6. MODAL DE CALCULADORAS RÁPIDAS (PEDIATRIA, TFG, IG/DPP)
   ===================================================================== */
function openCalcModal() {
  const refEl = document.getElementById('calc-ig-ref');
  if (refEl && !refEl.value) {
    refEl.value = new Date().toISOString().split('T')[0];
  }
  document.getElementById('calc-modal').classList.remove('hidden');
}

function closeCalcModal() {
  document.getElementById('calc-modal').classList.add('hidden');
}

function switchCalcTab(tab) {
  ['ped', 'tfg', 'ig'].forEach(t => {
    const panel = document.getElementById(`calc-panel-${t}`);
    const btn = document.getElementById(`calc-tab-btn-${t}`);
    if (panel) panel.classList.toggle('hidden', t !== tab);
    if (btn) {
      btn.className = t === tab
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0f5132] text-white whitespace-nowrap'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-200 whitespace-nowrap';
    }
  });
}

function copyTextQuick(text, toastMsg = 'Copiado!') {
  if (!text) return;
  const tmp = document.createElement('textarea');
  tmp.value = text;
  tmp.style.position = 'fixed';
  tmp.style.opacity = '0';
  document.body.appendChild(tmp);
  tmp.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(tmp);
  showToast(toastMsg);
}

function calcPedDoses() {
  const peso = parseFloat(document.getElementById('calc-ped-peso').value);
  const box = document.getElementById('calc-ped-results');
  if (!peso || peso <= 0) {
    box.innerHTML = '<div class="col-span-full text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">Digite o peso em kg acima para calcular as doses pediátricas do SUS.</div>';
    return;
  }

  const items = [
    {
      nome: 'Paracetamol 200 mg/mL (gotas)',
      dose: `${Math.min(35, Math.round(peso))} gotas VO de 6/6h se febre ou dor`,
      obs: '10–15 mg/kg/dose (máx 35 gotas/dose)'
    },
    {
      nome: 'Dipirona 500 mg/mL (gotas)',
      dose: `${Math.min(20, Math.max(1, Math.round(peso * 0.6)))} a ${Math.min(40, Math.round(peso))} gotas VO de 6/6h`,
      obs: '15–25 mg/kg/dose (evitar < 3 meses ou < 5kg)'
    },
    {
      nome: 'Ibuprofeno 50 mg/mL (gotas)',
      dose: `${Math.min(40, Math.round(peso))} gotas VO de 8/8h`,
      obs: '5–10 mg/kg/dose (> 6 meses; evitar em suspeita de dengue)'
    },
    {
      nome: 'Amoxicilina 250 mg/5 mL (susp.)',
      dose: `${Math.min(10, (peso * 50 / 3 / 50)).toFixed(1)} mL VO de 8/8h por 7–10 dias`,
      obs: '50 mg/kg/dia (OMA/pneumonia: dobrar p/ 80–90 mg/kg/dia)'
    },
    {
      nome: 'Cefalexina 250 mg/5 mL (susp.)',
      dose: `${Math.min(10, (peso * 50 / 4 / 50)).toFixed(1)} mL VO de 6/6h por 7 dias`,
      obs: '50 mg/kg/dia dividido em 4 doses'
    },
    {
      nome: 'Azitromicina 200 mg/5 mL (susp.)',
      dose: `${Math.min(12.5, (peso * 10 / 40)).toFixed(1)} mL VO 1x/dia por 3–5 dias`,
      obs: '10 mg/kg/dia dose única diária (máx 500mg/dia)'
    },
    {
      nome: 'Prednisolona 3 mg/mL (sol. oral)',
      dose: `${Math.min(20, (peso * 1 / 3)).toFixed(1)} mL VO 1x/dia pela manhã (3–5 dias)`,
      obs: '1 mg/kg/dia (máx 40–60 mg/dia)'
    }
  ];

  box.innerHTML = items.map(it => `
    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-2">
      <div>
        <div class="text-xs font-extrabold text-[#0f5132]">${escapeHtml(it.nome)}</div>
        <div class="text-xs font-bold text-slate-900 mt-0.5">${escapeHtml(it.dose)}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(it.obs)}</div>
      </div>
      <button type="button" onclick="copyTextQuick('${escapeHtml(it.nome + ': ' + it.dose)}', 'Dose copiada!')" class="self-start px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-[#0f5132] hover:text-white text-[11px] font-bold transition-colors">
        Copiar
      </button>
    </div>
  `).join('');
}

function calcTFG() {
  const cr = parseFloat(document.getElementById('calc-tfg-cr').value);
  const idade = parseFloat(document.getElementById('calc-tfg-idade').value);
  const sexo = document.getElementById('calc-tfg-sexo').value;
  const out = document.getElementById('calc-tfg-result');

  if (!cr || !idade || cr <= 0 || idade < 18) {
    out.classList.add('hidden');
    return;
  }

  const kappa = sexo === 'F' ? 0.7 : 0.9;
  const alpha = sexo === 'F' ? -0.241 : -0.302;
  const ratio = cr / kappa;
  const minPart = Math.pow(Math.min(ratio, 1), alpha);
  const maxPart = Math.pow(Math.max(ratio, 1), -1.200);
  const sexFactor = sexo === 'F' ? 1.012 : 1.0;
  const tfg = 142 * minPart * maxPart * Math.pow(0.9938, idade) * sexFactor;

  let stage = 'G1 — Normal ou alta (≥ 90)';
  let alertTxt = 'Função renal preservada. Metformina liberada em dose plena.';
  if (tfg < 15) {
    stage = 'G5 — Falência Renal (< 15)';
    alertTxt = 'CONTRAINDICAÇÃO absoluta à Metformina e AINEs. Encaminhamento prioritário à Nefrologia.';
  } else if (tfg < 30) {
    stage = 'G4 — Redução Grave (15–29)';
    alertTxt = 'Suspender Metformina e evitar AINEs. Encaminhamento compartilhado com Nefrologia.';
  } else if (tfg < 45) {
    stage = 'G3b — Redução Moderada a Grave (30–44)';
    alertTxt = 'Reduzir Metformina (máx 1.000 mg/dia; não iniciar). Evitar AINEs e ajustar doses renais.';
  } else if (tfg < 60) {
    stage = 'G3a — Redução Leve a Moderada (45–59)';
    alertTxt = 'Atenção a nefrotóxicos (AINEs). Monitorar TFG e albuminúria (RAC) regularmente.';
  } else if (tfg < 90) {
    stage = 'G2 — Levemente Diminuída (60–89)';
    alertTxt = 'Avaliar RAC (albuminúria) para definir DRC. Metformina segura.';
  }

  document.getElementById('calc-tfg-val').textContent = `${tfg.toFixed(1)} mL/min/1,73m²`;
  document.getElementById('calc-tfg-stage').textContent = `Estágio ${stage}`;
  document.getElementById('calc-tfg-alert').textContent = alertTxt;
  document.getElementById('calc-tfg-copytext').value = `CREATININA ${cr} MG/DL TFG CKD EPI 2021 ${tfg.toFixed(1)} ML/MIN/1,73M2 (${stage.toUpperCase()})`;
  out.classList.remove('hidden');
}

function calcIGDPP() {
  const dumVal = document.getElementById('calc-ig-dum').value;
  const refVal = document.getElementById('calc-ig-ref').value;
  const out = document.getElementById('calc-ig-result');
  if (!dumVal) {
    out.classList.add('hidden');
    return;
  }
  const dum = new Date(dumVal + 'T12:00:00');
  const ref = refVal ? new Date(refVal + 'T12:00:00') : new Date();
  ref.setHours(12, 0, 0, 0);
  const diffDays = Math.floor((ref - dum) / (1000 * 60 * 60 * 24));
  if (diffDays < 0 || diffDays > 320) {
    out.classList.add('hidden');
    return;
  }

  const weeks = Math.floor(diffDays / 7);
  const days = diffDays % 7;
  const dpp = new Date(dum.getTime() + 280 * 24 * 60 * 60 * 1000);
  const dppStr = dpp.toLocaleDateString('pt-BR');
  const tri = weeks < 14 ? '1º Trimestre' : weeks < 28 ? '2º Trimestre' : '3º Trimestre';

  document.getElementById('calc-ig-val').textContent = `${weeks} semanas e ${days} dias`;
  document.getElementById('calc-ig-dpp').textContent = `DPP (Naegele): ${dppStr}`;
  document.getElementById('calc-ig-tri').textContent = `Período: ${tri}`;
  document.getElementById('calc-ig-copytext').value = `IG PELA DUM ${weeks} SEMANAS E ${days} DIAS (${tri.toUpperCase()}) DPP ${dppStr}`;
  out.classList.remove('hidden');
}
