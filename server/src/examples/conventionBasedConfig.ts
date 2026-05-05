import * as path from 'path';

/* -------------------------------------------------------------------------- */
/* CONVENTION-BASED CONFIGURATION EXAMPLE
/* -------------------------------------------------------------------------- */

interface EntityConvention {
    name: string;
    pluralName: string;
    dataPath: string;
    routePath: string;
    controllerPath: string;
}

class ConventionBasedConfig {
    private basePath: string;

    constructor() {
        this.basePath = path.join(__dirname, '../..');
    }

    // Convention: Entity name -> all related paths
    public generateEntityConfig(entityName: string): EntityConvention {
        const pluralName = this.pluralize(entityName);
        
        return {
            name: entityName,
            pluralName: pluralName,
            dataPath: path.join(this.basePath, `data/${entityName.toLowerCase()}/${pluralName.toLowerCase()}.json`),
            routePath: `/api/${pluralName.toLowerCase()}`,
            controllerPath: path.join(this.basePath, `src/controllers/${entityName.toLowerCase()}/${entityName}Controller.ts`)
        };
    }

    // Convention: Auto-generate CRUD operations
    public generateCRUDRoutes(entityName: string): string[] {
        const pluralName = this.pluralize(entityName);
        const lowerName = entityName.toLowerCase();
        const lowerPlural = pluralName.toLowerCase();

        return [
            `GET    ${lowerPlural}     -> getAll${pluralName}`,
            `GET    ${lowerPlural}/:id -> get${entityName}ById`,
            `POST   ${lowerPlural}     -> create${entityName}`,
            `PUT    ${lowerPlural}/:id -> update${entityName}`,
            `DELETE ${lowerPlural}/:id -> delete${entityName}`
        ];
    }

    // Convention: Auto-generate controller template
    public generateControllerTemplate(entityName: string): string {
        const pluralName = this.pluralize(entityName);
        const lowerName = entityName.toLowerCase();
        const lowerPlural = pluralName.toLowerCase();

        return `
import { Request, Response } from 'express';
import { ${entityName}Service } from '../../services/${lowerName}/${entityName}Service';

export class ${entityName}Controller {
    private ${lowerName}Service: ${entityName}Service;

    constructor() {
        this.${lowerName}Service = new ${entityName}Service();
    }

    // GET /api/${lowerPlural}
    public async getAll${pluralName}(req: Request, res: Response) {
        try {
            const ${lowerPlural} = await this.${lowerName}Service.getAll${pluralName}();
            res.json(${lowerPlural});
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch ${pluralName}' });
        }
    }

    // GET /api/${lowerPlural}/:id
    public async get${entityName}ById(req: Request, res: Response) {
        try {
            const ${lowerName} = await this.${lowerName}Service.get${entityName}ById(req.params.id);
            res.json(${lowerName});
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch ${entityName}' });
        }
    }

    // POST /api/${lowerPlural}
    public async create${entityName}(req: Request, res: Response) {
        try {
            const ${lowerName} = await this.${lowerName}Service.create${entityName}(req.body);
            res.status(201).json(${lowerName});
        } catch (error) {
            res.status(500).json({ error: 'Failed to create ${entityName}' });
        }
    }

    // PUT /api/${lowerPlural}/:id
    public async update${entityName}(req: Request, res: Response) {
        try {
            const ${lowerName} = await this.${lowerName}Service.update${entityName}(req.params.id, req.body);
            res.json(${lowerName});
        } catch (error) {
            res.status(500).json({ error: 'Failed to update ${entityName}' });
        }
    }

    // DELETE /api/${lowerPlural}/:id
    public async delete${entityName}(req: Request, res: Response) {
        try {
            await this.${lowerName}Service.delete${entityName}(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete ${entityName}' });
        }
    }
}`;
    }

