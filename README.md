# VELORA - Modern Bags (MVC, MVCDB & MVCDBView Web Application)

**Subject:** Web Application Development (WAD)  
**Developed by:** Asma Kulsoom  

## Project Overview
A full-stack e-commerce web application for modern bags built using **HTML**, **Tailwind CSS**, **JavaScript**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**. The project implements **MVC** (in-memory array), **MVCDB** (MongoDB database), and **MVCDBView** (dynamic frontend reviews integration) architectures.

## Folder Structure
- `config/` — MongoDB database connection (`db.js`)
- `models/` — In-memory array model (`bagModel.js`) & Mongoose schema model (`reviewModel.js`)
- `controllers/` — Request handlers & validation (`bagController.js` & `reviewController.js`)
- `routes/` — RESTful API endpoints (`bagRoutes.js` & `reviewRoutes.js`)
- `middleware/` — 404 Not Found & global error handlers (`errorHandler.js`)
- `public/` — Frontend pages (`home.html`, `SearchBag.html`, `reviews.html`, etc.) & client-side CRUD JS (`reviewScript.js`)
- `app.js` — Main Express application entry point

## API Endpoints
- **Array-Based MVC (Bags):** `/api/bags` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- **MongoDB-Based MVCDB & View (Customer Reviews):** `/api/reviews` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)

## How to Run Locally
1. Install dependencies:
   ```bash
   npm install
