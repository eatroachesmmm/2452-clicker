import Game from "../model/game.ts";
import GameView from "../view/game-view.ts";

export default class GameController {
    #game: Game;
    #gameView: GameView;

    constructor(){
        this.#game = new Game();
        this.#gameView = new GameView(this.#game, this);
    }

    updateTimesClicked(){
        this.#game.updateTimesClicked();
    }

    applyUpgrade(name:string){
        this.#game.applyUpgrade(name);
    }
}