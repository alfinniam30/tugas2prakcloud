const api = "http://34.61.92.21:3000/notes";


// AMBIL semua notes
async function ambilNotes() {

    const response = await fetch(api);

    const data = await response.json();

    const container =
        document.getElementById("notes-container");

    container.innerHTML = "";

    data.forEach((note) => {

        container.innerHTML += `
        
        <div class="note">
            <h3>${note.judul}</h3>

            <p>${note.isi}</p>

            <button onclick="hapusNote(${note.id})">
                Hapus
            </button>

            <button onclick="editNote(${note.id}, '${note.judul}', '${note.isi}')">
                Edit
            </button>
        </div>
        
        `;
    });
}


// TAMBAH note
async function tambahNote() {

    const judul =
        document.getElementById("judul").value;

    const isi =
        document.getElementById("isi").value;

    await fetch(api, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            judul,
            isi
        })
    });

    document.getElementById("judul").value = "";
    document.getElementById("isi").value = "";

    ambilNotes();
}


// HAPUS note
async function hapusNote(id) {

    await fetch(`${api}/${id}`, {
        method: "DELETE"
    });

    ambilNotes();
}


// EDIT note
async function editNote(id, judulLama, isiLama) {

    const judulBaru =
        prompt("Edit judul", judulLama);

    const isiBaru =
        prompt("Edit isi", isiLama);

    await fetch(`${api}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            judul: judulBaru,
            isi: isiBaru
        })
    });

    ambilNotes();
}


ambilNotes();