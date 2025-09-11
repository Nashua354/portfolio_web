#!/bin/bash

# Portfolio Run Script
echo "🚀 Starting Nitish's Portfolio Website..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Dependencies not found. Installing..."
    npm install
fi

# Check if project builds successfully
echo "🔨 Checking build..."
npm run build > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✅ Build check passed!"
    echo "🌐 Starting development server..."
    echo ""
    echo "📍 Your portfolio is available at: http://localhost:3000"
    echo "🛑 Press Ctrl+C to stop the server"
    echo ""
    
    # Start the development server
    npm run dev
else
    echo "❌ Build check failed. Please fix the errors first."
    echo "Run 'npm run build' to see the detailed error messages."
    exit 1
fi