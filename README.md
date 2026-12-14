# E-Commerce REST API Automation Framework

![API Tests CI](https://github.com/baakshay/ecommerce-api-automation-framework/actions/workflows/api-tests.yml/badge.svg)

End-to-end **Data-Driven REST API Automation Framework** validating the complete e-commerce order lifecycle using **Postman**, **Newman**, **Node.js**, **Jenkins**, and **GitHub Actions**.

## Architecture & Request Chaining Flow

```mermaid
flowchart LR
    A[POST Login] -->|Extract JWT Token & userId| B[POST Create Product]
    B -->|Extract productId| C[POST Create Order]
    C -->|Extract orderId| D[GET Order Details]
    D -->|Verify Data Parity| E[DELETE Order & Product]
    E -->|Verify Teardown 404| F[HTML Extra Report]
```

## Tech Stack
* **API Authoring & Assertions:** Postman, JavaScript (Chai Assertions, Ajv JSON Schema)
* **Test Execution:** Newman CLI & Custom Node.js Runner (`scripts/run-tests.js`)
* **Data-Driven Testing:** CSV Iteration Data (`data/order_testdata.csv`)
* **Reporting:** Newman HTML Extra Reporter
* **CI/CD:** GitHub Actions & Declarative Jenkins Pipeline (`Jenkinsfile`)

## Local Setup & Execution

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set credentials and run the Data-Driven suite (Windows PowerShell):**
   ```powershell
   $env:API_EMAIL="your_email@example.com"
   $env:API_PASSWORD="your_password"
   npm run test:runner
   ```

3. **View report:**
   Open `reports/latest-report.html` in any browser.


## Execution Report Preview
![Newman HTML Report](docs/images/report-summary.png)


## Jenkins CI/CD Pipeline Execution
![Jenkins Pipeline Overview](docs/images/jenkins-pipeline.png)