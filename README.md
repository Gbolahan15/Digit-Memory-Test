# Digit Memory Test

A number memory game. A sequence of digits flashes on screen, you type it back from memory, and every round adds one more digit. Save your score to the leaderboard and see how you rank.


## Features

- Digit sequences get longer each round, and the display time grows with them
- Game over screen shows the correct digits next to your answer
- Save your score with a name
- Top 10 leaderboard that updates right after you save

## Tech Stack

- **Backend:** Django, Django REST Framework, django-cors-headers
- **Frontend:** React (Vite), Tailwind CSS

## Running Locally

### Backend

```bash
cd backend
python -m venv venv

venv\Scripts\activate  # for Windows
source venv/bin/activate  # for Mac and Linux

pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

The API runs at `http://127.0.0.1:8000/api/scores/`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API

| Method | Endpoint       | Description                    |
| ------ | -------------- | ------------------------------ |
| GET    | `/api/scores/` | Returns the top 10 scores      |
| POST   | `/api/scores/` | Saves a score (`player_name`, `level`) |

## What I Learned

- Building a small state machine in React to drive the game screens
- Connecting a React frontend to a Django REST API, including CORS
- Styling a responsive layout with Tailwind CSS
- Validating data on the server so scores can't be faked

## Author

Gbolahan -- me:)
