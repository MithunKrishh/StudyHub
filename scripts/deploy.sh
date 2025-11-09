#!/bin/bash

# StudyHub Deployment Helper Script
# This script guides you through the deployment process

set -e

echo "==================================="
echo "StudyHub Deployment Helper"
echo "==================================="
echo ""

# Check for required tools
echo "Checking for required tools..."
if ! command -v git &> /dev/null; then
    echo "Error: Git is not installed. Please install Git first."
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Git found"
echo "✓ Node.js found"
echo ""

# Check for Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

echo "✓ Vercel CLI ready"
echo ""

# Git setup
echo "Initializing Git repository..."
if [ ! -d ".git" ]; then
    git init
    git add .
    git commit -m "Initial StudyHub deployment"
    echo "✓ Git repository initialized"
else
    echo "✓ Git repository already exists"
fi

echo ""
echo "==================================="
echo "Next Steps:"
echo "==================================="
echo ""
echo "1. Push to GitHub:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/studyhub.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "2. Deploy to Vercel:"
echo "   vercel"
echo ""
echo "3. When prompted, add these environment variables:"
echo "   - MONGODB_URI: Your MongoDB connection string"
echo "   - OPENAI_API_KEY: Your OpenAI API key"
echo ""
echo "See DEPLOYMENT.md for detailed instructions."
echo ""
