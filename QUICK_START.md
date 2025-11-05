# Quick Start Guide

## To run the complete e-commerce application:

### Step 1: Start JSON Server (Backend API)
Open a **new terminal** and run:
```bash
cd /Users/SUMIT.R348/Desktop/next/next-e-commerce-app
npx json-server --watch db.json --port 3001
```

### Step 2: Start Next.js Development Server (Frontend)
In **another terminal** (keep the first one running), run:
```bash
cd /Users/SUMIT.R348/Desktop/next/next-e-commerce-app
npm run dev
```

### Step 3: Open the Application
- Frontend: http://localhost:3000
- API: http://localhost:3001

### Status Indicator
The app now shows an API status indicator in the top-right corner:
- ✅ Green = JSON server is running and connected
- ❌ Red = JSON server is offline (start it with the command above)

### Testing the Cart Functionality
1. Make sure both servers are running
2. Go to http://localhost:3000
3. Click "Add to Cart" on any product
4. You should see a success message
5. Go to the Cart page to see your items

If you see "Failed to add to cart" errors, it means the JSON server isn't running.
