import { cleanInput, startREPL } from "./repl.js";
import { initState } from "./state.js";

function main() {
  try {
    startREPL(initState());
  } catch (err) {
    console.log(err);
  }
}

main();
