function randomLatency() {
  return Math.floor(Math.random() * 220) + 120;
}
function classifyIncident(text) {
  const lower = text.toLowerCase();
  let cause = "Equipment - Unknown";
  const tags = [];
  const recommendations = [];
  if (lower.includes("storm") || lower.includes("wind") || lower.includes("lightning") || lower.includes("weather")) {
    cause = "Weather - Storm";
    tags.push("weather", "storm");
    recommendations.push("Validate latest weather feed integration and ensure crews are staged in high-risk zones.");
  }
  if (lower.includes("tree") || lower.includes("vegetation") || lower.includes("branch")) {
    cause = "Vegetation Contact";
    tags.push("vegetation");
    recommendations.push("Check vegetation management backlog and validate recent patrols on this circuit.");
  }
  if (lower.includes("transformer") || lower.includes("equipment failure") || lower.includes("insulator")) {
    cause = "Equipment Failure";
    tags.push("asset health");
    recommendations.push("Create a follow-up work order to inspect and replace affected assets.");
  }
  if (lower.includes("wildfire") || lower.includes("fire")) {
    tags.push("wildfire risk");
    recommendations.push("Notify wildfire operations and confirm patrol completion before re-energization.");
  }
  if (!tags.length) {
    tags.push("triage");
    recommendations.push("Escalate to control center for additional SCADA / field data.");
  }
  return { cause, tags, recommendations };
}
window.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("mainInput");
  const sampleBtn = document.getElementById("sampleBtn");
  const clearBtn = document.getElementById("clearBtn");
  const runBtn = document.getElementById("runBtn");
  const extraControls = document.getElementById("extraControls");
  const outputPanel = document.getElementById("outputPanel");
  const outputBody = document.getElementById("outputBody");
  const metricConfidence = document.getElementById("metricConfidence");
  const metricLatency = document.getElementById("metricLatency");
  const metricPattern = document.getElementById("metricPattern");
  extraControls.innerHTML = `
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <div class="field" style="flex:1;">
        <label for="region">Region</label>
        <input id="region" placeholder="e.g., North Bay, Toronto, Bay Area" />
      </div>
      <div class="field" style="flex:1;">
        <label for="circuit">Circuit / Feeder</label>
        <input id="circuit" placeholder="e.g., Line 1234" />
      </div>
    </div>
  `;
  const regionInput = document.getElementById("region");
  const circuitInput = document.getElementById("circuit");
  sampleBtn.addEventListener("click", () => {
    input.value = "Multiple outages reported after a wind storm with gusts over 70 km/h. Field teams observed tree branches on lines and a failed pole-top transformer on the 12kV feeder.";
    regionInput.value = "North Bay";
    circuitInput.value = "Feeder NB-12-07";
  });
  clearBtn.addEventListener("click", () => {
    input.value = "";
    regionInput.value = "";
    circuitInput.value = "";
    outputBody.innerHTML = "<p>Paste an incident description to simulate how AI could suggest a likely cause and operations playbook for utilities.</p>";
    outputPanel.querySelector(".output-header").innerHTML = '<span>Awaiting input...</span><span class="chip">No run yet</span>';
    metricConfidence.textContent = "-";
    metricLatency.textContent = "-";
    metricPattern.textContent = "-";
  });
  runBtn.addEventListener("click", () => {
    const text = input.value;
    const { cause, tags, recommendations } = classifyIncident(text);
    const latency = randomLatency();
    outputPanel.querySelector(".output-header").innerHTML =
      '<span>Incident classification (simulated)</span><span class="chip">' + cause + '</span>';
    let bodyHtml = "";
    bodyHtml += "<p><strong>Location context</strong><br>";
    bodyHtml += "Region: <strong>" + (regionInput.value || "Unknown") + "</strong> • ";
    bodyHtml += "Circuit: <strong>" + (circuitInput.value || "Unknown") + "</strong></p>";
    bodyHtml += "<p><strong>Likely cause</strong><br>" + cause + "</p>";
    bodyHtml += "<p><strong>Tags</strong></p><div class='tags-row'>";
    tags.forEach(t => { bodyHtml += "<span class='tag'>" + t + "</span>"; });
    bodyHtml += "</div>";
    bodyHtml += "<p><strong>Recommended next actions</strong></p><ul>";
    recommendations.forEach(r => { bodyHtml += "<li>" + r + "</li>"; });
    bodyHtml += "</ul>";
    outputBody.innerHTML = bodyHtml;
    metricConfidence.textContent = "N/A (heuristic)";
    metricLatency.textContent = latency.toString();
    metricPattern.textContent = "Utilities • Incident Pattern";
  });
});