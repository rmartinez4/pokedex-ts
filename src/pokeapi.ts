import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(interval: number) {
    this.#cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? PokeAPI.baseURL + "/location-area/";
    return (await makeRequest(url, this.#cache)) as ShallowLocations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = PokeAPI.baseURL + "/location-area/" + locationName;
    return (await makeRequest(url, this.#cache)) as Location;
  }

  closeCache() {
    this.#cache.stopReapLoop();
  }
}

async function makeRequest(url: string, cache: Cache) {
  const options = { method: "GET" };

  // check if value is in cache
  const valueInCache = cache.get(url);
  if (valueInCache !== undefined) {
    console.log("Cache hit!!");
    return valueInCache;
  }
  console.log("Cache miss...");

  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      `PokeAPI error (Status code ${response.status}): ${response.statusText}`,
    );
  }
  console.log("Network request successful!!");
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
