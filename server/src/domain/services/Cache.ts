export interface CacheServiceInterface<T> {
    get(key: string): Promise<T | undefined>;

    set(key: string, value: T): Promise<void>;

    delete(key: string): Promise<void>;

    save(): Promise<void>;

    load(): Promise<void>;

    getAllKeys(): Promise<Map<string, T>>;

    clear(): Promise<void>;
}

export interface CacheConfigInterface {
    renewInterval : number;
    maxMemorySize : number;
    ttl           : number;
    enableAutoSave: boolean;
}
