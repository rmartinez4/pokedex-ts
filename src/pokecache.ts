export class Cache {
    #cache = new Map<string, CacheEntry<unknown>>();
    #interval: number;  // time in milliseconds
    #reapIntervalID: NodeJS.Timeout | undefined;

    constructor(interval: number) {
        this.#interval = interval;
        this.#reapIntervalID = setInterval(this.#reap.bind(this), this.#interval);
    }

    add<T>(key: string, value: T) {
        this.#cache.set(key, { createdAt: 0, val: value });
    }

    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val as T;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalID);
        this.#reapIntervalID = undefined;
    }

    #reap() {
        for (const [key, value] of this.#cache.entries()) {
            value.createdAt += this.#interval;
            if (value.createdAt >= this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
}

export type CacheEntry<T> = {
    createdAt: number,
    val: T
}
