import { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
    if (!pokemonName) {
        console.log("The 'catch' command requires a pokemon name.");
        return;
    }
    const pokemon = await state.api.fetchPokemon(pokemonName);
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const capture_probability = pokemon.base_experience / 608;  // Max base exp (see https://www.wikidex.net/wiki/Experiencia_base)
    if (Math.random() > capture_probability) {
        console.log(`${pokemonName} was caught!`);
        state.api.pokedex[pokemonName] = pokemon;
    } else {
        console.log(`${pokemonName} escaped!`);
    }
}
