import { assert } from '../../assertions.ts'

export default class Dexterous {
    #name: string;
    #power: number;
    constructor() {
        this.#name = 'Dexterous';
        this.#power = 1;
        this.#checkUpgrade();
    }

    #checkUpgrade(){
        assert(this.#power > 0, "Power value must be greater than 0");
    }

    get power() : number {
        return this.#power;
    }

    get name() : string{
        return this.#name;
    }
}