import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js"
import { PokeAPI } from "./pokeapi.js";

export type State = {
    repl: Interface,
    commands: Record<string, CLICommand>,
    api: PokeAPI,
    nextLocationsURL: string | undefined,
    prevLocationsURL: string | undefined,
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => Promise<void>;
};

export function initState(): State {
    const repl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commands = getCommands();
    const pokeAPI = new PokeAPI();
    return { 
        repl: repl, 
        commands: commands, 
        api: pokeAPI,
        nextLocationsURL: undefined,
        prevLocationsURL: undefined,
    };
}
