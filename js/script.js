let totalJob = 8;
let interviewCount = 0;
let rejectedCount = 0;

function update() {
    document.getElementById("interviewCount").innerText = interviewCount;
    document.getElementById("rejectedCount").innerText = rejectedCount;
}

function toInterview(btn) {
    const card = btn.closest(".border");

    // already interview হলে কিছু করবে না
    if (card.dataset.status === "interview") return;

    // যদি আগে rejected থাকে
    if (card.dataset.status === "rejected") {
        rejectedCount--;
        removeFrom("rejected-job", card.dataset.id);
    }

    interviewCount++;
    card.dataset.status = "interview";

    card.querySelector(".status").innerHTML =
        '<span class="bg-green-300 text-white px-2 py-1 rounded text-sm">Interview</span>';

    // unique id set করা
    if (!card.dataset.id) {
        card.dataset.id = Date.now() + Math.random();
    }

    const clone = card.cloneNode(true);
    clone.dataset.id = card.dataset.id;

    document.getElementById("interview-job").appendChild(clone);

    update();
}

function toRejected(btn) {
    const card = btn.closest(".border");

    if (card.dataset.status === "rejected") return;

    if (card.dataset.status === "interview") {
        interviewCount--;
        removeFrom("interview-job", card.dataset.id);
    }

    rejectedCount++;
    card.dataset.status = "rejected";

    card.querySelector(".status").innerHTML =
    '<span class="bg-red-300 text-white px-2 py-1 rounded text-sm">Rejected</span>';

    if (!card.dataset.id) {
        card.dataset.id = Date.now() + Math.random();
    }

    const clone = card.cloneNode(true);
    clone.dataset.id = card.dataset.id;

    document.getElementById("rejected-job").appendChild(clone);

    update();
}

function removeFrom(containerId, id) {
    const container = document.getElementById(containerId);
    const cards = container.querySelectorAll(".border");

    cards.forEach(c => {
        if (c.dataset.id === id) {
            c.remove();
        }
    });
}