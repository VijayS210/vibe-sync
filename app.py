from flask import Flask, render_template, request, jsonify
import os
import requests
from urllib.parse import quote_plus
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# YouTube API Key - Loaded from .env file
YOUTUBE_API_KEY = os.getenv('YOUTUBE_API_KEY')

LANGUAGE_CODE_MAP = {
    'english': 'en',
    'hindi': 'hi',
    'kannada': 'kn',
    'tamil': 'ta',
    'telugu': 'te',
    'malayalam': 'ml',
    'marathi': 'mr'
}

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/search_youtube")
def search_youtube():
    query = request.args.get('q', '')
    language = request.args.get('lang', '').strip()  # Optional language parameter
    
    if not query:
        return jsonify({'error': 'No query provided'}), 400
    
    search_query = query
    if language:
        search_query += f" {language} song"
    else:
        search_query += " song"
    
    fallback_url = f"https://www.youtube.com/results?search_query={quote_plus(search_query)}"
    
    if not YOUTUBE_API_KEY:
        # Fallback to YouTube search URL if no API key
        return jsonify({'url': fallback_url, 'type': 'search'})
    
    # YouTube Data API v3 search
    api_url = "https://www.googleapis.com/youtube/v3/search"
    params = {
        'part': 'snippet',
        'q': search_query,
        'type': 'video',
        'videoCategoryId': '10',  # Music category
        'maxResults': 1,
        'key': YOUTUBE_API_KEY
    }

    language_code = LANGUAGE_CODE_MAP.get(language.lower()) if language else None
    if language_code:
        params['relevanceLanguage'] = language_code
    
    try:
        response = requests.get(api_url, params=params, timeout=5)
        data = response.json()
        
        if 'error' in data:
            print(f"YouTube API Error: {data['error']}")
            return jsonify({'url': fallback_url, 'type': 'search', 'note': 'API error, using search fallback'})
        
        if 'items' in data and data['items']:
            video_id = data['items'][0]['id']['videoId']
            video_title = data['items'][0]['snippet']['title']
            video_url = f"https://www.youtube.com/watch?v={video_id}"
            return jsonify({
                'url': video_url,
                'type': 'video',
                'videoId': video_id,
                'title': video_title
            })
        else:
            return jsonify({'url': fallback_url, 'type': 'search'})
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'url': fallback_url, 'type': 'search', 'note': str(e)})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
