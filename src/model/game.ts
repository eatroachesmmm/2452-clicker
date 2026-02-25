import { assert } from '../assertions.ts'
import type Listener from "./listener.ts";
import type Upgrade from "./upgrades/upgrade.ts";
import Dexterous from "./upgrades/dexterous.ts";
import StrongFingers from "./upgrades/strongFingers.ts";

export default class Game {
    #upgrades: Array<Upgrade>;
    #listeners: Array<Listener>;
    #timesClicked: number;
    #clickingPower: number;

    constructor(){
        this.#upgrades = new Array<Upgrade>();
        const dexterous = new Dexterous();
        let strongFingers = new StrongFingers();
        this.#upgrades.push(dexterous);
        this.#upgrades.push(strongFingers);

        this.#listeners = new Array<Listener>();
        this.#timesClicked = 0;
        this.#clickingPower = 1;
        this.#checkGame();
    }

    #checkGame(){
        assert(this.#clickingPower > 0, "Clicking power cannot be zero or less");
        assert(this.#timesClicked >= 0, "Times clicked cannot be negative");
        for(const upgrade of this.#upgrades){
            assert(upgrade, "Upgrade cannot be null");
        }
    }

    applyUpgrade(name: string) {
        let upgradeToApply = this.#upgrades.find(u => u.name === name);

        if (upgradeToApply) {
            this.#clickingPower += upgradeToApply.power;
            this.#checkGame();
        }
    }

    updateTimesClicked(){
        this.#timesClicked += this.#clickingPower;
        this.#checkGame();
        this.#notifyAll();
    }

    #notifyAll() {
        this.#listeners
            .forEach((l) => l.notify());
        this.#checkGame();
    }

    registerListener(listener: Listener) {
        this.#listeners.push(listener);
        this.#checkGame();
    }

    get timesClicked() {
        return this.#timesClicked;
    }

    get clickingPower() {
        return this.#clickingPower;
    }
}