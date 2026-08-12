# Contact Form - MERN Stack

A simple full-stack contact form project built using **HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB**.

This project demonstrates how a frontend contact form communicates with a Node.js/Express backend and stores submitted messages in MongoDB.

## 🚀 Features

* Responsive contact form
* HTML, CSS, and JavaScript frontend
* Node.js and Express.js backend
* MongoDB database integration
* REST API for submitting contact messages
* Form data stored securely in MongoDB

## 🛠️ Technologies Used

**Frontend**

* HTML5
* CSS3
* JavaScript

**Backend**

* Node.js
* Express.js
* MongoDB
* Mongoose

## 📁 Project Structure

```text
project/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── models/
│   ├── routes/
│   └── .env
│
├── package.json
└── README.md
```

> The folder structure may vary depending on your project setup.

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Start the server

```bash
npm start
```

Or, if you use Nodemon:

```bash
npm run dev
```

## 📩 How It Works

1. User enters their details in the contact form.
2. JavaScript sends the form data to the Express.js API.
3. Express receives and processes the request.
4. Mongoose stores the submitted data in MongoDB.
5. The server sends a response back to the frontend.

## 🔒 Environment Variables

Do not commit your `.env` file to GitHub.

Add it to `.gitignore`:

```text
.env
node_modules/
```

## 🎯 Purpose

This project was created as a beginner-friendly full-stack project to practice frontend development, REST APIs, Express.js, and MongoDB database integration.

## 📄 License

This project is open-source and available for learning and personal use.
