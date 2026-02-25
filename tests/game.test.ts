import { expect, test } from 'vitest';
import Game from "../src/model/game";

test('Can apply StrongFingers upgrade', () => {
    let game = new Game();
    game.applyUpgrade('StrongFingers')
    expect(game.clickingPower).greaterThan(1);
})

test('Can apply Dexterous upgrade', () => {
    let game = new Game();
    game.applyUpgrade('Dexterous')
    expect(game.clickingPower).greaterThan(1);
})

test('Game notifies listeners', () => {
    let game = new Game();

    let notified= false;
    game.registerListener({
        notify() {
            notified = true;
        }
    })

    game.updateTimesClicked();

    expect(notified).equals(true);
})