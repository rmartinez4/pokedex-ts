import { State } from "./state.js";

export async function commandInspect(state: State, pokemonName: string) {
    if (!(pokemonName in state.api.pokedex)) {
        console.log(`You have not caught ${pokemonName} yet.`);
        return;
    }

    const pokemon = state.api.pokedex[pokemonName];
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    console.log("Stats:");
    for (const stat of pokemon.stats) {
        console.log(`   - ${stat.stat.name}: ${stat.base_stat}`);
    }

    console.log("Types:");
    for (const type of pokemon.types) {
        console.log(`   - ${type.type.name}`);
    }
}
