// Application Data
const appData = {
  totalCounselors: 442,
  reportingMonth: "August 2025",
  currentDate: "September 9, 2025",
  districts: [
    {"name": "PATNA", "counselors": 22, "reported": 18, "pending": 4},
    {"name": "GAYA", "counselors": 20, "reported": 15, "pending": 5},
    {"name": "MADHUBANI", "counselors": 19, "reported": 12, "pending": 7},
    {"name": "NALANDA", "counselors": 17, "reported": 14, "pending": 3},
    {"name": "BEGUSARAI", "counselors": 16, "reported": 13, "pending": 3},
    {"name": "SARAN", "counselors": 16, "reported": 11, "pending": 5},
    {"name": "SIWAN", "counselors": 16, "reported": 9, "pending": 7},
    {"name": "WEST_CHAMPARAN", "counselors": 15, "reported": 8, "pending": 7},
    {"name": "ROHTAS", "counselors": 19, "reported": 16, "pending": 3},
    {"name": "MUZAFFARPUR", "counselors": 14, "reported": 12, "pending": 2}
  ],
  reportedCounselors: [
    {"name": "Dhiraj Kumar", "district": "LAKHISARAI", "block": "BARAHIYA", "facility": "PHC, BARAHIYA", "mobile": "8210924321", "email": "dhiraj2581994@gmail.com", "submissionDate": "2025-09-05"},
    {"name": "Divya kumari", "district": "MUZAFFARPUR", "block": "GAIGHAT", "facility": "PHC, GAIGHAT", "mobile": "9525182090", "email": "divyakumari260987@gmail.com", "submissionDate": "2025-09-05"},
    {"name": "Mukesh Tiwari", "district": "BHOJPUR", "block": "CHARPOKHARI", "facility": "CHC, CHARPOKHARI", "mobile": "7091147061", "email": "kundantiwari319@gmail.com", "submissionDate": "2025-09-05"},
    {"name": "Anita kumari", "district": "NALANDA", "block": "CHANDI", "facility": "RH, CHANDI", "mobile": "9708772008", "email": "anitakumari991998@gmail.com", "submissionDate": "2025-09-04"},
    {"name": "Onkar Nath Jha", "district": "SAMASTIPUR", "block": "SINGHIA", "facility": "CHC, SINGHIA", "mobile": "8825192143", "email": "onkarnathjha20@gmail.com", "submissionDate": "2025-09-04"},
    {"name": "Priya Sharma", "district": "PATNA", "block": "PATNA_SADAR", "facility": "DH, PATNA", "mobile": "9876543210", "email": "priya.sharma@gmail.com", "submissionDate": "2025-09-03"},
    {"name": "Ravi Kumar", "district": "GAYA", "block": "GAYA_CENTRAL", "facility": "CHC, GAYA", "mobile": "8765432109", "email": "ravi.kumar@gmail.com", "submissionDate": "2025-09-03"}
  ],
  pendingCounselors: [
    {"name": "Deepika singh sahgal", "district": "ARARIA", "block": "FORBESGANJ", "facility": "SDH", "mobile": "9430265287", "email": "deepikasinghararia@gmail.com", "daysPending": 9},
    {"name": "Om Prakash Maharan", "district": "ARARIA", "block": "KURSAKANTA", "facility": "PHC", "mobile": "8987359585", "email": "omprakash150284@gmail.com", "daysPending": 9},
    {"name": "Pravin kumar deo", "district": "ARARIA", "block": "RANIGANJ", "facility": "RH", "mobile": "9939628208", "email": "pkdeo938@gmail.com", "daysPending": 9},
    {"name": "Basanti kumari", "district": "ARWAL", "block": "SONBHADRA-BANSI-SURAJPUR", "facility": "PHC", "mobile": "7004470960", "email": "basantikri089@gmail.com", "daysPending": 9},
    {"name": "Rabina bharti", "district": "ARWAL", "block": "KALER", "facility": "CHC", "mobile": "9122872249", "email": "rabinabharti231291@gmail.com", "daysPending": 9},
    {"name": "Sunita Devi", "district": "PATNA", "block": "PATNA_WEST", "facility": "PHC, PATNA", "mobile": "7654321098", "email": "sunita.devi@gmail.com", "daysPending": 12},
    {"name": "Manoj Yadav", "district": "GAYA", "block": "GAYA_NORTH", "facility": "RH, GAYA", "mobile": "6543210987", "email": "manoj.yadav@gmail.com", "daysPending": 8}
  ],
  facilityTypes: [
    {"type": "PHC", "count": 156, "reported": 124},
    {"type": "CHC", "count": 142, "reported": 118},
    {"type": "DH", "count": 38, "reported": 32},
    {"type": "RH", "count": 45, "reported": 38},
    {"type": "SDH", "count": 41, "reported": 35},
    {"type": "MC", "count": 20, "reported": 17}
  ],
  monthlyTrends: [
    {"month": "April 2025", "reported": 398, "total": 442},
    {"month": "May 2025", "reported": 412, "total": 442},
    {"month": "June 2025", "reported": 385, "total": 442},
    {"month": "July 2025", "reported": 401, "total": 442},
    {"month": "August 2025", "reported": 364, "total": 442}
  ],
  recentSubmissions: [
    {"counselor": "Dhiraj Kumar", "district": "LAKHISARAI", "time": "06:25 AM", "date": "2025-09-05"},
    {"counselor": "Divya kumari", "district": "MUZAFFARPUR", "time": "06:15 AM", "date": "2025-09-05"},
    {"counselor": "Mukesh Tiwari", "district": "BHOJPUR", "time": "03:35 AM", "date": "2025-09-05"},
    {"counselor": "Anita kumari", "district": "NALANDA", "time": "14:32 PM", "date": "2025-09-04"},
    {"counselor": "Onkar Nath Jha", "district": "SAMASTIPUR", "time": "12:03 PM", "date": "2025-09-04"}
  ]
};

