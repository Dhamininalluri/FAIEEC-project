let chart;

function analyzeFile() {
    const file = document.getElementById("fileInput").files[0];

    if (!file) {
        alert("Upload a file first!");
        return;
    }

    const sizeKB = (file.size / 1024).toFixed(2);
    const type = file.type || "Unknown";

    // 🔹 Simulated Edge AI Risk Detection
    let risk = "Low";
    let riskScore = 20;

    if (sizeKB > 5000) {
        risk = "High";
        riskScore = 90;
    } else if (type === "" || type === "application/octet-stream") {
        risk = "Medium";
        riskScore = 60;
    }

    // Display metadata
    document.getElementById("metadata").textContent = 
        `File Name: ${file.name}
File Size: ${sizeKB} KB
File Type: ${type}`;

    document.getElementById("risk").textContent = 
        `${risk} Risk (${riskScore}%)`;

    // 🔹 Graph (File Size vs Risk)
    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['File Size (KB)', 'Risk Score'],
            datasets: [{
                label: 'Analysis',
                data: [sizeKB, riskScore]
            }]
        }
    });
}