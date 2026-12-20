export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ?? PokeAPI.baseURL + '/location-area/'
        const options = { method: 'GET' };
        const response = await fetch(url, options);
        const data = await response.json();
        return data as ShallowLocations;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = PokeAPI.baseURL + '/location-area/' + locationName;
        const options = { method: 'GET' };
        const response = await fetch(url, options);
        const data = await response.json();
        return data as Location;
    }
}

export type ShallowLocations = {
    count: number,
    next?: string,
    previous?: string,
    results: Location[],
}

export type Location = {
    name: string,
    url: string,
}