// Extended district data
const allBiharDistricts = [
  "ARARIA", "ARWAL", "AURANGABAD", "BANKA", "BEGUSARAI", "BHAGALPUR", 
  "BHOJPUR", "BUXAR", "DARBHANGA", "EAST_CHAMPARAN", "GAYA", "GOPALGANJ", 
  "JAMUI", "JEHANABAD", "KAIMUR", "KATIHAR", "KHAGARIA", "KISHANGANJ", 
  "LAKHISARAI", "MADHEPURA", "MADHUBANI", "MUNGER", "MUZAFFARPUR", 
  "NALANDA", "NAWADA", "PATNA", "PURNIA", "ROHTAS", "SAHARSA", 
  "SAMASTIPUR", "SARAN", "SHEIKHPURA", "SHEOHAR", "SITAMARHI", 
  "SIWAN", "SUPAUL", "VAISHALI", "WEST_CHAMPARAN"
];

// Mock data for blocks and facilities
const mockBlocks = {
  'PATNA': ['PATNA_SADAR', 'PATNA_CENTRAL', 'PATNA_EAST', 'PATNA_WEST'],
  'GAYA': ['GAYA_CENTRAL', 'GAYA_NORTH', 'GAYA_SOUTH', 'GAYA_EAST'],
  'NALANDA': ['CHANDI', 'ASTHAWAN', 'BIND', 'KARAI_PARSURAI'],
  'default': ['CENTRAL', 'EAST', 'WEST', 'NORTH', 'SOUTH', 'SADAR']
};

const facilityTypes = ['PHC', 'CHC', 'DH', 'SDH', 'RH', 'MC'];

// Global state
let selectedFilters = {
  district: '',
  block: '',
  facility: '',
  counselor: '',
  month: '2025-08'
};

let currentLanguage = 'en';
let charts = {};
let filteredReportedData = [];
let filteredPendingData = [];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing Bihar Family Planning Dashboard...');
  
  initializeFilters();
  createBiharMap();
  populateDistrictPerformance();
  populateRecentSubmissions();
  updateMetrics();
  createAnalyticsCharts();
  setupEventListeners();
  
  console.log('Dashboard initialized successfully');
});

