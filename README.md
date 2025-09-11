# Nitish Sahani - Portfolio Website

A modern, responsive portfolio website built with Next.js, React, and Tailwind CSS.

## Features

- 🎨 Modern, clean design with custom branding
- 📱 Fully responsive layout
- ⚡ Fast performance with Next.js
- 🎭 Smooth animations with Framer Motion
- 🎯 SEO optimized
- 📧 Contact form integration ready

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

### Quick Start (Recommended)
```bash
# Make the run script executable and setup the project
chmod +x run && ./run setup

# Start development server
./run dev
```

### Manual Setup
1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

### Using the Run Script (Recommended)
```bash
./run dev      # Start development server
./run build    # Build for production
./run serve    # Start production server
./run lint     # Run ESLint
./run clean    # Clean build files and dependencies
./run setup    # Initial setup
./run help     # Show help
```

### Using npm scripts
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm start      # Start production server
npm run lint   # Run ESLint
npm run setup  # Run setup script
```

## Customization

### Brand Colors
The brand colors are defined in `app/globals.css`:
- Purple: `hsl(255 60% 55%)`
- Black: `hsl(0 0% 4%)`
- Light Blue: `hsl(204 94% 68%)`

### Content
Update the content in `app/page.tsx`:
- Personal information
- Project details
- Testimonials
- Services offered
- Contact information

### Contact Form
The contact form is ready for integration with services like:
- Formspark
- Tally
- Netlify Forms
- Vercel Forms

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

## License

This project is open source and available under the [MIT License](LICENSE).