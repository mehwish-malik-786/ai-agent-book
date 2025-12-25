import React, { useState, useEffect } from 'react';

interface LearningProgress {
  completedChapters: string[];
  currentChapter: string | null;
  learningStyle: 'visual' | 'auditory' | 'reading' | 'kinesthetic';
  preferredLanguage: string;
  timeSpent: number; // in minutes
}

const PersonalizationPanel: React.FC = () => {
  const [progress, setProgress] = useState<LearningProgress>({
    completedChapters: [],
    currentChapter: null,
    learningStyle: 'visual',
    preferredLanguage: 'en',
    timeSpent: 0,
  });

  const [preferences, setPreferences] = useState({
    fontSize: 'medium',
    theme: 'light',
    notifications: true,
  });

  // Load progress from localStorage on component mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('textbookProgress');
    const savedPreferences = localStorage.getItem('textbookPreferences');

    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch (e) {
        console.error('Error parsing saved progress:', e);
      }
    }

    if (savedPreferences) {
      try {
        setPreferences(JSON.parse(savedPreferences));
      } catch (e) {
        console.error('Error parsing saved preferences:', e);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('textbookProgress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('textbookPreferences', JSON.stringify(preferences));
  }, [preferences]);

  const updateLearningStyle = (style: LearningProgress['learningStyle']) => {
    setProgress(prev => ({
      ...prev,
      learningStyle: style
    }));
  };

  const updateLanguage = (lang: string) => {
    setProgress(prev => ({
      ...prev,
      preferredLanguage: lang
    }));
  };

  const toggleChapterCompletion = (chapterId: string) => {
    setProgress(prev => {
      const newCompleted = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters.filter(id => id !== chapterId)
        : [...prev.completedChapters, chapterId];
      
      return {
        ...prev,
        completedChapters: newCompleted
      };
    });
  };

  return (
    <div className="personalization-panel" style={{ 
      padding: '1rem', 
      border: '1px solid #ccc', 
      borderRadius: '4px',
      backgroundColor: '#f9f9f9',
      marginTop: '1rem'
    }}>
      <h3>Personalization Settings</h3>
      
      <div style={{ marginBottom: '1rem' }}>
        <h4>Learning Style</h4>
        <div>
          {(['visual', 'auditory', 'reading', 'kinesthetic'] as const).map(style => (
            <label key={style} style={{ display: 'inline-block', marginRight: '1rem' }}>
              <input
                type="radio"
                name="learningStyle"
                checked={progress.learningStyle === style}
                onChange={() => updateLearningStyle(style)}
              />
              {style.charAt(0).toUpperCase() + style.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <h4>Language Preference</h4>
        <select 
          value={progress.preferredLanguage} 
          onChange={(e) => updateLanguage(e.target.value)}
          style={{ padding: '0.25rem' }}
        >
          <option value="en">English</option>
          <option value="ur">Urdu</option>
        </select>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <h4>Display Preferences</h4>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>
            Font Size:
            <select 
              value={preferences.fontSize} 
              onChange={(e) => setPreferences(prev => ({ ...prev, fontSize: e.target.value }))}
              style={{ marginLeft: '0.5rem', padding: '0.25rem' }}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </label>
          
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>
            Theme:
            <select 
              value={preferences.theme} 
              onChange={(e) => setPreferences(prev => ({ ...prev, theme: e.target.value }))}
              style={{ marginLeft: '0.5rem', padding: '0.25rem' }}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          
          <label style={{ display: 'block' }}>
            <input
              type="checkbox"
              checked={preferences.notifications}
              onChange={(e) => setPreferences(prev => ({ ...prev, notifications: e.target.checked }))}
            />
            Enable notifications
          </label>
        </div>
      </div>

      <div>
        <h4>Your Progress</h4>
        <p>Completed chapters: {progress.completedChapters.length}</p>
        <p>Time spent learning: {progress.timeSpent} minutes</p>
        <p>Current learning style: {progress.learningStyle}</p>
      </div>
    </div>
  );
};

export default PersonalizationPanel;