// Initialize filters
function initializeFilters() {
  const districtFilter = document.getElementById('district-filter');
  
  // Populate district dropdown
  allBiharDistricts.forEach(district => {
    const option = document.createElement('option');
    option.value = district;
    option.textContent = district.replace(/_/g, ' ');
    districtFilter.appendChild(option);
  });
}

// Setup event listeners
function setupEventListeners() {
  // Filter events
  const districtFilter = document.getElementById('district-filter');
  const blockFilter = document.getElementById('block-filter');
  const facilityFilter = document.getElementById('facility-filter');
  const counselorFilter = document.getElementById('counselor-filter');
  const monthFilter = document.getElementById('month-filter');
  
  if (districtFilter) {
    districtFilter.addEventListener('change', handleDistrictChange);
  }
  if (blockFilter) {
    blockFilter.addEventListener('change', handleBlockChange);
  }
  if (facilityFilter) {
    facilityFilter.addEventListener('change', handleFacilityChange);
  }
  if (counselorFilter) {
    counselorFilter.addEventListener('change', handleCounselorChange);
  }
  if (monthFilter) {
    monthFilter.addEventListener('change', handleMonthChange);
  }
  
  // Reporting statistics button - FIXED
  const reportingButton = document.getElementById('reporting-stats-button');
  if (reportingButton) {
    reportingButton.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Reporting stats button clicked');
      openReportingModal();
    });
  }
  
  // Modal events - FIXED
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.querySelector('.modal-backdrop');
  
  if (modalClose) {
    modalClose.addEventListener('click', function(e) {
      e.preventDefault();
      closeReportingModal();
    });
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeReportingModal);
  }
  
  // Tab switching - FIXED
  const tabButtons = document.querySelectorAll('.tab-button');
  tabButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      switchTab(e);
    });
  });
  
  // Search events
  const reportedSearch = document.getElementById('reported-search');
  const pendingSearch = document.getElementById('pending-search');
  
  if (reportedSearch) {
    reportedSearch.addEventListener('input', searchReportedCounselors);
  }
  if (pendingSearch) {
    pendingSearch.addEventListener('input', searchPendingCounselors);
  }
  
  // Export events
  const exportExcel = document.getElementById('export-excel');
  const exportPdf = document.getElementById('export-pdf');
  const exportReported = document.getElementById('export-reported');
  const exportPending = document.getElementById('export-pending');
  
  if (exportExcel) {
    exportExcel.addEventListener('click', () => exportData('excel'));
  }
  if (exportPdf) {
    exportPdf.addEventListener('click', () => exportData('pdf'));
  }
  if (exportReported) {
    exportReported.addEventListener('click', () => exportModalData('reported'));
  }
  if (exportPending) {
    exportPending.addEventListener('click', () => exportModalData('pending'));
  }
  
  // Bulk reminder
  const bulkReminderBtn = document.getElementById('bulk-reminder');
  if (bulkReminderBtn) {
    bulkReminderBtn.addEventListener('click', sendBulkReminder);
  }
  
  // Language toggle - FIXED
  const languageToggle = document.getElementById('language-toggle');
  if (languageToggle) {
    languageToggle.addEventListener('click', function(e) {
      e.preventDefault();
      toggleLanguage();
    });
  }
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyboard);
  
  console.log('Event listeners setup completed');
}

// Filter handlers
function handleDistrictChange(e) {
  selectedFilters.district = e.target.value;
  console.log('District changed to:', selectedFilters.district);
  
  // Clear dependent filters
  clearDependentFilters(['block', 'facility', 'counselor']);
  
  if (selectedFilters.district) {
    populateBlocks();
    enableFilter('block-filter');
  } else {
    disableFilter('block-filter');
  }
  
  updateMapHighlight(selectedFilters.district);
  updateMetrics();
}

function handleBlockChange(e) {
  selectedFilters.block = e.target.value;
  console.log('Block changed to:', selectedFilters.block);
  
  clearDependentFilters(['facility', 'counselor']);
  
  if (selectedFilters.block) {
    populateFacilities();
    enableFilter('facility-filter');
  } else {
    disableFilter('facility-filter');
  }
  
  updateMetrics();
}

