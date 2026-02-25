import type Game from "../model/game.ts";
import type GameController from "../controller/game-controller.ts";

export default class GameView {
    #game: Game;
    #controller: GameController;
    constructor(game: Game, controller: GameController) {
        this.#game = game;
        this.#controller = controller;

        document.querySelector("#app")!.innerHTML =
            `
                <div id="game">
                  <h4 id="timesClicked">times clicked: 0</h4>
                  <button id="pill">
                    <img src="src/pill.png" alt="Pill" />
                  </button>
                  <div id="upgrades">
                    <h2>Upgrades</h2>
                    <button id="strongFingersUpgrade" class="upgrade">Strong Fingers</button>
                    <button id="dexterousUpgrade" class="upgrade">Dexterous</button>
                  </div>
                </div>`

        document.querySelector("#pill")!.addEventListener("click", () => this.#controller.updateTimesClicked())
        document.querySelector("#strongFingersUpgrade")!.addEventListener("click", () => this.#controller.applyUpgrade("StrongFingers"));
        document.querySelector("#dexterousUpgrade")!.addEventListener("click", () => this.#controller.applyUpgrade("Dexterous"))
        this.#game.registerListener(this);
    }

    notify(){
        document.querySelector("#timesClicked")!.innerHTML = `times clicked: ${this.#game.timesClicked}`
    }
}