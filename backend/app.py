from flask import Flask, request, jsonify
from flask_cors import CORS
from textblob import TextBlob
import json

app = Flask(__name__, instance_path=None)
CORS(app)

# Store analysis results
history = []

@app.route('/api/analyze', methods=['POST'])
def analyze():
    """Analyze sentiment of given text"""
    try:
        data = request.json
        text = data.get('text', '').strip()
        
        if not text:
            return jsonify({'error': 'Text is required'}), 400
        
        # TextBlob sentiment analysis
        blob = TextBlob(text)
        polarity = blob.sentiment.polarity
        subjectivity = blob.sentiment.subjectivity
        
        # Classify sentiment
        if polarity > 0.1:
            sentiment = 'positive'
        elif polarity < -0.1:
            sentiment = 'negative'
        else:
            sentiment = 'neutral'
        
        # Extract keywords (simple approach - longer words)
        words = text.split()
        keywords = [w for w in words if len(w) > 4][:5]
        
        result = {
            'text': text,
            'sentiment': sentiment,
            'polarity': round(polarity, 3),
            'subjectivity': round(subjectivity, 3),
            'confidence': round(abs(polarity), 3),
            'keywords': keywords
        }
        
        history.append(result)
        
        return jsonify(result), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/history', methods=['GET'])
def get_history():
    """Get analysis history"""
    limit = request.args.get('limit', 10, type=int)
    return jsonify({'count': len(history), 'results': history[-limit:]}), 200

@app.route('/api/clear', methods=['DELETE'])
def clear_history():
    """Clear history"""
    global history
    history = []
    return jsonify({'message': 'History cleared'}), 200

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get statistics"""
    if not history:
        return jsonify({
            'total': 0,
            'positive': 0,
            'negative': 0,
            'neutral': 0,
            'average_polarity': 0
        }), 200
    
    sentiments = [h['sentiment'] for h in history]
    polarities = [h['polarity'] for h in history]
    
    return jsonify({
        'total': len(history),
        'positive': sentiments.count('positive'),
        'negative': sentiments.count('negative'),
        'neutral': sentiments.count('neutral'),
        'average_polarity': round(sum(polarities) / len(polarities), 3)
    }), 200

if __name__ == '__main__':
    print("=" * 60)
    print("Starting Sentiment Analysis Backend")
    print("=" * 60)
    print("Server running on http://localhost:5000")
    print("Frontend should connect to this URL")
    print("Press Ctrl+C to stop")
    print("=" * 60)
    app.run(debug=True, port=5000, use_reloader=False)