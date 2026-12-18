import { createInterface, type Interface } from "readline";
import { cleanInput } from "./repl.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";

export type State = {
    repl: Interface,
    commands: Record<string, CLICommand>,
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => void;
};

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
    };
}

export function initState(): State {
    const repl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commands = getCommands();
    return { repl: repl, commands: commands };
}
