#!/bin/bash

# StudyHub Environment Setup Helper
# This script helps you set up environment variables locally

set -e

echo "================================"
echo "StudyHub Environment Setup"
echo "================================"
echo ""

if [ -f ".env.local" ]; then
    echo "⚠ .env.local already exists. Remove it first if you want to recreate:"
    echo "  rm .env.local"
    exit 1
fi

echo "This script will help you set up your local environment variables."
echo ""

# MongoDB URI
echo "Enter your MongoDB Connection URI:"
echo "(Get this from MongoDB Atlas → Connect → Connection String)"
read -p "MONGODB_URI: " mongodb_uri

# OpenAI API Key
echo ""
echo "Enter your OpenAI API Key:"
echo "(Get this from https://platform.openai.com/api-keys)"
read -p "OPENAI_API_KEY: " openai_key

# Create .env.local
cat > .env.local << EOF
MONGODB_URI=$mongodb_uri
OPENAI_API_KEY=$openai_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
EOF

echo ""
echo "✓ Environment variables saved to .env.local"
echo ""
echo "You can now run:"
echo "  npm run dev"
echo ""
