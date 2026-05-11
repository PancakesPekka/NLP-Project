import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/api';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, []);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    try {
      const response = await axios.post(`${API}/analyze`, { text });
      setResult(response.data);
      setText('');
      fetchHistory();
      fetchStats();
    } catch (error) {
      alert('Error: ' + error.message);
    }
    setLoading(false);
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API}/history?limit=5`);
      setHistory(response.data.results);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const clearHistory = async () => {
    try {
      await axios.delete(`${API}/clear`);
      setHistory([]);
      setStats(null);
      fetchStats();
    } catch (error) {
      alert('Error clearing history');
    }
  };

  const getSentimentColor = (sentiment) => {
    if (sentiment === 'positive') return '#10b981';
    if (sentiment === 'negative') return '#ef4444';
    return '#f59e0b';
  };

  const getSentimentEmoji = (sentiment) => {
    if (sentiment === 'positive') return '😊';
    if (sentiment === 'negative') return '😞';
    return '😐';
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🐦 Twitter Sentiment Analysis</h1>
        <p>Analyze sentiment using TextBlob NLP</p>
      </header>

      <main className="container">
        <div className="grid">
          {/* Input Section */}
          <div className="card">
            <h2>Analyze Text</h2>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter a tweet or text..."
              rows="6"
            />
            <button onClick={handleAnalyze} disabled={loading} className="btn">
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>

          {/* Results Section */}
          <div className="card">
            <h2>Result</h2>
            {result ? (
              <div className="result">
                <div className="sentiment-badge" style={{ backgroundColor: getSentimentColor(result.sentiment) }}>
                  {getSentimentEmoji(result.sentiment)} {result.sentiment.toUpperCase()}
                </div>
                <div className="metrics">
                  <div>Polarity: {result.polarity}</div>
                  <div>Subjectivity: {result.subjectivity}</div>
                  <div>Confidence: {Math.round(result.confidence * 100)}%</div>
                </div>
                <div>
                  <strong>Keywords:</strong> {result.keywords.join(', ') || 'None'}
                </div>
              </div>
            ) : (
              <p className="placeholder">Results will appear here</p>
            )}
          </div>
        </div>

        <div className="grid">
          {/* Statistics */}
          <div className="card">
            <h2>Statistics</h2>
            {stats && (
              <div className="stats">
                <div className="stat-item">
                  <span>Total:</span>
                  <strong>{stats.total}</strong>
                </div>
                <div className="stat-item">
                  <span>Positive:</span>
                  <strong style={{ color: '#10b981' }}>{stats.positive}</strong>
                </div>
                <div className="stat-item">
                  <span>Negative:</span>
                  <strong style={{ color: '#ef4444' }}>{stats.negative}</strong>
                </div>
                <div className="stat-item">
                  <span>Neutral:</span>
                  <strong style={{ color: '#f59e0b' }}>{stats.neutral}</strong>
                </div>
                <div className="stat-item">
                  <span>Avg Polarity:</span>
                  <strong>{stats.average_polarity}</strong>
                </div>
              </div>
            )}
            <button onClick={clearHistory} className="btn btn-secondary">
              Clear History
            </button>
          </div>

          {/* History */}
          <div className="card">
            <h2>Recent Analyses</h2>
            {history.length > 0 ? (
              <div className="history">
                {history.map((item, idx) => (
                  <div key={idx} className="history-item">
                    <div className="history-text">"{item.text.substring(0, 40)}..."</div>
                    <div className="history-sentiment" style={{ backgroundColor: getSentimentColor(item.sentiment) }}>
                      {item.sentiment}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="placeholder">No history yet</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
