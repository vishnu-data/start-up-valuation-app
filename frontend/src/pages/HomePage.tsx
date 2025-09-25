import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Users, DollarSign } from 'lucide-react';
import { useAppStore } from '@/store';
import { useEffect } from 'react';
import { scenarioApi } from '@/services/api';
import toast from 'react-hot-toast';

export const HomePage = () => {
  const { scenarios, setScenarios, isLoading, setLoading } = useAppStore();

  useEffect(() => {
    const fetchScenarios = async () => {
      try {
        setLoading(true);
        const data = await scenarioApi.getAll();
        setScenarios(data);
      } catch (error) {
        toast.error('Failed to load scenarios');
        console.error('Error fetching scenarios:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchScenarios();
  }, [setScenarios, setLoading]);

  const stats = [
    {
      name: 'Total Scenarios',
      value: scenarios.length,
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Total Founders',
      value: scenarios.reduce((acc, s) => acc + s.founders.length, 0),
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Total Rounds',
      value: scenarios.reduce((acc, s) => acc + s.fundingRounds.length, 0),
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner h-8 w-8"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Model Your Startup's Cap Table
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Build interactive scenarios to understand how funding rounds affect founder ownership
          and calculate potential returns at exit.
        </p>
        <Link
          to="/scenarios/new"
          className="btn btn-primary btn-lg inline-flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Create New Scenario</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="card-content">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Scenarios */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Scenarios</h2>
          <Link
            to="/scenarios/new"
            className="btn btn-outline btn-sm inline-flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>New Scenario</span>
          </Link>
        </div>

        {scenarios.length === 0 ? (
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No scenarios yet
            </h3>
            <p className="text-gray-500 mb-6">
              Create your first scenario to start modeling your startup's cap table.
            </p>
            <Link
              to="/scenarios/new"
              className="btn btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Create First Scenario</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarios.map((scenario) => (
              <Link
                key={scenario.id}
                to={`/scenarios/${scenario.id}`}
                className="card hover:shadow-md transition-shadow"
              >
                <div className="card-content">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {scenario.name}
                    </h3>
                    <div className="flex space-x-1">
                      {scenario.fundingRounds.map((_, index) => (
                        <div
                          key={index}
                          className="w-2 h-2 bg-primary-500 rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {scenario.description}
                  </p>
                  
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{scenario.founders.length} founders</span>
                    <span>{scenario.fundingRounds.length} rounds</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-400">
                      Updated {new Date(scenario.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};