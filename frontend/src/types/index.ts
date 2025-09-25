// Types shared between frontend and backend
export interface Founder {
  id: string;
  name: string;
  initialEquity: number;
  currentShares: number;
  currentEquity: number;
}

export interface ESOP {
  poolSize: number;
  isPreMoney: boolean;
  allocatedShares: number;
  availableShares: number;
}

export interface InvestorStake {
  investorName: string;
  shares: number;
  equity: number;
  roundId: string;
}

export interface SAFETerms {
  valuationCap?: number;
  discount?: number;
  mfn?: boolean;
}

export interface FundingRound {
  id: string;
  name: string;
  roundType: 'SAFE' | 'PRICED';
  capitalRaised: number;
  valuation?: number;
  isPreMoney: boolean;
  safeTerms?: SAFETerms;
  esopAdjustment?: {
    newPoolSize: number;
    isPreMoney: boolean;
  };
  founderSecondary?: {
    founderId: string;
    sharesAmount: number;
  }[];
  date: string;
  investorName: string;
}

export interface CapTableEntry {
  stakeholder: string;
  stakeholderType: 'founder' | 'esop' | 'investor';
  shares: number;
  equity: number;
  roundId?: string;
}

export interface CapTableSnapshot {
  roundId: string;
  roundName: string;
  preMoneyValuation: number;
  postMoneyValuation: number;
  entries: CapTableEntry[];
  totalShares: number;
}

export interface ExitScenario {
  exitValuation: number;
  returns: {
    stakeholder: string;
    stakeholderType: 'founder' | 'esop' | 'investor';
    equity: number;
    cashReturn: number;
  }[];
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  founders: Founder[];
  initialESOP?: ESOP;
  fundingRounds: FundingRound[];
  capTable: CapTableSnapshot[];
  exitScenarios: ExitScenario[];
  createdAt: string;
  updatedAt: string;
}

export interface CalculationResult {
  scenario: Scenario;
  capTable: CapTableSnapshot[];
  dilutionAnalysis: {
    founderId: string;
    founderName: string;
    initialEquity: number;
    finalEquity: number;
    totalDilution: number;
    roundByRoundDilution: {
      roundId: string;
      roundName: string;
      equityBefore: number;
      equityAfter: number;
      dilution: number;
    }[];
  }[];
  validationErrors: string[];
}

// API Request/Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface CreateScenarioRequest {
  name: string;
  description?: string;
  founders: Omit<Founder, 'id' | 'currentShares' | 'currentEquity'>[];
  initialESOP?: Omit<ESOP, 'allocatedShares' | 'availableShares'>;
}

export interface UpdateScenarioRequest extends Partial<CreateScenarioRequest> {
  fundingRounds?: FundingRound[];
}

export interface CalculateRequest {
  scenarioId: string;
  fundingRounds: FundingRound[];
}

export interface ExitSimulationRequest {
  scenarioId: string;
  exitValuation: number;
}

// UI-specific types
export interface ChartDataPoint {
  round: string;
  [key: string]: string | number;
}

export interface TooltipConfig {
  title: string;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export interface FormErrors {
  [key: string]: string | FormErrors;
}

// Store types
export interface AppState {
  // Current scenario
  currentScenario: Scenario | null;
  scenarios: Scenario[];
  
  // Loading states
  isLoading: boolean;
  isCalculating: boolean;
  isSaving: boolean;
  
  // UI state
  activeTab: 'setup' | 'rounds' | 'results' | 'charts';
  showMobileMenu: boolean;
  
  // Error handling
  error: string | null;
  validationErrors: string[];
  
  // Actions
  setCurrentScenario: (scenario: Scenario | null) => void;
  setScenarios: (scenarios: Scenario[]) => void;
  addScenario: (scenario: Scenario) => void;
  updateScenario: (scenario: Scenario) => void;
  deleteScenario: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setCalculating: (calculating: boolean) => void;
  setSaving: (saving: boolean) => void;
  setActiveTab: (tab: AppState['activeTab']) => void;
  setShowMobileMenu: (show: boolean) => void;
  setError: (error: string | null) => void;
  setValidationErrors: (errors: string[]) => void;
  clearErrors: () => void;
}