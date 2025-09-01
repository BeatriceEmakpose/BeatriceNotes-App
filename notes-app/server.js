const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.static('public'));

const dataPath = path.join(__dirname, 'data.json');

const readNotes = () => {
    try {
        if (!fs.existsSync(dataPath)) {
            return [];
        }
        const data = fs.readFileSync(dataPath, 'utf8');
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.error("Error reading notes:", err);
        return [];
    }
};

const saveNotes = (notes) => {
    fs.writeFileSync(dataPath, JSON.stringify(notes, null, 2));
};


app.get('/api/notes',(req, res) => {
    res.json(readNotes());
});

app.post('/api/notes', (req, res) => {
    const notes = readNotes();
    const newNote = { id: Date.now(), ...req.body };
    notes.push(newNote);
    saveNotes(notes);
    res.json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
    const notes = readNotes();
    const index = notes.findIndex(n => n.id == req.params.id);
    if (index !== -1) {
        notes[index] = {...notes[index], ...req.body };
        saveNotes(notes);
        res.json(notes[index]);

    } else {
        res.status(404).send('Note not found');
    }

});

app.delete('/api/notes/:id', (req, res) => {
    let notes = readNotes();
    notes = notes.filter(n => n.id != req.params.id);
    saveNotes(notes);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});