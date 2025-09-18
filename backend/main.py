#!/usr/bin/env python3
"""
AI Travel Planning Flask API Server using Gemini 2.5 Flash
Simple API with 3 endpoints for travel planning workflow
"""

from flask import Flask, request, jsonify
from flask_cors import CORS  # <-- added
import requests
import json
import google.generativeai as genai
from typing import Dict, List, Any
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

# ------------------------------
# CORS configuration (fix)
# ------------------------------
# Allow only the frontend origin that's making requests.
# Change origins value to your frontend origin(s). e.g. "http://localhost:8082"
CORS(app, resources={r"/*": {"origins": "http://localhost:8080"}}, supports_credentials=False)

# If you prefer to allow all origins (development only), use:
# CORS(app)  # <- allows all origins

# Hardcoded API keys
# Load environment variables from .env file
# Make sure to install the python-dotenv library: pip install python-dotenv
from dotenv import load_dotenv
import os
load_dotenv()

# Get API keys from environment variables
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
SCRAPINGDOG_API_KEY = os.getenv("SCRAPINGDOG_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")
if not SCRAPINGDOG_API_KEY:
    raise ValueError("SCRAPINGDOG_API_KEY not found in .env file")

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY) 
model = genai.GenerativeModel('gemini-2.0-flash-exp')

class AITravelAgent:
    def __init__(self):
        """Initialize the AI Travel Agent"""
        self.model = model
        logger.info("AI Travel Agent initialized")
    
    def generate_follow_up_questions(self, user_destination: str) -> List[str]:
        """Generate 3 follow-up questions based on user's destination"""
        prompt = f"""
        Based on this travel destination/request: "{user_destination}"
        
        Generate exactly 3 specific follow-up questions to gather more details for creating a personalized travel itinerary.
        The questions should cover important aspects like:
        - Travel dates/duration
        - Budget considerations
        - Travel preferences/interests
        - Group size/demographics
        - Accommodation preferences
        - Activity preferences
        
        Return only the 3 questions, each on a new line, numbered 1-3.
        """
        
        try:
            response = self.model.generate_content(prompt)
            questions = response.text.strip().split('\n')
            # Clean up the questions and ensure we have exactly 3
            clean_questions = []
            for q in questions:
                q = q.strip()
                if q and len(clean_questions) < 3:
                    # Remove numbering if present
                    if q.startswith(('1.', '2.', '3.', '1)', '2)', '3)')):
                        q = q[2:].strip()
                    clean_questions.append(q)
            
            return clean_questions[:3]
        except Exception as e:
            logger.error(f"Error generating follow-up questions: {e}")
            return [
                "What are your travel dates and duration?",
                "What's your approximate budget for this trip?",
                "What type of activities interest you most?"
            ]
    
    def generate_search_query(self, destination: str, questions: List[str], answers: List[str]) -> str:
        """Generate a search query based on destination and follow-up answers"""
        qa_context = ""
        for q, a in zip(questions, answers):
            qa_context += f"Q: {q}\nA: {a}\n\n"
        
        prompt = f"""
        Travel destination: "{destination}"
        
        Follow-up Q&A:
        {qa_context}
        
        Based on this information, create a focused search query for Google AI search that will help find relevant travel information, attractions, accommodations, and activities. The query should be specific enough to get useful results but not too narrow.
        
        Return only the search query text, nothing else.
        """
        
        try:
            response = self.model.generate_content(prompt)
            return response.text.strip()
        except Exception as e:
            logger.error(f"Error generating search query: {e}")
            return f"travel guide {destination}"
    
    def search_travel_info(self, query: str) -> Dict[str, Any]:
        """Search for travel information using ScrapingDog API"""
        url = "https://api.scrapingdog.com/google/ai_mode"
        
        params = {
            "api_key": SCRAPINGDOG_API_KEY,
            "query": query,
            "country": "us",
        }
        
        try:
            logger.info(f"Searching for: {query}")
            response = requests.get(url, params=params)
            
            if response.status_code == 200:
                data = response.json()
                return data
            else:
                logger.error(f"Search request failed with status code: {response.status_code}")
                return {"error": f"Search failed with status {response.status_code}"}
        
        except Exception as e:
            logger.error(f"Error during search: {e}")
            return {"error": str(e)}
    
    def generate_travel_itinerary(self, destination: str, questions: List[str], 
                                 answers: List[str], search_results: Dict[str, Any]) -> str:
        """Generate detailed travel itinerary based on all collected information"""
        qa_context = ""
        for q, a in zip(questions, answers):
            qa_context += f"Q: {q}\nA: {a}\n\n"
        
        # Extract relevant information from search results
        search_content = ""
        if "error" not in search_results:
            # Try to extract useful content from search results
            if isinstance(search_results, dict):
                search_content = json.dumps(search_results, indent=2)[:3000]  # Limit content
        
        prompt = f"""
        Create a detailed travel itinerary based on the following information:
        
        DESTINATION: "{destination}"
        
        USER PREFERENCES:
        {qa_context}
        
        SEARCH RESULTS (use this information to enhance the itinerary):
        {search_content}
        
        Please create a comprehensive travel itinerary that includes:
        1. Trip Overview (destination summary, best time to visit)
        2. Day-by-Day Itinerary (detailed daily activities)
        3. Accommodation Recommendations
        4. Transportation Options
        5. Must-Visit Attractions
        6. Local Food & Dining Recommendations
        7. Budget Breakdown (if budget information was provided)
        8. Travel Tips & Important Notes
        9. Packing Suggestions
        
        Make the itinerary personalized based on the user's answers and practical based on the search results.
        Use clear formatting with headers and bullet points for easy reading.
        """
        
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            logger.error(f"Error generating itinerary: {e}")
            return f"Error generating itinerary: {e}"

