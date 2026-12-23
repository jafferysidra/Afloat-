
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
