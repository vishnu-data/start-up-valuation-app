import { useState, useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Download, DollarSign, Calculator } from 'lucide-react';
import { CapTable } from '@/components/CapTable';
import { OwnershipChart, ExitWaterfallChart, CurrentOwnershipPieChart } from '@/components/Charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Form';
import { calculationApi } from '@/services/api';
import { CalculationResult, ExitScenario } from '@/types';
import toast from 'react-hot-toast';

export const ResultsPage = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [result, setResult] = useState<CalculationResult | null>(
    location.state?.calculationResult || null
  );
  const [exitValuation, setExitValuation] = useState<number>(100_000_000);
  const [exitScenario, setExitScenario] = useState<ExitScenario | null>(null);
  const [isCalculatingExit, setIsCalculatingExit] = useState(false);

  const calculateExit = async () => {
    if (!id || !exitValuation) return;

    setIsCalculatingExit(true);
    try {
      const scenario = await calculationApi.exitSimulation({
        scenarioId: id,
        exitValuation,
      });
      setExitScenario(scenario);
      toast.success('Exit scenario calculated!');
    } catch (error) {
      console.error('Error calculating exit scenario:', error);
      toast.error('Failed to calculate exit scenario');
    } finally {
      setIsCalculatingExit(false);
    }
  };

  useEffect(() => {
    if (exitValuation > 0 && result) {
      calculateExit();
    }
  }, [exitValuation, result?.scenario?.id]);

  if (!result) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <Calculator className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Results Available
          </h3>
          <p className="text-gray-500 mb-6">
            Please calculate a scenario first to view results.
          </p>
          <Link to="/scenarios/new">
            <Button>Create New Scenario</Button>
          </Link>
        </div>
      </div>
    );
  }

  const latestSnapshot = result.capTable[result.capTable.length - 1];
  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Scenarios</span>
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{result.scenario.name}</h1>
            <p className="text-lg text-gray-600 mt-2">
              Cap table analysis and exit scenarios
            </p>
          </div>
          
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Validation Errors */}
      {result.validationErrors.length > 0 && (
        <Card className="mb-6 border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-yellow-800">Validation Warnings</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-yellow-700">
              {result.validationErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Post-Money Valuation</p>
              <p className="text-2xl font-semibold text-gray-900">
                {latestSnapshot?.postMoneyValuation ? 
                  formatCurrency(latestSnapshot.postMoneyValuation) : 
                  'N/A'
                }
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <Calculator className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Shares</p>
              <p className="text-2xl font-semibold text-gray-900">
                {latestSnapshot?.totalShares.toLocaleString() || 'N/A'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Funding Rounds</p>
              <p className="text-2xl font-semibold text-gray-900">
                {result.capTable.length - 1}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <OwnershipChart snapshots={result.capTable} />
        {latestSnapshot && (
          <CurrentOwnershipPieChart snapshot={latestSnapshot} />
        )}
      </div>

      {/* Cap Table */}
      <div className="mb-8">
        <CapTable snapshots={result.capTable} />
      </div>

      {/* Dilution Analysis */}
      {result.dilutionAnalysis.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Founder Dilution Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Founder
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Initial Equity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Final Equity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Dilution
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {result.dilutionAnalysis.map((analysis, index) => (
                    <tr key={analysis.founderId} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {analysis.founderName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {analysis.initialEquity.toFixed(2)}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {analysis.finalEquity.toFixed(2)}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                        -{analysis.totalDilution.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Exit Simulation */}
      <Card>
        <CardHeader>
          <CardTitle>Exit Simulation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <Input
                label="Exit Valuation ($)"
                type="number"
                value={exitValuation}
                onChange={(e) => setExitValuation(Number(e.target.value))}
                placeholder="100000000"
              />
            </div>
            <Button
              onClick={calculateExit}
              isLoading={isCalculatingExit}
            >
              Calculate Returns
            </Button>
          </div>

          {exitScenario && (
            <div className="space-y-6">
              <ExitWaterfallChart exitScenario={exitScenario} />
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Stakeholder
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ownership
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cash Return
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {exitScenario.returns
                      .sort((a, b) => b.cashReturn - a.cashReturn)
                      .map((ret, index) => (
                      <tr key={ret.stakeholder} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {ret.stakeholder}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {ret.equity.toFixed(2)}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                          {formatCurrency(ret.cashReturn)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};