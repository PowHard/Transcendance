// import { io } from "socket.io-client";

// const token = localStorage.getItem("token");

// export const socket = io("/", {
//     auth: { token },
// });

// socket.ts
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(): Socket {
    if (!socket) {
        const token = localStorage.getItem("token");
        socket = io("/", {
        auth: { token },
        });
    }
    return socket;
}

export function resetSocket() {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
}
