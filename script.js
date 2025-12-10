//checking if the html page is loaded or not
document.addEventListener("DOMContentLoaded", function() {

    //adding functionality to the elements by getting them by their IDs
    const addBTN = document.getElementById("addBTN");
    const notesContainer = document.getElementById("notesContainer");

    //saving the notes in the local storage of the browser
    function saveNotes() {
        const savedShit = [];
        document.querySelectorAll(".note").forEach(note => {
            savedShit.push(note.value);
        });
        localStorage.setItem("notesData", JSON.stringify(savedShit));
    }

    function loadNotes() {
        const data = localStorage.getItem("notesData");
        if(!data) return; //nothing saved to return

        const notesArray = JSON.parse(data);

        notesArray.forEach(text => {
            const noteWrapper = document.createElement("div");
            noteWrapper.className = "note-wrapper";

            const note = document.createElement("textarea");
            note.className = "note";
            note.value = text;

            const delBTN = document.createElement("button");
            delBTN.textContent = "Delete";
            delBTN.className = "delGang";

            delBTN.addEventListener("click", function() {
                noteWrapper.remove();
                saveNotes();
            });

            note.addEventListener("input", saveNotes);

            noteWrapper.appendChild(note);
            noteWrapper.appendChild(delBTN);
            notesContainer.appendChild(noteWrapper);
        });
    }

    //adding event listener to the button
    addBTN.addEventListener("click", function() { //this runs if the btn is clicked

        //creating a note wrapper button function
        const noteWrapper = document.createElement("div"); //creates a div element
        noteWrapper.className = "note-wrapper"; //for css styling


        const note = document.createElement("textarea"); //creates a textarea element
        note.className = "note"; //for css styling
        note.placeholder = "Write your note here..."; //thing of it as a description

        const delBTN = document.createElement("button"); //creates a del button element
        delBTN.className = "delGang"; //for css
        delBTN.textContent = "Delete"; 

        delBTN.addEventListener("click", function() { //whats the fun when delete is clicked
            noteWrapper.remove(); //removes the note.
            saveNotes();
        });

        note.addEventListener("input", saveNotes); //for saving the notes when input is given

        noteWrapper.appendChild(note);
        noteWrapper.appendChild(delBTN);
        notesContainer.appendChild(noteWrapper); //adds the note to the notes container
    });
    loadNotes();
});

