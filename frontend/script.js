// const apiUrl = 'http://localhost:8000/api/notes';
const apiUrl = 'https://notes-app-4ghs.onrender.com/api/notes';

const noteForm = document.getElementById('noteForm');
const noteId = document.getElementById('noteId');
const title = document.getElementById('title');
const content = document.getElementById('content');
const notesContainer = document.getElementById('notesContainer');
const searchInput = document.getElementById('searchInput');

let allNotes = [];

async function fetchNotes() {
  const res = await fetch(apiUrl);
  const notes = await res.json();
  allNotes = notes;
  displayNotes(notes);
}

function displayNotes(notes) {
  notesContainer.innerHTML = '';

  if (notes.length === 0) {
    notesContainer.innerHTML = `<p>No notes found.</p>`;
    return;
  }

  notes.forEach((note) => {
    const div = document.createElement('div');
    div.classList.add('note-card');

    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <div class="card-actions">
        <button class="edit-btn" onclick="editNote('${note._id}', \`${note.title}\`, \`${note.content}\`)">Edit</button>
        <button class="delete-btn" onclick="deleteNote('${note._id}')">Delete</button>
      </div>
    `;

    notesContainer.appendChild(div);
  });
}

noteForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const noteData = {
    title: title.value,
    content: content.value,
  };

  if (noteId.value) {
    await fetch(`${apiUrl}/${noteId.value}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(noteData),
    });
  } else {
    await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(noteData),
    });
  }

  noteForm.reset();
  noteId.value = '';
  fetchNotes();
});

async function deleteNote(id) {
  await fetch(`${apiUrl}/${id}`, {
    method: 'DELETE',
  });
  fetchNotes();
}

function editNote(id, noteTitle, noteContent) {
  noteId.value = id;
  title.value = noteTitle;
  content.value = noteContent;
}

searchInput.addEventListener('input', () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(value) ||
      note.content.toLowerCase().includes(value)
  );

  displayNotes(filtered);
});

fetchNotes();