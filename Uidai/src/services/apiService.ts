import axios from "axios";

const API = axios.create({
  baseURL: "https://uidai-hackathon-backend.onrender.com", // FastAPI backend
});

// FILTER TYPE
export interface Filters {
  startDate?: string;
  endDate?: string;
  state?: string;
  district?: string;
}



// KPI API
export const fetchKPIs = async (filters: Filters) => {
  const res = await API.get("/kpis", { params: filters });
  return res.data;
};

// Trends API
export const fetchTrends = async (filters: Filters) => {
  const res = await API.get("/trends", { params: filters });
  return res.data;
};

// State burden
export const fetchStateBurden = async (filters: Filters) => {
  const res = await API.get("/states/burden", { params: filters });
  return res.data;
};

// Life stage
export const fetchLifeStage = async (filters: Filters) => {
  const res = await API.get("/life-stage", { params: filters });
  return res.data;
};

// Anomalies
export const fetchAnomalies = async (filters: Filters) => {
  const res = await API.get("/anomalies", { params: filters });
  return res.data;
};

// filter-States
export const filter_States = async () => {
  const res = await API.get("/filters/states");
  return res.data;
};

// filter district
export const filter_district = async (filters: { state: string }) => {
  const res = await API.get("/filters/districts", { params: filters });
  return res.data;
};  