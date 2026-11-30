# TurfZone – Turf Booking Platform

TurfZone is a web-based turf booking platform designed to simplify the process of discovering and booking sports turfs. It provides a user-facing interface for exploring turf facilities and making bookings, alongside backend functionality for managing users, bookings, and turf information.

## Features

- User registration and login
- Turf listing and management
- Turf booking functionality
- Booking management
- Admin functionality
- Online payment integration using Razorpay
- REST API-based backend
- MongoDB database integration

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**Payment Integration**
- Razorpay


## Application Screenshots

### Customer Interface

**User Login**
![User Login](docs/screenshots/01-user-login.png)

**Homepage**
![TurfZone Homepage](docs/screenshots/02-homepage.png)

**Available Turfs**
![Turf Listings](docs/screenshots/03-turf-listings.png)

**Turf Booking**
![Turf Booking](docs/screenshots/04-turf-booking.png)

**Shopping Cart**
![Shopping Cart](docs/screenshots/05-cart.png)

### Admin Interface

**Admin Login**
![Admin Login](docs/screenshots/06-admin-login.png)

**Admin Dashboard**
![Admin Dashboard](docs/screenshots/07-admin-dashboard.png)

**Add New Turf**
![Add Turf](docs/screenshots/08-add-turf.png)

## Project Structure

```text
Turf_zone/
├── client/
│   ├── public/
│   └── src/
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── index.js
│   ├── connection.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Anshhul02/-TurfZone.git 
cd Turf_zone
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory using `server/.env.example` as a reference.

Add your own MongoDB connection string, application secret, Razorpay credentials, and port configuration.

Never commit actual environment credentials.

### 5. Start the backend

```bash
cd server
npm start
```

### 6. Start the frontend

Open another terminal:

```bash
cd client
npm start
```

## Security

- Environment variables are excluded from version control.
- Payment credentials are stored on the backend.
- User-uploaded files and dependency directories are excluded from Git.

## Project Status

Developed as a full-stack web development project. Further improvements and enhancements may be added.

## Author

**Anshul Bhatt**

GitHub: https://github.com/Anshhul02

## Copyright and Ownership

Copyright © 2026 Anshul Bhatt. All Rights Reserved.

TurfZone is an original project developed by Anshul Bhatt.

This repository is publicly available for viewing and evaluation.
Copying, redistribution, modification, or commercial exploitation
of the original project requires prior written permission.

See the [LICENSE](LICENSE) file for full terms.