function handleFacilityChange(e) {
  selectedFilters.facility = e.target.value;
  console.log('Facility changed to:', selectedFilters.facility);
  
  clearDependentFilters(['counselor']);
  
  if (selectedFilters.facility) {
    populateCounselors();
    enableFilter('counselor-filter');
  } else {
    disableFilter('counselor-filter');
  }
  
  updateMetrics();
}

function handleCounselorChange(e) {
  selectedFilters.counselor = e.target.value;
  console.log('Counselor changed to:', selectedFilters.counselor);
  updateMetrics();
}

function handleMonthChange(e) {
  selectedFilters.month = e.target.value;
  console.log('Month changed to:', selectedFilters.month);
  updateMetrics();
  updateAnalyticsCharts();
}

// Helper functions for filters
function clearDependentFilters(filters) {
  const filterMap = {
    'block': 'block-filter',
    'facility': 'facility-filter',
    'counselor': 'counselor-filter'
  };
  
  filters.forEach(filterType => {
    const element = document.getElementById(filterMap[filterType]);
    if (element) {
      const defaultText = filterType.charAt(0).toUpperCase() + filterType.slice(1);
      element.innerHTML = `<option value="">Select ${defaultText}</option>`;
      selectedFilters[filterType] = '';
      disableFilter(filterMap[filterType]);
    }
  });
}

function enableFilter(filterId) {
  const element = document.getElementById(filterId);
  if (element) {
    element.disabled = false;
  }
}

function disableFilter(filterId) {
  const element = document.getElementById(filterId);
  if (element) {
    element.disabled = true;
  }
}

function populateBlocks() {
  const blockFilter = document.getElementById('block-filter');
  const blocks = mockBlocks[selectedFilters.district] || mockBlocks['default'];
  
  blockFilter.innerHTML = '<option value="">Select Block</option>';
  blocks.forEach(block => {
    const option = document.createElement('option');
    option.value = block;
    option.textContent = block.replace(/_/g, ' ');
    blockFilter.appendChild(option);
  });
}

function populateFacilities() {
  const facilityFilter = document.getElementById('facility-filter');
  
  facilityFilter.innerHTML = '<option value="">Select Facility</option>';
  facilityTypes.forEach(type => {
    const option = document.createElement('option');
    const facilityName = `${type}, ${selectedFilters.block}`;
    option.value = facilityName;
    option.textContent = facilityName;
    facilityFilter.appendChild(option);
  });
}

function populateCounselors() {
  const counselorFilter = document.getElementById('counselor-filter');
  const mockCounselors = ['Dr. Priya Sharma', 'Rajesh Kumar', 'Sunita Devi', 'Amit Singh'];
  
  counselorFilter.innerHTML = '<option value="">Select Counselor</option>';
  mockCounselors.forEach(counselor => {
    const option = document.createElement('option');
    option.value = counselor;
    option.textContent = counselor;
    counselorFilter.appendChild(option);
  });
}

// Create Bihar Map
function createBiharMap() {
  const mapContainer = document.getElementById('bihar-map');
  
  allBiharDistricts.forEach((district, index) => {
    const region = document.createElement('div');
    region.className = 'district-region';
    region.setAttribute('data-district', district);
    region.textContent = district.slice(0, 8);
    
    // Calculate reporting rate for color coding
    const districtData = appData.districts.find(d => d.name === district);
    let reportingRate = 0;
    let totalCounselors = 0;
    let reportedCounselors = 0;
    
    if (districtData) {
      totalCounselors = districtData.counselors;
      reportedCounselors = districtData.reported;
      reportingRate = (reportedCounselors / totalCounselors) * 100;
    } else {
      // Generate mock data for districts not in the main dataset
      totalCounselors = Math.floor(Math.random() * 20) + 5;
      reportedCounselors = Math.floor(totalCounselors * (0.3 + Math.random() * 0.6));
      reportingRate = (reportedCounselors / totalCounselors) * 100;
    }
    
    // Set color based on reporting rate
    if (reportingRate >= 80) {
      region.style.backgroundColor = '#2E7D32'; // Green
    } else if (reportingRate >= 50) {
      region.style.backgroundColor = '#F57C00'; // Yellow
    } else if (reportingRate > 0) {
      region.style.backgroundColor = '#D32F2F'; // Red
    } else {
      region.style.backgroundColor = '#757575'; // Gray
    }
    
    // Add event listeners - FIXED
    region.addEventListener('click', function() {
      selectDistrict(district);
    });
    region.addEventListener('mouseenter', function(e) {
      showMapTooltip(e, district, totalCounselors, reportedCounselors, reportingRate);
    });
    region.addEventListener('mouseleave', hideMapTooltip);
    region.addEventListener('mousemove', moveMapTooltip);
    
    mapContainer.appendChild(region);
  });
}

