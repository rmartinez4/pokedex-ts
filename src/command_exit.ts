import { PokeAPI } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandExit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.api.closeCache();
  state.repl.close();
  process.exit(0);
}
