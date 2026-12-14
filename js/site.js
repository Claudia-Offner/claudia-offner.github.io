// Builds every page. No need to edit this file.
  const card = `<div class="person">
    <img src="${PROFILE.photo}" alt="Portrait of ${PROFILE.name}">
    <h3>${PROFILE.name}</h3><p>${PROFILE.role}</p>
    <button type="button" id="follow">Follow</button>
    <ul><li><i class="fa-solid fa-fw fa-location-dot"></i>${PROFILE.location}</li>
    ${PROFILE.links.map(([i, label, url]) => `<li><a href="${url}"><i class="${i} fa-fw ai-fw" aria-hidden="true"></i>${label}</a></li>`).join('')}</ul>
  </div>`;
  const current = location.pathname.split('/').pop().replace('.html', '') || 'index';
  document.getElementById('profile').innerHTML = card;
  document.getElementById('page').innerHTML = marked.parse(PAGE);
  document.getElementById('menu').innerHTML = `<a href="index.html">${PROFILE.name}</a>` +
    MENU.map(([label, url]) => `<a href="${url}"${url === current + '.html' ? ' aria-current="page"' : ''}>${label}</a>`).join('') +
    '<button type="button" id="burger" aria-label="Menu"><i class="fa-solid fa-bars"></i></button><button type="button" id="theme"><i aria-hidden="true"></i></button>';
  if (typeof TOPICS !== 'undefined') document.getElementById('page').insertAdjacentHTML('beforeend',
    `<h2>Research topics</h2><div class="tags">${TOPICS.map(([label, url]) => `<a href="${url}">${label}</a>`).join('')}</div>`);
  const root = document.documentElement;
  let saved; try { saved = localStorage.getItem('theme'); } catch {}
  root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const button = document.getElementById('theme');
  const icon = () => {
    const dark = root.dataset.theme === 'dark';
    button.firstChild.className = `fa-solid fa-${dark ? 'sun' : 'moon'}`;
    button.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
    button.setAttribute('aria-label', button.title);
  };
  icon();
  button.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    icon();
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  };
  document.getElementById('burger').onclick = () => document.getElementById('menu').classList.toggle('open');
  document.getElementById('follow').onclick = () => document.querySelector('.person ul').classList.toggle('open');
