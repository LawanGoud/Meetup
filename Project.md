# Meetup Registration App

A simple React application that allows users to register for meetup topics and view their registration status on the home page.

## 🚀 Project Overview

The Meetup Registration App allows users to:

* Register for a meetup by entering their name and selecting a topic
* View a personalized welcome message after registration
* Navigate between pages using React Router
* Handle invalid routes with a Not Found page

The application uses **React Context** to manage global state such as the user's name, selected topic, and registration status.

---

## 🧩 Features

* User registration form
* Topic selection from a dropdown
* Form validation
* Global state management using Context API
* Page navigation with React Router
* Responsive layout using Styled Components
* Not Found page for invalid routes

---

## 🛠️ Technologies Used

* React
* React Router
* Styled Components
* JavaScript (ES6+)
* HTML5
* CSS3

---

## 📁 Project Structure

```
src
│
├── components
│   ├── Header
│   ├── Home
│   ├── Register
│   └── NotFound
│
├── context
│   └── MeetupContext.js
│
├── App.js
└── index.js
```

---

## 🔄 Application Flow

1. User lands on the **Home Page**
2. If not registered, a **Register button** is displayed
3. Clicking the button navigates to the **Register Page**
4. User enters their name and selects a topic
5. After successful registration:

   * User is redirected to the **Home Page**
   * A personalized greeting is displayed

---

## 📌 Key Concepts Implemented

### Context API

Used for managing global state across components without prop drilling.

### React Router

Handles navigation between pages:

* `/` → Home Page
* `/register` → Register Page
* `*` → Not Found Page

### Styled Components

Used for component-level styling and cleaner CSS structure.

---

## ⚙️ Installation and Setup

1. Clone the repository

```
git clone <repository-url>
```

2. Navigate to the project folder

```
cd meetup-app
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## 📷 Screens

* Home Page
* Register Page
* Welcome Screen after registration
* Not Found Page

---

## 🎯 Learning Outcomes

This project demonstrates:

* React component structure
* Context API usage
* Client-side routing
* Controlled form components
* Styled-components based UI development
* Basic project organization

---

## 📄 License

This project is created for learning purposes.
