#!/bin/bash

# Deployment script

# Build the application
echo "Building the application..."
./scripts/build.sh

# Deploy to AWS

# Configure AWS CLI
echo "Configuring AWS CLI..."
aws configure set aws_access_key_id YOUR_AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key YOUR_AWS_SECRET_ACCESS_KEY
aws configure set default.region YOUR_AWS_REGION

# Deploy application to AWS S3 bucket
echo "Deploying to AWS S3..."
aws s3 sync build/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id YOUR_CLOUDFRONT_DISTRIBUTION_ID --paths "/*"

echo "Deployment complete."