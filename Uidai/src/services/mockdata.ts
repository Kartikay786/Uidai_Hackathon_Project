export const states = [
  'All States',
  'Uttar Pradesh',
  'Maharashtra',
  'Bihar',
  'West Bengal',
  'Madhya Pradesh',
  'Tamil Nadu',
  'Rajasthan',
  'Karnataka',
  'Gujarat',
  'Andhra Pradesh',
  'Odisha',
  'Telangana',
  'Kerala',
  'Jharkhand',
  'Assam',
  'Punjab',
  'Chhattisgarh',
  'Haryana',
  'Delhi',
  'Jammu and Kashmir',
];

export const districtsByState: Record<string, string[]> = {
  'All States': ['All Districts'],
  'Uttar Pradesh': ['All Districts', 'Lucknow', 'Kanpur', 'Ghaziabad', 'Agra', 'Varanasi'],
  'Maharashtra': ['All Districts', 'Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik'],
  'Bihar': ['All Districts', 'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga'],
  'West Bengal': ['All Districts', 'Kolkata', 'Howrah', 'North 24 Parganas', 'South 24 Parganas'],
  'Madhya Pradesh': ['All Districts', 'Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain'],
  'Tamil Nadu': ['All Districts', 'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'Rajasthan': ['All Districts', 'Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Udaipur'],
  'Karnataka': ['All Districts', 'Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum'],
  'Gujarat': ['All Districts', 'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
  'Andhra Pradesh': ['All Districts', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore'],
  'Odisha': ['All Districts', 'Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri', 'Berhampur'],
  'Telangana': ['All Districts', 'Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'],
  'Kerala': ['All Districts', 'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Kollam', 'Thrissur'],
  'Jharkhand': ['All Districts', 'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar'],
  'Assam': ['All Districts', 'Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon'],
  'Punjab': ['All Districts', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
  'Chhattisgarh': ['All Districts', 'Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg'],
  'Haryana': ['All Districts', 'Faridabad', 'Gurgaon', 'Rohtak', 'Panipat', 'Karnal'],
  'Delhi': ['All Districts', 'Central Delhi', 'New Delhi', 'North Delhi', 'South Delhi'],
  'Jammu and Kashmir': ['All Districts', 'Srinagar', 'Jammu', 'Anantnag', 'Baramulla'],
};

export const generateMonthlyData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month) => ({
    month,
    enrolments: Math.floor(Math.random() * 500000) + 300000,
    demographic: Math.floor(Math.random() * 200000) + 100000,
    biometric: Math.floor(Math.random() * 150000) + 80000,
  }));
};

export const generateStateData = () => {
  const topStates = [
    'Uttar Pradesh',
    'Maharashtra',
    'Bihar',
    'West Bengal',
    'Madhya Pradesh',
    'Tamil Nadu',
    'Rajasthan',
    'Karnataka',
    'Gujarat',
    'Andhra Pradesh',
  ];
  return topStates.map((state) => ({
    state,
    updates: Math.floor(Math.random() * 1000000) + 500000,
  }));
};

export const generateLifeStageData = () => {
  return [
    { name: 'Age 5-17', value: 3850000, percentage: 35 },
    { name: 'Age 17+', value: 7150000, percentage: 65 },
  ];
};

export const generateAnomalyData = () => {
  const districts = [
    { district: 'Mumbai', state: 'Maharashtra', spike: 234, status: 'Critical' },
    { district: 'Bangalore', state: 'Karnataka', spike: 187, status: 'High' },
    { district: 'Delhi Central', state: 'Delhi', spike: 156, status: 'High' },
    { district: 'Lucknow', state: 'Uttar Pradesh', spike: 142, status: 'Medium' },
    { district: 'Kolkata', state: 'West Bengal', spike: 128, status: 'Medium' },
  ];
  return districts;
};

export const generateKPIData = () => {
  return {
    totalEnrolments: 42500000,
    totalDemographic: 15800000,
    totalBiometric: 12400000,
    updateRatio: 66.4,
    anomalousDistricts: 23,
    trends: {
      enrolments: 12.5,
      demographic: 8.3,
      biometric: 15.7,
      ratio: -2.1,
      districts: 5,
    },
  };
};
