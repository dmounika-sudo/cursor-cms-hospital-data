const API_URL = 'http://localhost:3001/api/hospitals';

const countryInput = document.getElementById('countryInput');
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');

searchBtn.addEventListener('click', searchHospitals);


countryInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchHospitals();
});
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchHospitals();
});

async function searchHospitals() {
    const country = countryInput.value.trim();
    const city = cityInput.value.trim();
    
    if (!country && !city) {
        alert('Please enter at least a country or city');
        return;
    }
    
    loading.style.display = 'block';
    results.innerHTML = '';
    
    try {
        const params = new URLSearchParams();
        if (country) params.append('country', country);
        if (city) params.append('city', city);
        
        const response = await fetch(`${API_URL}?${params}`);
        const data = await response.json();
        
        loading.style.display = 'none';
        
        if (!data.success) {
            results.innerHTML = `<div class="error-message">Error: ${data.message}</div>`;
            return;
        }
        
        if (data.hospitals.length === 0) {
            results.innerHTML = `
                <div class="no-results">
                    <h2>No hospitals found</h2>
                    <p>Try different search criteria</p>
                </div>
            `;
            return;
        }
        
        displayHospitals(data.hospitals);
        
    } catch (error) {
        loading.style.display = 'none';
        results.innerHTML = `<div class="error-message">Error fetching data: ${error.message}</div>`;
    }
}

function displayHospitals(hospitals) {
    results.innerHTML = hospitals.map(hospital => {
        const location = `${hospital.citytown || 'N/A'}, ${hospital.state || 'N/A'}, USA`;
        const bedAvail = hospital.bed_availability || {};
        const emergencyStatus = hospital.emergency_services === 'Yes' ? 'Available' : hospital.emergency_services === 'No' ? 'Not Available' : 'N/A';
        
        return `
        <div class="hospital-card">
            <div class="hospital-name">${hospital.facility_name || 'N/A'}</div>
            <div class="hospital-location">
                <span class="location-icon">📍</span>
                <span>${location}</span>
                ${hospital.location && hospital.location.mapUrl ? `<a href="${hospital.location.mapUrl}" target="_blank" class="map-link">View on Map</a>` : ''}
            </div>
            
            ${bedAvail.total_beds !== 'N/A' ? `
            <div class="bed-availability-section">
                <h3>🛏️ Bed Availability</h3>
                <div class="bed-stats">
                    <div class="bed-stat">
                        <div class="bed-stat-label">Total Beds</div>
                        <div class="bed-stat-value">${bedAvail.total_beds}</div>
                    </div>
                    <div class="bed-stat available">
                        <div class="bed-stat-label">Available Beds</div>
                        <div class="bed-stat-value">${bedAvail.available_beds}</div>
                    </div>
                    <div class="bed-stat">
                        <div class="bed-stat-label">Beds in Use</div>
                        <div class="bed-stat-value">${bedAvail.inpatient_beds_used}</div>
                    </div>
                    <div class="bed-stat icu">
                        <div class="bed-stat-label">ICU Beds Total</div>
                        <div class="bed-stat-value">${bedAvail.icu_beds_total}</div>
                    </div>
                    <div class="bed-stat icu">
                        <div class="bed-stat-label">ICU Beds Used</div>
                        <div class="bed-stat-value">${bedAvail.icu_beds_used}</div>
                    </div>
                </div>
            </div>
            ` : ''}
            
            <div class="hospital-info">
                <div class="info-item">
                    <div class="info-label">Country</div>
                    <div class="info-value">USA</div>
                </div>
                <div class="info-item">
                    <div class="info-label">City</div>
                    <div class="info-value">${hospital.citytown || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Address</div>
                    <div class="info-value">${hospital.address || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">State</div>
                    <div class="info-value">${hospital.state || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">ZIP Code</div>
                    <div class="info-value">${hospital.zip_code || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">County</div>
                    <div class="info-value">${hospital.countyparish || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Phone Number</div>
                    <div class="info-value">${hospital.telephone_number || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Hospital Type</div>
                    <div class="info-value">${hospital.hospital_type || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Hospital Ownership</div>
                    <div class="info-value">${hospital.hospital_ownership || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Emergency Services</div>
                    <div class="info-value">${emergencyStatus}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Hospital Overall Rating</div>
                    <div class="info-value">${hospital.hospital_overall_rating ? '⭐'.repeat(parseInt(hospital.hospital_overall_rating)) + ' (' + hospital.hospital_overall_rating + '/5)' : 'N/A'}</div>
                </div>
            </div>
        </div>
    `;
    }).join('');
}
