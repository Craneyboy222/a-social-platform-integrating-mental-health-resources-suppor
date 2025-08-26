#!/bin/bash

# Database seeding script

# Set environment variables
source .env

# Run seeding
echo "Seeding database..."
psql -h $DB_HOST -U $DB_USER -d $DB_NAME -f ./seeds/seed.sql

echo "Seeding complete."