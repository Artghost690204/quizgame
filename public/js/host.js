const socket = io();

const createRoomBtn =
    document.getElementById("createRoomBtn");

const roomCodeText =
    document.getElementById("roomCode");

const playerList =
    document.getElementById("playerList");

createRoomBtn.addEventListener("click", () => {

createRoomBtn.addEventListener("click", () => {

    const hostName =
        document.getElementById("hostNameInput").value;

    socket.emit("create-room", hostName);
    

});

});

socket.on("room-created", (roomCode) => {

    roomCodeText.innerText =
        "PIN: " + roomCode;

});

socket.on("update-players", (players) => {

    playerList.innerHTML = "";

    players.forEach(player => {

        const li =
            document.createElement("li");

        li.innerText = player.name;

        playerList.appendChild(li);

    });

});
const startBtn =
    document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    const roomCode =
        roomCodeText.innerText.replace("PIN: ", "");

    socket.emit("start-game", roomCode);

});
socket.on("game-started", (question) => {

    localStorage.setItem(
        "currentQuestion",
        JSON.stringify(question)
    );

    window.location.href = "quiz.html";

});