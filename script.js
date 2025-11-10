const prices = {
  Wheat: [2200, 2250, 2300, 2400, 2500, 2592],
  Rice: [2600, 2620, 2635, 2700, 2788],
  Maize: [1800, 1900, 1950, 2000, 2081],
  Sugarcane: [3400, 3450, 3550, 3655],
  Mustard: [4600, 4700, 4750, 4807],
};

let chart;

// Chart render function
function renderChart(crop) {
  const ctx = document.getElementById('priceChart').getContext('2d');
  if (chart) chart.destroy();
  
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Today"],
      datasets: [{
        label: `${crop} Price (₹/quintal)`,
        data: prices[crop],
        borderColor: '#2a8f3c',
        fill: false,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      scales: { 
        y: { beginAtZero: false } 
      }
    }
  });

  document.getElementById('crop-title').innerText = `${crop} Price Trend`;
}

// Crop click listener
document.querySelectorAll('#crop-list li').forEach(li => {
  li.addEventListener('click', () => {
    renderChart(li.dataset.crop);
  });
});

// Popup handling
const popup = document.getElementById('login-popup');
document.getElementById('login-btn').onclick = () => popup.classList.remove('hidden');
document.getElementById('close-popup').onclick = () => popup.classList.add('hidden');

// Create account (local demo)
document.getElementById('create-account').onclick = () => {
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const password = document.getElementById('password').value;

  if (name && phone && password) {
    localStorage.setItem('user', JSON.stringify({ name, phone }));
    alert('Account created successfully!');
    popup.classList.add('hidden');
  } else {
    alert('Please fill all fields');
  }
};

// Language translation
const translations = {
  hi: {
    "Nearby Mandi:": "नज़दीकी मंडी:",
    "Select a crop to view price trend": "फसल चुनें और भाव देखें"
  },
  mr: {
    "Nearby Mandi:": "जवळची बाजारपेठ:",
    "Select a crop to view price trend": "पिक निवडा आणि भाव पहा"
  }
};

document.getElementById('language-select').addEventListener('change', (e) => {
  const lang = e.target.value;

  document.getElementById('nearby').innerText =
    translations[lang]?.["Nearby Mandi:"] || "Nearby Mandi:";

  document.getElementById('crop-title').innerText =
    translations[lang]?.["Select a crop to view price trend"] ||
    "Select a crop to view price trend";
});
