const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

app.use(express.static("public"));

const rooms = {};

io.on("connection", (socket) => {

    console.log("Új kapcsolat:", socket.id);

    socket.on("create-room", (hostName) => {

        const roomCode =
            Math.floor(1000 + Math.random() * 9000)
            .toString();

        rooms[roomCode] = {

            host: socket.id,

            players: [
                {
                    id: socket.id,
                    name: hostName
                }
            ]

        };

        socket.join(roomCode);

        console.log("Room létrehozva:", roomCode);

        socket.emit("room-created", roomCode);

        io.to(roomCode).emit(
            "update-players",
            rooms[roomCode].players
        );

    });

   socket.on("join-room", (data) => {

    console.log("Join kérés:", data);

    const room = rooms[data.roomCode];

    if(room){

        socket.join(data.roomCode);

        room.players.push({
            id: socket.id,
            name: data.name
        });

        console.log(
            data.name +
            " belépett ide: " +
            data.roomCode
        );

        io.to(data.roomCode).emit(
            "update-players",
            room.players
        );

        socket.emit("joined-success");

        console.log(io.sockets.adapter.rooms);

    } else {

        socket.emit("room-not-found");

    }

});

    socket.on("start-game", (roomCode) => {

        const questions =
            JSON.parse(
                fs.readFileSync(
                    "./quizzes/sampleQuiz.json"
                )
            );

        rooms[roomCode].questions =
            questions;

        const firstQuestion =
            questions[0];

        console.log("Game started:", roomCode);

        io.to(roomCode).emit(
            "game-started",
            firstQuestion
        );

    });

    socket.on("disconnect", () => {

        console.log("Kilépett:", socket.id);

    });

});

const PORT = 3000;

server.listen(PORT, () => {

    console.log(
        `Szerver fut: http://localhost:${PORT}`
    );

});