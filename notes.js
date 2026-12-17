// Each new "# [category] title" starts a post. Optional translations belong
// to the preceding Korean post. Other lines, including Markdown headings, are text.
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
    const header = /^(?:#|## (en|ja)) \[([^\]]+)\]\s+(.+)$/.exec(line);
    if (!header || !header[2].trim() || !header[3].trim() || (header[1] && !note)) {
      if (note) lines.push(line);
      continue;
    }
    finishBody();
    if (!header[1]) {
      // Assign links in file order so appending a new post keeps earlier URLs valid.
      const slug = header[3].trim().normalize().toLowerCase().replace(/\s+/g, '-');
      let id = slug;
      let suffix = 2;
      while (ids.has(id)) id = slug + '-' + suffix++;
      ids.add(id);
      note = { id, category: {}, title: {}, body: {} };
      notes.push(note);
    }
    lang = header[1] || 'ko';
    note.category[lang] = header[2].trim();
    note.title[lang] = header[3].trim();
  }
  finishBody();
  return notes.filter(entry => entry.body.ko).reverse();
}
