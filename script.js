const pumpToggleBtn = document.getElementById("pumpToggleBtn");
const systemStatus = document.getElementById("systemStatus");
const pumpDescription = document.getElementById("pumpDescription");
const moistureValue = document.getElementById("moistureValue");
const tempValue = document.getElementById("tempValue");
const flowValue = document.getElementById("flowValue");
const activityLog = document.getElementById("activityLog");

let isPumpOn = false;
let soilMoisture = 42;
let temperature = 29.5;

function addLog(message) {
  const time = new Date().toLocaleTimeString();
  const item = document.createElement("li");
  item.textContent = `[${time}] ${message}`;
  activityLog.prepend(item);
}

function updateUI() {
  if (isPumpOn) {
    systemStatus.textContent = "Pump ON";
    systemStatus.classList.add("on");
    pumpDescription.textContent = "Watering zones are active.";
    pumpToggleBtn.textContent = "Turn Pump OFF";
    pumpToggleBtn.classList.add("running");
    flowValue.textContent = "14.5 L/min";
  } else {
    systemStatus.textContent = "Pump OFF";
    systemStatus.classList.remove("on");
    pumpDescription.textContent = "Irrigation is currently stopped.";
    pumpToggleBtn.textContent = "Turn Pump ON";
    pumpToggleBtn.classList.remove("running");
    flowValue.textContent = "0.0 L/min";
  }

  moistureValue.textContent = `${Math.round(soilMoisture)}%`;
  tempValue.textContent = `${temperature.toFixed(1)}°C`;
}

pumpToggleBtn.addEventListener("click", () => {
  isPumpOn = !isPumpOn;
  addLog(isPumpOn ? "Water pump turned ON." : "Water pump turned OFF.");
  updateUI();
});

// Simulated sensor update every 3 seconds
setInterval(() => {
  if (isPumpOn) {
    soilMoisture = Math.min(95, soilMoisture + 2.5);
  } else {
    soilMoisture = Math.max(15, soilMoisture - 0.6);
  }

  // Slight natural fluctuation in temperature
  const delta = (Math.random() - 0.5) * 0.4;
  temperature = Math.min(42, Math.max(18, temperature + delta));

  updateUI();
}, 3000);

updateUI();