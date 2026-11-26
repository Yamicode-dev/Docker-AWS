# Frontend Demo

Sirf frontend: HTML + CSS + JavaScript.

## Seedha kholen
`index.html` ko browser mein double-click karke kholen.

## Docker Compose se chalayen
    docker compose up --build

Phir browser mein kholen: http://localhost:8080

Band karne ke liye:
    docker compose down

## GitHub par push karein
GitHub par naya empty repository banane ke baad:
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/USERNAME/REPOSITORY.git
    git push -u origin main
