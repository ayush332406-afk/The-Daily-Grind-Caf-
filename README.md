# The Daily Grind Café - Full-Stack JavaScript MERN Application ☕

A complete, production-ready **MERN Stack** (MongoDB, Express, React, Node.js) web application for **The Daily Grind Café**. Converted entirely into plain JavaScript (`.jsx` / `.js`) with zero TypeScript dependencies, full REST API endpoints, MongoDB persistence with Mongoose, and a premium artisanal specialty coffee design.

---

## 📁 1. Project Architecture & Structure

```
.
├── backend/                        # Dedicated Express & MongoDB REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # Mongoose connection with graceful offline handling
│   │   ├── controllers/
│   │   │   ├── menuController.js   # GET /api/menu, GET /api/menu/:id, CRUD
│   │   │   ├── contactController.js # POST /api/contact, GET /api/contact
│   │   │   └── reservationController.js # POST /api/reservations (pending state)
│   │   ├── middleware/
│   │   │   └── errorHandler.js     # Centralized 404 & error handler
│   │   ├── models/
│   │   │   ├── MenuItem.js         # Mongoose schema for coffee & bakery items
│   │   │   ├── Contact.js          # Mongoose schema for contact enquiries
│   │   │   └── Reservation.js      # Mongoose schema for table booking requests
│   │   ├── routes/
│   │   │   ├── menuRoutes.js       # /api/menu router
│   │   │   ├── contactRoutes.js    # /api/contact router
│   │   │   └── reservationRoutes.js # /api/reservations router
│   │   ├── scripts/
│   │   │   └── seed.js             # Repeatable, idempotent starter menu seed script
│   │   ├── app.js                  # Express app setup, CORS, JSON parsers, health check
│   │   └── server.js               # Standalone backend server entry point (port 5000)
│   ├── .env.example                # Backend environment template
│   └── package.json                # Standalone backend package definition
│
├── src/                            # Frontend (React 19 + Vite in JavaScript/JSX)
│   ├── components/
│   │   ├── AboutSection.jsx        # Story, philosophy, and interior craft
│   │   ├── ContactForm.jsx         # Direct MongoDB enquiry form with validation
│   │   ├── FeaturedFavourites.jsx  # Signature items with INR (₹) prices
│   │   ├── Footer.jsx              # Navigation, hours, social links, disclaimer
│   │   ├── GallerySection.jsx      # Bento photo grid with lightbox modal
│   │   ├── Hero.jsx                # "Good Coffee. Slow Mornings." hero section
│   │   ├── ImageWithFallback.jsx   # Zero-broken-image resilient image component
│   │   ├── ItemModal.jsx           # Item details, tasting notes, WhatsApp order
│   │   ├── LocationSection.jsx     # Opening hours, address, Google Maps, contact
│   │   ├── MenuSection.jsx         # Category filters, search, live DB indicator
│   │   ├── Navbar.jsx              # Sticky 3-zone header and mobile drawer
│   │   ├── ReservationModal.jsx    # Table reservation generator (saves to MongoDB)
│   │   └── ReviewsSection.jsx      # Fictional sample reviews clearly labeled
│   ├── config/
│   │   └── cafeConfig.js           # Centralized café details, hours, WhatsApp number
│   ├── services/
│   │   └── api.js                  # Client REST API connector (fetch/error handling)
│   ├── App.jsx                     # Root application component
│   ├── index.css                   # Tailwind CSS styling and theme definitions
│   └── main.jsx                    # React entry point
│
├── .env.example                    # Root environment template
├── index.html                      # HTML entry with Fraunces & Plus Jakarta Sans fonts
├── metadata.json                   # App manifest
├── package.json                    # Root scripts & unified dependencies
├── server.js                       # Full-stack root runner (Express + Vite middleware)
├── vite.config.js                  # Pure JavaScript Vite configuration
└── README.md                       # Comprehensive documentation
```

---

## ⚙️ 2. Quick Start in VS Code

