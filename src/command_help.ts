import { CLICommand } from "./command.js";

export function commandHelp(commandRegistry: Record<string, CLICommand>) {
    console.log("Welcome to the Pokedex!\nUsage:\n")
    for (const command of Object.values(commandRegistry)) {
        console.log(`${command.name}: ${command.description}`)
    }
}
