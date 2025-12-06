// SSC CGL Timetable Tracker - Colorful & Responsive Version
import React, { useState, useEffect, useMemo } from "react";

/** ================= CONFIG ================= */
const STORAGE_KEY = "ssc_cgl_tracker";
const PLAN_START_DATE = new Date("2025-12-07");

const MOTIVATIONAL_QUOTES = [
  "🔥 Only today's effort counts. Yesterday is gone, tomorrow isn't here yet.",
  "💪 Real discipline = doing it when no one is watching",
  "🎯 No backdating. No future-faking. Just TODAY.",
  "🏆 SSC CGL rewards honesty and consistency — not fake streaks",
  "🚀 One honest day > 30 fake perfect days",
  "⚡ Small daily improvements lead to stunning results",
  "🌟 Your future self will thank you for today's effort"
];

const TEMPLATE = [
  { time: "7:00 AM", activity: "Wake Up + Freshen up + Light walk/stretching", duration: "30 min", category: "Health", emoji: "🌅" },
  { time: "7:30 – 9:45 AM", activity: "Full-Length Paper-I Mock Test (135 Qs)", duration: "2h 15m", category: "Mock Test", emoji: "📝" },
  { time: "9:45 – 10:00 AM", activity: "Quick break", duration: "15 min", category: "Break", emoji: "☕" },
  { time: "10:00 – 11:00 AM", activity: "BREAKFAST (Fixed)", duration: "1 hr", category: "Break", emoji: "🍳" },
  { time: "11:00 – 11:45 AM", activity: "Previous Day Mock Revision", duration: "45 min", category: "Revision", emoji: "📚" },
  { time: "11:45 AM – 2:45 PM", activity: "Today's Mock Detailed Analysis + Error Log", duration: "3 hrs", category: "Analysis", emoji: "🔍" },
  { time: "2:45 – 3:00 PM", activity: "Power Nap", duration: "15 min", category: "Health", emoji: "😴" },
  { time: "3:00 – 4:00 PM", activity: "LUNCH + Rest", duration: "1 hr", category: "Break", emoji: "🍽️" },
  { time: "4:00 – 5:00 PM", activity: "English Grammar Notes Revision", duration: "1 hr", category: "English", emoji: "📖" },
  { time: "5:00 – 6:00 PM", activity: "GS Revision", duration: "1 hr", category: "General Studies", emoji: "🌍" },
  { time: "6:00 – 6:45 PM", activity: "Evening Walk", duration: "45 min", category: "Health", emoji: "🚶" },
  { time: "7:00 – 7:45 PM", activity: "Quick Recap of the Day", duration: "45 min", category: "Revision", emoji: "📋" }
];

// Color palette
const COLORS = {
  primary: ['#FF6B8B', '#FF9E6D', '#FFD166', '#06D6A0', '#118AB2', '#073B4C'],
  gradient1: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  gradient2: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  gradient3: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  gradient4: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  gradient5: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  gradient6: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
};

/** ================= UTILITIES ================= */
const formatDate = (d) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

const generate30Days = () => {
  const days = [];
  for (let i = 0; i < 30; i++) {
    const date = new Date(PLAN_START_DATE);
    date.setDate(date.getDate() + i);
    days.push({
      date: date.toISOString(),
      dayName: date.toLocaleDateString("en-US", { weekday: "long" }),
      items: TEMPLATE.map(t => ({ ...t, done: false }))
    });
  }
  return days;
};

const calculateStreak = (days) => {
  let streak = 0;
  const today = new Date();
  today.setHours(0,0,0,0);

  for (let i = days.length - 1; i >= 0; i--) {
    const dayDate = new Date(days[i].date);
    dayDate.setHours(0,0,0,0);

    if (dayDate > today) continue;
    if (dayDate < today && !days[i].items.every(x => x.done)) break;

    if (days[i].items.every(x => x.done)) streak++;
    else break;
  }
  return streak;
};