// Map interaction functions - FIXED
function selectDistrict(district) {
  console.log('District selected from map:', district);
  
  // Update district filter
  document.getElementById('district-filter').value = district;
  selectedFilters.district = district;
  
  // Update map visual
  updateMapHighlight(district);
  
  // Trigger dependent updates
  handleDistrictChange({ target: { value: district } });
}

function updateMapHighlight(district) {
  document.querySelectorAll('.district-region').forEach(region => {
    region.classList.remove('selected');
  });
  
  if (district) {
    const selectedRegion = document.querySelector(`[data-district="${district}"]`);
    if (selectedRegion) {
      selectedRegion.classList.add('selected');
    }
  }
}

function showMapTooltip(event, district, total, reported, rate) {
  const tooltip = document.getElementById('map-tooltip');
  const header = document.getElementById('tooltip-header');
  const totalSpan = document.getElementById('tooltip-total');
  const reportedSpan = document.getElementById('tooltip-reported');
  const rateSpan = document.getElementById('tooltip-rate');
  
  if (tooltip && header && totalSpan && reportedSpan && rateSpan) {
    header.textContent = district.replace(/_/g, ' ');
    totalSpan.textContent = total;
    reportedSpan.textContent = reported;
    rateSpan.textContent = `${rate.toFixed(1)}%`;
    
    tooltip.classList.add('visible');
    moveMapTooltip(event);
  }
}

function hideMapTooltip() {
  const tooltip = document.getElementById('map-tooltip');
  if (tooltip) {
    tooltip.classList.remove('visible');
  }
}

function moveMapTooltip(event) {
  const tooltip = document.getElementById('map-tooltip');
  if (tooltip) {
    tooltip.style.left = (event.pageX + 10) + 'px';
    tooltip.style.top = (event.pageY - 10) + 'px';
  }
}

// Populate district performance
function populateDistrictPerformance() {
  const container = document.getElementById('district-performance');
  
  // Sort districts by reporting rate
  const sortedDistricts = appData.districts
    .map(d => ({
      ...d,
      rate: (d.reported / d.counselors) * 100
    }))
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 5);
  
  if (container) {
    container.innerHTML = '';
    sortedDistricts.forEach(district => {
      const item = document.createElement('div');
      item.className = 'district-item';
      item.innerHTML = `
        <span class="district-name">${district.name.replace(/_/g, ' ')}</span>
        <span class="district-rate">${district.rate.toFixed(1)}%</span>
      `;
      container.appendChild(item);
    });
  }
}

// Populate recent submissions
function populateRecentSubmissions() {
  const container = document.getElementById('recent-timeline');
  
  if (container) {
    container.innerHTML = '';
    appData.recentSubmissions.forEach(submission => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.innerHTML = `
        <div class="timeline-counselor">${submission.counselor}</div>
        <div class="timeline-details">${submission.district} • ${submission.date} • ${submission.time}</div>
      `;
      container.appendChild(item);
    });
  }
}

// Update metrics
function updateMetrics() {
  const totalElement = document.getElementById('total-counselors');
  const submittedElement = document.getElementById('reports-submitted');
  const pendingElement = document.getElementById('pending-reports');
  const rateElement = document.getElementById('reporting-rate');
  
  let total = appData.totalCounselors;
  let submitted = appData.reportedCounselors.length;
  let pending = appData.pendingCounselors.length;
  
  // Filter based on selected district if any
  if (selectedFilters.district) {
    const districtData = appData.districts.find(d => d.name === selectedFilters.district);
    if (districtData) {
      total = districtData.counselors;
      submitted = districtData.reported;
      pending = districtData.pending;
    }
  }
  
  const rate = total > 0 ? ((submitted / total) * 100).toFixed(1) : 0;
  
  if (totalElement) totalElement.textContent = total;
  if (submittedElement) submittedElement.textContent = submitted;
  if (pendingElement) pendingElement.textContent = pending;
  if (rateElement) rateElement.textContent = `${rate}%`;
}

