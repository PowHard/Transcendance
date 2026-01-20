import type { PlayerInput } from "./toBack/types";

//generic type for the input for each player
export type ControlScheme = {
    up: string;
    down: string;
};

//listen to the player input and translate it for the gaming part
export class InputController {
    private input: PlayerInput = {up: false, down: false};
    private scheme: ControlScheme;

    //stores which key controles the player
    constructor(scheme: ControlScheme) {
        this.scheme = scheme;
        window.addEventListener("keydown", this.onKeyDown);
        window.addEventListener("keyup", this.onKeyUP);
    }

    //when key is pressed
    private onKeyDown = (e: KeyboardEvent) => {
        if (e.key == this.scheme.up) {
            this.input.up = true;
        }
        if (e.key == this.scheme.down) {
            this.input.down = true;
        }
    }

    //when key is released
    private onKeyUP = (e: KeyboardEvent) => {
        if (e.key == this.scheme.up) {
            this.input.up = false;
        }
        if (e.key == this.scheme.down) {
            this.input.down = false;
        }
    }

    //returns the snapshot of the current input -> enagine use it for one frame
    consumeInput(): PlayerInput {
        return { ...this.input };
    }

    //release the keys in use
    destroy() {
        window.removeEventListener("keydown", this.onKeyDown);
        window.removeEventListener("keyup", this.onKeyUP);
    }
}