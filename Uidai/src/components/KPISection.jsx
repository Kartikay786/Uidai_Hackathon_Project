import { Users, FileEdit, Fingerprint, TrendingUp, AlertCircle, User } from 'lucide-react';
import { generateKPIData } from '../services/mockdata';
import { KPICard } from './KpiCard';

export const KPISection = ({kpiData}) => {
//   const kpiData = generateKPIData();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
      <KPICard
        title="Total Enrolments"
        value={kpiData.total_enrollment}
        // trend={12.5}
        icon={<Users className="w-6 h-6 text-[#FE981E]" />}
    // icon={User}
      />
      <KPICard
        title="Demographic Updates"
        value={kpiData.total_demo_updates}
        // trend={8.3}
        icon={<FileEdit className="w-6 h-6 text-[#FE981E]" />}
      />
      <KPICard
        title="Biometric Updates"
        value={kpiData.total_bio_updates}
        // trend={15.7}
        icon={<Fingerprint className="w-6 h-6 text-[#FE981E]" />}
      />
      <KPICard
        title="Update-to-Enrolment Ratio"
        value={kpiData.update_to_enroll_ratio}
        // trend={-2.1}
        suffix="%"
        icon={<TrendingUp className="w-6 h-6 text-[#FE981E]" />}
      />
      <KPICard
        title="Anomalous Districts"
        value={kpiData.anomaly_regions}
        // trend={1.8}
        icon={<AlertCircle className="w-6 h-6 text-[#FE981E]" />}
      />
    </div>
  );
};
