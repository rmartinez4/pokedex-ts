import { createInterface } from "node:readline";
import { getCommands } from "./command.js";

export function cleanInput(input: string): string[] {
    const words = input.split(" ");
    const nonEmptyWords = words.filter((word) => word != "");
    const cleanWords = nonEmptyWords.map((word) => word.trim().toLowerCase());
    return cleanWords;
}

export function startREPL() {
    const repl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    repl.prompt()
    repl.on("line", (input) => {
        if (input === "") {
            repl.prompt();
            return;
        }
        const words = cleanInput(input);
        const command = words[0]
        const command_registry = getCommands();
        if (command in command_registry) {
            try {
                command_registry[command].callback(command_registry);
            } catch (err) {
                console.error(err);
            }
        }
        else {
            console.log("Unknown command")
        }
        repl.prompt();
        return;
    })
}
