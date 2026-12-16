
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
