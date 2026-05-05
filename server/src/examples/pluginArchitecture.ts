import * as express from 'express';
import * as path from 'path';

/* -------------------------------------------------------------------------- */
/* PLUGIN ARCHITECTURE EXAMPLE
/* -------------------------------------------------------------------------- */

interface EntityPlugin {
    name: string;
    version: string;
    entity: any;
    routes: RouteConfig[];
    middleware?: express.RequestHandler[];
    dataConfig: DataConfig;
}

interface RouteConfig {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    handler: express.RequestHandler;
    middleware?: express.RequestHandler[];
}

interface DataConfig {
    dataPath: string;
    schema?: any;
    migrations?: string[];
}

class PluginManager {
    private plugins: Map<string, EntityPlugin> = new Map();
    private app: express.Application;
    private router: express.Router;

    constructor(app: express.Application) {
        this.app = app;
        this.router = express.Router();
    }

    // Register a new plugin (feature)
    public register(plugin: EntityPlugin): void {
        console.log(`Registering plugin: ${plugin.name} v${plugin.version}`);
        
        // Store plugin
        this.plugins.set(plugin.name, plugin);
        
        // Auto-register routes
        this.registerRoutes(plugin);
        
        // Auto-create data directory
        this.ensureDataDirectory(plugin);
        
        // Auto-run migrations if any
        this.runMigrations(plugin);
        
        console.log(`Plugin ${plugin.name} registered successfully`);
    }

    // Auto-register all plugin routes
    private registerRoutes(plugin: EntityPlugin): void {
        const basePath = `/api/${plugin.name.toLowerCase()}`;
        
        plugin.routes.forEach(route => {
            const fullPath = basePath + route.path;
            const middleware = [...(plugin.middleware || []), ...(route.middleware || [])];
            
            // Register route with Express
            this.app[route.method.toLowerCase() as keyof express.Application](
                fullPath, 
                ...middleware, 
                route.handler
            );
            
            console.log(`  ${route.method} ${fullPath} -> ${plugin.name}`);
        });
    }

    // Auto-create data directories
    private ensureDataDirectory(plugin: EntityPlugin): void {
        const fs = require('fs');
        const dir = path.dirname(plugin.dataConfig.dataPath);
        
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
            console.log(`  Created data directory: ${dir}`);
        }
        
        // Create initial data file if it doesn't exist
        if (!fs.existsSync(plugin.dataConfig.dataPath)) {
            fs.writeFileSync(plugin.dataConfig.dataPath, JSON.stringify([], null, 2));
            console.log(`  Created data file: ${plugin.dataConfig.dataPath}`);
        }
    }

    // Auto-run database migrations
    private runMigrations(plugin: EntityPlugin): void {
        if (plugin.dataConfig.migrations) {
            console.log(`  Running ${plugin.dataConfig.migrations.length} migrations for ${plugin.name}`);
            // Implement migration logic here
        }
    }

    // Get all registered plugins
    public getPlugins(): EntityPlugin[] {
        return Array.from(this.plugins.values());
    }

    // Get specific plugin
    public getPlugin(name: string): EntityPlugin | undefined {
        return this.plugins.get(name);
    }

    // Unregister plugin
    public unregister(name: string): boolean {
        const plugin = this.plugins.get(name);
        if (plugin) {
            this.plugins.delete(name);
            console.log(`Plugin ${name} unregistered`);
            return true;
        }
        return false;
    }
}

/* -------------------------------------------------------------------------- */
/* PLUGIN FACTORY - EASY PLUGIN CREATION
/* -------------------------------------------------------------------------- */

class EntityPluginFactory {
    static createPlugin(config: {
        name: string;
        entity: any;
        basePath?: string;
        customRoutes?: RouteConfig[];
        middleware?: express.RequestHandler[];
    }): EntityPlugin {
        const name = config.name;
        const basePath = config.basePath || `/api/${name.toLowerCase()}`;
        
        // Auto-generate standard CRUD routes
        const defaultRoutes: RouteConfig[] = [
            {
                method: 'GET',
                path: '/',
                handler: this.createGetAllHandler(name)
            },
            {
                method: 'GET',
                path: '/:id',
                handler: this.createGetByIdHandler(name)
            },
            {
                method: 'POST',
                path: '/',
                handler: this.createCreateHandler(name)
            },
            {
                method: 'PUT',
                path: '/:id',
                handler: this.createUpdateHandler(name)
            },
            {
                method: 'DELETE',
                path: '/:id',
                handler: this.createDeleteHandler(name)
            }
        ];

        return {
            name: name,
            version: '1.0.0',
            entity: config.entity,
            routes: [...defaultRoutes, ...(config.customRoutes || [])],
            middleware: config.middleware,
            dataConfig: {
                dataPath: path.join(__dirname, `../../data/${name.toLowerCase()}/${name.toLowerCase()}s.json`)
            }
        };
    }

    // Auto-generate CRUD handlers
    private static createGetAllHandler(entityName: string): express.RequestHandler {
        return async (req, res) => {
            try {
                const fs = require('fs');
                const dataPath = path.join(__dirname, `../../data/${entityName.toLowerCase()}/${entityName.toLowerCase()}s.json`);
                const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
                res.json(data);
            } catch (error) {
                res.status(500).json({ error: `Failed to fetch ${entityName}` });
            }
        };
    }

