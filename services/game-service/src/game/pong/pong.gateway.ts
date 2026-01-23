import {
    WebSocketGateway,
    SubscribeMessage,
    ConnectedSocket,
    MessageBody,
    WebSocketServer,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { PongRoom } from "./pong.room";
import { GameService } from "../game.service";
import { GameEngine } from "./game-engine";
import * as jwt from "jsonwebtoken";

@WebSocketGateway({ cors: true })
export class PongGateway {
    @WebSocketServer()
    server: Server;

    private rooms = new Map<string, PongRoom>();

    constructor(private readonly gameService: GameService) {}

    handleConnection(client: Socket) {
        const token = client.handshake.auth?.token;
        try {
            const payload: any = jwt.verify( token, process.env.JWT_SECRET || "dev_secret" );
            client.data.userId = String(payload.sub);
        } catch {
            client.disconnect();
        }
    }

    @SubscribeMessage("join_game")
    join(
        @ConnectedSocket() client: Socket,
        @MessageBody() mode: "VsAI" | "VsGuest"
    ) {
        const existingRoom = this.rooms.get(client.id);
        if (existingRoom) {
            existingRoom.stop();
            this.rooms.delete(client.id);
        }

        const room = new PongRoom(
            this.gameService,
            client.data.userId,
            mode
        );

        this.rooms.set(client.id, room);
        client.join(client.id);

        client.emit("game_state", room.engine.state);
    }

    @SubscribeMessage("start_game")
    start(@ConnectedSocket() client: Socket) {
        const room = this.rooms.get(client.id);
        room?.engine.startGame();
        room?.start(this.server, client.id);
    }

    @SubscribeMessage("player_input")
    input(
        @ConnectedSocket() client: Socket,
        @MessageBody()
        payload: { player: "left" | "right"; input: any }
    ) {
        this.rooms.get(client.id)?.updateInput(payload.player, payload.input);
    }

    @SubscribeMessage("leave_game")
    leave(@ConnectedSocket() client: Socket) {
        const room = this.rooms.get(client.id);
        if (!room) return;

        room.stop();
        this.rooms.delete(client.id);

        client.leave(client.id);
    }

    @SubscribeMessage("reset_game")
    reset(@ConnectedSocket() client: Socket) {
        const room = this.rooms.get(client.id);
        if (!room) return;

        room.stop();
        room.engine = new GameEngine(room.engine.state.mode);
        room.resetResultFlag();
    }

    handleDisconnect(client: Socket) {
        this.rooms.get(client.id)?.stop();
        this.rooms.delete(client.id);
    }
}
