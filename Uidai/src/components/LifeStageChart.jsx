import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { generateLifeStageData } from '../services/mockdata';

const COLORS = ['#0F123F', '#FE981E'];

export const LifeStageChart = ({data}) => {
  // const data = generateLifeStageData();

  const generateLifeStageData = () => {
  return [
    { name: 'Children Updates', value: data.children_updates, percentage: (data.children_updates*100/(data.children_updates+data.adult_updates)).toFixed(2) },
    { name: 'Adult Updates', value: data.adult_updates, percentage: (data.adult_updates*100/(data.children_updates+data.adult_updates)).toFixed(2) },
  ];
};

  const lifeStageData = generateLifeStageData()

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-[#0F123F] mb-4">Life-Stage Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={lifeStageData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percentage }) => `${name}: ${percentage}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {lifeStageData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
             {/* <Cell key={`cell-1`} fill={COLORS[index % COLORS.length]} /> */}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
