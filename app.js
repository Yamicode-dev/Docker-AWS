const KEY = 'demo-notes';
const list = document.getElementById('notes');
const form = document.getElementById('note-form');
const input = document.getElementById('note-input');

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return [
    { id: 1, text: 'Frontend demo mein khush amdeed!' },
    { id: 2, text: 'Yeh site Docker (nginx) mein chal rahi hai.' },
  ];
}

let notes = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch {}
}

function render() {
  list.innerHTML = '';
  if (!notes.length) {
    list.innerHTML = '<li>Abhi koi note nahi hai. Upar se naya note add karein.</li>';
    return;
  }
  for (const n of notes) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = n.text;
    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.addEventListener('click', () => {
      notes = notes.filter((x) => x.id !== n.id);
      save();
      render();
    });
    li.append(span, btn);
    list.appendChild(li);
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  notes.unshift({ id: Date.now(), text });
  input.value = '';
  save();
  render();
});

render();
