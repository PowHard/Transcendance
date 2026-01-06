import type { PlayerInput } from "./types";

export class InputController {
    private input: PlayerInput = {up: false, down: false};

    constructor() {
        //pass the function references
        window.addEventListener("keydown", this.onKeyDown);
        window.addEventListener("keyup", this.onKeyUP);
    }

    consumeInput(): PlayerInput {
        const current = { ...this.input };
        return current;
    }

    //when key is pressed
    private onKeyDown = (e: KeyboardEvent) => {
        if (e.key == "w") {
            this.input.up = true;
        }
        if (e.key == "s") {
            this.input.down = true;
        }
    }

    //when key is released
    private onKeyUP = (e: KeyboardEvent) => {
        if (e.key == "w") {
            this.input.up = false;
        }
        if (e.key == "s") {
            this.input.down = false;
        }
    }
}