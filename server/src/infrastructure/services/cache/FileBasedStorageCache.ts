import fs from "fs";
import { CacheConfigInterface, CacheServiceInterface } from "../../../domain/services/Cache";

/* -------------------------------------------------------------------------- */

interface CacheItem<T> {
    value: T;
}

/* -------------------------------------------------------------------------- */

export class FileBasedStorageCache<T> implements CacheServiceInterface<T> {
    private _cache: Map<string, CacheItem<T>> = new Map();
    private _savePath: string;
    private _config: CacheConfigInterface;

    constructor(savePath: string, config: CacheConfigInterface) {
        this._savePath = savePath;
        this._config = config;
        this.initialize();
    }

    public save(): Promise<void> {
        throw new Error("Method not implemented.");
    }

    public load(): Promise<void> {
        throw new Error("Method not implemented.");
    }

    private initialize() {
        this.loadDataFromFile();
    }

    private async loadDataFromFile(): Promise<void> {
        try {
            const data = fs.readFileSync(this._savePath, 'utf-8');
            const parsedData = JSON.parse(data);

            for(const item of parsedData) {
                this._cache.set(item.id, {
                    value: item as T
                });
            }
        } catch (error) {
            console.error('Failed to load cache from file:', error);
        }
    }

    private async saveDataToFile(): Promise<void> {
        try {
            const data = JSON.stringify(Array.from(this._cache.values()));
            fs.writeFileSync(this._savePath, data, 'utf-8');
        } catch (error) {
            console.error('Failed to save cache to file:', error);
        }
    }

    private async startAutoSave(): Promise<void> {
        setInterval(() => {
            this.saveDataToFile();
        }, this._config.renewInterval);
    }

    public async get(key: string): Promise<T | undefined> {
        const item = this._cache.get(key);
        return item?.value;
    }

    public async set(key: string, value: T): Promise<void> {
        this._cache.set(key, { value });
    }

    public async delete(key: string): Promise<void> {
        this._cache.delete(key);
    }

    public async getAllKeys(): Promise<Map<string, T>> {
        const result = new Map<string, T>();
        for (const [key, item] of this._cache) {
            result.set(key, item.value);
        }
        return result;
    }

    public async clear(): Promise<void> {
        this._cache.clear();
    }
}
