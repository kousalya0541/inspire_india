import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize,
  ChevronLeft, ChevronRight, MessageCircle, HelpCircle,
  MapPin, Clock, Star, CheckCircle
} from 'lucide-react';
import { tours, monuments } from '../data/mockData';
import { useAuth, ROLES } from '../context/AuthContext';

export default function VirtualTour() {
  const { id } = useParams();
  const { user } = useAuth();
  const tour = tours.find(t => t.id === parseInt(id)) || tours[0];
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSpot, setCurrentSpot] = useState(0);
  const [showInfo, setShowInfo] = useState(true);
  const [quizOpen, setQuizOpen] = useState(false);
  const [progress, setProgress] = useState(25);
  
  const tourMonuments = tour.monuments.map(id => monuments.find(m => m.id === id)).filter(Boolean);
  
  const tourSpots = [
    {
      name: 'Main Entrance',
      description: 'Welcome to the grand entrance of this magnificent monument.',
      audio: 'Welcome to our virtual tour. This iconic structure represents the rich heritage of India.',
    },
    {
      name: 'Interior Court',
      description: 'The main courtyard showcases traditional architecture.',
      audio: 'Notice the intricate carvings on the walls. Each design tells a story from centuries ago.',
    },
    {
      name: 'Central Hall',
      description: 'The heart of the monument features stunning artwork.',
      audio: 'This central hall was used for royal gatherings and important ceremonies.',
    },
    {
      name: 'Viewpoint',
      description: 'The best viewpoint to capture the monument\'s beauty.',
      audio: 'From here, you can appreciate the full grandeur of this architectural marvel.',
    },
  ];
  
  const quizQuestions = [
    {
      question: 'When was this monument constructed?',
      options: ['15th Century', '16th Century', '17th Century', '18th Century'],
      correct: 2,
    },
    {
      question: 'What architectural style is featured here?',
      options: ['Indo-Saracenic', 'Mughal', 'Dravidian', 'All of the above'],
      correct: 3,
    },
  ];
  
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  
  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    setShowResult(true);
  };
  
  return (
    <div className="virtual-tour-page">
      {/* Tour Header */}
      <div className="tour-header">
        <Link to="/tours" className="back-btn">
          <ArrowLeft size={20} />
          Exit Tour
        </Link>
        <div className="tour-title">
          <h2>{tour.name}</h2>
          <span className="tour-category">{tour.category}</span>
        </div>
        <div className="tour-progress">
          <span>{progress}% Complete</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>
      
      {/* Main Tour View */}
      <div className="tour-viewport">
        <div className="tour-scene">
          <img 
            src={tourMonuments[0]?.image || tour.image} 
            alt={tourMonuments[0]?.name || tour.name}
            className="scene-image"
          />
          
          {/* Hotspots */}
          <div className="hotspots">
            <motion.div 
              className="hotspot"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              style={{ top: '30%', left: '40%' }}
            >
              <MapPin size={24} />
            </motion.div>
            <motion.div 
              className="hotspot"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
              style={{ top: '50%', left: '60%' }}
            >
              <MapPin size={24} />
            </motion.div>
            <motion.div 
              className="hotspot"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              style={{ top: '70%', left: '35%' }}
            >
              <MapPin size={24} />
            </motion.div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            className="nav-arrow prev"
            onClick={() => setCurrentSpot(Math.max(0, currentSpot - 1))}
            disabled={currentSpot === 0}
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            className="nav-arrow next"
            onClick={() => setCurrentSpot(Math.min(tourSpots.length - 1, currentSpot + 1))}
            disabled={currentSpot === tourSpots.length - 1}
          >
            <ChevronRight size={24} />
          </button>
          
          {/* Spot Info Overlay */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSpot}
              className="spot-info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="spot-content">
                <h3>{tourSpots[currentSpot].name}</h3>
                <p>{tourSpots[currentSpot].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Sidebar */}
        <div className="tour-sidebar">
          {/* Spot Navigation */}
          <div className="spot-navigation">
            <h4>Tour Stops</h4>
            <div className="spot-list">
              {tourSpots.map((spot, index) => (
                <button
                  key={index}
                  className={`spot-item ${currentSpot === index ? 'active' : ''} ${index < currentSpot ? 'completed' : ''}`}
                  onClick={() => setCurrentSpot(index)}
                >
                  <span className="spot-number">
                    {index < currentSpot ? <CheckCircle size={16} /> : index + 1}
                  </span>
                  <span className="spot-name">{spot.name}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Quick Info */}
          <div className="quick-info">
            <div className="info-row">
              <Clock size={16} />
              <span>{tour.duration}</span>
            </div>
            <div className="info-row">
              <Star size={16} fill="#FFD700" color="#FFD700" />
              <span>{tour.rating} ({tour.reviews} reviews)</span>
            </div>
          </div>
          
          {/* Tour Guide CTA */}
          {user?.role !== ROLES.TOUR_GUIDE && (
            <div className="guide-cta">
              <MessageCircle size={20} />
              <div>
                <h5>Need Help?</h5>
                <p>Chat with a live tour guide</p>
              </div>
              <button className="btn btn-primary btn-sm">Connect</button>
            </div>
          )}
        </div>
      </div>
      
      {/* Controls Bar */}
      <div className="tour-controls">
        <div className="controls-left">
          <button 
            className="control-btn"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button 
            className="control-btn"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <span className="audio-text">
            {isMuted ? 'Audio Off' : 'Audio On'}
          </span>
        </div>
        
        <div className="controls-center">
          <button 
            className="control-btn"
            onClick={() => setShowInfo(!showInfo)}
          >
            <HelpCircle size={20} />
          </button>
        </div>
        
        <div className="controls-right">
          <button 
            className="control-btn quiz-btn"
            onClick={() => setQuizOpen(true)}
          >
            <HelpCircle size={18} />
            Take Quiz
          </button>
          <button className="control-btn">
            <Maximize size={20} />
          </button>
        </div>
      </div>
      
      {/* Quiz Modal */}
      <AnimatePresence>
        {quizOpen && (
          <motion.div 
            className="quiz-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="quiz-content">
              <div className="quiz-header">
                <h3>Quick Quiz</h3>
                <button onClick={() => setQuizOpen(false)}>×</button>
              </div>
              
              <div className="quiz-question">
                <p className="question-text">
                  {quizQuestions[currentQuiz].question}
                </p>
                <div className="options">
                  {quizQuestions[currentQuiz].options.map((option, index) => (
                    <button
                      key={index}
                      className={`option ${selectedAnswer === index ? 'selected' : ''} ${
                        showResult 
                          ? (index === quizQuestions[currentQuiz].correct ? 'correct' : 'incorrect')
                          : ''
                      }`}
                      onClick={() => handleAnswer(index)}
                      disabled={showResult}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              
              {showResult && (
                <div className="quiz-result">
                  {selectedAnswer === quizQuestions[currentQuiz].correct ? (
                    <p className="correct">✓ Correct! Great job!</p>
                  ) : (
                    <p className="incorrect">✗ Not quite. Try the next question!</p>
                  )}
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      setCurrentQuiz((currentQuiz + 1) % quizQuestions.length);
                      setSelectedAnswer(null);
                      setShowResult(false);
                    }}
                  >
                    Next Question
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style>{`
        .virtual-tour-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--background-dark);
        }
        
        .tour-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .back-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .back-btn:hover {
          color: var(--primary);
        }
        
        .tour-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .tour-title h2 {
          font-size: 18px;
        }
        
        .tour-category {
          background: var(--primary);
          color: white;
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 12px;
        }
        
        .tour-progress {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .progress-bar {
          width: 120px;
          height: 6px;
          background: var(--border);
          border-radius: 3px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 3px;
          transition: width 0.3s;
        }
        
        .tour-viewport {
          flex: 1;
          display: flex;
          overflow: hidden;
        }
        
        .tour-scene {
          flex: 1;
          position: relative;
          overflow: hidden;
        }
        
        .scene-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hotspots {
          position: absolute;
          inset: 0;
        }
        
        .hotspot {
          position: absolute;
          width: 48px;
          height: 48px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(139, 69, 19, 0.5);
        }
        
        .nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          border: none;
        }
        
        .nav-arrow:hover:not(:disabled) {
          background: white;
          transform: translateY(-50%) scale(1.1);
        }
        
        .nav-arrow:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .nav-arrow.prev {
          left: 24px;
        }
        
        .nav-arrow.next {
          right: 24px;
        }
        
        .spot-info {
          position: absolute;
          bottom: 24px;
          left: 24px;
          right: 340px;
          background: rgba(26, 26, 46, 0.95);
          border-radius: var(--radius-md);
          padding: 20px;
          color: white;
        }
        
        .spot-content h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .spot-content p {
          font-size: 14px;
          opacity: 0.9;
        }
        
        .tour-sidebar {
          width: 320px;
          background: var(--background-card);
          border-left: 1px solid var(--border);
          display: flex;
          flex-direction: column;
        }
        
        .spot-navigation {
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }
        
        .spot-navigation h4 {
          font-size: 14px;
          margin-bottom: 16px;
          color: var(--text-secondary);
        }
        
        .spot-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .spot-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: var(--background);
          border-radius: var(--radius-sm);
          border: none;
          text-align: left;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .spot-item:hover {
          background: rgba(139, 69, 19, 0.1);
        }
        
        .spot-item.active {
          background: rgba(139, 69, 19, 0.15);
          border-left: 3px solid var(--primary);
        }
        
        .spot-item.completed .spot-number {
          color: var(--accent);
        }
        
        .spot-number {
          width: 24px;
          height: 24px;
          background: var(--border);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }
        
        .spot-item.active .spot-number {
          background: var(--primary);
          color: white;
        }
        
        .spot-name {
          font-size: 14px;
        }
        
        .quick-info {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .info-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .guide-cta {
          margin: auto 20px 20px;
          padding: 16px;
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(255, 153, 51, 0.1) 100%);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .guide-cta svg {
          color: var(--primary);
        }
        
        .guide-cta h5 {
          font-size: 14px;
          margin-bottom: 2px;
        }
        
        .guide-cta p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .guide-cta button {
          margin-left: auto;
        }
        
        .tour-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: var(--background-card);
          border-top: 1px solid var(--border);
        }
        
        .controls-left,
        .controls-center,
        .controls-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .control-btn {
          width: 40px;
          height: 40px;
          background: var(--background);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .control-btn:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .quiz-btn {
          width: auto;
          padding: 8px 16px;
          gap: 8px;
          background: var(--primary);
          color: white;
        }
        
        .quiz-btn:hover {
          background: var(--primary-dark);
          color: white;
        }
        
        .audio-text {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Quiz Modal */
        .quiz-modal {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }
        
        .quiz-content {
          background: var(--background-card);
          border-radius: var(--radius-lg);
          padding: 32px;
          width: 100%;
          max-width: 480px;
        }
        
        .quiz-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .quiz-header button {
          width: 32px;
          height: 32px;
          background: var(--background);
          border-radius: 50%;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .question-text {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        
        .options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .option {
          padding: 14px 16px;
          background: var(--background);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 15px;
          transition: var(--transition);
        }
        
        .option:hover:not(:disabled) {
          border-color: var(--primary);
        }
        
        .option.selected {
          border-color: var(--primary);
          background: rgba(139, 69, 19, 0.1);
        }
        
        .option.correct {
          border-color: var(--success);
          background: rgba(40, 167, 69, 0.1);
        }
        
        .option.incorrect {
          border-color: var(--error);
          background: rgba(220, 53, 69, 0.1);
        }
        
        .quiz-result {
          margin-top: 24px;
          text-align: center;
        }
        
        .quiz-result p {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 16px;
        }
        
        .quiz-result .correct {
          color: var(--success);
        }
        
        .quiz-result .incorrect {
          color: var(--error);
        }
        
        @media (max-width: 768px) {
          .tour-sidebar {
            display: none;
          }
          
          .spot-info {
            right: 24px;
          }
        }
      `}</style>
    </div>
  );
}
