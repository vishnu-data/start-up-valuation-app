import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Settings } from 'lucide-react';

export const ScenarioPage = () => {
  const { id } = useParams<{ id: string }>();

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
        
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Scenario Details</h1>
            <p className="text-lg text-gray-600 mt-2">
              Scenario ID: {id}
            </p>
          </div>
          <Link
            to={`/scenarios/${id}/results`}
            className="btn btn-primary"
          >
            View Results
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-content">
          <div className="text-center py-12">
            <Settings className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Scenario Builder Coming Soon
            </h3>
            <p className="text-gray-500 mb-6">
              This page will contain the full scenario builder interface with:
            </p>
            <ul className="text-left text-gray-600 space-y-2 max-w-md mx-auto">
              <li>• Founder equity management</li>
              <li>• Funding round configuration</li>
              <li>• SAFE and priced round modeling</li>
              <li>• ESOP pool adjustments</li>
              <li>• Real-time cap table updates</li>
              <li>• Interactive charts and visualizations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};