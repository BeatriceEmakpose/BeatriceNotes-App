const notesList = document.getElementById('notesList');
const noteForm = document.getElementById('notesForm');
const noteInput = document.getElementById('noteInput');

const loadNotes = async () => {
    const res = await fetch(`/api/notes`);
    const notes = await res.json();
    notesList.innerHTML = notes.map(n => `
        <li>
            ${n.text}
            <button onclick="editNote(${n.id}, \'${n.text}\')">Edit</button>
            <button onclick="deleteNote(${n.id})">Delete</button>
        </li>

    `).join('');
};

noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/api/notes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ text: noteInput.value})
    });
    noteInput.value = '';
    loadNotes();
});

const editNote = (id, oldText) => {
    const newText = prompt("Edit your note:", oldText);
    if (newText && newText.trim() !== "") {
        updateNote(id, newText);
    }
};

const updateNote = async (id, newText) => {
    await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newText })
    });
    loadNotes();
}

const deleteNote = async (id) => {
    await fetch(`/api/notes/${id}`, { method: 'DELETE' });
    loadNotes();
}

loadNotes();