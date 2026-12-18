import { createInterface } from "node:readline";
import { getCommands } from "./command.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    const words = input.split(" ");
    const nonEmptyWords = words.filter((word) => word != "");
    const cleanWords = nonEmptyWords.map((word) => word.trim().toLowerCase());
    return cleanWords;
}

export function startREPL(state: State) {
    state.repl.prompt()
    state.repl.on("line", (input) => {
        if (input === "") {
            state.repl.prompt();
            return;
        }
        const words = cleanInput(input);
        const command = words[0]
        if (command in state.commands) {
            try {
                state.commands[command].callback(state);
            } catch (err) {
                console.error(err);
            }
        }
        else {
            console.log("Unknown command")
        }
        state.repl.prompt();
        return;
    })
}