/** ================= STYLES ================= */
const getStyles = (darkMode) => ({
  app: {
    minHeight: '100vh',
    background: darkMode 
      ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
      : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
    color: darkMode ? '#e2e8f0' : '#333',
    transition: 'all 0.3s ease'
  },
  header: {
    background: darkMode 
      ? 'rgba(15, 23, 42, 0.95)'
      : 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: darkMode 
      ? '1px solid rgba(255,255,255,0.1)'
      : '1px solid rgba(0,0,0,0.1)',
    padding: '15px 20px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '15px',
    '@media (max-width: 768px)': {
      padding: '10px'
    }
  },
  title: {
    fontSize: '32px',
    fontWeight: '900',
    background: COLORS.gradient1,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0,
    letterSpacing: '-0.5px',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  subtitle: {
    color: darkMode ? '#94a3b8' : '#666',
    fontSize: '14px',
    marginTop: '5px',
    fontWeight: '500'
  },
  card: {
    background: darkMode 
      ? 'rgba(30, 41, 59, 0.9)'
      : 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '25px',
    marginBottom: '20px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    border: darkMode 
      ? '1px solid rgba(255,255,255,0.1)'
      : '1px solid rgba(255,255,255,0.5)',
    backdropFilter: 'blur(10px)',
    color: darkMode ? '#e2e8f0' : '#333'
  },
  button: {
    padding: '14px 28px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
    }
  },
  buttonPrimary: {
    background: COLORS.gradient2,
    color: 'white'
  },
  buttonSuccess: {
    background: COLORS.gradient4,
    color: 'white'
  },
  buttonWarning: {
    background: COLORS.gradient5,
    color: 'white'
  },
  buttonDanger: {
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
    color: 'white'
  },
  taskItem: {
    padding: '20px',
    margin: '12px 0',
    borderRadius: '16px',
    border: '2px solid transparent',
    background: darkMode 
      ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.9) 100%)'
      : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)'
  },
  taskDone: {
    background: darkMode 
      ? 'linear-gradient(135deg, rgba(6, 214, 160, 0.2) 0%, rgba(56, 249, 215, 0.2) 100%)'
      : 'linear-gradient(135deg, rgba(67, 233, 123, 0.2) 0%, rgba(56, 249, 215, 0.2) 100%)',
    borderColor: '#06D6A0',
    boxShadow: '0 4px 20px rgba(6, 214, 160, 0.3)'
  },
  checkbox: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '2px solid #ddd',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  checkboxChecked: {
    background: COLORS.gradient4,
    borderColor: 'transparent',
    transform: 'scale(1.1)'
  },
  progressBar: {
    height: '12px',
    background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    borderRadius: '6px',
    overflow: 'hidden',
    margin: '12px 0'
  },
  progressFill: {
    height: '100%',
    background: COLORS.gradient3,
    borderRadius: '6px',
    transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
  },
  dayCard: {
    padding: '18px',
    margin: '10px 0',
    borderRadius: '16px',
    border: '2px solid transparent',
    background: darkMode 
      ? 'rgba(30, 41, 59, 0.9)'
      : 'rgba(255, 255, 255, 0.9)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    color: darkMode ? '#e2e8f0' : '#333'
  },
  dayCardSelected: {
    borderColor: '#667eea',
    background: darkMode 
      ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)'
      : COLORS.gradient6,
    transform: 'scale(1.02)',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
  },
  statCard: {
    background: darkMode 
      ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(51, 65, 85, 0.9) 100%)'
      : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
    borderRadius: '20px',
    padding: '25px',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    border: darkMode 
      ? '1px solid rgba(255,255,255,0.1)'
      : '1px solid rgba(255,255,255,0.5)',
    backdropFilter: 'blur(10px)',
    color: darkMode ? '#e2e8f0' : '#333'
  },
  statValue: {
    fontSize: '42px',
    fontWeight: '900',
    margin: '15px 0',
    background: COLORS.gradient1,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  statLabel: {
    color: darkMode ? '#94a3b8' : '#666',
    fontSize: '16px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  }
});

