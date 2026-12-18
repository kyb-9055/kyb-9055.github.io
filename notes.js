// Calendar dates have no time zone. Reject impossible dates instead of rolling over.
function validNoteDate(value) {
  if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function formatNote({ category, title, body, date }) {
  const prefix = date ? '# ' + date : '#';
  return `${prefix} [${category.trim()}] ${title.trim()}\n${body.trim()}`;
}

// "# [category] title" and "# YYYY-MM-DD [category] title" share the same URLs.
// Translations belong to the preceding Korean post and inherit its date.
function parseNotes(source) {
  const notes = [];
  const ids = new Set();
  let note;
  let lang;
  let lines = [];
  function finishBody() {
    const text = lines.join('\n').trim();
    if (note && text) note.body[lang] = text;
    lines = [];
  }
  for (const line of source.split(/\r\n?|\n/)) {
    const header = /^(?:#(?: (\d{4}-\d{2}-\d{2}))?|## (en|ja)) \[([^\]]+)\]\s+(.+)$/.exec(line);
    const [, date, translation, category, title] = header || [];
    if (!category?.trim() || !title?.trim() || (translation && !note)) {
      if (note) lines.push(line);
      continue;
    }
    finishBody();
    if (!translation) {
      // Assign links in file order so appending a new post keeps earlier URLs valid.
      const slug = title.trim().normalize().toLowerCase().replace(/\s+/g, '-');
      let id = slug;
      let suffix = 2;
      while (ids.has(id)) id = slug + '-' + suffix++;
      ids.add(id);
      note = { id, date: validNoteDate(date) ? date : '', category: {}, title: {}, body: {} };
      notes.push(note);
    }
    lang = translation || 'ko';
    note.category[lang] = category.trim();
    note.title[lang] = title.trim();
  }
  finishBody();
  return notes.filter(entry => entry.body.ko).reverse();
}
