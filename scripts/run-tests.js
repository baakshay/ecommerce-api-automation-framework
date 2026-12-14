const fs = require("fs");
const path = require("path");
const newman = require("newman");

const reportsDir = path.join(__dirname, "..", "reports");
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const reportPath = path.join(reportsDir, `ecom-api-report-${timestamp}.html`);
const latestReportPath = path.join(reportsDir, "latest-report.html");

const envVars = [];
if (process.env.API_EMAIL) {
  envVars.push({ key: "userEmail", value: process.env.API_EMAIL });
}
if (process.env.API_PASSWORD) {
  envVars.push({ key: "userPassword", value: process.env.API_PASSWORD });
}
if (process.env.BASE_URL) {
  envVars.push({ key: "baseUrl", value: process.env.BASE_URL });
}

if (!process.env.API_EMAIL || !process.env.API_PASSWORD) {
  console.warn("⚠️ Warning: API_EMAIL or API_PASSWORD env variable not set. Falling back to environment JSON file.");
}

newman.run(
  {
    collection: path.join(__dirname, "..", "collections", "Ecom.postman_collection.json"),
    environment: path.join(__dirname, "..", "environments", "qa.postman_environment.json"),
    iterationData: path.join(__dirname, "..", "data", "order_testdata.csv"),
    envVar: envVars,
    reporters: ["cli", "htmlextra"],
    reporter: {
      htmlextra: {
        export: latestReportPath,
        title: "E-Commerce REST API Automation Report",
        browserTitle: "E-Commerce API Report",
        showOnlyFails: false,
        darkTheme: true
      }
    }
  },
  (err, summary) => {
    if (err) {
      console.error("❌ Newman execution error:", err);
      process.exit(1);
    }

    // Timestamped backup report banavnyasathi
    if (fs.existsSync(latestReportPath)) {
      fs.copyFileSync(latestReportPath, reportPath);
    }

    const stats = summary.run.stats;
    console.log("\n=== Execution Summary ===");
    console.log(`Iterations: ${stats.iterations.total}`);
    console.log(`Requests:   ${stats.requests.total} (Failed: ${stats.requests.failed})`);
    console.log(`Assertions: ${stats.assertions.total} (Failed: ${stats.assertions.failed})`);
    console.log(`Report:     ${latestReportPath}\n`);

    if (summary.run.failures && summary.run.failures.length > 0) {
      console.error(`❌ Test suite failed with ${summary.run.failures.length} failure(s).`);
      process.exit(1);
    }

    console.log("✅ All API tests passed successfully!");
  }
);