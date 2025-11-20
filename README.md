# AWS Demo: Serverless API (Lambda + API Gateway)

This working prototype demonstrates hands-on AWS experience from internship and application development work. It uses AWS SAM to define and deploy a simple HTTP API backed by AWS Lambda.

## Overview
- Runtime: `nodejs20.x`
- Endpoint: `GET /hello` on API Gateway
- Function: `HelloFunction` returns a JSON payload with request metadata

## Prerequisites
- AWS account with permissions to deploy CloudFormation stacks
- AWS CLI configured (`aws configure`)
- AWS SAM CLI installed (https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-install.html)
- Optional: `curl` for testing

## Quick Start

1. Install and configure AWS CLI
```
aws configure
```

2. Build the SAM project
```
sam build
```

3. Deploy (guided)
```
sam deploy --guided
```
- Provide a unique stack name (e.g., `aws-demo-serverless-api`)
- Accept default parameters when unsure

4. Capture the API URL
- After deploy, SAM prints stack outputs. Look for `ApiUrl`.
- Alternatively, open the CloudFormation stack, tab `Outputs`, key `ApiUrl`.

5. Test the endpoint
```
curl https://<api-id>.execute-api.<region>.amazonaws.com/Prod/hello
```
Expected response:
```
{
  "message": "Hello from AWS Lambda!",
  "requestId": "...",
  "timestamp": "...",
  "path": "/Prod/hello",
  "method": "GET",
  "query": {}
}
```

## Local Testing (optional)
You can run the API locally without deploying:
```
sam local start-api
```
Then test:
```
curl http://127.0.0.1:3000/hello
```

## Clean Up
To avoid costs, delete the stack:
```
sam delete
```

## Files
- `template.yaml` — SAM template defining the Lambda and API Gateway
- `src/handler.js` — Lambda handler code

## Upload or Link Instructions
- Upload: Zip the folder `aws demo` and upload the ZIP to your form.
- Link: After deployment, share the `ApiUrl` (e.g., `https://<api-id>.execute-api.<region>.amazonaws.com/Prod/hello`). This is a live link demonstrating the working prototype.

## Notes
- This prototype showcases practical serverless application development on AWS.
- It’s minimal by design so reviewers can deploy quickly and verify functionality.