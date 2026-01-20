import { TrendingUp, TrendingDown } from 'lucide-react';

export const KPICard = ({ title, value, trend, suffix, icon }) => {
  const isPositive = trend && trend > 0;
  const showTrend = trend !== undefined;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-[#0F123F] bg-opacity-10 rounded-lg">
          {icon}
        </div>
        {showTrend && (
          <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span className="font-medium">{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-gray-600 text-sm mb-1">{title}</h3>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-[#0F123F]">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {suffix && <span className="text-gray-500 text-sm">{suffix}</span>}
        </div>
      </div>
    </div>
  );
};
