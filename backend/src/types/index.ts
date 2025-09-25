export interface Founder {
  id: string;
  name: string;
  initialEquity: number; // percentage
  currentShares: number;
  currentEquity: number; // percentage
}

export interface ESOP {
  poolSize: number; // percentage
  isPreMoney: boolean;
  allocatedShares: number;
  availableShares: number;
}

export interface InvestorStake {
  investorName: string;
  shares: number;
  equity: number; // percentage
  roundId: string;
}

export interface SAFETerms {
  valuationCap?: number;
  discount?: number; // percentage (e.g., 20 for 20%)
  mfn?: boolean; // Most Favored Nation
}

export interface FundingRound {
  id: string;
  name: string;
  roundType: 'SAFE' | 'PRICED';
  capitalRaised: number;
  valuation?: number; // for priced rounds
  isPreMoney: boolean; // for valuation
  safeTerms?: SAFETerms; // for SAFE rounds
  esopAdjustment?: {
    newPoolSize: number; // percentage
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
  equity: number; // percentage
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