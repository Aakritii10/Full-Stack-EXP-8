# Experiment 8 — Frontend Integration with JWT APIs (Session-Based UI)

## Objective

- Build a React UI that consumes JWT-based backend APIs.
- Store JWT **per session** using `sessionStorage`.
- Restrict access to the dashboard based on login state.
- Test from the frontend UI and capture required screenshots.

## Tech stack

- React (Create React App)
- Bootstrap (layout)
- Material UI (cards/buttons/inputs)
- Axios (API calls)

## Backend requirements

Backend should be running on:

- `http://localhost:5000`

Endpoints used by frontend:

- `POST /login` → returns `{ token: "..." }`
- `GET /protected` → requires header `Authorization: Bearer <token>`

## How it works

### Login page (`/`)

- User enters username + password
- Frontend calls `POST /login`
- If `token` is returned:
	- Save it: `sessionStorage.setItem("token", token)`
	- Redirect to `/dashboard`

### Dashboard page (`/dashboard`) — protected

- If no token is found in `sessionStorage`, user is redirected to `/`
- Clicking **Fetch Data** calls `GET /protected` with:

	`Authorization: Bearer <token>`

### Logout

- Clears token using:

	`sessionStorage.removeItem("token")`

- Redirects to `/`

## Project structure

```
src/
	components/
		Login.js
		Dashboard.js
	App.js
	index.js
```

## Setup

From the `frontend/` folder:

```bash
npm install
npm start
```

Open:

- `http://localhost:3000/`

## Required screenshots (to submit)

- Login from frontend UI
- Token stored in `sessionStorage` (DevTools → Application → Session Storage)
- Access protected API (response visible on dashboard UI)
- Unauthorized access (no token → redirect to login)
- Logout flow (token removed + redirect)

## GitHub push (commands)

From the **workspace root** (folder that contains `frontend/`):

```bash
git init
git add .
git commit -m "Experiment 8: React JWT session UI"

# create a new repo on GitHub, then add the remote URL:
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```
