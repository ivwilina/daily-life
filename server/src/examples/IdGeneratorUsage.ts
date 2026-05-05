/* -------------------------------------------------------------------------- */
/* ID Generator Usage Examples */
/* -------------------------------------------------------------------------- */

import { IdGeneratorInterface } from '../domain/services/IdGenerator';

// Example 1: Simple Function Implementation
export const generateId = async (dataType: string): Promise<string> => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 9);
    return `${dataType}_${timestamp}_${random}`;
};

// Example 2: Object Implementation (implements interface)
export const IdGeneratorUtility: IdGeneratorInterface = {
    generateId: async (dataType: string): Promise<string> => {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substr(2, 9);
        return `${dataType}_${timestamp}_${random}`;
    }
};

// Example 3: Class Implementation (if you need state/configuration)
export class IdGeneratorService implements IdGeneratorInterface {
    private prefix: string;
    
    constructor(prefix: string = '') {
        this.prefix = prefix;
    }
    
    generateId = async (dataType: string): Promise<string> => {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substr(2, 9);
        return `${this.prefix}${dataType}_${timestamp}_${random}`;
    };
}

/* -------------------------------------------------------------------------- */
/* Usage in Application Layer */
/* -------------------------------------------------------------------------- */

export class UserService {
    constructor(
        private idGenerator: IdGeneratorInterface
    ) {}
    
    async createUser(name: string, username: string): Promise<{ id: string; name: string }> {
        const userId = await this.idGenerator.generateId('user');
        
        return {
            id: userId,
            name: name
        };
    }
}

/* -------------------------------------------------------------------------- */
/* Usage Examples */
/* -------------------------------------------------------------------------- */

// Example A: Using simple function
export async function exampleWithFunction() {
    const userId = await generateId('user');
    const foodId = await generateId('food');
    
    console.log('User ID:', userId); // user_1704321234567_abc123def
    console.log('Food ID:', foodId); // food_1704321234568_xyz789uvw
}

// Example B: Using object implementation
export async function exampleWithObject() {
    const userService = new UserService(IdGeneratorUtility);
    const user = await userService.createUser('John Doe', 'john@example.com');
    
    console.log('Created user:', user);
}

// Example C: Using class with configuration
export async function exampleWithClass() {
    const prodIdGenerator = new IdGeneratorService('prod_');
    const testIdGenerator = new IdGeneratorService('test_');
    
    const prodUserId = await prodIdGenerator.generateId('user');
    const testUserId = await testIdGenerator.generateId('user');
    
    console.log('Production User ID:', prodUserId); // prod_user_1704321234567_abc123def
    console.log('Test User ID:', testUserId);       // test_user_1704321234568_xyz789uvw
}

// Example D: Dependency injection in use cases
export class CreateUserUseCase {
    constructor(
        private idGenerator: IdGeneratorInterface,
        private userRepository: any // Would be UserRepo interface
    ) {}
    
    async execute(userData: { name: string; username: string }) {
        const userId = await this.idGenerator.generateId('user');
        
        const user = {
            id: userId,
            name: userData.name,
            username: userData.username,
            createdAt: new Date()
        };
        
        return await this.userRepository.create(user);
    }
}

/* -------------------------------------------------------------------------- */
/* Testing Examples */
/* -------------------------------------------------------------------------- */

// Mock implementation for testing
export const MockIdGenerator: IdGeneratorInterface = {
    generateId: async (dataType: string): Promise<string> => {
        return `mock_${dataType}_12345`;
    }
};

export async function exampleWithTesting() {
    const useCase = new CreateUserUseCase(MockIdGenerator, {} as any);
    const result = await useCase.execute({ name: 'Test User', username: 'test' });
    
    console.log('Test result:', result); // Uses predictable mock ID
}
