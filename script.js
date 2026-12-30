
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

// OPEN THE REFLECTION SECTION

function openReflection() {
    const reflection = document.getElementById("reflection");

    reflection.style.display = "block";

    reflection.scrollIntoView({
        behavior: "smooth",
        block: "center"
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

/* =========================
   AFLOAT WHITEBOARD
========================= */

const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

let isDrawing = false;
let currentColor = "#405A60";
let currentSize = 5;
let isErasing = false;
let drawingHistory = [];

// Save the current canvas state for undo
function saveDrawingState() {
    drawingHistory.push(ctx.getImageData(0, 0, canvas.width, canvas.height));

    if (drawingHistory.length > 30) {
        drawingHistory.shift();
    }
}

// Start drawing
function startDrawing(e) {
    isDrawing = true;

    saveDrawingState();

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    ctx.beginPath();
    ctx.moveTo(
        (e.clientX - rect.left) * scaleX,
        (e.clientY - rect.top) * scaleY
    );
}

// Draw
function draw(e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    ctx.lineWidth = currentSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = isErasing ? "#FFFFFF" : currentColor;

    ctx.lineTo(
        (e.clientX - rect.left) * scaleX,
        (e.clientY - rect.top) * scaleY
    );

    ctx.stroke();
}

// Stop drawing
function stopDrawing() {
    isDrawing = false;
    ctx.beginPath();
}

// Mouse and touch support
canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointerleave", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

// Change marker colour
document.getElementById("markerColor").addEventListener("input", function() {
    currentColor = this.value;
    isErasing = false;
});

// Change marker size
document.getElementById("brushSize").addEventListener("input", function() {
    currentSize = Number(this.value);
});

// Eraser
function setEraser() {
    isErasing = true;
}

// Undo
function undoDrawing() {
    if (drawingHistory.length === 0) return;

    const previousState = drawingHistory.pop();
    ctx.putImageData(previousState, 0, 0);
}

// Clear canvas
function clearWhiteboard() {
    if (!confirm("Clear your entire drawing?")) return;

    saveDrawingState();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Save drawing
function saveDrawing() {
    const drawings = JSON.parse(
        localStorage.getItem("afloatDrawings") || "[]"
    );

    const image = canvas.toDataURL("image/png");

    drawings.push({
        id: Date.now(),
        image: image
    });

    localStorage.setItem("afloatDrawings", JSON.stringify(drawings));

    document.getElementById("drawingMessage").textContent =
        "Your drawing has been saved on this device.";

    displayDrawings();
}

// Display saved drawings
function displayDrawings() {
    const container = document.getElementById("savedDrawings");
    const drawings = JSON.parse(
        localStorage.getItem("afloatDrawings") || "[]"
    );

    container.innerHTML = "";

    drawings.forEach(function(drawing) {
        const card = document.createElement("div");
        card.className = "saved-drawing";

        const img = document.createElement("img");
        img.src = drawing.image;
        img.alt = "Saved drawing";

        const openButton = document.createElement("button");
        openButton.textContent = "Open";
        openButton.onclick = function() {
            openDrawing(drawing.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            deleteDrawing(drawing.id);
        };

        card.append(img, openButton, deleteButton);
        container.appendChild(card);
    });
}

// Reopen drawing
function openDrawing(id) {
    const drawings = JSON.parse(
        localStorage.getItem("afloatDrawings") || "[]"
    );

    const drawing = drawings.find(function(item) {
        return item.id === id;
    });

    if (!drawing) return;

    const image = new Image();

    image.onload = function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0);
        drawingHistory = [];
    };

    image.src = drawing.image;

    document.getElementById("drawingMessage").textContent =
        "Your saved drawing is open.";
}

// Delete drawing
function deleteDrawing(id) {
    if (!confirm("Delete this drawing?")) return;

    const drawings = JSON.parse(
        localStorage.getItem("afloatDrawings") || "[]"
    );

    const updatedDrawings = drawings.filter(function(item) {
        return item.id !== id;
    });

    localStorage.setItem("afloatDrawings", JSON.stringify(updatedDrawings));

    displayDrawings();
}

// Open whiteboard
function openWhiteboard() {
    document.getElementById("creatingSpace").style.display = "block";
    document.getElementById("creativeWhiteboard").style.display = "block";

    displayDrawings();

    document.getElementById("creativeWhiteboard").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}



function openPeople() {
    const section = document.getElementById("peopleSpace");

    displayMemoryBooks();

    section.style.display = "block";

    section.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

    
/* OPEN AND WRITE MEMORY BOOKS */

let currentMemoryBookId = null;
let currentMemoryPageIndex = 0;

function openMemoryBook(id) {
    const books = getMemoryBooks();

    const book = books.find(function(item) {
        return item.id === id;
    });

    if (!book) return;

    currentMemoryBookId = id;
    currentMemoryPageIndex = 0;

    if (!Array.isArray(book.pages)) {
        book.pages = [""];
        localStorage.setItem("afloatMemoryBooks", JSON.stringify(books));
    }

    document.getElementById("readerBookName").textContent = book.name;
    document.getElementById("pageBookTitle").textContent = book.name;

    document.getElementById("memoryReader").style.display = "block";

    displayCurrentMemoryPage();

    document.getElementById("memoryReader").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
function displayCurrentMemoryPage() {
    const books = getMemoryBooks();

    const book = books.find(function(item) {
        return item.id === currentMemoryBookId;
    });

    if (!book) return;

    if (!Array.isArray(book.pages)) {
        book.pages = [""];
    }

    const previousText = document.getElementById("previousMemoryText");

    if (currentMemoryPageIndex > 0) {
        previousText.textContent =
            book.pages[currentMemoryPageIndex - 1] || "";

        document.getElementById("leftPageNumber").textContent =
            "Page " + currentMemoryPageIndex;
    } else {
        previousText.textContent =
            "Every person leaves a little something in the pages of our lives.";

        document.getElementById("leftPageNumber").textContent =
            "A little introduction";
    }

    document.getElementById("memoryWriting").value =
        book.pages[currentMemoryPageIndex] || "";

    document.getElementById("pageNumber").textContent =
        "Page " + (currentMemoryPageIndex + 1);

    document.getElementById("memorySaveMessage").textContent =
        "Your memories are saved in this browser.";
}

function saveCurrentMemoryPage() {
    const books = getMemoryBooks();

    const book = books.find(function(item) {
        return item.id === currentMemoryBookId;
    });

    if (!book) return;

    if (!Array.isArray(book.pages)) {
        book.pages = [""];
    }

    book.pages[currentMemoryPageIndex] =
        document.getElementById("memoryWriting").value;

    try {
        localStorage.setItem("afloatMemoryBooks", JSON.stringify(books));

        document.getElementById("memorySaveMessage").textContent =
            "Your memory is being saved...";
    } catch (error) {
        document.getElementById("memorySaveMessage").textContent =
            "Unable to save. Browser storage may be full.";
    }
}

function changeMemoryPage(direction) {
    const books = getMemoryBooks();

    const book = books.find(function(item) {
        return item.id === currentMemoryBookId;
    });

    if (!book) return;

    const newIndex = currentMemoryPageIndex + direction;

    if (newIndex < 0 || newIndex >= book.pages.length) return;

    saveCurrentMemoryPage();

    const bookElement = document.querySelector(".open-memory-book");

    bookElement.classList.remove("turn-next", "turn-previous");

    void bookElement.offsetWidth;

    bookElement.classList.add(
        direction > 0 ? "turn-next" : "turn-previous"
    );

    setTimeout(function() {
        currentMemoryPageIndex = newIndex;

        displayCurrentMemoryPage();

        bookElement.classList.remove("turn-next", "turn-previous");
    }, 650);
}
function addMemoryPage() {
    saveCurrentMemoryPage();

    const books = getMemoryBooks();

    const book = books.find(function(item) {
        return item.id === currentMemoryBookId;
    });

    if (!book) return;

    if (!Array.isArray(book.pages)) {
        book.pages = [""];
    }

    book.pages.push("");

    try {
        localStorage.setItem(
            "afloatMemoryBooks",
            JSON.stringify(books)
        );

        currentMemoryPageIndex = book.pages.length - 1;

        displayCurrentMemoryPage();

    } catch (error) {
        book.pages.pop();

        currentMemoryPageIndex = book.pages.length - 1;

        document.getElementById("memorySaveMessage").textContent =
            "Unable to add a page. Browser storage may be full.";
    }
}

function closeMemoryBook() {
    saveCurrentMemoryPage();

    document.getElementById("memoryReader").style.display = "none";

    currentMemoryBookId = null;
}

    
function closePeople() {
    document.getElementById("peopleSpace").style.display = "none";
}


// =========================
// MY TRAVEL BOARD
// =========================

function getDestinations() {
    return JSON.parse(localStorage.getItem("afloatPlaces") || "[]");
}

function openPlaces() {
    document.getElementById("placesSpace").style.display = "block";
    displayDestinations();

    document.getElementById("placesSpace").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closePlaces() {
    document.getElementById("placesSpace").style.display = "none";
}

function addDestination() {
    const name = document.getElementById("placeName").value.trim();
    const category = document.getElementById("placeCategory").value;
    const note = document.getElementById("placeNote").value.trim();
    const photoInput = document.getElementById("placePhoto");
    const file = photoInput.files[0];

    if (!name) {
        alert("Please enter a destination name.");
        return;
    }

    if (file && !file.type.startsWith("image/")) {
        alert("Please choose an image file.");
        return;
    }

    if (file && file.size > 3 * 1024 * 1024) {
        alert("Please choose an image smaller than 3 MB.");
        return;
    }

    if (file) {
        const reader = new FileReader();

        reader.onload = function(event) {
            saveDestination(name, category, note, event.target.result);
        };

        reader.onerror = function() {
            alert("The photograph couldn't be read. Please try again.");
        };

        reader.readAsDataURL(file);
    } else {
        saveDestination(name, category, note, "");
    }
}

function saveDestination(name, category, note, photo) {
    const destinations = getDestinations();

    destinations.push({
        id: Date.now(),
        name: name,
        category: category,
        note: note,
        photo: photo
    });

    try {
        localStorage.setItem("afloatPlaces", JSON.stringify(destinations));

        document.getElementById("placeName").value = "";
        document.getElementById("placeNote").value = "";
        document.getElementById("placePhoto").value = "";

        document.getElementById("placesMessage").textContent =
            "Your destination has been pinned to the board!";

        displayDestinations();

    } catch (error) {
        alert("Your board storage is full. Try using a smaller photograph or deleting an old card.");
    }
}
function makeDraggable(card, place, index) {
    const board = document.getElementById("travelBoard");

    const defaultX = 40 + (index % 4) * 250;
    const defaultY = 40 + Math.floor(index / 4) * 300;

    card.style.left = (place.x ?? defaultX) + "px";
    card.style.top = (place.y ?? defaultY) + "px";

    let startX, startY, originalX, originalY;

    card.addEventListener("pointerdown", function(event) {
        if (event.target.closest("button")) return;

        event.preventDefault();

        startX = event.clientX;
        startY = event.clientY;
        originalX = parseFloat(card.style.left);
        originalY = parseFloat(card.style.top);

        card.style.cursor = "grabbing";
        card.style.zIndex = 10;
        card.setPointerCapture(event.pointerId);
    });

    card.addEventListener("pointermove", function(event) {
        if (!card.hasPointerCapture(event.pointerId)) return;

        const newX = originalX + event.clientX - startX;
        const newY = originalY + event.clientY - startY;

        card.style.left = Math.max(0, newX) + "px";
        card.style.top = Math.max(0, newY) + "px";
        drawSavedStrings();
    });

   card.addEventListener("pointerup", function(event) {
    if (!card.hasPointerCapture(event.pointerId)) return;

    const updatedPlaces = getDestinations();

    const movedPlace = updatedPlaces.find(function(item) {
        return item.id === place.id;
    });

    if (movedPlace) {
        movedPlace.x = parseFloat(card.style.left);
        movedPlace.y = parseFloat(card.style.top);
    }

    localStorage.setItem(
        "afloatPlaces",
        JSON.stringify(updatedPlaces)
    );

    card.style.cursor = "grab";
    card.style.zIndex = 1;
    card.releasePointerCapture(event.pointerId);
});
}
function displayDestinations() {
    const board = document.getElementById("travelBoard");
    const destinations = getDestinations();

   board.querySelectorAll(".destination-card, .board-empty")
    .forEach(function(element) {
        element.remove();
    });

    if (destinations.length === 0) {
        const message = document.createElement("p");
        message.className = "board-empty";
        message.textContent =
            "Your adventures will find their place here.";
        board.appendChild(message);
        return;
    }

    const categoryNames = {
        visited: "Places I've been",
        wishlist: "Want to visit",
        dream: "Dream of living",
        explore: "Want to explore"
    };

    destinations.forEach(function(place, index) {
        const card = document.createElement("div");
        card.className = "destination-card";
        const pin = document.createElement("button");
pin.className = "connection-pin";
pin.type = "button";
pin.title = "Click to connect a string";
pin.setAttribute("aria-label", "Connect this destination with a string");
pin.dataset.placeId = place.id;

pin.addEventListener("click", function(event) {
    event.stopPropagation();
    handlePinClick(place.id);
});
card.appendChild(pin);

        if (place.photo) {
            const image = document.createElement("img");
            image.src = place.photo;
            image.alt = "Photograph of " + place.name;
            card.appendChild(image);
        } else {
            const placeholder = document.createElement("div");
            placeholder.style.height = "150px";
            placeholder.style.background = "#E8EEEA";
            placeholder.style.display = "grid";
            placeholder.style.placeItems = "center";
            placeholder.textContent = "✈";
            placeholder.style.fontSize = "35px";
            card.appendChild(placeholder);
        }

        const title = document.createElement("h4");
        title.textContent = place.name;

        const note = document.createElement("p");
        note.textContent = place.note;

        const category = document.createElement("span");
        category.className = "destination-category";
        category.textContent = categoryNames[place.category] || "My destination";

        const deleteButton = document.createElement("button");
        deleteButton.className = "destination-delete";
        deleteButton.textContent = "Remove pin";
        deleteButton.onclick = function() {
            deleteDestination(place.id);
        };

        card.append(title, note, category, deleteButton);
        board.appendChild(card);
        makeDraggable(card, place, index);
    });
    drawSavedStrings();
}

function deleteDestination(id) {
    if (!confirm("Remove this destination from your board?")) {
        return;
    }

    const updated = getDestinations().filter(function(place) {
        return place.id !== id;
    });

    localStorage.setItem("afloatPlaces", JSON.stringify(updated));
    displayDestinations();
}


// =========================
// RED STRING CONNECTIONS
// =========================

let selectedPin = null;
let previewString = null;

function getConnections() {
    return JSON.parse(localStorage.getItem("afloatStrings") || "[]");
}

// Convert screen coordinates into SVG coordinates
function getSVGPoint(clientX, clientY) {
    const layer = document.getElementById("stringLayer");
    const rect = layer.getBoundingClientRect();

    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

// Find the exact centre of a pin
function getPinPosition(placeId) {
    const pin = document.querySelector(
        '.connection-pin[data-place-id="' + placeId + '"]'
    );

    if (!pin) return null;

    const rect = pin.getBoundingClientRect();

    return getSVGPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
    );
}

// Start or finish a string
function handlePinClick(placeId) {
    const board = document.getElementById("travelBoard");
    const layer = document.getElementById("stringLayer");

    // First pin selected
    if (selectedPin === null) {
        selectedPin = placeId;

        previewString = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        previewString.setAttribute("stroke", "#B52D2D");
        previewString.setAttribute("stroke-width", "3");
        previewString.setAttribute("stroke-linecap", "round");
        previewString.setAttribute("stroke-dasharray", "7 5");

        layer.appendChild(previewString);

        board.addEventListener("pointermove", movePreviewString);

        return;
    }

    // Same pin clicked: cancel
    if (selectedPin === placeId) {
        cancelString();
        return;
    }

    // Second pin selected: save connection
    const connections = getConnections();

    connections.push({
        from: selectedPin,
        to: placeId
    });

    try {
        localStorage.setItem(
            "afloatStrings",
            JSON.stringify(connections)
        );
    } catch (error) {
        alert("Could not save this connection.");
        cancelString();
        return;
    }

    cancelString();
    drawSavedStrings();
}

// Move the unfinished string with the cursor
function movePreviewString(event) {
    if (!previewString || selectedPin === null) return;

    const start = getPinPosition(selectedPin);
    const end = getSVGPoint(event.clientX, event.clientY);

    if (!start) return;

    previewString.setAttribute("x1", start.x);
    previewString.setAttribute("y1", start.y);
    previewString.setAttribute("x2", end.x);
    previewString.setAttribute("y2", end.y);
}

// Cancel an unfinished string
function cancelString() {
    const board = document.getElementById("travelBoard");

    if (previewString) {
        previewString.remove();
    }

    previewString = null;
    selectedPin = null;

    board.removeEventListener("pointermove", movePreviewString);
}

// Draw all completed connections
function drawSavedStrings() {
    const layer = document.getElementById("stringLayer");

    // Remove old completed strings without deleting the preview
    layer.querySelectorAll(".saved-connection").forEach(function(line) {
        line.remove();
    });

    getConnections().forEach(function(connection) {
        const start = getPinPosition(connection.from);
        const end = getPinPosition(connection.to);

        if (!start || !end) return;

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.classList.add("saved-connection");

        line.setAttribute("x1", start.x);
        line.setAttribute("y1", start.y);
        line.setAttribute("x2", end.x);
        line.setAttribute("y2", end.y);

        line.setAttribute("stroke", "#B52D2D");
        line.setAttribute("stroke-width", "3");
        line.setAttribute("stroke-linecap", "round");

        layer.appendChild(line);
    });
}


/* MEMORY LIBRARY */

function getMemoryBooks() {
    return JSON.parse(
        localStorage.getItem("afloatMemoryBooks") || "[]"
    );
}

function showBookForm() {
    document.getElementById("bookForm").style.display = "block";
    document.getElementById("bookName").focus();
}

function hideBookForm() {
    document.getElementById("bookForm").style.display = "none";
    document.getElementById("bookName").value = "";
}

function createMemoryBook() {
    const name = document.getElementById("bookName").value.trim();
    const colour = document.getElementById("bookColour").value;

    if (!name) {
        document.getElementById("bookMessage").textContent =
            "Please enter a name first.";
        return;
    }

    const books = getMemoryBooks();

    books.push({
        id: Date.now(),
        name: name,
        colour: colour
    });

    try {
        localStorage.setItem("afloatMemoryBooks", JSON.stringify(books));

        document.getElementById("bookMessage").textContent = "";

        hideBookForm();
        displayMemoryBooks();

    } catch (error) {
        document.getElementById("bookMessage").textContent =
            "Couldn't save your book. Your browser storage may be full.";
    }
}

function displayMemoryBooks() {
    const books = getMemoryBooks();

    const shelves = [
        document.getElementById("shelf1"),
        document.getElementById("shelf2"),
        document.getElementById("shelf3")
    ];

    shelves.forEach(function(shelf) {
        if (shelf) {
            shelf.innerHTML = "";
        }
    });

    books.forEach(function(book, index) {
        const shelf = shelves[index % 3];

        if (!shelf) return;

        const bookElement = document.createElement("button");
        bookElement.type = "button";
        bookElement.className = "memory-book";

        bookElement.style.background = `
            linear-gradient(
                100deg,
                rgba(0,0,0,0.25),
                transparent 35%,
                rgba(255,255,255,0.1) 65%,
                rgba(0,0,0,0.15)
            ),
            ${book.colour}
        `;

        bookElement.style.height =
            (130 + (index % 3) * 12) + "px";

        const name = document.createElement("span");
        name.textContent = book.name;

        bookElement.appendChild(name);

        bookElement.addEventListener("click", function() {
            openMemoryBook(book.id);
        });

        shelf.appendChild(bookElement);
    });

    const emptyMessage = document.getElementById("libraryEmpty");

    if (emptyMessage) {
        emptyMessage.style.display =
            books.length === 0 ? "block" : "none";
    }
}

displayMemoryBooks();
