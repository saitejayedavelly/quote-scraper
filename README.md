Java Quote Scraper:


1. What This App Does

Scrapes quotes from quotes.toscrape.com
Returns 100 most recent quotes
Provides a simple REST API
Saves quotes in an H2 database (bonus)
Skips duplicates
Fully runnable locally
Optional React UI for viewing quotes
Includes Docker and Terraform for scalability and deployment

2. API Details
GET /quotes

Returns all stored quotes in JSON.

Example:

[
  {
    "id": 1,
    "text": "The world as we have created it is a process of our thinking.",
    "author": "Albert Einstein",
    "tags": ["change", "thinking"]
  }
]

3. How the App Works

Spring Boot starts
A service scrapes quotes using Jsoup
Data is stored in H2
Quotes are served through the /quotes endpoint
The optional React frontend shows them in the browser

4. Run Locally (Required Task)
Prerequisites
Java 17+
Maven 3.6+
(Optional) Node.js

Steps
mvn clean package
java -jar target/quotescraper-0.0.1-SNAPSHOT.jar

Or:

mvn spring-boot:run


Then open:
http://localhost:8080/quotes

5. Frontend

There is a small React TypeScript frontend that fetches and displays quotes.

Run it with any static server:

npx serve .

Then open the shown local URL (usually 3000).

The frontend is not required for the task, but showcases how the API is used.

6. Docker

Build:
docker build -t quotescraper .

Run:
docker run -p 8080:8080 quotescraper


API will be available at:
http://localhost:8080/quotes

7. AWS Deployment with Terraform

The terraform/ folder contains infrastructure automation scripts.

Requirements:
AWS CLI configured
Terraform installed

Steps
cd terraform
terraform init
terraform plan
terraform apply


This creates:
VPC
Subnets
Security groups
EC2 instance
User-data to run the app (Docker or JAR)

To clean up:
terraform destroy