import { Cache } from "./pokecache.js";
import { expect, test } from "vitest";

const testURL1 = "https://pokeapi.co/api/v2/location-area/1/";
const testURL2 = "https://pokeapi.co/api/v2/location-area/2/";
const testData1 = "canalavae-city-area";
const testData2 = "eterna-city-area";

test('adds one entry to the PokeCache', () => {
    const cache = new Cache(1000);
    cache.add(testURL1, testData1);
    expect(cache.get(testURL1)).toBe(testData1);
})

test('adds multiple entries to the PokeCache', () => {
    const cache = new Cache(1000);
    cache.add(testURL1, testData1);
    cache.add(testURL2, testData2);
    expect(cache.get(testURL1)).toBe(testData1);
    expect(cache.get(testURL2)).toBe(testData2);
})

test('retrieves a missing key from the PokeCache', () => {
    const cache = new Cache(1000);
    cache.add(testURL1, testData1);
    expect(cache.get(testURL2)).toBe(undefined);
})

test('replaces an existing value from the PokeCache', () => {
    const cache = new Cache(1000);
    cache.add(testURL1, testData1);
    cache.add(testURL1, testData2);
    expect(cache.get(testURL1)).toBe(testData2);
})

test('removes old entries from the PokeCache', async () => {
    const cache = new Cache(500);
    cache.add(testURL1, testData1);
    try {
        await expect.poll(() => cache.get(testURL1)).toBe(undefined);
    } finally {
        cache.stopReapLoop();
    }
})
