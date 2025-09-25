import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { CapTableSnapshot, ExitScenario } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

interface OwnershipChartProps {
  snapshots: CapTableSnapshot[];
  className?: string;
}

export const OwnershipChart = ({ snapshots, className }: OwnershipChartProps) => {
  if (!snapshots || snapshots.length === 0) {
    return (
      <Card className={className}>
        <CardContent>
          <p className="text-center text-gray-500">No data available for chart</p>
        </CardContent>
      </Card>
    );
  }

  // Transform data for chart
  const chartData = snapshots.map(snapshot => {
    const dataPoint: any = {
      round: snapshot.roundName,
    };

    snapshot.entries.forEach(entry => {
      if (entry.stakeholderType === 'founder') {
        dataPoint[entry.stakeholder] = entry.equity;
      }
    });

    return dataPoint;
  });

  // Get all founders for the chart
  const founders = Array.from(
    new Set(
      snapshots.flatMap(snapshot =>
        snapshot.entries
          .filter(entry => entry.stakeholderType === 'founder')
          .map(entry => entry.stakeholder)
      )
    )
  );

  const colors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Founder Equity Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="round" />
            <YAxis />
            <Tooltip formatter={(value: number) => [`${value?.toFixed(2)}%`, 'Equity']} />
            <Legend />
            {founders.map((founder, index) => (
              <Line
                key={founder}
                type="monotone"
                dataKey={founder}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                dot={{ fill: colors[index % colors.length], strokeWidth: 2, r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

interface ExitWaterfallChartProps {
  exitScenario: ExitScenario;
  className?: string;
}

export const ExitWaterfallChart = ({ exitScenario, className }: ExitWaterfallChartProps) => {
  if (!exitScenario || !exitScenario.returns || exitScenario.returns.length === 0) {
    return (
      <Card className={className}>
        <CardContent>
          <p className="text-center text-gray-500">No exit data available</p>
        </CardContent>
      </Card>
    );
  }

  const chartData = exitScenario.returns
    .filter(ret => ret.cashReturn > 0)
    .sort((a, b) => b.cashReturn - a.cashReturn)
    .map(ret => ({
      stakeholder: ret.stakeholder.length > 15 ? 
        ret.stakeholder.substring(0, 15) + '...' : 
        ret.stakeholder,
      fullName: ret.stakeholder,
      cashReturn: ret.cashReturn,
      equity: ret.equity,
    }));

  const colors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Exit Waterfall ({formatCurrency(exitScenario.exitValuation)})</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" tickFormatter={formatCurrency} />
            <YAxis dataKey="stakeholder" type="category" width={100} />
            <Tooltip 
              formatter={(value: number, _name: string, props: any) => [
                formatCurrency(value),
                `${props.payload.fullName} (${props.payload.equity.toFixed(2)}%)`
              ]}
            />
            <Bar dataKey="cashReturn">
              {chartData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

interface CurrentOwnershipPieChartProps {
  snapshot: CapTableSnapshot;
  className?: string;
}

export const CurrentOwnershipPieChart = ({ snapshot, className }: CurrentOwnershipPieChartProps) => {
  if (!snapshot || !snapshot.entries || snapshot.entries.length === 0) {
    return (
      <Card className={className}>
        <CardContent>
          <p className="text-center text-gray-500">No ownership data available</p>
        </CardContent>
      </Card>
    );
  }

  const chartData = snapshot.entries
    .filter(entry => entry.equity > 0.01) // Filter out very small holdings
    .map(entry => ({
      name: entry.stakeholder,
      value: entry.equity,
      type: entry.stakeholderType,
    }));

  const colors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Current Ownership Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => [`${value.toFixed(2)}%`, 'Ownership']} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};