/** ================= MAIN APP ================= */
export default function SSCCGLWarrior() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState("timetable");
  const [showResetModal, setShowResetModal] = useState(false);

  const [days, setDays] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return generate30Days();
  });

  const today = new Date();
  today.setHours(0,0,0,0);

  const todayIndex = days.findIndex(day => {
    const d = new Date(day.date);
    d.setHours(0,0,0,0);
    return d.getTime() === today.getTime();
  });

  const todayData = todayIndex >= 0 ? days[todayIndex] : null;
  const isTodayAvailable = todayIndex >= 0 && todayIndex < 30;
  const [selectedDay, setSelectedDay] = useState(todayIndex >= 0 ? todayIndex : 0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Get styles based on dark mode
  const styles = getStyles(darkMode);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  }, [days]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stats = useMemo(() => {
    const totalTasks = days.length * TEMPLATE.length;
    const completed = days.flatMap(d => d.items).filter(i => i.done).length;
    const streak = calculateStreak(days);
    const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

    return { 
      totalTasks, 
      completed, 
      streak, 
      percent: Math.round((completed / totalTasks) * 100), 
      quote 
    };
  }, [days]);

  const toggleTask = (dayIdx, taskIdx) => {
    if (dayIdx !== todayIndex) return;

    setDays(prev => {
      const copy = structuredClone(prev);
      copy[dayIdx].items[taskIdx].done = !copy[dayIdx].items[taskIdx].done;
      return copy;
    });
  };

  const markAllToday = (value) => {
    if (!isTodayAvailable) return;
    setDays(prev => {
      const copy = structuredClone(prev);
      copy[todayIndex].items.forEach(i => i.done = value);
      return copy;
    });
  };

  const resetAll = () => {
    setShowResetModal(true);
  };

  const handleResetConfirm = () => {
    setDays(generate30Days());
    setShowResetModal(false);
  };

  // Icons
  const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const TrophyIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2">
      <path d="M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
      <path d="M18 2H6v7a6 6 0 0012 0V2z"/>
    </svg>
  );

  const FlameIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6B35" strokeWidth="2">
      <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/>
    </svg>
  );

  const CategoryBadge = ({ category }) => {
    const colors = {
      'Health': { bg: '#FF6B8B20', text: '#FF6B8B' },
      'Mock Test': { bg: '#667EEA20', text: '#667EEA' },
      'Break': { bg: '#FFD16620', text: '#FFD166' },
      'Revision': { bg: '#06D6A020', text: '#06D6A0' },
      'Analysis': { bg: '#118AB220', text: '#118AB2' },
      'English': { bg: '#764BA220', text: '#764BA2' },
      'General Studies': { bg: '#FA709A20', text: '#FA709A' }
    };
    
    const color = colors[category] || { bg: '#71809620', text: '#718096' };
    
    return (
      <span style={{
        background: color.bg,
        color: color.text,
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '700',
        marginLeft: '8px'
      }}>
        {category}
      </span>
    );
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.container}>
          <div style={{ 
            display: 'flex', 
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between', 
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: isMobile ? '15px' : '0'
          }}>
            <div>
              <h1 style={styles.title}>🔥 SSC CGL WARRIOR</h1>
              <p style={styles.subtitle}>30-Day Battle • Only Today Matters • No Cheating!</p>
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: isMobile ? '10px' : '15px',
              flexWrap: 'wrap'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                background: 'linear-gradient(135deg, #FF6B8B20 0%, #FF9E6D20 100%)',
                padding: '10px 20px',
                borderRadius: '50px',
                border: '2px solid #FF6B8B'
              }}>
                <FlameIcon />
                <span style={{ 
                  fontSize: '18px', 
                  fontWeight: '900', 
                  color: '#FF6B35',
                  textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  {stats.streak} DAY STREAK
                </span>
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                style={{
                  ...styles.button,
                  background: darkMode ? COLORS.gradient3 : COLORS.gradient1,
                  color: 'white',
                  padding: '10px 20px',
                  fontSize: '14px',
                  minWidth: 'auto'
                }}
              >
                {darkMode ? '☀️' : '🌙'} {isMobile ? '' : darkMode ? 'Light' : 'Dark'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div style={styles.container}>
        {/* Navigation Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '15px', 
          marginBottom: '30px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setCurrentPage("timetable")}
            style={{
              ...styles.button,
              ...(currentPage === "timetable" ? styles.buttonPrimary : {}),
              background: currentPage === "timetable" ? undefined : 'rgba(255,255,255,0.1)',
              color: currentPage === "timetable" ? 'white' : (darkMode ? '#e2e8f0' : '#333'),
              padding: isMobile ? '12px 20px' : '15px 30px',
              fontSize: isMobile ? '14px' : '16px'
            }}
          >
            📅 {isMobile ? 'Today' : "Today's Battle Plan"}
          </button>
          <button
            onClick={() => setCurrentPage("insights")}
            style={{
              ...styles.button,
              ...(currentPage === "insights" ? styles.buttonPrimary : {}),
              background: currentPage === "insights" ? undefined : 'rgba(255,255,255,0.1)',
              color: currentPage === "insights" ? 'white' : (darkMode ? '#e2e8f0' : '#333'),
              padding: isMobile ? '12px 20px' : '15px 30px',
              fontSize: isMobile ? '14px' : '16px'
            }}
          >
            📊 {isMobile ? 'Stats' : "Warrior Stats"}
          </button>
        </div>

        {/* Motivational Quote */}
        <div style={{
          ...styles.card,
          textAlign: 'center',
          fontStyle: 'italic',
          color: darkMode ? '#cbd5e1' : '#555',
          fontSize: isMobile ? '16px' : '20px',
          marginBottom: '30px',
          background: darkMode 
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.8) 100%)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
          borderLeft: '5px solid #667eea'
        }}>
          ✨ "{stats.quote}"
        </div>

        {currentPage === "timetable" ? (
          <div style={{ 
            display: 'flex', 
            flexDirection: isMobile ? 'column' : 'row', 
            gap: '30px'
          }}>
            {/* Days Sidebar */}
            <div style={{ flex: isMobile ? 'none' : '1', width: isMobile ? '100%' : 'auto' }}>
              <div style={styles.card}>
                <h3 style={{ 
                  margin: '0 0 20px 0', 
                  color: darkMode ? '#e2e8f0' : '#333',
                  fontSize: isMobile ? '20px' : '24px',
                  background: COLORS.gradient1,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  ⚔️ 30-DAY JOURNEY
                </h3>
                <div style={{ 
                  maxHeight: isMobile ? '300px' : '500px', 
                  overflowY: 'auto',
                  paddingRight: '10px'
                }}>
                  {days.map((day, i) => {
                    const dayDate = new Date(day.date);
                    dayDate.setHours(0,0,0,0);
                    const isPast = dayDate < today;
                    const isToday = dayDate.getTime() === today.getTime();
                    const isFuture = dayDate > today;
                    const progress = Math.round(day.items.filter(x => x.done).length / TEMPLATE.length * 100);

                    return (
                      <div
                        key={i}
                        onClick={() => !isFuture && setSelectedDay(i)}
                        style={{
                          ...styles.dayCard,
                          ...(i === selectedDay ? styles.dayCardSelected : {}),
                          opacity: isFuture ? 0.6 : 1,
                          cursor: isFuture ? 'not-allowed' : 'pointer',
                          margin: '12px 0',
                          padding: isMobile ? '15px' : '18px'
                        }}
                      >
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          marginBottom: '10px'
                        }}>
                          <div>
                            <div style={{ 
                              fontWeight: '800', 
                              color: darkMode ? '#e2e8f0' : '#333',
                              fontSize: isMobile ? '14px' : '16px'
                            }}>
                              {formatDate(dayDate)}
                            </div>
                            <div style={{ 
                              fontSize: isMobile ? '11px' : '12px', 
                              color: darkMode ? '#94a3b8' : '#718096',
                              fontWeight: '500'
                            }}>
                              {day.dayName}
                            </div>
                          </div>
                          {isToday && (
                            <div style={{
                              background: COLORS.gradient2,
                              color: 'white',
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: isMobile ? '10px' : '11px',
                              fontWeight: '900',
                              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                            }}>
                              🔥 TODAY
                            </div>
                          )}
                          {isPast && progress === 100 && (
                            <div style={{
                              background: COLORS.gradient4,
                              borderRadius: '50%',
                              padding: '6px',
                              boxShadow: '0 4px 15px rgba(6, 214, 160, 0.3)'
                            }}>
                              <TrophyIcon />
                            </div>
                          )}
                        </div>
                        
                        <div style={{ marginTop: '12px' }}>
                          <div style={styles.progressBar}>
                            <div 
                              style={{
                                ...styles.progressFill,
                                width: `${progress}%`,
                                background: progress === 100 
                                  ? COLORS.gradient4
                                  : COLORS.gradient3
                              }}
                            />
                          </div>
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between',
                            fontSize: isMobile ? '11px' : '12px',
                            color: darkMode ? '#94a3b8' : '#718096',
                            marginTop: '8px',
                            fontWeight: '600'
                          }}>
                            <span>Progress</span>
                            <span style={{ 
                              fontWeight: '900',
                              color: progress === 100 ? '#06D6A0' : '#667eea'
                            }}>
                              {progress}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Today's Tasks */}
            <div style={{ 
              flex: isMobile ? 'none' : '2', 
              width: isMobile ? '100%' : 'auto',
              minWidth: isMobile ? '100%' : '400px'
            }}>
              {!isTodayAvailable ? (
                <div style={styles.card}>
                  <h2 style={{ 
                    color: darkMode ? '#e2e8f0' : '#333', 
                    textAlign: 'center',
                    fontSize: isMobile ? '24px' : '32px'
                  }}>
                    🎯 Your 30-day battle starts TODAY!
                  </h2>
                </div>
              ) : (
                <div style={styles.card}>
                  {/* Today's Header */}
                  <div style={{ 
                    textAlign: 'center', 
                    marginBottom: '30px',
                    padding: '20px',
                    background: darkMode 
                      ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.8) 100%)'
                      : COLORS.gradient6,
                    borderRadius: '20px',
                    border: '3px solid transparent',
                    borderColor: darkMode ? 'rgba(255,255,255,0.1)' : 'white',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    color: darkMode ? '#e2e8f0' : '#333'
                  }}>
                    <h1 style={{ 
                      margin: '0', 
                      color: darkMode ? '#e2e8f0' : '#333',
                      fontSize: isMobile ? '28px' : '40px',
                      fontWeight: '900',
                      letterSpacing: '-0.5px'
                    }}>
                      {formatDate(today)}
                    </h1>
                    <p style={{ 
                      color: darkMode ? '#94a3b8' : '#718096', 
                      margin: '5px 0 20px 0',
                      fontSize: isMobile ? '18px' : '24px',
                      fontWeight: '600'
                    }}>
                      {today.toLocaleDateString("en-US", { weekday: "long" })}
                    </p>
                    
                    <div style={{ 
                      fontSize: isMobile ? '60px' : '80px', 
                      fontWeight: '900', 
                      background: COLORS.gradient4,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      textShadow: '0 4px 20px rgba(6, 214, 160, 0.3)',
                      margin: '20px 0'
                    }}>
                      {Math.round(todayData.items.filter(i => i.done).length / TEMPLATE.length * 100)}%
                    </div>
                    <p style={{ 
                      color: darkMode ? '#94a3b8' : '#718096',
                      fontSize: isMobile ? '16px' : '20px',
                      fontWeight: '700'
                    }}>
                      🎯 TODAY'S BATTLE PROGRESS
                    </p>
                  </div>

                  {/* Task List */}
                  <div>
                    {todayData.items.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => toggleTask(todayIndex, idx)}
                        style={{
                          ...styles.taskItem,
                          ...(item.done ? styles.taskDone : {}),
                          cursor: 'pointer',
                          margin: isMobile ? '10px 0' : '12px 0',
                          padding: isMobile ? '15px' : '20px',
                          flexDirection: isMobile ? 'column' : 'row',
                          alignItems: isMobile ? 'flex-start' : 'center'
                        }}
                      >
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: isMobile ? '10px' : '20px',
                          width: '100%'
                        }}>
                          <div 
                            style={{
                              ...styles.checkbox,
                              ...(item.done ? styles.checkboxChecked : {}),
                              width: isMobile ? '24px' : '28px',
                              height: isMobile ? '24px' : '28px'
                            }}
                          >
                            {item.done && <CheckIcon />}
                          </div>
                          <div style={{ 
                            fontSize: isMobile ? '36px' : '48px',
                            marginRight: isMobile ? '10px' : '15px'
                          }}>
                            {item.emoji}
                          </div>
                          <div style={{ flex: 1 }}>
                            <h3 style={{ 
                              margin: '0 0 10px 0', 
                              color: item.done 
                                ? '#06D6A0' 
                                : (darkMode ? '#e2e8f0' : '#333'),
                              textDecoration: item.done ? 'line-through' : 'none',
                              fontSize: isMobile ? '16px' : '18px',
                              fontWeight: '700',
                              lineHeight: '1.4'
                            }}>
                              {item.activity}
                            </h3>
                            <div style={{ 
                              display: 'flex', 
                              gap: isMobile ? '6px' : '10px', 
                              alignItems: 'center', 
                              flexWrap: 'wrap',
                              marginTop: isMobile ? '8px' : '10px'
                            }}>
                              <span style={{ 
                                background: COLORS.gradient1,
                                color: 'white',
                                padding: '6px 15px',
                                borderRadius: '20px',
                                fontSize: isMobile ? '11px' : '13px',
                                fontWeight: '700',
                                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                              }}>
                                ⏰ {item.time}
                              </span>
                              <span style={{ 
                                background: COLORS.gradient2,
                                color: 'white',
                                padding: '6px 15px',
                                borderRadius: '20px',
                                fontSize: isMobile ? '11px' : '13px',
                                fontWeight: '700',
                                boxShadow: '0 4px 15px rgba(255, 107, 139, 0.3)'
                              }}>
                                ⌛ {item.duration}
                              </span>
                              <CategoryBadge category={item.category} />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ 
                    display: 'flex', 
                    gap: isMobile ? '8px' : '15px', 
                    marginTop: '30px',
                    flexWrap: 'wrap'
                  }}>
                    <button
                      onClick={() => markAllToday(true)}
                      style={{ 
                        ...styles.button, 
                        ...styles.buttonSuccess, 
                        flex: isMobile ? '1 1 100%' : 1,
                        minWidth: isMobile ? '100%' : 'auto',
                        padding: isMobile ? '12px' : '16px 24px'
                      }}
                    >
                      ✅ VICTORY! MARK ALL DONE
                    </button>
                    <button
                      onClick={() => markAllToday(false)}
                      style={{ 
                        ...styles.button, 
                        ...styles.buttonWarning,
                        flex: isMobile ? '1' : 'none',
                        padding: isMobile ? '12px' : '16px 24px'
                      }}
                    >
                      🔄 RESET TODAY
                    </button>
                    <button
                      onClick={resetAll}
                      style={{ 
                        ...styles.button, 
                        ...styles.buttonDanger,
                        flex: isMobile ? '1' : 'none',
                        padding: isMobile ? '12px' : '16px 24px'
                      }}
                    >
                      💣 NUCLEAR RESET
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Insights Page */
          <div>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h1 style={{ 
                fontSize: isMobile ? '32px' : '48px', 
                color: darkMode ? '#e2e8f0' : '#333',
                background: COLORS.gradient1,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                margin: '0 0 10px 0'
              }}>
                ⚔️ WARRIOR STATS
              </h1>
              <p style={{ 
                color: darkMode ? '#94a3b8' : '#718096',
                fontSize: isMobile ? '16px' : '20px',
                fontWeight: '600'
              }}>
                Real progress • No cheating • Pure dedication
              </p>
            </div>

            {/* Stats Grid */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(240px, 1fr))', 
              gap: '20px', 
              marginBottom: '40px' 
            }}>
              {[
                { 
                  label: "Overall Progress", 
                  value: `${stats.percent}%`, 
                  emoji: "📈",
                  gradient: COLORS.gradient1 
                },
                { 
                  label: "Current Streak", 
                  value: `${stats.streak} days`, 
                  emoji: "🔥",
                  gradient: COLORS.gradient2 
                },
                { 
                  label: "Tasks Completed", 
                  value: stats.completed, 
                  emoji: "✅",
                  gradient: COLORS.gradient4 
                },
                { 
                  label: "Total Tasks", 
                  value: stats.totalTasks, 
                  emoji: "🎯",
                  gradient: COLORS.gradient3 
                },
              ].map((stat, i) => (
                <div key={i} style={{
                  ...styles.statCard,
                  transform: 'translateY(0)',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)'
                  }
                }}>
                  <div style={{ 
                    fontSize: isMobile ? '48px' : '60px',
                    marginBottom: '10px'
                  }}>
                    {stat.emoji}
                  </div>
                  <div style={{ 
                    ...styles.statValue,
                    fontSize: isMobile ? '36px' : '42px',
                    background: stat.gradient,
                    WebkitBackgroundClip: 'text'
                  }}>
                    {stat.value}
                  </div>
                  <div style={styles.statLabel}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Weekly Progress */}
            <div style={styles.card}>
              <h2 style={{ 
                margin: '0 0 25px 0', 
                color: darkMode ? '#e2e8f0' : '#333',
                fontSize: isMobile ? '24px' : '32px',
                textAlign: 'center'
              }}>
                📊 WEEKLY BATTLE REPORT
              </h2>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-end', 
                gap: isMobile ? '8px' : '15px', 
                height: isMobile ? '150px' : '200px',
                padding: isMobile ? '15px' : '25px',
                background: darkMode 
                  ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.8) 100%)'
                  : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
                borderRadius: '20px',
                border: darkMode ? '2px solid rgba(255,255,255,0.1)' : '2px solid white',
                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1)'
              }}>
                {days.slice(0, 7).map((day, i) => {
                  const progress = Math.round(day.items.filter(x => x.done).length / TEMPLATE.length * 100);
                  return (
                    <div key={i} style={{ 
                      flex: 1, 
                      textAlign: 'center',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end'
                    }}>
                      <div 
                        style={{
                          background: i % 2 === 0 ? COLORS.gradient2 : COLORS.gradient3,
                          height: `${progress * 1.5}px`,
                          borderRadius: '10px 10px 0 0',
                          transition: 'height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
                          marginBottom: '10px',
                          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                      >
                        <div style={{
                          position: 'absolute',
                          top: '5px',
                          left: '0',
                          right: '0',
                          color: 'white',
                          fontSize: '12px',
                          fontWeight: '900',
                          opacity: 0.8
                        }}>
                          {progress}%
                        </div>
                      </div>
                      <div style={{ 
                        fontSize: isMobile ? '10px' : '12px', 
                        fontWeight: '800',
                        color: darkMode ? '#e2e8f0' : '#333',
                        marginTop: '8px'
                      }}>
                        {formatDate(new Date(day.date)).split(' ')[0]}
                      </div>
                      <div style={{ 
                        fontSize: isMobile ? '9px' : '11px', 
                        color: darkMode ? '#94a3b8' : '#718096',
                        fontWeight: '500'
                      }}>
                        Day {i + 1}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reset Modal */}
      {showResetModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: darkMode 
              ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(51, 65, 85, 0.9) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
            padding: isMobile ? '20px' : '40px',
            borderRadius: '25px',
            maxWidth: '500px',
            width: '100%',
            border: darkMode ? '3px solid rgba(255,255,255,0.1)' : '3px solid white',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            textAlign: 'center',
            color: darkMode ? '#e2e8f0' : '#333'
          }}>
            <div style={{
              fontSize: '60px',
              marginBottom: '20px'
            }}>
              💣
            </div>
            <h3 style={{ 
              margin: '0 0 15px 0', 
              color: darkMode ? '#e2e8f0' : '#333',
              fontSize: isMobile ? '24px' : '28px',
              fontWeight: '900'
            }}>
              NUCLEAR RESET DETECTED!
            </h3>
            <p style={{ 
              color: darkMode ? '#94a3b8' : '#666', 
              marginBottom: '30px',
              lineHeight: '1.6',
              fontSize: isMobile ? '14px' : '16px'
            }}>
              This will delete ALL your progress and reset all 30 days.<br/>
              <strong style={{ color: '#FF6B8B' }}>This action cannot be undone!</strong>
            </p>
            <div style={{ 
              display: 'flex', 
              gap: '15px',
              flexDirection: isMobile ? 'column' : 'row'
            }}>
              <button
                onClick={handleResetConfirm}
                style={{ 
                  ...styles.button, 
                  ...styles.buttonDanger, 
                  flex: 1,
                  fontSize: isMobile ? '14px' : '16px',
                  padding: isMobile ? '14px' : '18px'
                }}
              >
                💥 YES, DESTROY ALL PROGRESS
              </button>
              <button
                onClick={() => setShowResetModal(false)}
                style={{ 
                  ...styles.button, 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                  color: 'white', 
                  flex: 1,
                  fontSize: isMobile ? '14px' : '16px',
                  padding: isMobile ? '14px' : '18px'
                }}
              >
                🛡️ CANCEL & CONTINUE BATTLE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        padding: '20px',
        marginTop: '40px',
        color: darkMode ? '#94a3b8' : '#666',
        fontSize: '14px',
        fontWeight: '500',
        borderTop: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'
      }}>
        <p>🔥 SSC CGL 30-Day Warrior Challenge • Made with 💪 for serious aspirants</p>
        <p style={{ fontSize: '12px', marginTop: '5px' }}>
          Remember: Today's effort builds tomorrow's success!
        </p>
      </div>

      {/* Add hover effects */}
      <style>{`
        @media (max-width: 768px) {
          .hide-on-mobile {
            display: none !important;
          }
        }
        
        button:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 12px 30px rgba(0,0,0,0.3) !important;
        }
        
        .task-item:hover {
          transform: translateY(-2px) !important;
          boxShadow: 0 8px 25px rgba(0,0,0,0.15) !important;
        }
        
        .stat-card:hover {
          transform: translateY(-8px) !important;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.1)'};
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: ${darkMode ? 'rgba(100, 116, 139, 0.5)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}