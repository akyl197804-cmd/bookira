const notesContainer = document.getElementById("notes");

loadNotes();

function addNote() {
    const title = prompt("Название заметки");
    if (!title) return;

    const text = prompt("Текст заметки");
    if (!text) return;

    const note = {
        title: title,
        text: text,
        date: new Date().toLocaleDateString()
    };

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    renderNotes();
}

function renderNotes() {
    notesContainer.innerHTML = "";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.reverse().forEach(note => {
        notesContainer.innerHTML += `
            <div class="note">
                <h3>${note.title}</h3>
                <p>${note.text}</p>
                <div class="date">${note.date}</div>
            </div>
        `;
    });
}

function loadNotes() {
    renderNotes();
}