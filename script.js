window.onload = function() {
    loadEntries();
};

function saveEntry() {
    let input = document.getElementById("diaryInput");
    let text = input.value;

    if (text.trim() === "") {
        alert("Please write something!");
        return;
    }

    let entries = JSON.parse(localStorage.getItem("diaryEntries")) || [];
    entries.push(text);

    localStorage.setItem("diaryEntries", JSON.stringify(entries));

    input.value = "";
    loadEntries();
}

function loadEntries() {
    let entriesDiv = document.getElementById("entries");
    entriesDiv.innerHTML = "";

    let entries = JSON.parse(localStorage.getItem("diaryEntries")) || [];

    entries.forEach(function(entry) {
        let div = document.createElement("div");
        div.className = "entry";
        div.textContent = entry;
        entriesDiv.appendChild(div);
    });
}
