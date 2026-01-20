import { Filters } from './Filters';
import { KPISection } from './KPISection';
import { TimeTrendChart } from './TimeTrendChart';
import { RegionalChart } from './RegionalChart';
import { LifeStageChart } from './LifeStageChart';
import { AnomalyTable } from './AnnomlyTable';
import { InsightsPanel } from './InsightPanel';
import { useEffect, useMemo, useState } from 'react';
import { getAnomalyData, getKPIs, getLifeStageData, getStateData, getTrends } from '../services/dataprovider';
import { useFilters } from '../contexts/FilterContexts';

export const Dashboard = () => {

    const { dateRange, selectedState, selectedDistrict } = useFilters();

    const filters = useMemo(() => {
        const f = {
            start_date: dateRange.from,
            end_date: dateRange.to,
        };

        if (selectedState !== 'All States') {
            f.state = selectedState;
        }

        if (selectedDistrict !== 'All Districts') {
            f.district = selectedDistrict;
        }

        return f;
    }, [dateRange.from, dateRange.to, selectedState, selectedDistrict]);

    const [kpis, setKpis] = useState([]);
    const [trends, setTrends] = useState([]);
    const [states, setStates] = useState([]);
    const [lifeStage, setLifeStage] = useState([]);
    const [anomalies, setAnomalies] = useState([]);

    useEffect(() => {
        async function loadData() {
            setKpis(await getKPIs(filters));
            setTrends(await getTrends(filters));
            setStates(await getStateData(filters));
            setLifeStage(await getLifeStageData(filters));
            setAnomalies(await getAnomalyData(filters));
        }
        loadData();
    }, [filters]);
    // console.log({ kpis, trends, states, lifeStage, anomalies });


    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-[#0F123F] mb-2">
                    Aadhaar Societal Intelligence Dashboard
                </h1>
                <p className="text-gray-600">
                    Real-time analytics for enrolment, demographic, and biometric updates across India
                </p>
            </div>

            <Filters />

            <KPISection kpiData={kpis} />

            <div className="mb-6">
                <TimeTrendChart data={trends} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <RegionalChart data={states} />
                <LifeStageChart data={lifeStage} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <AnomalyTable anomalies={anomalies} />
                <InsightsPanel />
            </div>
        </div>
    );
};
