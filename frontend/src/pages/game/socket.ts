import { io } from "socket.io-client";

export const gameSocket = io("/game", {
    transports: ["websocket"],
    //we can add auth here
});