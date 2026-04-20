# EcoRoute | Smart Waste Management System

A modern, real-time dashboard for monitoring waste bin levels, optimizing collection routes, and forecasting waste generation.

## 🚀 Features

- **Real-Time GIS Map**: Visualize bin locations and fill levels dynamically.
- **Smart Routing**: Automated route generation based on critical bin capacity (>50%).
- **AI-Powered Analytics**: Predictive forecasting of waste generation using LSTM models (mock).
- **Instant Alerts**: Notification system for bins reaching critical capacity (>90%).
- **Responsive Design**: Fully functional on desktop, tablet, and mobile devices.

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite
- **Mapping**: React Leaflet, OpenStreetMap
- **Charts**: Recharts
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Modern Glassmorphism)

## 📦 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Run the development server
   ```bash
   npm run dev
   ```

## 🏗️ Deployment

To build the project for production:

```bash
npm run build
```

The output will be in the `dist/` directory, ready to be hosted on Netlify, Vercel, or GitHub Pages.

## 📝 Note on Data Integration

The current version uses mock data generators to simulate real-time updates from ESP32 sensors. To integrate with a live backend:
1. Replace the `generateMockBins` logic in `App.jsx` with an API fetch call.
2. Update the `AnalyticsPanel` data source to point to your AI model endpoint.
