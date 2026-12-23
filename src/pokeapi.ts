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
  name: string;
  location: Location
  pokemon_encounters: PokemonEncounters[];
}

export type Location = {
  name: string;
  url: string;
};

export type PokemonEncounters = {
  pokemon: Pokemon;
};

export type Pokemon = {
  name: string;
  url: string;
};

export type PokemonWithIndex = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: Stat[];
  types: Type[];
}

export type Stat = {
  base_stat: number,
  stat: {
    name: string;
  };
}

export type Type = {
  type: {
    name: string;
  };
}