    private static createGetByIdHandler(entityName: string): express.RequestHandler {
        return async (req, res) => {
            try {
                const fs = require('fs');
                const dataPath = path.join(__dirname, `../../data/${entityName.toLowerCase()}/${entityName.toLowerCase()}s.json`);
                const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
                const item = data.find((item: any) => item.id === req.params.id);
                if (item) {
                    res.json(item);
                } else {
                    res.status(404).json({ error: `${entityName} not found` });
                }
            } catch (error) {
                res.status(500).json({ error: `Failed to fetch ${entityName}` });
            }
        };
    }

    private static createCreateHandler(entityName: string): express.RequestHandler {
        return async (req, res) => {
            try {
                const fs = require('fs');
                const dataPath = path.join(__dirname, `../../data/${entityName.toLowerCase()}/${entityName.toLowerCase()}s.json`);
                const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
                const newItem = { ...req.body, id: Date.now().toString() };
                data.push(newItem);
                fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
                res.status(201).json(newItem);
            } catch (error) {
                res.status(500).json({ error: `Failed to create ${entityName}` });
            }
        };
    }

    private static createUpdateHandler(entityName: string): express.RequestHandler {
        return async (req, res) => {
            try {
                const fs = require('fs');
                const dataPath = path.join(__dirname, `../../data/${entityName.toLowerCase()}/${entityName.toLowerCase()}s.json`);
                const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
                const index = data.findIndex((item: any) => item.id === req.params.id);
                if (index !== -1) {
                    data[index] = { ...data[index], ...req.body };
                    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
                    res.json(data[index]);
                } else {
                    res.status(404).json({ error: `${entityName} not found` });
                }
            } catch (error) {
                res.status(500).json({ error: `Failed to update ${entityName}` });
            }
        };
    }

    private static createDeleteHandler(entityName: string): express.RequestHandler {
        return async (req, res) => {
            try {
                const fs = require('fs');
                const dataPath = path.join(__dirname, `../../data/${entityName.toLowerCase()}/${entityName.toLowerCase()}s.json`);
                const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
                const filteredData = data.filter((item: any) => item.id !== req.params.id);
                fs.writeFileSync(dataPath, JSON.stringify(filteredData, null, 2));
                res.status(204).send();
            } catch (error) {
                res.status(500).json({ error: `Failed to delete ${entityName}` });
            }
        };
    }
}

/* -------------------------------------------------------------------------- */
/* USAGE EXAMPLE
/* -------------------------------------------------------------------------- */

// Example: Create and register a new feature called "Project"
function setupProjectPlugin(pluginManager: PluginManager): void {
    // Define custom routes beyond standard CRUD
    const customRoutes: RouteConfig[] = [
        {
            method: 'GET',
            path: '/:id/tasks',
            handler: async (req, res) => {
                // Custom logic: get tasks for a specific project
                res.json({ message: `Tasks for project ${req.params.id}` });
            }
        },
        {
            method: 'POST',
            path: '/:id/assign',
            handler: async (req, res) => {
                // Custom logic: assign project to user
                res.json({ message: `Project ${req.params.id} assigned` });
            }
        }
    ];

    // Create plugin using factory
    const projectPlugin = EntityPluginFactory.createPlugin({
        name: 'Project',
        entity: null, // Your Project entity class
        customRoutes: customRoutes,
        middleware: [
            // Example: authentication middleware
            (req, res, next) => {
                console.log('Project middleware executed');
                next();
            }
        ]
    });

    // Register plugin
    pluginManager.register(projectPlugin);
}

/* -------------------------------------------------------------------------- */
/* AUTO-REGISTRATION SYSTEM
/* -------------------------------------------------------------------------- */

// Auto-discover and register all plugins from a directory
class AutoPluginLoader {
    private pluginManager: PluginManager;
    private pluginsPath: string;

    constructor(pluginManager: PluginManager) {
        this.pluginManager = pluginManager;
        this.pluginsPath = path.join(__dirname, '../plugins');
    }

    public async loadAllPlugins(): Promise<void> {
        const fs = require('fs');
        
        if (!fs.existsSync(this.pluginsPath)) {
            console.log('Plugins directory not found, creating it...');
            fs.mkdirSync(this.pluginsPath, { recursive: true });
            return;
        }

        const pluginFiles = fs.readdirSync(this.pluginsPath)
            .filter(file => file.endsWith('.js') || file.endsWith('.ts'));

        for (const file of pluginFiles) {
            try {
                const pluginPath = path.join(this.pluginsPath, file);
                const pluginModule = require(pluginPath);
                
                if (pluginModule.default && typeof pluginModule.default === 'function') {
                    const plugin = pluginModule.default();
                    this.pluginManager.register(plugin);
                    console.log(`Auto-loaded plugin: ${file}`);
                }
            } catch (error) {
                console.error(`Failed to load plugin ${file}:`, error);
            }
        }
    }
}

export { PluginManager, EntityPluginFactory, AutoPluginLoader, EntityPlugin, RouteConfig, DataConfig };
