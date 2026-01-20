import { AlertTriangle } from 'lucide-react';
import { generateAnomalyData } from '../services/mockdata';

export const AnomalyTable = ({anomalies}) => {

  const getStatusColor = (status) => {
    switch (status) {
      case 'Critical':
        return 'bg-red-100 text-red-800';
      case 'High':
        return 'bg-orange-100 text-orange-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const transformAnomalyData = (data) => {
  return data.map(item => {
    let status = 'Medium';
    let spike = 30;

    if (item.total_bio_updates >= 45000) {
      status = 'Critical';
      spike = 90;
    } else if (item.total_bio_updates >= 35000) {
      status = 'High';
      spike = 65;
    }

    return {    
      district: item.district,
      state: item.state,
      spike,
      status,
      bio_updates : item.total_bio_updates
    };
  });
};

 const anomalies_data = transformAnomalyData(anomalies);


  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-[#FE981E]" />
        <h3 className="text-lg font-semibold text-[#0F123F]">Anomaly Detection</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">District</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">State</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total Biometric Updates</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Spike %</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {anomalies_data.map((anomaly, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">{anomaly.district}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{anomaly.state}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{anomaly.bio_updates}</td>
                <td className="py-3 px-4 text-sm text-gray-900">+{anomaly.spike}%</td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      anomaly.status
                    )}`}
                  >
                    {anomaly.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
