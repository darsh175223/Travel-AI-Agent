# AI Travel Planning Agent

This project is a web application that uses AI to help users plan their travel itineraries. The user can input a destination, and the application will ask follow-up questions to generate a personalized travel plan.

<img width="1860" height="836" alt="Image" src="https://github.com/user-attachments/assets/4abe5c22-cd7a-4a7a-9df9-6cf4f614d7ce" />


## Features

-   **AI-powered Itinerary Generation:** Get a personalized travel itinerary based on your destination and preferences.
-   **Interactive Q&A:** The application asks follow-up questions to better understand your travel needs.
-   **Web-based Interface:** Easy-to-use interface for planning your trips.

## Tech Stack

-   **Frontend:** React, Vite, TypeScript, Shadcn UI, Tailwind CSS
-   **Backend:** Python, Flask
-   **APIs:** Google Gemini, ScrapingDog

## Project Structure

The project is divided into two main folders:

-   `frontend`: Contains the React-based user interface.
-   `backend`: Contains the Python-based Flask server that handles the AI logic and API integrations.

## Getting Started

### Prerequisites

-   Node.js and npm (for the frontend)
-   Python and pip (for the backend)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/darsh175223/Travel-AI-Agent.git
    ```

2.  **Frontend Setup:**

    ```bash
    cd frontend
    npm install
    ```

3.  **Backend Setup:**

    ```bash
    cd ../backend
    pip install -r requirements.txt
    ```

### Configuration

This project requires API keys from Google Gemini and ScrapingDog. You need to create a `.env` file in the root of the project and add your API keys:

```
GEMINI_API_KEY=your_gemini_api_key
SCRAPINGDOG_API_KEY=your_scrapingdog_api_key
```

**Note:** The `.env` file is included in the `.gitignore` file, so your API keys will not be committed to the repository.

## Usage/Running the Project

1.  **Start the backend server:**

    ```bash
    python backend/main.py
    ```

    The backend server will be running at `http://localhost:5000`.

2.  **Start the frontend development server:**

    ```bash
    cd frontend
    npm i
    npm run dev
    ```

    The frontend application will be available at `http://localhost:8080`.
