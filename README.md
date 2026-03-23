🏦 Automatic Loan Sanction System
A backend-focused REST API built with Java 22 and Spring Boot 4.0.3 that automates the end-to-end loan sanction workflow — from application submission to AI-powered eligibility assessment and PDF report generation.

🚀 Features

📋 Loan Application Management — Submit, update, and track loan applications via REST APIs
🤖 AI-Powered Eligibility Check — Integrated with OpenRouter AI API (meta-llama/llama-3-8b-instruct) to assess applicant eligibility intelligently
📄 PDF Report Generation — Auto-generates sanction letters and reports using iText 7
🗄️ MySQL Database — Persistent storage for applicants, loans, and decisions
✅ Fully Postman-Verified APIs — All endpoints tested and documented


🛠️ Tech Stack
LayerTechnologyLanguageJava 22FrameworkSpring Boot 4.0.3DatabaseMySQLORMSpring Data JPA / HibernatePDF GenerationiText 7AI IntegrationOpenRouter API (meta-llama/llama-3-8b-instruct)API TestingPostmanBuild ToolMaven

📁 Project Structure
loan-sanction-system/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/loansanction/
│       │       ├── controller/      # REST Controllers
│       │       ├── service/         # Business Logic
│       │       ├── repository/      # JPA Repositories
│       │       ├── model/           # Entity Classes
│       │       └── dto/             # Data Transfer Objects
│       └── resources/
│           └── application.properties
├── pom.xml
└── README.md

⚙️ Getting Started
Prerequisites

Java 22+
MySQL 8+
Maven 3.8+
OpenRouter API Key

1. Clone the Repository
bashgit clone https://github.com/aditidere/Automatic-Loan-Sanction.git
cd Automatic-Loan-Sanction/loan-sanction-system
2. Configure the Database
Create a MySQL database:
sqlCREATE DATABASE loan_sanction_db;
Update src/main/resources/application.properties:
propertiesspring.datasource.url=jdbc:mysql://localhost:3306/loan_sanction_db
spring.jpa.hibernate.ddl-auto=update

openrouter.api.key=your_openrouter_api_key
3. Run the Application
bashmvn spring-boot:run
Server starts at: http://localhost:8080

📌 API Endpoints (Sample)
MethodEndpointDescriptionPOST/api/loans/applySubmit a new loan applicationGET/api/loans/{id}Get loan application by IDGET/api/loans/allFetch all loan applicationsPOST/api/loans/assess/{id}Trigger AI eligibility assessmentGET/api/loans/report/{id}Download PDF sanction letter

🤖 AI Integration
The system uses the OpenRouter API with the meta-llama/llama-3-8b-instruct model to evaluate loan applications based on applicant data (income, credit history, employment status, etc.) and return a sanction/rejection decision with reasoning.

📄 PDF Generation
On successful loan sanction, the system auto-generates a formal Loan Sanction Letter in PDF format using iText 7, downloadable via the /report/{id} endpoint.

👩‍💻 Author
Aditi Dere
Computer Engineering Student | Java Full Stack Developer


📜 License
This project is for educational and portfolio purposes.
