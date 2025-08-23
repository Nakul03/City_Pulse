# City Pulse Troubleshooting Guide

## Network Error Solutions

### 1. Backend Server Issues

**Problem**: "Network Error" when submitting reports or loading data

**Solutions**:
1. **Start Backend Server**:
   ```bash
   cd backend
   npm install
   npm start
   ```
   You should see: "Server running on port 5000" and "MongoDB connected"

2. **Check if Server is Running**:
   ```bash
   netstat -an | findstr :5000
   ```
   Should show: `TCP    0.0.0.0:5000           0.0.0.0:0              LISTENING`

3. **Test Backend Connection**:
   Open browser and go to: `http://localhost:5000/test`
   Should show: `{"message":"Backend server is running!","timestamp":"..."}`

### 2. Frontend Issues

**Problem**: Frontend can't connect to backend

**Solutions**:
1. **Check Frontend is Running**:
   ```bash
   npm run dev
   ```
   Should be running on `http://localhost:3000`

2. **Clear Browser Cache**:
   - Press `Ctrl+Shift+R` (hard refresh)
   - Or clear browser cache completely

3. **Check Console Errors**:
   - Open browser DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests

### 3. Photo Upload Issues

**Problem**: Photos not uploading or reports failing

**Solutions**:
1. **Check File Size**: Photos must be under 5MB each
2. **Check File Type**: Only JPEG, PNG, WebP allowed
3. **Check Network**: Large files may timeout on slow connections
4. **Reduce Photo Count**: Try uploading fewer photos (max 5)

### 4. Authentication Issues

**Problem**: Login/signup not working

**Solutions**:
1. **Check MongoDB Connection**: Ensure backend shows "MongoDB connected"
2. **Clear Local Storage**: 
   - Open DevTools → Application → Local Storage
   - Clear all data
   - Try logging in again
3. **Check Credentials**: Ensure username/password are correct

### 5. Google Maps Issues

**Problem**: Maps not loading

**Solutions**:
1. **Check API Key**: Ensure `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is set in `.env.local`
2. **Restart Frontend**: After adding API key, restart the development server
3. **Check API Restrictions**: Ensure API key allows your domain

## Common Error Messages

### "Network Error"
- Backend server not running
- CORS issues
- Network connectivity problems

### "Request timed out"
- Large photo uploads
- Slow network connection
- Server overload

### "Invalid token"
- Token expired (login again)
- Corrupted local storage
- Backend server restarted

### "Access denied"
- Wrong user role
- Invalid permissions
- Token mismatch

## Development Setup Checklist

### Backend Setup
- [ ] MongoDB connection string is correct
- [ ] All dependencies installed (`npm install`)
- [ ] Server starts without errors
- [ ] Test endpoint responds (`/test`)

### Frontend Setup
- [ ] All dependencies installed (`npm install`)
- [ ] Environment variables set (`.env.local`)
- [ ] Google Maps API key configured
- [ ] Development server starts

### Database Setup
- [ ] MongoDB Atlas cluster is active
- [ ] Network access allows your IP
- [ ] Database user has correct permissions

## Quick Fixes

### If Nothing Works:
1. **Restart Everything**:
   ```bash
   # Stop all processes
   # Then restart backend
   cd backend && npm start
   
   # In new terminal, restart frontend
   npm run dev
   ```

2. **Clear Everything**:
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   
   # Do the same for backend
   cd backend
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Check Ports**:
   - Frontend: `http://localhost:3000`
   - Backend: `http://localhost:5000`
   - Ensure no other services are using these ports

## Getting Help

If you're still having issues:

1. **Check Console Logs**: Both browser and terminal
2. **Test Backend**: Visit `http://localhost:5000/test`
3. **Check Network Tab**: Look for failed requests
4. **Verify Environment**: Ensure all variables are set correctly

## Environment Variables

Make sure your `.env.local` file contains:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_API_URL=http://localhost:5000
```