### Prerequisites
- **Node.js**: v18.0.0 or higher ([Download Node.js](https://nodejs.org))
- **MongoDB**: Either a free [MongoDB Atlas](https://www.mongodb.com/atlas) cloud cluster or a local MongoDB community server.

### Step 1: Clone or Open the Project
Open the project directory in **VS Code**:
```bash
cd /path/to/project
code .
```

### Step 2: Install Dependencies
From the root terminal in VS Code:
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Open `.env` and set your MongoDB URI:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/daily_grind_cafe
CLIENT_ORIGIN=http://localhost:3000
```
*(If you do not have MongoDB running yet, the application will still launch smoothly; it will run in offline mode and display the bundled roastery starter menu while notifying you of the database state).*

### Step 4: Seed the Database (Optional but Recommended)
Populate your MongoDB database with the authentic 15+ specialty coffee and bakery items:
```bash
npm run seed
```
> **Note:** The seed script uses idempotent upserts (`bulkWrite`), so you can run it as many times as you like without creating duplicates!

### Step 5: Start the Application
Run the unified development command:
```bash
npm run dev
```
Open your browser to:
👉 **`http://localhost:3000`**

Both the Express REST API (`/api/*`) and the Vite React frontend run concurrently on port 3000!

---

## 🗄️ 3. MongoDB Setup Guide

### Option A: MongoDB Atlas (Cloud - Recommended & Free)
1. Sign up for free at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free **M0 Shared Cluster**.
3. Under **Security → Database Access**, create a user (e.g. `cafe_admin`) with a secure password.
4. Under **Security → Network Access**, add IP address `0.0.0.0/0` (Allow access from anywhere) or your current IP.
5. In **Database Deployments**, click **Connect → Drivers → Node.js**.
6. Copy the connection string and paste it into your `.env`:
   ```env
   MONGODB_URI=mongodb+srv://cafe_admin:YourSecurePassword@cluster0.abcde.mongodb.net/daily_grind_cafe?retryWrites=true&w=majority
   ```
7. Run `npm run seed` to initialize the menu!

### Option B: Local MongoDB (Community Edition)
1. Install MongoDB Community Server and start the service:
   - **macOS (Homebrew)**: `brew services start mongodb-community`
   - **Ubuntu/Debian**: `sudo systemctl start mongod`
   - **Windows**: Start the MongoDB service from Services.msc
2. Set in your `.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/daily_grind_cafe
   ```
3. Run `npm run seed`.

---

## 🔌 4. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Check API status and MongoDB connection state |
| `GET` | `/api/menu` | List all menu items (supports `?category=coffee&featured=true`) |
| `GET` | `/api/menu/:id` | Get individual item by ID or slug |
| `POST` | `/api/menu` | Create a new menu item |
| `PUT` | `/api/menu/:id` | Update an existing menu item |
| `DELETE` | `/api/menu/:id` | Delete a menu item |
| `POST` | `/api/contact` | Submit contact enquiry (persists to MongoDB) |
| `GET` | `/api/contact` | Retrieve all contact submissions |
| `POST` | `/api/reservations` | Submit table booking request (status defaults to `pending`) |
| `GET` | `/api/reservations` | Retrieve all reservation requests |

---

## 🛠️ 5. Available Scripts

| Command | Action |
|---|---|
| `npm run dev` | Starts the unified full-stack server (Express + Vite middleware on port 3000) |
| `npm run dev:client` | Starts Vite frontend independently on port 3000 |
| `npm run dev:server` | Starts standalone Express backend on port 5000 |
| `npm run seed` | Seeds initial menu items into MongoDB (safe, idempotent) |
| `npm run build` | Compiles Vite frontend into production `dist/` directory |
| `npm run lint` | Performs Node.js syntax and import verification on server files |
| `npm run clean` | Removes previous build artifacts (`dist/`) |

---

## 🚀 6. Production Deployment

### Architecture Overview
In production, a MERN app can either be deployed:
1. **As a unified Node.js service** (e.g. Render, Railway, DigitalOcean, VPS):
   - Set environment variable `NODE_ENV=production`.
   - Run `npm run build`.
   - Start with `node server.js` (Express serves both the `/api/*` endpoints and the static files from `dist/`).
2. **Separated (Decoupled)**:
   - **Frontend**: Deploy `dist/` to **Vercel** or **Netlify** with `VITE_API_BASE_URL=https://your-backend-api.com`.
   - **Backend**: Deploy `backend/` to **Render / Railway / Fly.io / Heroku** with `MONGODB_URI`.
   - **Database**: **MongoDB Atlas**.

### Deploying to cPanel / Shared Hosting
- **Important Note**: Standard static cPanel hosting (Apache serving plain HTML/CSS) **cannot** run Node.js/Express servers.
- If your cPanel host provides **"Setup Node.js App"** (CloudLinux / Passenger):
  1. Create a Node.js application in cPanel pointing to `server.js`.
  2. Set the Node version to 18 or 20.
  3. Add environment variables (`MONGODB_URI`, `NODE_ENV=production`).
  4. Run `npm install` and `npm run build` in the cPanel terminal.
  5. Start the application.

---

## 📱 7. Customizing Café Details

All branding, phone numbers, map links, and copy are kept in one single configuration file:
👉 **`src/config/cafeConfig.js`**

To customize:
- **WhatsApp Phone**: Edit `contact.whatsappNumber` (e.g. `'919876543210'`)
- **Address & City**: Edit `contact.address`
- **Google Maps Link**: Edit `contact.googleMapsUrl`
- **Opening Hours**: Edit `hours.weekdays` and `hours.weekends`
- **Café Story**: Edit `story.paragraphs` and `story.values`

---

## 🔒 8. Security & Best Practices
- **No Hardcoded Secrets**: Secrets and MongoDB URIs are exclusively read from `.env` files.
- **Input Validation**: Both client-side and server-side Mongoose schema validators enforce clean data types, email formats, and length boundaries.
- **Honest Statuses**: When MongoDB is offline, the API clearly reports a `503 Database Unavailable` status rather than faking success. Table reservations clearly specify they are `PENDING` confirmation by café staff.
- **Zero Broken Images**: The `ImageWithFallback` component ensures all photo slots render graceful, themed SVG placeholders if network latency interrupts image delivery.
