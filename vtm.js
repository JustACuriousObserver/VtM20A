// The language is kept in a cookie and in localStorage: browsers often keep no cookies
// for pages opened from disk, so localStorage carries EN/RU from page to page there.
function getLang() {
  const m = document.cookie.match(/(?:^|;\s*)vtm_lang=([^;]+)/);
  let lang = m ? m[1] : null;
  if (!lang) { try { lang = localStorage.getItem('vtm_lang'); } catch (e) {} }
  return (lang === 'en' || lang === 'ru') ? lang : 'en';
}

function saveLang(lang) {
  document.cookie = 'vtm_lang=' + lang + ';path=/;max-age=31536000;SameSite=Lax';
  try { localStorage.setItem('vtm_lang', lang); } catch (e) {}
}

function artworkButton({src, width, height, alt, label, lang}) {
  return `<button type="button" class="artwork" lang="${lang}" aria-label="${label}"
      aria-haspopup="dialog" onclick="showArtwork(this)">
    <img src="${src}" alt="${alt}" width="${width}" height="${height}">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6"/>
    </svg>
  </button>`;
}

function showArtwork(button) {
  const viewer = document.createElement('dialog');
  viewer.className = 'artwork-view';
  viewer.lang = button.lang;
  viewer.setAttribute('aria-label', button.getAttribute('aria-label'));
  const closeLabel = button.lang === 'ru' ? 'Закрыть изображение' : 'Close image';
  viewer.innerHTML = `<form method="dialog"><button type="submit" aria-label="${closeLabel}" autofocus>×</button></form>`;
  viewer.appendChild(button.querySelector('img').cloneNode());
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => viewer.remove());
  document.body.appendChild(viewer);
  viewer.showModal();
}
