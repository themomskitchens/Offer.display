// ===== CONFIGURATION =====
const TOTAL_VOUCHERS = 50;

// Replace this with your published Google Sheet JSON or CSV URL
const sheetURL = "YOUR_GOOGLE_SHEET_JSON_URL";

// ===== MAIN FUNCTION =====
async function updateData() {
  try {
    const res = await fetch(sheetURL);
    const data = await res.json();

    // Count how many vouchers are assigned
    let issued = data.length;
    let remaining = TOTAL_VOUCHERS - issued;
    if (remaining < 0) remaining = 0;

    // Update counter
    const counter = document.getElementById("remaining");
    counter.textContent = remaining + " Left";

    // Update progress bar
    const progress = document.getElementById("progressBar");
    const percent = (issued / TOTAL_VOUCHERS) * 100;
    progress.style.width = percent + "%";

    // LED + color changes
    const led = document.getElementById("led");
    if (remaining <= 10 && remaining > 0) {
      led.style.background = "#ff8800";
      led.style.boxShadow = "0 0 20px #ff8800";
      counter.style.color = "#ff8800";
    } else if (remaining === 0) {
      led.style.background = "#ff0000";
      led.style.boxShadow = "0 0 25px #ff0000";
      counter.style.color = "#ff0000";
      counter.textContent = "OFFER CLOSED";
    } else {
      led.style.background = "#00ff00";
      led.style.boxShadow = "0 0 25px #00ff00";
      counter.style.color = "#00ff99";
    }
  } catch (err) {
    document.getElementById("remaining").textContent = "Error Loading Data";
    console.error(err);
  }
}

// ===== REFRESH EVERY 5 SECONDS =====
updateData();
setInterval(updateData, 5000);
