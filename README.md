# Minor Project 04: To-Do App and Notes App (React)

## Project overview
Two React apps built with Vite: `todo-app` manages daily tasks, `notes-app` creates and organises notes.

## Features implemented
- To-Do: add, edit, delete, complete, status, due dates, All/Completed/Pending filter, Local Storage, responsive
- Notes: create, edit, delete, grid view, search, categories, timestamps, Local Storage, responsive

## Technologies used
React, Vite, JavaScript (ES6+), CSS

## Setup
Needs Node.js 22.12 or newer.

    cd todo-app      # or notes-app
    npm install
    npm run dev

## Where the concepts are
- useState: App.jsx and forms. useEffect: hooks/useLocalStorage.js
- Props: every component. map/filter/find and spread: App.jsx
- Destructuring: TaskItem.jsx, NoteCard.jsx. Conditional rendering: App.jsx, forms
