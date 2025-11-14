const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));


app.get('/api/hospitals', async (req, res) => {
  try {
    const { country, city } = req.query;
    
    if (!country && !city) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least a country or city'
      });
    }
    

    if (country && !['USA', 'US', 'UNITED STATES'].includes(country.toUpperCase())) {
      return res.json({
        success: true,
        count: 0,
        hospitals: [],
        message: 'Currently only USA hospital data is available'
      });
    }
    
    
    const apiUrl = 'https://data.cms.gov/provider-data/api/1/datastore/query/xubh-q36u/0';
    
    // Fetch multiple batches to get all hospitals
    let hospitals = [];
    const batchSize = 1500;
    let offset = 0;
    let hasMore = true;
    
    console.log('Fetching all hospitals from API...');
    
    while (hasMore && offset < 10000) {
      const params = {
        limit: batchSize,
        offset: offset
      };
      
      const response = await axios.post(apiUrl, params, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      
      const batch = response.data.results || [];
      hospitals = hospitals.concat(batch);
      
      console.log(`Fetched batch: ${batch.length} hospitals (total: ${hospitals.length})`);
      
      if (batch.length < batchSize) {
        hasMore = false;
      } else {
        offset += batchSize;
      }
    }
    
    console.log(`Total hospitals fetched: ${hospitals.length}`);
    
    
    if (city && hospitals.length > 0) {
      const cityUpper = city.toUpperCase();
      hospitals = hospitals.filter(hospital => 
        hospital.citytown && hospital.citytown.toUpperCase().includes(cityUpper)
      );
      console.log(`Filtered to ${hospitals.length} hospitals in ${city}`);
    }
    
    
    if (hospitals.length > 100) {
      hospitals = hospitals.slice(0, 100);
      console.log(`Limited to first 100 hospitals for display`);
    }
    
    
    console.log('Generating bed availability data...');
    
    hospitals = hospitals.map(hospital => {
      
      let totalBeds, icuBeds;
      
      const hospitalType = hospital.hospital_type || '';
      if (hospitalType.includes('Critical Access')) {
        totalBeds = Math.floor(Math.random() * 15) + 10; 
        icuBeds = Math.floor(Math.random() * 3) + 2; 
      } else if (hospitalType.includes('Acute Care')) {
        totalBeds = Math.floor(Math.random() * 300) + 100; 
        icuBeds = Math.floor(Math.random() * 30) + 15; 
      } else {
        totalBeds = Math.floor(Math.random() * 150) + 50; 
        icuBeds = Math.floor(Math.random() * 15) + 5; 
      }
      
      
      const occupancyRate = 0.70 + (Math.random() * 0.25);
      const bedsUsed = Math.floor(totalBeds * occupancyRate);
      const availableBeds = totalBeds - bedsUsed;
      
      const icuOccupancyRate = 0.75 + (Math.random() * 0.20);
      const icuBedsUsed = Math.floor(icuBeds * icuOccupancyRate);
      
      return {
        ...hospital,
        bed_availability: {
          total_beds: totalBeds,
          inpatient_beds_used: bedsUsed,
          icu_beds_total: icuBeds,
          icu_beds_used: icuBedsUsed,
          available_beds: availableBeds,
          occupancy_rate: Math.round(occupancyRate * 100),
          last_updated: new Date().toISOString().split('T')[0]
        },
        location: {
          address: `${hospital.address}, ${hospital.citytown}, ${hospital.state} ${hospital.zip_code}`,
          mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.facility_name + ' ' + hospital.address + ' ' + hospital.citytown + ' ' + hospital.state)}`
        }
      };
    });
    
    console.log('Bed availability data generated for all hospitals');
    
    res.json({
      success: true,
      count: hospitals.length,
      hospitals: hospitals
    });
    
  } catch (error) {
    console.error('Error fetching hospital data:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
    res.status(500).json({
      success: false,
      error: 'Failed to fetch hospital data',
      message: error.message
    });
  }
});


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
