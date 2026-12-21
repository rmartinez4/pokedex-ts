import { State } from "./state.js";
import { PokemonEncounters } from "./pokeapi.js";

export async function commandExplore(state: State, locationName: string) {
  console.log(`locationName=${locationName}`);
  if (!locationName) {
    console.log("The 'explore' command requires a location.");
    return;
  }
  console.log(`Exploring ${locationName}...`);
  const pokemonAtLocation: PokemonEncounters[] =
    await state.api.fetchPokemonsAtLocation(locationName);
  console.log("Found Pokemon:");
  for (const pokemonEncounter of pokemonAtLocation) {
    console.log(`- ${pokemonEncounter.pokemon.name}`);
  }
}
