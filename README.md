# Kitchen Rescue

## 1. Project Overview

Kitchen Rescue is an educational cooking game designed for junior chefs aged 12 and above. Players select ingredients to complete recipes, earn points, and learn how to reduce food waste.

## 2. Sustainable Development Goal

This project supports **SDG 12: Responsible Consumption and Production** by teaching players to use leftover ingredients and reduce food waste.

## 3. Technologies Used

- HTML
- CSS
- JavaScript
- Python
- Flask
- JSON
- Fetch API

## 4. Main Features

- Chef name and age validation
- Three kitchen themes: Asian, Bakery, and Italian
- Interactive ingredient selection
- Recipe validation and scoring
- Food Waste Meter
- Eco Tips for each completed recipe
- Game Over and Kitchen Finished screens
- Top 5 Junior Chefs leaderboard

## 5. Project Structure

- `templates/`: HTML pages
- `static/css/`: CSS stylesheets
- `static/js/`: JavaScript files
- `images/`: Game images
- `kitchen-recipes/`: Recipe JSON files
- `app.py`: Flask application and API routes
- `leaderboard.json`: Leaderboard data storage

## 6. How to Run the Project

1. Install Python.
2. Clone the project from github.
3. Open the project folder.
4. Install flask using the command below:
```bash
pip install flask
```

5. Run the Flask application:

```bash
python app.py
```

6. Open the application locally at:

`http://127.0.0.1:5000`

 *link to the application published online
`https://kitchen-rescue-8rlk.onrender.com`

## 7. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/scores` | Save player score |
| GET | `/api/leaderboard` | Retrieve Top 5 scores |

## 8. Team Contributions and roles

- Tharushi Himaya: HTML, CSS, page layouts, navigation and age validation.
- Kunashe Taidoreva: Game mechanics, recipe data, scoring and Food Waste Meter.
- Anh Tran: Flask backend, JSON storage, API integration, leaderboard and testing.
