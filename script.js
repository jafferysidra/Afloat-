
// OPEN THE JOURNAL

function openJournal() {
    const journal = document.getElementById("journal");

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
