import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays the name of 20 locations from the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description:
        "Displays the name of the previous 20 locations from the Pokemon world",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "Lists all the Pokemon in a given location",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Adds a pokemon to the Pokedex",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspects data from a pokemon in the Pokedex",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Lists all the pokemons registered in the Pokedex",
      callback: commandPokedex,
    },
  };
}