// Create analytics charts
function createAnalyticsCharts() {
  createDistrictTrendsChart();
  createMonthlyTimelineChart();
  createFacilityDistributionChart();
}

function createDistrictTrendsChart() {
  const canvas = document.getElementById('district-trends-chart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const districtNames = appData.districts.map(d => d.name.slice(0, 8));
  const reportedData = appData.districts.map(d => d.reported);
  const pendingData = appData.districts.map(d => d.pending);
  
  charts.districtTrends = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: districtNames,
      datasets: [{
        label: 'Reported',
        data: reportedData,
        backgroundColor: '#1FB8CD'
      }, {
        label: 'Pending',
        data: pendingData,
        backgroundColor: '#B4413C'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          stacked: true
        },
        y: {
          stacked: true,
          beginAtZero: true
        }
      }
    }
  });
}

function createMonthlyTimelineChart() {
  const canvas = document.getElementById('monthly-timeline-chart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const months = appData.monthlyTrends.map(m => m.month.slice(0, 8));
  const reportedData = appData.monthlyTrends.map(m => m.reported);
  const totalData = appData.monthlyTrends.map(m => m.total);
  
  charts.monthlyTimeline = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Reported',
        data: reportedData,
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4,
        fill: true
      }, {
        label: 'Total',
        data: totalData,
        borderColor: '#FFC185',
        backgroundColor: 'rgba(255, 193, 133, 0.1)',
        tension: 0.4,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function createFacilityDistributionChart() {
  const canvas = document.getElementById('facility-distribution-chart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const labels = appData.facilityTypes.map(f => f.type);
  const data = appData.facilityTypes.map(f => f.count);
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'];
  
  charts.facilityDistribution = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, labels.length),
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  });
}

function updateAnalyticsCharts() {
  // Update charts based on selected month/filters
  if (charts.monthlyTimeline) {
    charts.monthlyTimeline.update();
  }
}

// Reporting modal functions - FIXED
function openReportingModal() {
  console.log('Opening reporting modal');
  const modal = document.getElementById('reporting-modal');
  
  if (!modal) {
    console.error('Reporting modal not found');
    return;
  }
  
  // Update counts
  const reportedTabCount = document.getElementById('reported-tab-count');
  const pendingTabCount = document.getElementById('pending-tab-count');
  
  if (reportedTabCount) {
    reportedTabCount.textContent = appData.reportedCounselors.length;
  }
  if (pendingTabCount) {
    pendingTabCount.textContent = appData.pendingCounselors.length;
  }
  
  // Populate tables
  populateReportedTable();
  populatePendingTable();
  
  modal.classList.remove('hidden');
  
  // Set default active tab
  const reportedTab = document.querySelector('[data-tab="reported"]');
  const reportedContent = document.getElementById('reported-tab');
  if (reportedTab && reportedContent) {
    reportedTab.classList.add('active');
    reportedContent.classList.add('active');
  }
}