    // Convention: Auto-generate service template
    public generateServiceTemplate(entityName: string): string {
        const pluralName = this.pluralize(entityName);
        const lowerName = entityName.toLowerCase();
        const lowerPlural = pluralName.toLowerCase();

        return `
import * as fs from 'fs';
import * as path from 'path';
import { config } from '../../config';

export class ${entityName}Service {
    private dataPath: string;

    constructor() {
        this.dataPath = config.storage.${lowerName}DataPath;
        this.ensureDataFile();
    }

    private ensureDataFile(): void {
        if (!fs.existsSync(this.dataPath)) {
            fs.writeFileSync(this.dataPath, JSON.stringify([], null, 2));
        }
    }

    public async getAll${pluralName}(): Promise<any[]> {
        const data = fs.readFileSync(this.dataPath, 'utf8');
        return JSON.parse(data);
    }

    public async get${entityName}ById(id: string): Promise<any> {
        const ${lowerPlural} = await this.getAll${pluralName}();
        return ${lowerPlural}.find(item => item.id === id);
    }

    public async create${entityName}(${lowerName}: any): Promise<any> {
        const ${lowerPlural} = await this.getAll${pluralName}();
        const new${entityName} = { ...${lowerName}, id: this.generateId() };
        ${lowerPlural}.push(new${entityName});
        fs.writeFileSync(this.dataPath, JSON.stringify(${lowerPlural}, null, 2));
        return new${entityName};
    }

    public async update${entityName}(id: string, updates: any): Promise<any> {
        const ${lowerPlural} = await this.getAll${pluralName}();
        const index = ${lowerPlural}.findIndex(item => item.id === id);
        if (index !== -1) {
            ${lowerPlural}[index] = { ...${lowerPlural}[index], ...updates };
            fs.writeFileSync(this.dataPath, JSON.stringify(${lowerPlural}, null, 2));
            return ${lowerPlural}[index];
        }
        throw new Error('${entityName} not found');
    }

    public async delete${entityName}(id: string): Promise<void> {
        const ${lowerPlural} = await this.getAll${pluralName}();
        const filtered${pluralName} = ${lowerPlural}.filter(item => item.id !== id);
        fs.writeFileSync(this.dataPath, JSON.stringify(filtered${pluralName}, null, 2));
    }

    private generateId(): string {
        return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    }
}`;
    }

    // Simple pluralization (you can use a library like 'pluralize' for better results)
    private pluralize(word: string): string {
        if (word.endsWith('y')) {
            return word.slice(0, -1) + 'ies';
        }
        if (word.endsWith('s') || word.endsWith('sh') || word.endsWith('ch') || word.endsWith('x') || word.endsWith('z')) {
            return word + 'es';
        }
        return word + 's';
    }
}

/* -------------------------------------------------------------------------- */
/* USAGE EXAMPLE
/* -------------------------------------------------------------------------- */

// Example: Add a new feature called "Project"
const configGenerator = new ConventionBasedConfig();

// 1. Generate all configurations for "Project"
const projectConfig = configGenerator.generateEntityConfig('Project');
console.log('Project config:', projectConfig);

// 2. Generate CRUD routes automatically
const projectRoutes = configGenerator.generateCRUDRoutes('Project');
console.log('Project routes:', projectRoutes);

// 3. Generate controller template
const projectController = configGenerator.generateControllerTemplate('Project');
console.log('Project controller template generated');

// 4. Generate service template
const projectService = configGenerator.generateServiceTemplate('Project');
console.log('Project service template generated');

/* -------------------------------------------------------------------------- */
/* AUTOMATION SCRIPT EXAMPLE
/* -------------------------------------------------------------------------- */

// Script to auto-generate everything for a new entity
function createNewEntity(entityName: string): void {
    const generator = new ConventionBasedConfig();
    
    const config = generator.generateEntityConfig(entityName);
    const routes = generator.generateCRUDRoutes(entityName);
    const controller = generator.generateControllerTemplate(entityName);
    const service = generator.generateServiceTemplate(entityName);
    
    console.log(`=== Auto-generated for ${entityName} ===`);
    console.log('Config:', config);
    console.log('Routes:', routes);
    console.log('Controller and Service templates ready!');
    
    // In real implementation, you would:
    // - Create the directories
    // - Write the files
    // - Update routing configuration
    // - Update storage config
}

// Example usage:
// createNewEntity('Project');
// createNewEntity('Task');
// createNewEntity('Category');

export { ConventionBasedConfig, EntityConvention };
