#!/bin/bash

# Test script

# Run backend tests
echo "Running backend tests..."
npm run test:backend

# Run frontend tests
echo "Running frontend tests..."
npm run test:frontend

echo "All tests completed."