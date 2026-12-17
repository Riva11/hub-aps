/* =====================================================================
   2. LOGOS VETORIAIS OFICIAIS (FALLBACK FIEL) E CONFIGURAÇÕES
   ===================================================================== */
function getSvgFallbackDataUrl(type) {
  if (type === 'serra') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="84" viewBox="0 0 320 84">
      <path d="M12 6 H76 V42 C76 62 44 78 44 78 C44 78 12 62 12 42 Z" fill="#0d4a26"/>
      <path d="M21 19 H67 V41 C67 55 44 67 44 67 C44 67 21 55 21 41 Z" fill="#fbf3d5"/>
      <text x="44" y="15.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" font-weight="800" fill="#ffffff">SERRA</text>
      <text x="27" y="15" text-anchor="middle" font-family="Arial,sans-serif" font-size="5" font-weight="700" fill="#ffffff">1556</text>
      <text x="61" y="15" text-anchor="middle" font-family="Arial,sans-serif" font-size="5" font-weight="700" fill="#ffffff">1833</text>
      <circle cx="44" cy="31" r="7.5" fill="none" stroke="#3b362f" stroke-width="2.2" stroke-dasharray="2.5 1.5"/>
      <rect x="42.5" y="25" width="3" height="8" fill="#3b362f"/>
      <rect x="29" y="40" width="30" height="3.2" fill="#3b362f"/>
      <path d="M44 52 L44 45 M37 53 L33 47 M51 53 L55 47 M32 56 L26 52 M56 56 L62 52" stroke="#eab308" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M38 56 A6 6 0 0 1 50 56" fill="#facc15"/>
      <path d="M25 59 Q34 51 44 55 Q52 50 61 59 L57 62 H31 Z" fill="#0d4a26"/>
      <path d="M32 62 Q44 67 56 62 L52 65 Q44 68 36 65 Z" fill="#0284c7"/>
      <text x="90" y="31" font-family="Arial,sans-serif" font-size="14.5" font-weight="600" letter-spacing="0.4" fill="#1e293b">PREFEITURA MUNICIPAL DA</text>
      <text x="89" y="72" font-family="Arial,sans-serif" font-size="45" font-weight="900" letter-spacing="1.5" fill="#111827">SERRA</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  } else {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="165" height="68" viewBox="0 0 165 68">
      <text x="2" y="49" font-family="Arial,Helvetica,sans-serif" font-size="40" font-weight="900" letter-spacing="-1" fill="#005ca9">SUS</text>
      <rect x="115" y="4" width="19" height="19" fill="#005ca9"/>
      <path d="M92 25 H160 V45 H131 L113 28 H92 Z" fill="#005ca9"/>
      <path d="M92 25 L112 28 L131 45 H92 Z" fill="#005ca9"/>
      <path d="M113 26 L133 46" stroke="#ffffff" stroke-width="2.8"/>
      <rect x="115" y="47" width="19" height="18" fill="#005ca9"/>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }
}

function applySvgFallback(imgEl, type) {
  imgEl.onerror = null;
  imgEl.src = getSvgFallbackDataUrl(type);
}

function getConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem('hub_aps_serra_dourada_v2') || 'null');
    return Object.assign({}, DEFAULT_CFG, saved || {});
  } catch (e) {
    return Object.assign({}, DEFAULT_CFG);
  }
}

function applyLogosFromConfig() {
  const cfg = getConfig();
  const serraIds = ['hdr-logo-serra', 'home-logo-serra'];
  const susIds = ['hdr-logo-sus', 'home-logo-sus'];

  serraIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onerror = () => applySvgFallback(el, 'serra');
    el.src = cfg.logoSerra || 'assets/logo-serra.png';
  });

  susIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onerror = () => applySvgFallback(el, 'sus');
    el.src = cfg.logoSus || 'assets/logo-sus.png';
  });
}

function getSafePrintLogo(type) {
  const cfg = getConfig();
  if (type === 'serra' && cfg.logoSerra) return cfg.logoSerra;
  if (type === 'sus' && cfg.logoSus) return cfg.logoSus;
  const imgEl = document.getElementById(type === 'serra' ? 'hdr-logo-serra' : 'hdr-logo-sus');
  if (imgEl && imgEl.src && imgEl.src.startsWith('data:')) return imgEl.src;
  if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = imgEl.naturalWidth;
      canvas.height = imgEl.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(imgEl, 0, 0);
      return canvas.toDataURL('image/png');
    } catch (e) {
      return imgEl.src;
    }
  }
  return getSvgFallbackDataUrl(type);
}

function openConfigModal() {
  const cfg = getConfig();
  document.getElementById('cfg-medico').value = cfg.medico;
  document.getElementById('cfg-crm').value = cfg.crm;
  document.getElementById('config-modal').classList.remove('hidden');
}

function closeConfigModal() {
  document.getElementById('config-modal').classList.add('hidden');
}

function handleLogoUpload(event, type) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const cfg = getConfig();
    if (type === 'serra') cfg.logoSerra = e.target.result;
    if (type === 'sus') cfg.logoSus = e.target.result;
    try {
      localStorage.setItem('hub_aps_serra_dourada_v2', JSON.stringify(cfg));
      applyLogosFromConfig();
      showToast('Logo atualizado com sucesso!');
    } catch (err) {
      showToast('Imagem muito grande para salvar no navegador.');
    }
  };
  reader.readAsDataURL(file);
}

function saveConfig() {
  const cfg = getConfig();
  cfg.medico = document.getElementById('cfg-medico').value.trim();
  cfg.crm = document.getElementById('cfg-crm').value.trim();
  try {
    localStorage.setItem('hub_aps_serra_dourada_v2', JSON.stringify(cfg));
  } catch (e) {}
  closeConfigModal();
  showToast('Configurações salvas!');
}

function clearDoctorConfig() {
  document.getElementById('cfg-medico').value = '';
  document.getElementById('cfg-crm').value = '';
  saveConfig();
}

function resetLogos() {
  const cfg = getConfig();
  cfg.logoSerra = '';
  cfg.logoSus = '';
  try {
    localStorage.setItem('hub_aps_serra_dourada_v2', JSON.stringify(cfg));
  } catch (e) {}
  document.getElementById('upload-logo-serra').value = '';
  document.getElementById('upload-logo-sus').value = '';
  applyLogosFromConfig();
  showToast('Logos padrão restaurados!');
}
