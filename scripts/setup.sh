#!/bin/bash

# Portfolio Setup Script
echo "🚀 Setting up Nitish's Portfolio Website..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project to check for errors
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "🎉 Portfolio website is ready!"
    echo ""
    echo "To start development:"
    echo "  npm run dev"
    echo ""
    echo "To build for production:"
    echo "  npm run build"
    echo ""
    echo "To start production server:"
    echo "  npm start"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi