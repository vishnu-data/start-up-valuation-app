import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ScenarioBuilder } from '@/components/ScenarioBuilder';
import { scenarioApi, calculationApi } from '@/services/api';
import { CreateScenarioRequest, FundingRound } from '@/types';
import { useAppStore } from '@/store';
import toast from 'react-hot-toast';

export const CreateScenarioPage = () => {
  const navigate = useNavigate();
  const { addScenario } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [currentScenario, setCurrentScenario] = useState<any>(null);

  const handleScenarioCreate = async (data: CreateScenarioRequest) => {
    setIsLoading(true);
    try {
      const scenario = await scenarioApi.create(data);
      addScenario(scenario);
      setCurrentScenario(scenario);
      toast.success('Scenario created successfully!');
    } catch (error) {
      console.error('Error creating scenario:', error);
      toast.error('Failed to create scenario');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleCalculate = async (scenarioId: string, rounds: FundingRound[]) => {
    setIsLoading(true);
    try {
      // Update scenario with funding rounds
      await scenarioApi.update(scenarioId, { fundingRounds: rounds });
      
      // Calculate cap table
      const result = await calculationApi.calculate({
        scenarioId,
        fundingRounds: rounds,
      });
      
      toast.success('Cap table calculated successfully!');
      
      // Navigate to results page
      navigate(`/results/${scenarioId}`, {
        state: { calculationResult: result }
      });
    } catch (error) {
      console.error('Error calculating cap table:', error);
      toast.error('Failed to calculate cap table');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-900">Create New Scenario</h1>
        <p className="text-lg text-gray-600 mt-2">
          Set up your startup's initial structure and model funding rounds to see how ownership evolves.
        </p>
      </div>

      <ScenarioBuilder
        onScenarioCreate={handleScenarioCreate}
        onCalculate={handleCalculate}
        initialScenario={currentScenario}
        isLoading={isLoading}
      />
    </div>
  );
};