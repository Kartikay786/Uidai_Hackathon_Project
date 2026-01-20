import { Calendar } from 'lucide-react';
import { useFilters } from '../contexts/FilterContexts';

export const Filters = () => {
  const {
    dateRange,
    selectedState,
    selectedDistrict,
    states,
    districts,
    setDateRange,
    setSelectedState,
    setSelectedDistrict
  } = useFilters();

  console.log(states)
  console.log(districts)

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4"> 
        <div className="md:col-span-2">
           <label className="block text-sm font-medium text-gray-700 mb-2">
             <Calendar className="inline w-4 h-4 mr-1" /> Date Range </label> 
           <div className="flex gap-2">
             <input type="date" value={dateRange.from} onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })} className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FE981E] focus:border-transparent" /> 
             <span className="self-center text-gray-500">to</span> 
             <input type="date" value={dateRange.to} onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })} className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FE981E] focus:border-transparent" /> </div> </div>
        {/* State */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedDistrict('All Districts');
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FE981E] focus:border-transparent" >
            {states.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FE981E] focus:border-transparent" >
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
