import { Server } from "socket.io";
import { createServer } from "http";
import http from "http";
import express from "express";

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
	cors: {
		origin: "http://localhost:3000",
		methods: ["GET", "POST"],
	},
});

export const getReceiverSocketId = (receiverId) => usersocketMap[receiverId];

const usersocketMap = {};

io.on("connection", (socket) => {
	console.log("User connected", socket.id);

	const userId = socket.handshake.query.userId;
	usersocketMap[userId] = socket.id;

	io.emit("onlineUsers", Object.keys(usersocketMap));

	socket.on("disconnect", () => {
		console.log("User disconnected", socket.id);

		delete usersocketMap[userId];

		io.emit("onlineUsers", Object.keys(usersocketMap));
	});
	
});

export { app, io, server };
