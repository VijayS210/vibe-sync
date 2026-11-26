# Vibe Sync 🎵

> **Emotion & Mood-Driven Music & Quotes Platform**  
> Curated tracks and soul expressions styled with a modern Chrome Web Store interface.

---

## ✨ Features

- **Emotion-Based Discovery**: Choose from 9 distinct emotional states: Happy, Calm, Motivated, Love, Excited, Sad, Stress, Angry, and Solitude.
- **Chrome Web Store Design**: Clean Google Material 3 layout with category sidebar, hero collection banner, verified extension-style music cards, and user soul reviews.
- **In-App Live Player**: Listen to music directly inside the application via embedded YouTube playback, with direct YouTube links as fallback.
- **Multilingual Support**: Filter tracks across English, Hindi, Kannada, Tamil, Telugu, and more.
- **Voice Mood Search**: Speak how you feel via the integrated Web Speech API.
- **Personalized Account & Sign In**: Interactive Google-style sign-in modal with profile state persisted locally.

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/VijayS210/vibe-sync.git
cd vibe-sync
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and add your YouTube Data API v3 key:
```env
YOUTUBE_API_KEY=your_api_key_here
```
*(Note: If no API key is provided, the application will automatically fall back to YouTube search URLs.)*

### 4. Run the Application
```bash
python app.py
```
Open **[http://localhost:5000](http://localhost:5000)** in your browser.

---

## 📁 Project Structure

```
├── app.py              # Flask server & YouTube search API
├── requirements.txt    # Python dependencies
├── .env.example        # Environment variable template
├── templates/
│   ├── index.html      # Main Vibe Sync store interface
│   └── login.html      # Standalone sign-in page
└── static/
    ├── style.css       # Chrome Web Store Material 3 styling
    └── script.js       # App logic, catalogs, and media player
```

---

## 📄 License
MIT License
