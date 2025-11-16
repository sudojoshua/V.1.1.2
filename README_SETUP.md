# UPDATED BACKEND SETUP - PowerShell Execution Policy Issue

## Quick Solution

PowerShell is blocking npm from running. Use the batch file instead:

### Step 1: Double-Click to Run
Navigate to: `c:\Users\Sudo\Documents\SudoV.1.2\backend\`

Double-click on **`setup.bat`** file

This will:
- Delete old node_modules and package-lock.json
- Install all dependencies (may take 2-3 minutes)
- Show "Installation Complete!" when done

### Step 2: Start the Backend Server
After setup.bat completes, open Command Prompt and run:
```cmd
cd c:\Users\Sudo\Documents\SudoV.1.2\backend
npm start
```

## What Changed
- ✅ Removed `bcrypt` dependency (using Node.js crypto module instead)
- ✅ Updated `jsonwebtoken` to compatible version
- ✅ Created custom password hashing in `utils/password.js`
- ✅ Updated `authController.js` to use new password utility

## Database Setup

Still need to create the MySQL database:

```sql
CREATE DATABASE lms;
USE lms;

CREATE TABLE users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);
```

## Expected Output After Running `npm start`

```
[dotenv@16.3.1] injecting env (7) from .env
Database connected successfully
Server running on port 3000
[nodemon] waiting for file changes before starting...
```

## If setup.bat Doesn't Work

### Manual Installation (Using Command Prompt)
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Run these commands:
```cmd
cd c:\Users\Sudo\Documents\SudoV.1.2\backend
npm install
npm start
```

### If npm Still Fails

Try clearing npm cache:
```cmd
npm cache clean --force
npm install
```

## API Endpoints

Once running:
- `POST http://localhost:3000/api/signup` - Create account
- `POST http://localhost:3000/api/login` - Login
- `GET http://localhost:3000/api/me` - Get profile (with token)

## Files Modified
- `package.json` - Updated dependencies
- `Controller/authController.js` - Replaced bcrypt with crypto
- `utils/password.js` - New password hashing utility