function closeReportingModal() {
  const modal = document.getElementById('reporting-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function switchTab(e) {
  const button = e.target.closest('.tab-button');
  if (!button) return;
  
  const tabName = button.getAttribute('data-tab');
  console.log('Switching to tab:', tabName);
  
  // Update tab buttons
  document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  
  // Update tab content
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  const targetTab = document.getElementById(`${tabName}-tab`);
  if (targetTab) {
    targetTab.classList.add('active');
  }
}

function populateReportedTable() {
  filteredReportedData = [...appData.reportedCounselors];
  renderReportedTable(filteredReportedData);
}

function populatePendingTable() {
  filteredPendingData = [...appData.pendingCounselors];
  renderPendingTable(filteredPendingData);
}

function renderReportedTable(data) {
  const tbody = document.getElementById('reported-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  data.forEach(counselor => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${counselor.name}</td>
      <td>${counselor.district}</td>
      <td>${counselor.block}</td>
      <td>${counselor.facility}</td>
      <td>${counselor.submissionDate}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderPendingTable(data) {
  const tbody = document.getElementById('pending-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  data.forEach(counselor => {
    const row = document.createElement('tr');
    row.className = 'blinking';
    row.innerHTML = `
      <td>${counselor.name}</td>
      <td>${counselor.district}</td>
      <td>${counselor.block}</td>
      <td>${counselor.facility}</td>
      <td>${counselor.mobile}</td>
      <td>${counselor.email}</td>
      <td>
        <button class="remind-btn" onclick="sendReminder('${counselor.name}', '${counselor.mobile}', '${counselor.email}')">
          <i class="fas fa-envelope"></i> Remind
        </button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Search functions
function searchReportedCounselors(e) {
  const searchTerm = e.target.value.toLowerCase();
  
  if (searchTerm === '') {
    renderReportedTable(appData.reportedCounselors);
  } else {
    const filtered = appData.reportedCounselors.filter(counselor => 
      counselor.name.toLowerCase().includes(searchTerm) ||
      counselor.district.toLowerCase().includes(searchTerm) ||
      counselor.block.toLowerCase().includes(searchTerm) ||
      counselor.facility.toLowerCase().includes(searchTerm)
    );
    renderReportedTable(filtered);
  }
}

function searchPendingCounselors(e) {
  const searchTerm = e.target.value.toLowerCase();
  
  if (searchTerm === '') {
    renderPendingTable(appData.pendingCounselors);
  } else {
    const filtered = appData.pendingCounselors.filter(counselor => 
      counselor.name.toLowerCase().includes(searchTerm) ||
      counselor.district.toLowerCase().includes(searchTerm) ||
      counselor.block.toLowerCase().includes(searchTerm) ||
      counselor.facility.toLowerCase().includes(searchTerm)
    );
    renderPendingTable(filtered);
  }
}

// Export functions
function exportData(format) {
  const data = {
    totalCounselors: appData.totalCounselors,
    reportedCount: appData.reportedCounselors.length,
    pendingCount: appData.pendingCounselors.length,
    reportingRate: ((appData.reportedCounselors.length / appData.totalCounselors) * 100).toFixed(1),
    districts: appData.districts,
    month: selectedFilters.month
  };
  
  console.log(`Exporting dashboard data as ${format}:`, data);
  alert(`Dashboard data exported as ${format.toUpperCase()}`);
}

function exportModalData(tabType) {
  const data = tabType === 'reported' ? appData.reportedCounselors : appData.pendingCounselors;
  console.log(`Exporting ${tabType} counselors data:`, data);
  alert(`${tabType === 'reported' ? 'Reported' : 'Pending'} counselors data exported`);
}

// Reminder functions
function sendReminder(name, mobile, email) {
  console.log(`Sending reminder to ${name} (${mobile}, ${email})`);
  alert(`Reminder sent to ${name} successfully!`);
}

function sendBulkReminder() {
  console.log('Sending bulk reminder to all pending counselors');
  alert(`Bulk reminder sent to ${appData.pendingCounselors.length} counselors successfully!`);
}

// Language toggle - FIXED
function toggleLanguage() {
  currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
  const button = document.getElementById('language-toggle');
  const span = button.querySelector('span');
  
  if (currentLanguage === 'hi') {
    span.textContent = 'English';
    console.log('Switched to Hindi interface');
  } else {
    span.textContent = 'हिंदी';
    console.log('Switched to English interface');
  }
}

// Keyboard navigation
function handleKeyboard(e) {
  if (e.key === 'Escape') {
    closeReportingModal();
  }
}

// Error handling
window.addEventListener('error', function(e) {
  console.error('Dashboard Error:', e.error);
});

// Resize handler for charts
window.addEventListener('resize', function() {
  Object.values(charts).forEach(chart => {
    if (chart) {
      chart.resize();
    }
  });
});

console.log('Bihar Family Planning Dashboard JavaScript loaded successfully');