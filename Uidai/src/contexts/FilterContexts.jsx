import { createContext, useContext, useState, useEffect } from 'react';
import { getDistrictData, getStatesData } from '../services/dataprovider';

const FilterContext = createContext(undefined);

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within FilterProvider');
  }
  return context;
};

export const FilterProvider = ({ children }) => {
  const [dateRange, setDateRange] = useState({
    from: '2025-01-01',
    to: '2025-12-31',
  });

  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    async function loadInitialData() {
      const statesData = await getStatesData();
      setStates(['All States', ...statesData]);
    }
    loadInitialData();
  }, []);

  useEffect(() => {
  async function loadDistricts() {
    if (selectedState !== 'All States') {
      const districtData = await getDistrictData({
        state: selectedState,   // ✅ object, not string
      });
      setDistricts(['All Districts', ...districtData]);
      setSelectedDistrict('All Districts'); // reset
    } else {
      setDistricts(['All Districts']);
      setSelectedDistrict('All Districts');
    }
  }

  loadDistricts();
}, [selectedState]);

  return (
    <FilterContext.Provider
      value={{
        dateRange,
        selectedState,
        selectedDistrict,
        states,
        districts,
        setDateRange,
        setSelectedState,
        setSelectedDistrict,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};
