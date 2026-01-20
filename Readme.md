# UIDAI Hackathon Project: Aadhaar Societal Intelligence Dashboard

A comprehensive analytics dashboard for analyzing Aadhaar enrollment, demographic updates, and biometric updates data to derive societal insights and identify patterns in India's digital identity ecosystem.

## 🚀 Features

- **Real-time Analytics Dashboard**: Interactive visualization of Aadhaar data trends and patterns
- **Advanced Filtering**: Filter data by date range, state, and district
- **Key Performance Indicators (KPIs)**:
  - Total enrollments
  - Demographic updates
  - Biometric updates
  - Update-to-enrollment ratios
  - Anomaly detection in regions
- **Interactive Charts**:
  - Time trend analysis
  - Regional distribution maps
  - Life stage demographics
- **Data Insights Generation**: Automated pattern recognition and trend analysis
- **RESTful API**: FastAPI backend for data processing and analytics

## 🛠 Tech Stack

### Backend
- **Python 3.x**
- **FastAPI**: High-performance web framework
- **Pandas**: Data manipulation and analysis
- **Uvicorn**: ASGI server

### Frontend
- **React 19**: Modern JavaScript library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Composable charting library
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful icon library

### Data Processing
- **Jupyter Notebook**: Data analysis and insights generation
- **CSV Data Sources**: Aadhaar biometric, demographic, and enrollment datasets

## 📁 Project Structure

```
├── api_data_aadhar_biometric/     # Raw biometric data files
├── api_data_aadhar_demographic/    # Raw demographic data files
├── api_data_aadhar_enrolment/      # Raw enrollment data files
├── Backend/                        # Python FastAPI backend
│   ├── main.py                     # Main API application
│   ├── requirements.txt            # Python dependencies
│   ├── services/                   # Business logic modules
│   │   ├── filters.py              # Data filtering logic
│   │   └── insights_genration.py   # Insights generation
│   └── data/                       # Processed data
│       └── unified_aadhaar_insights.csv
├── Notebook/                       # Jupyter notebook for data analysis
│   └── Tend&Pattern&Insights_Generation_Notebook.ipynb
├── Uidai/                          # React frontend application
│   ├── src/
│   │   ├── components/             # React components
│   │   ├── contexts/               # React context providers
│   │   └── services/               # API service functions
│   ├── package.json                # Node.js dependencies
│   └── vite.config.js              # Vite configuration
└── README.md                       # Project documentation
```

## 🏁 Getting Started

### Prerequisites

- **Python 3.8+**
- **Node.js 16+**
- **Git**



### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kartikay786/Uidai_Hackathon_Project.git
   cd "Uidai Hackathon"
   ```

2. **Set up the Backend**


   ```bash
   clone backend repo - https://github.com/Kartikay786/Uidai_hackathon_backend.git
   cd Backend
   pip install -r requirements.txt
   ```

3. **Set up the Frontend**

   ```bash
   cd ../Uidai
   npm install
   ```

### Running the Application

1. **Start the Backend Server**

   ```bash
   cd Backend
   uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`

2. **Start the Frontend Development Server**

   ```bash
   cd Uidai
   npm run dev
   ```

   The dashboard will be available at `http://localhost:5173`

## 📊 Data Processing

The project includes a Jupyter notebook for data processing and insights generation:

```bash
cd Notebook
jupyter notebook "Tend&Pattern&Insights_Generation_Notebook.ipynb"
```

This notebook processes raw Aadhaar data files and generates unified insights used by the dashboard.

## 🔧 API Endpoints

### GET /kpis
Returns key performance indicators with optional filtering.

**Query Parameters:**
- `start_date`: Start date filter (YYYY-MM-DD)
- `end_date`: End date filter (YYYY-MM-DD)
- `state`: State filter
- `district`: District filter

**Response:**
```json
{
  "total_enrollment": 1500000,
  "total_demo_updates": 450000,
  "total_bio_updates": 120000,
  "update_to_enroll_ratio": 0.38,
  "anomaly_regions": 15
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- UIDAI for providing the Aadhaar dataset
- Hackathon organizers for the opportunity
- Open source community for the amazing tools and libraries

## 📞 Contact

For questions or support, please open an issue on GitHub or contact the development team.

---

**Note:** This project is developed as part of a hackathon and is intended for educational and analytical purposes only. All data handling follows privacy and security best practices.