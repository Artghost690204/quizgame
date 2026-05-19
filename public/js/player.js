const socket = io();

console.log("player.js betöltve");

const joinBtn =
    document.getElementById("joinBtn");

joinBtn.addEventListener("click", () => {

    const name =
        document.getElementById("nameInput").value;

    const roomCode =
        document.getElementById("roomInput").value;

    console.log("JOIN:", name, roomCode);

    socket.emit("join-room", {
        name,
        roomCode
    });

});

socket.on("joined-success", () => {

    console.log("Sikeres csatlakozás");

});

socket.on("room-not-found", () => {

    alert("Nincs ilyen room!");

});

socket.on("game-started", (question) => {

    localStorage.setItem(
        "currentQuestion",
        JSON.stringify(question)
    );

    window.location.href = "quiz.html";

});