import { State } from "./state.js";

export async function commandMap(state: State) {
    const locationsData = state.nextLocationsURL 
        ? await state.api.fetchLocations(state.nextLocationsURL) 
        : await state.api.fetchLocations();

    // Update state
    state.nextLocationsURL = locationsData.next;
    state.prevLocationsURL = locationsData.previous;

    // Display locations
    for (const location of locationsData.results) {
        console.log(location.name);
    }
}

export async function commandMapB(state: State) {
    if (!state.prevLocationsURL) {
        console.log("You are on the first page");
        return;
    }

    const locationsData = await state.api.fetchLocations(state.prevLocationsURL);

    // Update state
    state.nextLocationsURL = locationsData.next;
    state.prevLocationsURL = locationsData.previous;

    // Display locations
    for (const location of locationsData.results) {
        console.log(location.name);
    }
}
