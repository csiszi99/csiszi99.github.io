const list = document.getElementById('list');
for (const g of window.JATEKOK) {
  const a = document.createElement('a');
  a.className = 'card';
  a.href = g.url;
  for (const [tag, cls, text] of [['h2', '', g.nev], ['p', 'tag', g.mod], ['p', '', g.leiras], ['span', 'play', 'Játszom']]) {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    a.append(el);
  }
  list.append(a);
}
const root = document.documentElement;
try { const t = localStorage.getItem('hub-theme'); if (t) root.dataset.theme = t; } catch {}
document.getElementById('b-theme').onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('hub-theme', root.dataset.theme); } catch {}
};
