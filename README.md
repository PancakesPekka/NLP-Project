# Twitter Sentiment Analysis - Simple Version

A simple full-stack sentiment analysis application using Flask backend and React frontend.

## Project Structure

```
sentiment-analysis/
├── backend/
│   ├── app.py                 # Flask API
│   └── requirements.txt        # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.js            # Main React component
│   │   ├── App.css           # Styling
│   │   └── index.js          # React entry point
│   ├── public/
│   │   └── index.html        # HTML template
│   └── package.json          # Node dependencies
└── README.md                 # This file
```

## Quick Start

### Backend Setup

1. Open terminal in backend folder:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run server:
```bash
python app.py
```
Server runs on http://localhost:5000

### Frontend Setup

1. Open new terminal in frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```
App opens at http://localhost:3000

## Features

✅ Analyze sentiment of any text
✅ Polarity and subjectivity scores
✅ View analysis history
✅ Statistics dashboard
✅ Keyword extraction
✅ Clean and simple UI

## How It Works

### Backend (Flask)
- Uses TextBlob for sentiment analysis
- Calculates polarity (-1 to 1) and subjectivity (0 to 1)
- Classifies as positive (>0.1), negative (<-0.1), or neutral
- Stores results in memory
- Provides 4 API endpoints

### Frontend (React)
- Input text for analysis
- Display sentiment results
- Show history of analyses
- Display statistics
- Responsive design

## API Endpoints

```
POST   /api/analyze          # Analyze text
GET    /api/history          # Get history
GET    /api/stats            # Get statistics
DELETE /api/clear            # Clear history
```

## Sentiment Scale

- **Polarity**: -1.0 to 1.0
  - -1.0 to -0.1 = Negative
  - -0.1 to 0.1 = Neutral
  - 0.1 to 1.0 = Positive

- **Subjectivity**: 0.0 to 1.0
  - 0.0 = Objective (factual)
  - 1.0 = Subjective (opinion)

## Example

Input: "I love this amazing product!"

Output:
- Sentiment: positive
- Polarity: 0.7
- Subjectivity: 0.6
- Confidence: 70%
- Keywords: product, amazing

## Dependencies

### Backend
- Flask 2.3.2
- Flask-CORS 4.0.0
- TextBlob 0.17.1

### Frontend
- React 18.2.0
- Axios 1.4.0
- React Scripts 5.0.1

## Troubleshooting

**Backend won't start:**
- Ensure Python 3.8+ is installed
- Check port 5000 is available
- Install dependencies: `pip install -r requirements.txt`

**Frontend can't connect to backend:**
- Ensure backend is running on http://localhost:5000
- Check CORS is enabled
- Clear browser cache

**TextBlob data missing:**
Run in Python:
```python
import nltk
nltk.download('brown')
nltk.download('punkt')
```

## Next Steps

1. Add database integration (SQLite/PostgreSQL)
2. Add user authentication
3. Deploy to cloud (Heroku, AWS, Google Cloud)
4. Add more NLP models (VADER, BERT)
5. Create REST API documentation
6. Add unit tests

## License

MIT License - feel free to use for any purpose
