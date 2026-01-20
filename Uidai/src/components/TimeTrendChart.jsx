import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { generateMonthlyData } from '../services/mockdata';


export const TimeTrendChart = ({ data }) => {
    //   const data = generateMonthlyData();


    const formattedData = data.map(item => ({
        ...item,
        month: new Date(item.month).toLocaleString('en-US', {
            month: 'short',
            year: 'numeric'
        })
    }));

    const formatYAxis = (value, maxValue) => {
        if (maxValue >= 1_000_000) {
            return `${(value / 1_000_000).toFixed(1)}M`;
        }
        if (maxValue >= 1_000) {
            return `${(value / 1_000).toFixed(1)}k`;
        }
        return value;
    };

    const maxValue = Math.max(
        ...formattedData.flatMap(item => [
            item.total_enrollment || 0,
            item.total_demo_updates || 0,
            item.total_bio_updates || 0,
        ])
    );



    return (
        <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-[#0F123F] mb-4">Time Trend Analysis</h3>
            <ResponsiveContainer width="100%" className="" height={300}>
                <LineChart data={formattedData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis
                        stroke="#666"
                        tickFormatter={(value) => formatYAxis(value, maxValue)}
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e0e0e0',
                            borderRadius: '8px',
                        }}
                    />
                    <Legend />
                    <Line
                        type="monotone"
                        dataKey="total_enrollment"
                        stroke="#0F123F"
                        strokeWidth={2}
                        name="Enrolments"
                        dot={{ fill: '#0F123F' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="total_demo_updates"
                        stroke="#FE981E"
                        strokeWidth={2}
                        name="Demographic Updates"
                        dot={{ fill: '#FE981E' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="total_bio_updates"
                        stroke="#10b981"
                        strokeWidth={2}
                        name="Biometric Updates"
                        dot={{ fill: '#10b981' }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
