import { CapTableSnapshot } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

interface CapTableProps {
  snapshots: CapTableSnapshot[];
  className?: string;
}

export const CapTable = ({ snapshots, className }: CapTableProps) => {
  if (!snapshots || snapshots.length === 0) {
    return (
      <Card className={className}>
        <CardContent>
          <p className="text-center text-gray-500">No cap table data available</p>
        </CardContent>
      </Card>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  // Get all unique stakeholders
  const allStakeholders = Array.from(
    new Set(
      snapshots.flatMap(snapshot =>
        snapshot.entries.map(entry => entry.stakeholder)
      )
    )
  );

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Cap Table Evolution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Round
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pre-Money
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Post-Money
                </th>
                {allStakeholders.map(stakeholder => (
                  <th key={stakeholder} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {stakeholder}
                  </th>
                ))}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Shares
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {snapshots.map((snapshot, index) => (
                <tr key={snapshot.roundId} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {snapshot.roundName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {snapshot.preMoneyValuation > 0 ? formatCurrency(snapshot.preMoneyValuation) : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {snapshot.postMoneyValuation > 0 ? formatCurrency(snapshot.postMoneyValuation) : '-'}
                  </td>
                  {allStakeholders.map(stakeholder => {
                    const entry = snapshot.entries.find(e => e.stakeholder === stakeholder);
                    return (
                      <td key={stakeholder} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {entry ? (
                          <div className="flex flex-col">
                            <span className="font-medium">{formatPercentage(entry.equity)}</span>
                            <span className="text-xs text-gray-400">
                              {entry.shares.toLocaleString()} shares
                            </span>
                          </div>
                        ) : (
                          '-'
                        )}
                      </td>
                    );
                  })}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {snapshot.totalShares.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};