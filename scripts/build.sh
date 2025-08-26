#!/bin/bash

# Build script

# Build frontend application
echo "Building frontend..."
npm run build:frontend

# Build backend application
echo "Building backend..."
npm run build:backend

echo "Build complete."