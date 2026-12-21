import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(interval: number) {
    this.#cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
    const data = await makeRequest(url, this.#cache);
    return data as ShallowLocations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const data = await makeRequest(url, this.#cache);
    return data.location as Location;
  }

  async fetchPokemonsAtLocation(
    locationName: string,
  ): Promise<PokemonEncounters[]> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const data = await makeRequest(url, this.#cache);
    return data.pokemon_encounters as PokemonEncounters[];
  }

  closeCache() {
    this.#cache.stopReapLoop();
  }
}

export async function makeRequest(url: string, cache: Cache) {
  const options = { method: "GET" };

  // check if value is in cache
  const valueInCache = cache.get(url);
  if (valueInCache !== undefined) {
    return valueInCache;
  }

  // make an API request if data is not cache
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      `PokeAPI error (Status code ${response.status}): ${response.statusText}`,
    );
  }
  const data = await response.json();

  // cache the data before returning it
  cache.add(url, data);

  return data;
}

export type ShallowLocations = {
  count: number;
  next?: string;
  previous?: string;
  results: Location[];
};

export type Location = {
  name: string;
  url: string;
};

export type PokemonEncounters = {
  pokemon: Pokemon;
  versionDetails: object[];
};

export type Pokemon = {
  name: string;
  url: string;
};
