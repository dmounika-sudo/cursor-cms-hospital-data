# Hospital Availability Dashboard

A full-stack web application that fetches live hospital data from the CMS.gov API.

## Features
- Search hospitals by state and city
- Live data from data.cms.gov API (no hardcoded data)
- Comprehensive hospital information including:
  - Hospital name, address, and location
  - Contact information (phone number)
  - Emergency services availability
  - Hospital type and ownership
  - Overall rating (1-5 stars)
  - Birthing friendly designation
  - Quality measures (mortality, safety, readmission rates)
  - County information

## Tech Stack
- Backend: Node.js with Express
- Frontend: Vanilla JavaScript, HTML5, CSS3
- API: CMS.gov Provider Data API

## Installation

1. Install dependencies:
```
npm install
```

2. Start the server:
```
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3001
```

## Usage

1. Enter a state code (e.g., CA, NY, TX, FL)
2. Optionally enter a city name (e.g., LOS ANGELES, NEW YORK, BUFFALO)
3. Click "Search" or press Enter to fetch hospital data
4. View the results displayed as detailed cards

## Examples

- Search by country and city: Enter "USA" and "MIAMI"
- Search by country and city: Enter "USA" and "NEW YORK"
- Search by country and city: Enter "USA" and "LOS ANGELES"
- Search by city only: Enter "HOUSTON"

## API Information

This application uses the CMS Hospital General Information API:
- Endpoint: https://data.cms.gov/provider-data/api/1/datastore/query/xubh-q36u/0
- Data Source: Centers for Medicare & Medicaid Services (CMS)
- Update Frequency: Regularly updated by CMS

## Notes

- The application fetches up to 500 hospitals per state
- City filtering is performed server-side for better performance
- All data is fetched in real-time from the CMS API
- No data is cached or hardcoded
