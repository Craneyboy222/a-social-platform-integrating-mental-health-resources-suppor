#!/bin/bash

# Database migration script

# Set environment variables
source .env

# Run migrations
echo "Running database migrations..."
psql -h $DB_HOST -U $DB_USER -d $DB_NAME -f ./migrations/migrate.sql

echo "Migrations complete."