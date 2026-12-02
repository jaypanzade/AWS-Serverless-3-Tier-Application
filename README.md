# AWS Serverless 3-Tier Web Application

A cloud-native, fully serverless 3-tier web application built on Amazon Web Services (AWS). This project demonstrates an end-to-end architecture separating the **Presentation**, **Application**, and **Data** tiers using managed AWS services for high availability, zero server maintenance, and pay-per-use scalability.

## Architecture Overview

```text
[ User / Browser ]
        │
        ▼
[ Amazon CloudFront ]  ──►  [ Amazon S3 Bucket ] (Presentation Tier: Static Frontend)
        │
        ▼
[ Amazon API Gateway ] ──►  [ AWS Lambda (Node.js) ] (Application Tier: REST API & Business Logic)
                                      │
                                      ▼
                            [ Amazon DynamoDB ] (Data Tier: Users NoSQL Table)
Tier Breakdown
Presentation Tier (Frontend): Static web assets (HTML, CSS, JavaScript) stored in an Amazon S3 bucket and delivered globally with low latency via Amazon CloudFront.

Application Tier (Backend): A RESTful API exposed through Amazon API Gateway, routing HTTP requests to a serverless AWS Lambda function written in Node.js.

Data Tier (Database): A fully managed NoSQL database powered by Amazon DynamoDB (Users table) for storing and retrieving user records.

Tech Stack
Cloud Provider: Amazon Web Services (AWS)

Content Delivery & Hosting: Amazon CloudFront, Amazon S3

API & Compute: Amazon API Gateway (REST API), AWS Lambda (Node.js)

Database: Amazon DynamoDB

Security & IAM: AWS Identity and Access Management (IAM Execution Roles & Policies)

Key Features
Zero Server Management: Completely serverless execution across all three tiers with automatic scaling.

Global Content Delivery: CloudFront edge caching in front of S3 for fast, secure frontend delivery.

RESTful API Integration: API Gateway endpoints connected to Node.js Lambda handlers to read and write user data in DynamoDB.

Least-Privilege IAM Security: Dedicated Lambda execution role granting scoped permissions strictly to the Users DynamoDB table.

CORS-Enabled Communication: Configured Cross-Origin Resource Sharing (CORS) headers on API Gateway and Lambda responses for seamless browser-to-API requests.

Deployment Workflow
Data Tier (Amazon DynamoDB): Create a DynamoDB table named Users with a String partition key (e.g., userId) using On-Demand capacity.

Application Tier (IAM & AWS Lambda): Create an IAM execution role with AWSLambdaBasicExecutionRole and DynamoDB read/write permissions for the Users table, then deploy the Node.js Lambda handler in the same AWS Region.

API Layer (Amazon API Gateway): Build a REST API with GET and POST methods integrated with the Lambda function via Lambda Proxy Integration, enable CORS, and deploy to a stage (e.g., prod).

Presentation Tier (Amazon S3 & CloudFront): Update the frontend script with the API Gateway Invoke URL, upload static files to S3, and configure a CloudFront distribution with index.html as the default root object.

Key Implementation Takeaways
CORS Configuration: Handled preflight and response headers (Access-Control-Allow-Origin, Access-Control-Allow-Methods, Access-Control-Allow-Headers) across both API Gateway and Lambda responses.

DynamoDB Attribute Mapping: Parsed DynamoDB attribute descriptors (such as .S string types) within the Node.js Lambda function to return clean JSON payloads to the client.

Regional & IAM Alignment: Verified regional consistency across API Gateway, Lambda, and DynamoDB while configuring scoped IAM permissions.