# Initialize the travel agent
travel_agent = AITravelAgent()

@app.route('/', methods=['GET'])
def root():
    """
    Root endpoint with API information
    """
    return jsonify({
        'success': True,
        'service': 'AI Travel Planning API',
        'version': '1.0',
        'message': 'Welcome to AI Travel Planning API',
        'endpoints': {
            'POST /user_destination': 'Submit destination and get follow-up questions',
            'POST /follow_up_response': 'Submit answers and get travel itinerary',
            'GET /health': 'Health check'
        },
        'example_usage': {
            'step_1': {
                'method': 'POST',
                'url': '/user_destination',
                'body': {'destination': 'Tokyo, Japan'}
            },
            'step_2': {
                'method': 'POST', 
                'url': '/follow_up_response',
                'body': {
                    'destination': 'Tokyo, Japan',
                    'questions': ['What are your travel dates?'],
                    'answers': ['2 weeks in April']
                }
            }
        }
    })

@app.route('/user_destination', methods=['POST'])
def user_destination():
    """
    API endpoint to receive user destination and generate 3 follow-up questions
    """
    try:
        data = request.get_json()
        
        if not data or 'destination' not in data:
            return jsonify({
                'success': False, 
                'error': 'Missing destination in request JSON'
            }), 400
        
        destination = data['destination'].strip()
        
        if not destination:
            return jsonify({
                'success': False, 
                'error': 'Destination cannot be empty'
            }), 400
        
        logger.info(f"Received destination request: {destination}")
        
        # Generate follow-up questions
        questions = travel_agent.generate_follow_up_questions(destination)
        
        return jsonify({
            'success': True,
            'destination': destination,
            'questions': questions
        })
        
    except Exception as e:
        logger.error(f"Error in user_destination: {e}")
        return jsonify({
            'success': False, 
            'error': f'Internal server error: {str(e)}'
        }), 500

@app.route('/follow_up_response', methods=['POST'])
def follow_up_response():
    """
    API endpoint to receive follow-up responses and generate travel itinerary
    """
    try:
        data = request.get_json()
        
        required_fields = ['destination', 'questions', 'answers']
        if not data or not all(field in data for field in required_fields):
            return jsonify({
                'success': False, 
                'error': f'Missing required fields: {required_fields}'
            }), 400
        
        destination = data['destination'].strip()
        questions = data['questions']
        answers = data['answers']
        
        if not destination:
            return jsonify({
                'success': False, 
                'error': 'Destination cannot be empty'
            }), 400
        
        if not isinstance(questions, list) or not isinstance(answers, list):
            return jsonify({
                'success': False, 
                'error': 'Questions and answers must be arrays'
            }), 400
        
        if len(questions) != len(answers):
            return jsonify({
                'success': False, 
                'error': 'Number of questions and answers must match'
            }), 400
        
        if len(questions) == 0:
            return jsonify({
                'success': False, 
                'error': 'At least one question and answer required'
            }), 400
        
        logger.info(f"Processing follow-up response for destination: {destination}")
        
        # Generate search query
        search_query = travel_agent.generate_search_query(destination, questions, answers)
        logger.info(f"Generated search query: {search_query}")
        
        # Search for travel information
        search_results = travel_agent.search_travel_info(search_query)
        
        # Generate final itinerary
        itinerary = travel_agent.generate_travel_itinerary(
            destination, questions, answers, search_results
        )
        
        return jsonify({
            'success': True,
            'destination': destination,
            'search_query': search_query,
            'itinerary': itinerary
        })
        
    except Exception as e:
        logger.error(f"Error in follow_up_response: {e}")
        return jsonify({
            'success': False, 
            'error': f'Internal server error: {str(e)}'
        }), 500

@app.route('/health', methods=['GET'])
def health():
    """
    Health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'service': 'AI Travel Planning API',
        'version': '1.0'
    })

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'success': False,
        'error': 'Endpoint not found. Available endpoints: POST /user_destination, POST /follow_up_response, GET /health'
    }), 404

@app.errorhandler(405)
def method_not_allowed(error):
    """Handle 405 errors"""
    return jsonify({
        'success': False,
        'error': 'Method not allowed for this endpoint'
    }), 405

if __name__ == '__main__':
    print("🚀 Starting AI Travel Planning API Server...")
    print("🌍 Server running at: http://localhost:5000")
    print("📋 Available API endpoints:")
    print("   - POST /user_destination - Submit destination and get follow-up questions")
    print("   - POST /follow_up_response - Submit answers and get travel itinerary")
    print("   - GET /health - Health check")
    print("\n📖 Example usage:")
    print("   curl -X POST http://localhost:5000/user_destination \\")
    print("        -H 'Content-Type: application/json' \\")
    print("        -d '{\"destination\": \"Tokyo, Japan\"}'")
    print()
    
    app.run(debug=True, host='0.0.0.0', port=5000)
