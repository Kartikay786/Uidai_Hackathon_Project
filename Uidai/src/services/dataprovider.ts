
import {
  generateMonthlyData,
  generateStateData,
  generateLifeStageData,
  generateAnomalyData,
  generateKPIData,
} from "./mockdata";

import {
  fetchKPIs,
  fetchTrends,
  fetchStateBurden,
  fetchLifeStage,
  fetchAnomalies,
  filter_States,
  filter_district,
} from "./apiService";

const USE_MOCK_DATA = false; // Toggle this to switch between mock data and API

export const getKPIs = async (filters: any) => {
  return USE_MOCK_DATA ? generateKPIData() : fetchKPIs(filters);
};

export const getTrends = async (filters: any) => {
  return USE_MOCK_DATA ? generateMonthlyData() : fetchTrends(filters);
};

export const getStateData = async (filters: any) => {
  return USE_MOCK_DATA ? generateStateData() : fetchStateBurden(filters);
};

export const getLifeStageData = async (filters: any) => {
  return USE_MOCK_DATA ? generateLifeStageData() : fetchLifeStage(filters);
};

export const getAnomalyData = async (filters: any) => {
  return USE_MOCK_DATA ? generateAnomalyData() : fetchAnomalies(filters);
};

export const getStatesData = async () => {
  return USE_MOCK_DATA ? generateAnomalyData() : filter_States();
};

export const getDistrictData = async (filters: { state: string }) => {
  return USE_MOCK_DATA ? generateAnomalyData() : filter_district(filters);
};