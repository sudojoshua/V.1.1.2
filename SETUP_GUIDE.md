# Complete Backend Setup Guide

## Problem
```
Error: Cannot find module 'bcrypt'
```

This error means npm packages are not installed in `node_modules`.

---

## Solution - Step by Step

### Step 1: Open Command Prompt (CMD)
- Press `Win + R`
- Type `cmd` and press Enter
- **Do NOT use PowerShell** - use regular Command Prompt

### Step 2: Navigate to Backend Folder
```cmd
cd C:\Users\Sudo\Documents\SudoV.1.2\backend
```

### Step 3: Install All Dependencies
```cmd
npm install
```

**Wait for this to complete!** You'll see:
```
added 187 packages, and audited 188 packages in 45s
```

### Step 4: Verify Installation
Check that bcrypt was installed:
```cmd
dir node_modules | findstr bcrypt
```

Should show: `bcrypt` folder

### Step 5: Create MySQL Database
Open MySQL and run:
```sql
CREATE DATABASE IF NOT EXISTS lms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lms;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### Step 6: Start Backend Server
```cmd
npm start
```

### Expected Success Output
```
[dotenv@17.2.3] injecting env (7) from .env
Database connected successfully
Server running on port 3000
[nodemon] waiting for file changes before starting...
```

---

## .env Configuration
File: `backend/.env`
```
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=lms
PORT=3000
JWT_SECRET=your_secret_key_here_change_this
JWT_EXPIRES_IN=7d
```

**Update these values based on your MySQL setup!**

---

## Troubleshooting

### Still getting "Cannot find module 'bcrypt'"?
1. Delete `node_modules` folder
2. Delete `package-lock.json` file
3. Run `npm install` again
4. Wait for completion before starting server

### Port 3000 already in use?
Change `PORT` in `.env` file:
```
PORT=3001
```

### Database connection fails?
Check MySQL credentials in `.env`:
- `DB_HOST` - Usually `127.0.0.1` or `localhost`
- `DB_USER` - Your MySQL username (usually `root`)
- `DB_PASSWORD` - Your MySQL password (leave empty if none)
- `DB_NAME` - Must match the database you created (`lms`)

---

## API Endpoints (When Running)

```
POST   http://localhost:3000/api/signup     - Create new user
POST   http://localhost:3000/api/login      - Login user  
GET    http://localhost:3000/api/me         - Get user profile (needs token)
```

---

## File Structure Reference
```
backend/
├── .env                         # Environment variables
├── package.json                 # Dependencies
├── index.js                     # Main server file
├── Config/
│   └── db.js                    # Database connection
├── Controller/
│   └── authController.js        # Auth endpoints
├── Middleware/
│   └── requireAuth.js           # Token validation
├── models/
│   └── UserModel.js             # Database queries
├── router/
│   └── authRoutes.js            # Route definitions
└── utils/
    └── Tokens.js                # JWT utilities
```

---

## If npm install Still Fails

### Clear npm cache
```cmd
npm cache clean --force
```

### Try installing specific packages
```cmd
npm install bcrypt jsonwebtoken
```

### Check npm version
```cmd
npm -v
```

Should be version 10+ for Node.js 22

---

## Next Steps After Backend Works

1. Start frontend: `npm run dev` (in frontend folder)
2. Frontend will be at `http://localhost:5173`
3. Backend will be at `http://localhost:3000`
4. API calls go to `http://localhost:3000/api`
