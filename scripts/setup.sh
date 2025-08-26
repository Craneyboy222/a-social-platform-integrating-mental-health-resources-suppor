#!/bin/bash

# Setup script

# Update package list and install necessary packages
echo "Updating system packages..."
sudo apt-get update && sudo apt-get upgrade -y

# Install Node.js and npm
echo "Installing Node.js and npm..."
curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
echo "Installing PostgreSQL..."
sudo apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
echo "Installing AWS CLI..."
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Environment variables setup
echo "Setting up environment variables..."
cp .env.example .env

# Install Node.js dependencies
echo "Installing Node.js dependencies..."
npm install

# Setup complete
echo "Setup complete."