import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;
  pokedex: Record<string, PokemonWithIndex>;

  constructor(interval: number) {
    this.#cache = new Cache(interval);
    this.pokedex = {};
  }

  async fetchLocations(pageURL?: string): Promise<LocationArea> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
    const data = await this.makeRequest(url);
    return data as LocationArea;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}/`;
    const data = await this.makeRequest(url) as LocationAreaWithIndex;
    return data.location as Location;
  }

  async fetchPokemonsAtLocation(
    locationName: string,
  ): Promise<PokemonEncounters[]> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}/`;
    const data = await this.makeRequest(url) as LocationAreaWithIndex;
    return data.pokemon_encounters as PokemonEncounters[];
  }

  async fetchPokemon(pokemonName: string): Promise<PokemonWithIndex> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    return await this.makeRequest(url) as PokemonWithIndex;
  }

  closeCache() {
    this.#cache.stopReapLoop();
  }

  private async makeRequest<T>(url: string): Promise<T> {
    const options = { method: "GET" };

    // check if value is in cache
    const valueInCache = this.#cache.get(url);
    if (valueInCache !== undefined) {
      return valueInCache as T;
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
    this.#cache.add(url, data);

    return data;
  }
}

export type LocationArea = {
  count: number;
  next?: string;
  previous?: string;
  results: Location[];
};

export type LocationAreaWithIndex = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: object[];
  location: Location
  names: object[];
  pokemon_encounters: PokemonEncounters[];
}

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

export type PokemonWithIndex = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: object[];
  past_abilities: object[];
  forms: object[];
  game_indices: object[];
  held_items: object[];
  location_area_encounters: string;
  moves: object[]
  species: object;
  sprites: object;
  cries: object;
  stats: object[];
  past_stats: object[];
  types: object[];
  past_types: object[];
}
