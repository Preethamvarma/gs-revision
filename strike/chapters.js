/* Shared Markdown chapter index. Existing HTML catalogue is retained. */
const MarkdownChapters = (() => {
  'use strict';
  const pattern = /^[a-z0-9-]+\/[a-z0-9][a-z0-9-]*\.md$/;
  function parse(text, knownSubjects) {
    const seen = new Set(), items = [], warnings = [];
    const ids = new Set(knownSubjects.map(s => s.id));
    text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((line, i) => {
      line = line.trim();
      if (!line || line.startsWith('#')) return;
      const parts = line.split('|');
      const path = (parts[0] || '').trim(), title = (parts[1] || '').trim();
      const subject = path.split('/')[0];
      if (parts.length !== 2 || !pattern.test(path) || !title || !ids.has(subject) || seen.has(path)) {
        warnings.push('Check notes/chapters.txt, line ' + (i + 1) + '.');
        return;
      }
      seen.add(path);
      items.push({subject, title, path: 'notes/' + path});
    });
    return {items, warnings};
  }
  let pending;
  function load(knownSubjects) {
    if (!pending) pending = fetch('notes/chapters.txt', {cache:'no-cache'})
      .then(response => {
        if (!response.ok) throw Error('Chapter index unavailable.');
        return response.text();
      })
      .then(text => parse(text, knownSubjects));
    return pending;
  }
  function href(path) {
    return 'reader.html?chapter=' + encodeURIComponent(path);
  }
  return {parse, load, href};
})();
