#!/bin/bash

# Post-create script for GitHub Codespaces
# This script runs after the dev container is created

echo "=========================================="
echo "Setting up Student Management System"
echo "=========================================="

# Verify Java installation
echo "✓ Checking Java installation..."
java -version

# Verify Maven installation
echo "✓ Checking Maven installation..."
mvn -version

# Verify Node.js installation
echo "✓ Checking Node.js installation..."
node --version
npm --version

# Install backend dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
mvn clean install -DskipTests
cd ..

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "Backend (Spring Boot):"
echo "  cd backend && mvn spring-boot:run"
echo "  Backend runs at: http://localhost:8080"
echo ""
echo "Frontend (React):"
echo "  cd frontend && npm start"
echo "  Frontend runs at: http://localhost:3000"
echo ""
echo "H2 Database Console:"
echo "  http://localhost:8080/h2-console"
echo ""
