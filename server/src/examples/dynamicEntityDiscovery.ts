import * as fs from 'fs';
import * as path from 'path';

/* -------------------------------------------------------------------------- */
/* DYNAMIC ENTITY DISCOVERY EXAMPLE
/* -------------------------------------------------------------------------- */

interface EntityMetadata {
    name: string;
    className: string;
    dataPath: string;
    modulePath: string;
    hasSpaceId: boolean;
}

class DynamicEntityDiscovery {
    private entitiesPath: string;
    private dataBasePath: string;

    constructor() {
        this.entitiesPath = path.join(__dirname, '../domain/entities');
        this.dataBasePath = path.join(__dirname, '../../data');
    }

    // Auto-discover all entities from the entities folder
    public discoverEntities(): EntityMetadata[] {
        const entityFiles = fs.readdirSync(this.entitiesPath)
            .filter(file => file.endsWith('.ts') && !file.includes('index') && !file.includes('test'));

        return entityFiles.map(file => this.createEntityMetadata(file));
    }

    // Create metadata for each entity
    private createEntityMetadata(fileName: string): EntityMetadata {
        const entityName = fileName.replace('.ts', '');
        const className = this.toPascalCase(entityName);

        return {
            name: entityName,
            className: className,
            dataPath: path.join(this.dataBasePath, entityName.toLowerCase(), `${entityName.toLowerCase()}s.json`),
            modulePath: path.join(this.entitiesPath, fileName),
            hasSpaceId: this.checkIfEntityHasSpaceId(fileName)
        };
    }

    // Check if entity uses spaceId by reading the file
    private checkIfEntityHasSpaceId(fileName: string): boolean {
        try {
            const filePath = path.join(this.entitiesPath, fileName);
            const content = fs.readFileSync(filePath, 'utf8');
            return content.includes('spaceId') || content.includes('Space');
        } catch {
            return false;
        }
    }

    // Auto-generate storage configuration
    public generateStorageConfig(): Record<string, string> {
        const entities = this.discoverEntities();
        const config: Record<string, string> = {};

        entities.forEach(entity => {
            config[`${entity.name}DataPath`] = entity.dataPath;
        });

        return config;
    }

    // Auto-generate entity registry
    public generateEntityRegistry(): Record<string, any> {
        const entities = this.discoverEntities();
        const registry: Record<string, any> = {};

        entities.forEach(entity => {
            try {
                // Dynamic import (in real implementation)
                registry[entity.name] = {
                    metadata: entity,
                    // module: require(entity.modulePath) // Uncomment in real implementation
                };
            } catch (error) {
                console.warn(`Failed to load entity ${entity.name}:`, error);
            }
        });

        return registry;
    }

    // Helper: Convert string to PascalCase
    private toPascalCase(str: string): string {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Auto-create data directories for new entities
    public ensureDataDirectories(): void {
        const entities = this.discoverEntities();

        entities.forEach(entity => {
            const dir = path.dirname(entity.dataPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
                console.log(`Created directory: ${dir}`);
            }
        });
    }
}

/* -------------------------------------------------------------------------- */
/* USAGE EXAMPLE
/* -------------------------------------------------------------------------- */

// Example usage:
const discovery = new DynamicEntityDiscovery();

// 1. Discover all entities automatically
const entities = discovery.discoverEntities();
console.log('Discovered entities:', entities);

// 2. Generate storage config automatically
const storageConfig = discovery.generateStorageConfig();
console.log('Auto-generated storage config:', storageConfig);

// 3. Ensure data directories exist
discovery.ensureDataDirectories();

// 4. Generate entity registry
const entityRegistry = discovery.generateEntityRegistry();
console.log('Entity registry:', entityRegistry);

/* -------------------------------------------------------------------------- */
/* RESULT COMPARISON
/* -------------------------------------------------------------------------- */

// BEFORE (Manual configuration):
const manualConfig = {
    userDataPath: path.join(__dirname, "../../data/user/users.json"),
    spaceDataPath: path.join(__dirname, "../../data/space/spaces.json"),
    foodDataPath: path.join(__dirname, "../../data/food/foods.json"),
    todoDataPath: path.join(__dirname, "../../data/todo/todos.json"),
    exerciseDataPath: path.join(__dirname, "../../data/exercise/exercises.json"),
    // Need to add manually for each new feature!
};

// AFTER (Automatic configuration):
const autoConfig = discovery.generateStorageConfig();
// When you add new entity file (e.g., "Project.ts"), it's automatically included!

export type { DynamicEntityDiscovery, EntityMetadata };
