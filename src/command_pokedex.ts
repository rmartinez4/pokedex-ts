import { State } from "./state.js";

export async function commandPokedex(state: State) {
    if (Object.keys(state.api.pokedex).length == 0) {
        console.log("Your Pokedex is empty");
        return;
    }
    console.log("Your Pokedex:");
    for (const pokemonName in state.api.pokedex) {
        console.log(`   - ${pokemonName}`);
    }
}
