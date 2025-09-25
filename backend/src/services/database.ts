import { v4 as uuidv4 } from 'uuid';
import {
  Scenario,
  Founder,
  CreateScenarioRequest,
  UpdateScenarioRequest,
} from '../types';

class InMemoryDatabase {
  private scenarios: Map<string, Scenario> = new Map();

  constructor() {
    // Initialize with some sample data for development
    this.initializeSampleData();
  }

  // Scenario CRUD operations
  async createScenario(request: CreateScenarioRequest): Promise<Scenario> {
    const id = uuidv4();
    const now = new Date().toISOString();
    
    const founders: Founder[] = request.founders.map(f => ({
      id: uuidv4(),
      name: f.name,
      initialEquity: f.initialEquity,
      currentShares: 0, // Will be calculated
      currentEquity: f.initialEquity,
    }));

    const scenario: Scenario = {
      id,
      name: request.name,
      description: request.description || '',
      founders,
      fundingRounds: [],
      capTable: [],
      exitScenarios: [],
      createdAt: now,
      updatedAt: now,
    };

    if (request.initialESOP) {
      scenario.initialESOP = {
        ...request.initialESOP,
        allocatedShares: 0,
        availableShares: 0,
      };
    }

    this.scenarios.set(id, scenario);
    return scenario;
  }

  async getScenario(id: string): Promise<Scenario | null> {
    return this.scenarios.get(id) || null;
  }

  async getAllScenarios(): Promise<Scenario[]> {
    return Array.from(this.scenarios.values());
  }

  async updateScenario(id: string, request: UpdateScenarioRequest): Promise<Scenario | null> {
    const scenario = this.scenarios.get(id);
    if (!scenario) {
      return null;
    }

    const updatedScenario: Scenario = {
      ...scenario,
      name: request.name || scenario.name,
      description: request.description || scenario.description,
      updatedAt: new Date().toISOString(),
    };

    // Update founders if provided
    if (request.founders) {
      updatedScenario.founders = request.founders.map(f => ({
        id: scenario.founders.find(existing => existing.name === f.name)?.id || uuidv4(),
        name: f.name,
        initialEquity: f.initialEquity,
        currentShares: 0,
        currentEquity: f.initialEquity,
      }));
    }

    // Update ESOP if provided
    if (request.initialESOP) {
      updatedScenario.initialESOP = {
        ...request.initialESOP,
        allocatedShares: 0,
        availableShares: 0,
      };
    }

    // Update funding rounds if provided
    if (request.fundingRounds) {
      updatedScenario.fundingRounds = request.fundingRounds;
    }

    this.scenarios.set(id, updatedScenario);
    return updatedScenario;
  }

  async deleteScenario(id: string): Promise<boolean> {
    return this.scenarios.delete(id);
  }

  // Utility methods
  async searchScenarios(query: string): Promise<Scenario[]> {
    const allScenarios = Array.from(this.scenarios.values());
    const lowercaseQuery = query.toLowerCase();
    
    return allScenarios.filter(scenario =>
      scenario.name.toLowerCase().includes(lowercaseQuery) ||
      (scenario.description && scenario.description.toLowerCase().includes(lowercaseQuery)) ||
      scenario.founders.some(founder => founder.name.toLowerCase().includes(lowercaseQuery))
    );
  }

  async getScenariosByFounder(founderName: string): Promise<Scenario[]> {
    const allScenarios = Array.from(this.scenarios.values());
    const lowercaseFounderName = founderName.toLowerCase();
    
    return allScenarios.filter(scenario =>
      scenario.founders.some(founder => 
        founder.name.toLowerCase().includes(lowercaseFounderName)
      )
    );
  }

  // Initialize sample data for development/testing
  private initializeSampleData(): void {
    const sampleScenario: Scenario = {
      id: 'sample-1',
      name: 'TechStartup Inc',
      description: 'A sample SaaS startup with 2 founders',
      founders: [
        {
          id: 'founder-1',
          name: 'Alice Johnson',
          initialEquity: 60,
          currentShares: 6_000_000,
          currentEquity: 60,
        },
        {
          id: 'founder-2',
          name: 'Bob Smith',
          initialEquity: 30,
          currentShares: 3_000_000,
          currentEquity: 30,
        }
      ],
      initialESOP: {
        poolSize: 10,
        isPreMoney: true,
        allocatedShares: 0,
        availableShares: 1_000_000,
      },
      fundingRounds: [],
      capTable: [],
      exitScenarios: [],
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    };

    this.scenarios.set('sample-1', sampleScenario);
  }

  // Development helper to reset database
  async reset(): Promise<void> {
    this.scenarios.clear();
    this.initializeSampleData();
  }

  // Get database stats
  async getStats(): Promise<{
    totalScenarios: number;
    totalFounders: number;
    totalRounds: number;
  }> {
    const scenarios = Array.from(this.scenarios.values());
    
    return {
      totalScenarios: scenarios.length,
      totalFounders: scenarios.reduce((sum, s) => sum + s.founders.length, 0),
      totalRounds: scenarios.reduce((sum, s) => sum + s.fundingRounds.length, 0),
    };
  }
}

// Export singleton instance
export const database = new InMemoryDatabase();
export default database;