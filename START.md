# 🚀 Quick Start Guide - Integrate Pipeline Builder

Complete guide to start and manage both frontend and backend services.

## Prerequisites

- **Node.js 18+** and npm (for frontend)
- **Python 3.8+** and pip (for backend)

## Installation

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Or if you need user install:
```bash
pip install --user -r requirements.txt
```

### Frontend Setup

```bash
cd frontend/vector-shift
npm install
```

## Starting the Services

### Option 1: Manual (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd backend
python3 main.py
```
Backend will run on: `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend/vector-shift
npm run dev
```
Frontend will run on: `http://localhost:5173`

### Option 2: Using Scripts

**Start Backend:**
```bash
cd backend
./start.sh
```

**Start Frontend:**
```bash
cd frontend/vector-shift
npm run dev
```

### Option 3: Start Both (Background Processes)

See `start-all.sh` script below.

## Verification

1. **Backend Health Check:**
   - Visit: `http://localhost:3001/health`
   - Should return: `{"status": "ok", "service": "Integrate Pipeline API"}`

2. **Backend API Docs:**
   - Swagger UI: `http://localhost:3001/docs`
   - ReDoc: `http://localhost:3001/redoc`

3. **Frontend:**
   - Visit: `http://localhost:5173`
   - Should see the Integrate Pipeline Builder UI

## Troubleshooting

### Backend Issues

**Port 3001 already in use:**
```bash
# Find and kill process on port 3001
lsof -ti:3001 | xargs kill -9
# Or change port in main.py
```

**Python dependencies not found:**
```bash
# Install with user flag
pip install --user fastapi uvicorn pydantic
```

### Frontend Issues

**Port 5173 already in use:**
- Vite will automatically try the next available port
- Check terminal output for the actual port

**Node modules issues:**
```bash
cd frontend/vector-shift
rm -rf node_modules package-lock.json
npm install
```

### Connection Issues

**Frontend can't connect to backend:**
1. Ensure backend is running on port 3001
2. Check `vite.config.js` proxy configuration
3. Check browser console for CORS errors
4. Verify backend CORS settings in `main.py`

## Development Workflow

1. **Start backend first** (port 3001)
2. **Start frontend second** (port 5173)
3. **Frontend proxies `/api/*` requests to backend**
4. **Both auto-reload on code changes**

## Production Build

### Frontend Build

```bash
cd frontend/vector-shift
npm run build
```

Output will be in `frontend/vector-shift/dist/`

### Backend

Backend runs directly with Python - no build step needed.

## Process Management

### Using PM2 (Optional - for production-like setup)

```bash
# Install PM2 globally
npm install -g pm2

# Start backend
cd backend
pm2 start main.py --name backend --interpreter python3

# Start frontend
cd frontend/vector-shift
pm2 start npm --name frontend -- run dev

# View logs
pm2 logs

# Stop services
pm2 stop all
pm2 delete all
```

### Manual Process Management

**Stop Backend:**
- Press `Ctrl+C` in the backend terminal
- Or: `pkill -f "python.*main.py"`

**Stop Frontend:**
- Press `Ctrl+C` in the frontend terminal
- Or: `pkill -f "vite"`

## File Structure

```
Integrate-1/
├── backend/
│   ├── main.py           # FastAPI application
│   ├── requirements.txt  # Python dependencies
│   ├── start.sh         # Backend startup script
│   └── README.md        # Backend documentation
│
├── frontend/
│   └── vector-shift/
│       ├── src/         # React source code
│       ├── package.json # Frontend dependencies
│       └── vite.config.js # Vite configuration (proxy setup)
│
└── START.md            # This file
```

## API Endpoints

### Backend (`http://localhost:3001`)

- `POST /pipelines/parse` - Analyze pipeline graph
- `GET /health` - Health check
- `GET /docs` - API documentation (Swagger)

### Frontend (`http://localhost:5173`)

- `/api/*` - Proxied to backend (configured in `vite.config.js`)

## Environment Variables

### Backend

Can be set in `main.py`:
- `PORT` (default: 3001)

### Frontend

Can be set in `vite.config.js`:
- Backend proxy target (default: `http://localhost:3001`)

## Need Help?

- Check backend logs in terminal
- Check browser console for frontend errors
- Verify both services are running on correct ports
- Check network tab in browser dev tools for API requests

