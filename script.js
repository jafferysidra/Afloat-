
// OPEN THE JOURNAL

function openJournal() {
    const journal = document.getElementById("journal");
    const entry = document.getElementById("journalEntry");

    entry.value = localStorage.getItem("afloatJournal") || "";

    journal.style.display = "block";

    journal.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// CLOSE THE JOURNAL

function closeJournal() {
    const journal = document.getElementById("journal");

    journal.style.display = "none";
}


// SAVE THE USER'S THOUGHTS

function saveJournal() {
    const entry = document.getElementById("journalEntry").value;

    localStorage.setItem("afloatJournal", entry);

    document.getElementById("saveMessage").textContent =
        "Your thoughts have been saved on this device.";
}


// AUTOMATICALLY SAVE WHILE TYPING

document.getElementById("journalEntry").addEventListener("input", function() {

    localStorage.setItem("afloatJournal", this.value);

    document.getElementById("saveMessage").textContent =
        "Your thoughts are being saved...";

});

// DELETE THE USER'S THOUGHTS

function clearJournal() {
    const confirmDelete = confirm(
        "Are you sure you want to delete your saved thoughts?"
    );

    if (confirmDelete) {
        localStorage.removeItem("afloatJournal");

        document.getElementById("journalEntry").value = "";

        document.getElementById("saveMessage").textContent =
            "Your saved thoughts have been deleted.";
    }
}

// OPEN THE REFLECTION SECTION

function openReflection() {
    const reflection = document.getElementById("reflection");

    // Restore previously saved answers
    for (let i = 1; i <= 4; i++) {
        const savedAnswer = localStorage.getItem("afloatReflection" + i);

        document.getElementById("reflection" + i).value =
            savedAnswer || "";
    }

    document.getElementById("reflectionMessage").textContent = "";

    reflection.style.display = "block";

    reflection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// CLOSE THE REFLECTION SECTION

function closeReflection() {
    document.getElementById("reflection").style.display = "none";
}


// SAVE REFLECTION ANSWERS

function saveReflection() {
    for (let i = 1; i <= 4; i++) {
        const answer = document.getElementById("reflection" + i).value;

        localStorage.setItem("afloatReflection" + i, answer);
    }

    document.getElementById("reflectionMessage").textContent =
        "Your reflections have been saved on this device.";
}


// AUTOMATICALLY SAVE REFLECTION ANSWERS

for (let i = 1; i <= 4; i++) {
    const question = document.getElementById("reflection" + i);

    question.addEventListener("input", function() {
        localStorage.setItem("afloatReflection" + i, this.value);

        document.getElementById("reflectionMessage").textContent =
            "Your reflections are being saved...";
    });
}

function openDirection() {
    const direction = document.getElementById("direction");

    for (let i = 1; i <= 3; i++) {
        const savedAnswer = localStorage.getItem("afloatDirection" + i);
        document.getElementById("direction" + i).value = savedAnswer || "";
    }

    document.getElementById("directionMessage").textContent = "";
    direction.style.display = "block";
    direction.scrollIntoView({ behavior: "smooth", block: "center" });
}

function closeDirection() {
    document.getElementById("direction").style.display = "none";
}

function saveDirection() {
    for (let i = 1; i <= 3; i++) {
        const answer = document.getElementById("direction" + i).value;
        localStorage.setItem("afloatDirection" + i, answer);
    }

    document.getElementById("directionMessage").textContent =
        "Your thoughts have been saved on this device.";
}

for (let i = 1; i <= 3; i++) {
    const question = document.getElementById("direction" + i);

    question.addEventListener("input", function() {
        localStorage.setItem("afloatDirection" + i, this.value);
        document.getElementById("directionMessage").textContent =
            "Your thoughts are being saved...";
    });
}

// OPEN AN INTEREST

function openInterest(interest) {

    if (interest === "creating") {
        document.getElementById("reflection").style.display = "none";

        const space = document.getElementById("creatingSpace");
        space.style.display = "block";
        space.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        alert("This little space is coming soon!");
    }
}


// GO BACK TO INTERESTS

function closeInterest() {
    document.getElementById("creatingSpace").style.display = "none";

    const reflection = document.getElementById("reflection");
    reflection.style.display = "block";
    reflection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// TEMPORARY BUTTONS

function openWritingCorner() {
    alert("Your writing corner is coming next!");
}

function openWhiteboard() {
    alert("Your creative whiteboard is coming next!");
}

// WRITING CORNER

let currentWritingId = null;

function getWritings() {
    return JSON.parse(localStorage.getItem("afloatWritings") || "[]");
}

function displayWritings() {
    const container = document.getElementById("savedWritings");
    container.innerHTML = "";

    const writings = getWritings();

    if (writings.length === 0) {
        container.textContent = "Your creative collection is waiting for its first creation.";
        return;
    }

    writings.forEach(function(writing) {
        const card = document.createElement("div");
        card.className = "saved-writing";

        const title = document.createElement("h4");
        title.textContent = writing.title;

        const preview = document.createElement("p");
        preview.textContent = writing.text.slice(0, 100);

        const editButton = document.createElement("button");
        editButton.textContent = "Open";
        editButton.onclick = function() {
            openSavedWriting(writing.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            deleteWriting(writing.id);
        };

        card.append(title, preview, editButton, deleteButton);
        container.appendChild(card);
    });
}

function saveWriting() {
    const title = document.getElementById("writingTitle").value.trim();
    const content = document.getElementById("writingText").value;

    if (!title || !content.trim()) {
        document.getElementById("writingMessage").textContent =
            "Give your creation a title and write something first.";
        return;
    }

    let writings = getWritings();

    if (currentWritingId === null) {
        writings.push({
            id: Date.now(),
            title: title,
            text: content
        });
    } else {
        writings = writings.map(function(writing) {
            if (writing.id === currentWritingId) {
                return {
                    id: writing.id,
                    title: title,
                    text: content
                };
            }
            return writing;
        });
    }

    localStorage.setItem("afloatWritings", JSON.stringify(writings));

    document.getElementById("writingMessage").textContent =
        "Your creation has been saved on this device.";

    currentWritingId = null;
    displayWritings();
}

function newWriting() {
    currentWritingId = null;
    document.getElementById("writingTitle").value = "";
    document.getElementById("writingText").value = "";
    document.getElementById("writingMessage").textContent =
        "A fresh page, just for you.";
}

function openSavedWriting(id) {
    const writing = getWritings().find(function(item) {
        return item.id === id;
    });

    if (!writing) return;

    currentWritingId = id;
    document.getElementById("writingTitle").value = writing.title;
    document.getElementById("writingText").value = writing.text;
    document.getElementById("writingMessage").textContent =
        "You're editing a saved creation.";
}

function deleteWriting(id) {
    if (!confirm("Delete this creation?")) return;

    const writings = getWritings().filter(function(item) {
        return item.id !== id;
    });

    localStorage.setItem("afloatWritings", JSON.stringify(writings));

    if (currentWritingId === id) {
        newWriting();
    }

    displayWritings();
}

function openWritingCorner() {
    document.getElementById("creatingSpace").style.display = "block";
    document.getElementById("writingCorner").style.display = "block";

    displayWritings();

    document.getElementById("writingCorner").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
