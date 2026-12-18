(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const languages = ['ko', 'en', 'ja'];
  const storageKey = 'kyb-9055-language';
  const pages = {
    games: { file: 'index.html', titleKey: 'navGames', render: renderProjects },
    design: { file: 'design.html', titleKey: 'navDesign', render: renderDocuments },
    notes: { file: 'notes.html', titleKey: 'notesTitle', render: renderNotes },
    about: { file: 'about.html', titleKey: 'navAbout', render: renderExperience }
  };
  const pageId = document.body.dataset.page;
  const page = pages[pageId] || pages.games;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const localized = (value, lang) => typeof value === 'string' ? value : value?.[lang] ?? value?.[data.defaultLanguage] ?? '';
  const safeUrl = value => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, location.href);
      if (['https:', 'http:'].includes(url.protocol)) return url.href;
      // Relative local assets also work when opening index.html directly.
      if (url.protocol === 'file:' && /^\.\//.test(value)) return value;
    } catch { /* Invalid links are intentionally not rendered. */ }
    return '';
  };
  let savedLanguage;
  try { savedLanguage = localStorage.getItem(storageKey); } catch { /* Storage can be unavailable in private or local-file contexts. */ }
  const urlLanguage = new URLSearchParams(location.search).get('lang');
  let language = languages.includes(urlLanguage) ? urlLanguage : languages.includes(savedLanguage) ? savedLanguage : data.defaultLanguage;
  let currentDetail = null;
  let notes = [];
  const dialog = document.querySelector('#detail-dialog');
  const tr = key => data.ui[language][key];
  const loc = value => localized(value, language);
  const externalLink = (url, label, className = 'text-link') => {
    const href = safeUrl(url);
    return href ? `<a class="${className}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>` : '';
  };

  function renderProjects() {
    document.querySelector('#projects-list').innerHTML = data.projects.map(project => `
      <article class="project" id="project-${escape(project.id)}">
        <div class="project-info">
          <div class="project-meta"><span class="project-number">${escape(project.number)}</span><span class="meta-dot" aria-hidden="true"></span><span>${escape(loc(project.genre))}</span></div>
          <h2>${escape(loc(project.title))}</h2>
          <p class="project-subtitle">${escape(loc(project.subtitle))}</p>
          <p class="project-description">${escape(loc(project.description))}</p>
          <p class="project-role">${escape(loc(project.role))}</p>
          <div class="project-actions"><button type="button" class="detail-button" data-project="${escape(project.id)}">${escape(tr('projectDetail'))}<span class="arrow" aria-hidden="true">↗</span></button>${(project.links || []).map(link => externalLink(link.url, loc(link.label))).join('')}</div>
        </div>
        <figure class="project-visual">
          <button type="button" class="art-button" data-project="${escape(project.id)}" aria-label="${escape(loc(project.title))} — ${escape(tr('projectDetail'))}"><img src="${escape(safeUrl(project.image))}" alt="${escape(loc(project.title))} — ${escape(tr('artwork'))}" width="640" height="400" loading="${project.number === '01' ? 'eager' : 'lazy'}"></button>
          <figcaption class="project-caption"><span class="project-tags">${project.tools.map(tool => `<span>${escape(tool)}</span>`).join('')}<span>${escape(project.platform)}</span></span><span class="sample-label">${project.sample ? escape(tr('sample')) : escape(project.year)}</span></figcaption>
        </figure>
      </article>`).join('');
  }

  function renderDocuments() {
    document.querySelector('#documents-list').innerHTML = data.documents.map(doc => `
      <article class="document-row">
        <div class="document-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div><div class="document-type">${escape(doc.number)} / ${escape(doc.type)}${doc.sample ? `<span class="document-sample">(${escape(tr('sampleDoc'))})</span>` : ''}</div><h2>${escape(loc(doc.title))}</h2><p class="document-description">${escape(loc(doc.description))}</p></div>
        <button type="button" class="document-button" data-document="${escape(doc.id)}"><span>${escape(tr('readDocument'))}</span><span aria-hidden="true">↗</span></button>
      </article>`).join('');
    renderNotes();
  }

  async function loadNotes() {
    try {
      // File previews have no HTTP server. The deployed site reads the author's text.
      if (location.protocol !== 'file:') {
        const response = await fetch('./notes.txt', { cache: 'no-cache' });
        if (!response.ok) throw new Error('Failed to load notes');
        notes = parseNotes(await response.text());
      }
      if (!notes.length) notes = data.sampleNotes;
    } catch {
      notes = null;
    }
    renderNotes();
    // The browser may have followed the fragment while the list was still empty.
    if (pageId === 'design' && location.hash === '#notes') {
      document.getElementById('notes').scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }

  function noteLanguage(note) {
    return note.body[language] ? language : data.defaultLanguage;
  }

  function noteList(items) {
    return items.map(note => {
      const lang = noteLanguage(note);
      const href = `./notes.html?lang=${language}&post=${encodeURIComponent(note.id)}`;
      return `<li class="note-entry">
        <span class="note-category" lang="${lang}">${escape(note.category[lang])}</span>
        <a class="note-title" lang="${lang}" href="${escape(href)}">${escape(note.title[lang])}</a>
        ${noteDate(note)}
      </li>`;
    }).join('');
  }

  function noteDate(note) {
    if (!validNoteDate(note.date)) return '';
    const hint = notes === data.sampleNotes ? ` title="${escape(tr('sampleDate'))}"` : '';
    return `<time class="note-date" datetime="${note.date}"${hint}>${note.date.replaceAll('-', '.')}</time>`;
  }

  function renderNotes() {
    if (pageId === 'design') {
      const list = document.querySelector('#notes-list');
      list.innerHTML = notes ? noteList(notes.slice(0, 5)) : `<li>${escape(tr('notesError'))}</li>`;
      return;
    }

    const container = document.querySelector('#notes-page');
    const postId = new URLSearchParams(location.search).get('post');
    const backUrl = postId ? `./notes.html?lang=${language}` : `./design.html?lang=${language}#notes`;
    const backLabel = tr(postId ? 'notesTitle' : 'designTitle');
    const back = `<a class="notes-link" href="${backUrl}"><span aria-hidden="true">←</span> ${escape(backLabel)}</a>`;
    if (!notes) {
      container.innerHTML = `${back}<p role="alert">${escape(tr('notesError'))}</p>`;
      return;
    }
    if (!postId) {
      container.innerHTML = `${back}<h1>${escape(tr('notesTitle'))}</h1>
        <ul class="notes-list">${noteList(notes)}</ul>`;
      return;
    }
    if (!notes.length) return; // Waiting for notes.txt on a direct visit.
    const note = notes.find(entry => entry.id === postId);
    if (!note) {
      container.innerHTML = `${back}<h1>${escape(tr('noteMissing'))}</h1>`;
      return;
    }

    const lang = noteLanguage(note);
    const title = note.title[lang];
    const paragraphs = note.body[lang].split(/\n\s*\n/).map(text => `<p>${escape(text)}</p>`).join('');
    document.title = `${title} — kyb_portfolio`;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:url"]').content += '&post=' + encodeURIComponent(postId);
    container.innerHTML = `${back}
      <article class="note-article">
        <div><span class="note-category" lang="${lang}">${escape(note.category[lang])}</span> ${noteDate(note)}</div>
        <h1 lang="${lang}">${escape(title)}</h1>
        <div class="note-body" lang="${lang}">${paragraphs}</div>
      </article>`;
  }

  function contactLink(field, value) {
    if (field === 'phone') {
      const number = value.replace(/[\s().-]/g, '');
      if (/^\+?\d{7,15}$/.test(number)) return 'tel:' + number;
    }
    if (field === 'email' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'mailto:' + encodeURIComponent(value).replace('%40', '@').replace(/%2B/g, '+');
    }
    return '';
  }

  async function loadProfileContact() {
    const block = document.querySelector('.profile-contact');
    const preview = new URLSearchParams(location.search).get('preview') === 'contact';
    block.hidden = true;
    let text;
    if (preview) {
      text = '이름: 홍길동\n전화번호: 010-XXXX-XXXX\n이메일: portfolio@example.com';
    } else {
      if (location.protocol === 'file:') return;
      try {
        const response = await fetch('./profile.txt', { cache: 'no-store' });
        if (!response.ok) return;
        text = await response.text();
      } catch {
        return; // The rest of the profile is available without contact details.
      }
    }

    const fields = { 이름: 'name', 전화번호: 'phone', 이메일: 'email' };
    const values = {};
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*(이름|전화번호|이메일)\s*[:：](.*)$/);
      if (match) values[fields[match[1]]] = match[2].trim();
    }
    block.querySelector('.contact-preview').hidden = !preview;
    for (const field of Object.values(fields)) {
      const target = document.getElementById('contact-' + field);
      const value = values[field] || '';
      target.parentElement.hidden = !value;
      target.textContent = value;
      if (!value) continue;
      const href = preview ? '' : contactLink(field, value);
      if (href) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = value;
        target.replaceChildren(link);
      }
      block.hidden = false;
    }
  }

  function renderExperience() {
    document.querySelector('#experience-list').innerHTML = data.experience.map(item => `
      <article class="experience-item">
        <div class="experience-period">${escape(item.period)}${item.sample ? ` <span class="sample-label">· ${escape(tr('sampleExperience'))}</span>` : ''}</div>
        <h3>${escape(loc(item.title))} · ${escape(loc(item.role))}</h3>
        <p class="experience-description">${escape(loc(item.description))}</p>
      </article>`).join('');
  }

  function noteSections(sections) {
    return sections.map(section => `<section class="note-section"><h3>${escape(loc(section.heading))}</h3><p>${escape(loc(section.body))}</p></section>`).join('');
  }

  function renderDetail() {
    if (!currentDetail) return;
    const isProject = currentDetail.type === 'project';
    const item = (isProject ? data.projects : data.documents).find(item => item.id === currentDetail.id);
    if (!item) return;
    document.querySelector('#dialog-content').innerHTML = `
      ${isProject ? `<img class="dialog-image" src="${escape(safeUrl(item.image))}" alt="${escape(loc(item.title))} — ${escape(tr('artwork'))}" width="640" height="400">` : `<p class="document-type">${escape(item.type)}</p>`}
      <h2 class="dialog-title" id="detail-title">${escape(loc(item.title))}</h2>
      <p class="dialog-description">${escape(loc(item.description))}</p>
      ${item.sample ? `<p class="dialog-sample">${escape(tr(isProject ? 'sampleDetail' : 'sampleDocumentDetail'))}</p>` : ''}
      ${isProject ? `<dl class="detail-metadata"><div><dt>${escape(tr('role'))}</dt><dd>${escape(loc(item.role))}</dd></div><div><dt>${escape(tr('tools'))}</dt><dd>${escape(item.tools.join(' / '))}</dd></div><div><dt>${escape(tr('platform'))}</dt><dd>${escape(item.platform)}</dd></div></dl>` : ''}
      ${noteSections(isProject ? item.notes : item.sections)}
      <div class="dialog-links">${isProject ? (item.links || []).map(link => externalLink(link.url, loc(link.label))).join('') : externalLink(item.url, tr('openDocument'))}</div>`;
  }

  function render() {
    document.documentElement.lang = language;
    document.title = `kyb_portfolio — ${tr(page.titleKey)}`;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:url"]').content = `https://kyb-9055.github.io/${page.file}?lang=${language}`;
    document.querySelector('meta[name="description"]').content = tr('description');
    document.querySelector('meta[property="og:description"]').content = tr('description');
    document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = tr(element.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(element => { element.setAttribute('aria-label', tr(element.dataset.i18nAria)); });
    document.querySelectorAll('[data-lang]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.lang === language)); });
    document.querySelector('.section-nav')?.setAttribute('aria-label', tr('navLabel'));
    document.querySelector('.brand').setAttribute('aria-label', tr('home'));
    document.querySelectorAll('[data-page-link]').forEach(link => {
      const targetPage = link.dataset.pageLink;
      link.setAttribute('href', `./${pages[targetPage].file}?lang=${language}`);
      if (!link.closest('.nav-links')) return;
      const selected = targetPage === pageId;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    page.render(); renderDetail();
  }

  function changeLanguage(next, updateUrl = true) {
    if (!languages.includes(next)) return;
    language = next;
    try { localStorage.setItem(storageKey, language); } catch { /* Optional preference storage. */ }
    if (updateUrl) {
      try {
        const url = new URL(location.href);
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url);
      } catch { /* Some browsers restrict history on file:// pages. */ }
    }
    render();
    document.querySelector('#announcements').textContent = tr('languageChanged');
  }

  document.querySelector('.language-switch').addEventListener('click', event => {
    const button = event.target.closest('[data-lang]');
    if (button) changeLanguage(button.dataset.lang);
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-project], [data-document]');
    if (!trigger) return;
    currentDetail = trigger.dataset.project ? { type: 'project', id: trigger.dataset.project } : { type: 'document', id: trigger.dataset.document };
    renderDetail();
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
  });
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog?.addEventListener('close', () => { document.body.classList.remove('modal-open'); currentDetail = null; });
  window.addEventListener('popstate', () => {
    const next = new URLSearchParams(location.search).get('lang');
    if (languages.includes(next)) changeLanguage(next, false);
  });

  // An old bookmarked section URL still leads to the matching standalone page.
  const legacyPage = location.hash.slice(1);
  if (pageId === 'games' && ['design', 'about'].includes(legacyPage)) {
    location.replace(`./${pages[legacyPage].file}?lang=${language}`);
    return;
  }
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    const next = new URLSearchParams(location.search).get('lang');
    if (languages.includes(next)) language = next;
    render();
    if (pageId === 'about') loadProfileContact();
  });
  render();
  if (pageId === 'about') loadProfileContact();
  if (pageId === 'design' || pageId === 'notes') loadNotes();
})();
