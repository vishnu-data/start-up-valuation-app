import {
  ApiResponse,
  Scenario,
  CreateScenarioRequest,
  UpdateScenarioRequest,
  CalculateRequest,
  CalculationResult,
  ExitSimulationRequest,
  ExitScenario,
} from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data: ApiResponse<T> = await response.json();

    if (!response.ok) {
      throw new ApiError(
        data.error || `HTTP error! status: ${response.status}`,
        response.status,
        data
      );
    }

    if (!data.success) {
      throw new ApiError(data.error || 'API request failed', response.status, data);
    }

    return data.data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Network or other errors
    throw new ApiError(
      error instanceof Error ? error.message : 'Unknown error occurred',
      0
    );
  }
}

export const scenarioApi = {
  // Get all scenarios
  async getAll(): Promise<Scenario[]> {
    return fetchApi<Scenario[]>('/scenarios');
  },

  // Get scenario by ID
  async getById(id: string): Promise<Scenario> {
    return fetchApi<Scenario>(`/scenarios/${id}`);
  },

  // Create new scenario
  async create(request: CreateScenarioRequest): Promise<Scenario> {
    return fetchApi<Scenario>('/scenarios', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  },

  // Update scenario
  async update(id: string, request: UpdateScenarioRequest): Promise<Scenario> {
    return fetchApi<Scenario>(`/scenarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(request),
    });
  },

  // Delete scenario
  async delete(id: string): Promise<void> {
    return fetchApi<void>(`/scenarios/${id}`, {
      method: 'DELETE',
    });
  },

  // Search scenarios
  async search(query: string): Promise<Scenario[]> {
    const params = new URLSearchParams({ q: query });
    return fetchApi<Scenario[]>(`/scenarios/search?${params}`);
  },
};

export const calculationApi = {
  // Calculate cap table
  async calculate(request: CalculateRequest): Promise<CalculationResult> {
    return fetchApi<CalculationResult>('/calculate', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  },

  // Calculate exit returns
  async exitSimulation(request: ExitSimulationRequest): Promise<ExitScenario> {
    return fetchApi<ExitScenario>('/exit-simulation', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  },
};

export const statsApi = {
  // Get system stats
  async getStats(): Promise<{
    totalScenarios: number;
    totalFounders: number;
    totalRounds: number;
  }> {
    return fetchApi('/stats');
  },
};

// Health check
export const healthCheck = async (): Promise<{
  status: string;
  timestamp: string;
  uptime: number;
}> => {
  return fetchApi('/health');
};

// Export ApiError for error handling
export { ApiError };