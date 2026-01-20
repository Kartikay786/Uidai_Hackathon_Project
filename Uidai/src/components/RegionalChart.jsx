import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const RegionalChart = ({ data }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-[#0F123F] mb-4">
        Regional Analysis - Top 10 States
      </h3>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

          <XAxis
            dataKey="state"
            angle={-45}
            textAnchor="end"
            height={100}
            interval={0}
            tick={{ fontSize: 12 }}
          />

          <YAxis tickFormatter={(v) => `${(v / 1e6).toFixed(1)}M`} />

          <Tooltip />
          <Legend />

          <Bar dataKey="total_demo_updates" name="Demo Updates" fill="#4F46E5" />
          <Bar dataKey="total_bio_updates" name="Bio Updates" fill="#22C55E" />
          <Bar dataKey="burden" name="Total Burden" fill="#FE981E" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
