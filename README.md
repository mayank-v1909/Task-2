# Task-2
CODOMAX_FULL-STACK _Web-Development
# Student Registration & Management App

A React app for registering students and managing their records. Built as part of the Week 2 assignment.

The app keeps the registration form and the student list on separate views so the screen stays clean. All records are stored in `localStorage`, so data stays there even if you refresh the page.

## Features

- Add new students with validation for name, email, 10-digit phone number, age (15–80), course, and gender
- Separate directory view to see all registered students in a table
- Live search by name, email, or course with a count badge
- Edit existing records directly through the registration form
- Delete records with a confirmation popup
- Works on desktop and mobile screens

## Tech Stack

- React (functional components, hooks, props, state)
- Vite
- Plain CSS
- Browser `localStorage`

## Folder Structure

```text
src/
├── components/
│   ├── SearchBar.jsx
│   ├── StudentForm.jsx
│   └── StudentList.jsx
├── App.css
├── App.jsx
└── main.jsx
