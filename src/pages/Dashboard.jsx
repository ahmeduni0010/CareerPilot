import React, { useEffect } from 'react';

const Dashboard = () => {
  useEffect(() => {
    // Animate Progress Bars
    const fills = document.querySelectorAll('.progress-fill');
    fills.forEach(fill => {
      const targetWidth = fill.getAttribute('data-width');
      fill.style.width = '0';
      setTimeout(() => {
        fill.style.width = targetWidth;
      }, 400);
    });

    // Animate Circular Readiness Chart
    const circle = document.getElementById('readinessCircle');
    if (circle) {
      const percentage = 85;
      const circumference = 2 * Math.PI * 50;
      const offset = circumference - (percentage / 100) * circumference;
      
      setTimeout(() => {
        circle.style.strokeDashoffset = offset;
      }, 600);
    }
  }, []);

  return (
    <div className="dashboard-page-wrapper">
      <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      
      <main className="dashboard-main-content">
        <div className="top-stats">
          <div className="card">
            <div className="readiness-container">
              <div>
                <h3 style={{ marginBottom: '5px' }}>Career Readiness</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>AI Benchmark Score</p>
                <h1 style={{ fontSize: '3rem', marginTop: '15px' }}>85<span style={{ fontSize: '1.2rem', color: '#f97316' }}>%</span></h1>
                <p style={{ color: '#10b981', fontWeight: 600, fontSize: '0.9rem', marginTop: '5px' }}>↑ 12% boost this month</p>
              </div>
              <div className="circle-box">
                <svg>
                  <circle className="circle-bg" cx="60" cy="60" r="50"></circle>
                  <circle className="circle-progress" id="readinessCircle" cx="60" cy="60" r="50"></circle>
                </svg>
                <div className="circle-text">85%</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Learning Hours</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Weekly activity tracking</p>
            <div style={{ marginTop: '25px' }}>
              <h1 style={{ fontSize: '2.5rem' }}>24.5<span style={{ fontSize: '1rem', color: '#94a3b8', fontWeight: 400 }}> hrs</span></h1>
              <div className="progress-bar" style={{ height: '12px', marginTop: '15px' }}>
                <div className="progress-fill" data-width="70%"></div>
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '10px', color: '#94a3b8' }}>Goal: 30 hours / week</p>
            </div>
          </div>
        </div>

        <div className="mid-grid">
          <div className="card">
            <h3>Skill Tracker</h3>
            <div className="skill-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>Python (Advanced)</span> <span>92%</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" data-width="92%"></div></div>
            </div>
            <div className="skill-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>Machine Learning</span> <span>64%</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" data-width="64%"></div></div>
            </div>
            <div className="skill-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>Product Management</span> <span>45%</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" data-width="45%"></div></div>
            </div>
          </div>

          <div className="card">
            <h3>Recommended Skills</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '20px' }}>Bridge your gaps to unlock Senior roles</p>
            <div className="tag-container">
              <div className="tag">PyTorch</div>
              <div className="tag">AWS Sagemaker</div>
              <div className="tag">Data Viz</div>
              <div className="tag">Agile</div>
              <div className="tag">Scikit-Learn</div>
              <div className="tag">System Design</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '0' }}>
          <h3 style={{ marginBottom: '25px' }}>Recommended Jobs for You</h3>
          <div className="job-item">
            <div>
              <h4 style={{ fontSize: '1.1rem' }}>Lead AI Engineer</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '4px' }}>Google • Remote • $180k - $220k</p>
            </div>
            <div className="match-badge">98% Match</div>
          </div>
          <div className="job-item">
            <div>
              <h4 style={{ fontSize: '1.1rem' }}>ML Ops Specialist</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '4px' }}>Tesla • Palo Alto • $150k</p>
            </div>
            <div className="match-badge">89% Match</div>
          </div>
        </div>
      </main>

      <style>{`
        .dashboard-page-wrapper {
          --bg-navy: #080c14;
          --card-navy: #111827;
          --accent-orange: #f97316;
          --text-white: #f8fafc;
          --text-gray: #94a3b8;
          --border: rgba(255, 255, 255, 0.08);
          --card-shadow: 0 10px 30px rgba(0,0,0,0.5);
          background-color: var(--bg-navy);
          color: var(--text-white);
          min-height: 100vh;
          font-family: 'Inter', sans-serif;
          width: 100%;
        }

        .dashboard-main-content { 
          padding: 40px; 
          max-width: 1600px; /* Increased for wider cards */
          margin: 0 auto;
        }

        .top-stats { display: grid; grid-template-columns: 1.5fr 1fr; gap: 25px; margin-bottom: 30px; }

        .card {
          background: var(--card-navy); border-radius: 24px; padding: 28px;
          border: 1px solid var(--border); box-shadow: var(--card-shadow);
          opacity: 0; transform: translateY(20px); animation: slideUp 0.5s ease-out forwards;
        }

        @keyframes slideUp { to { opacity: 1; transform: translateY(0); } }

        .readiness-container { display: flex; justify-content: space-between; align-items: center; }

        .circle-box { position: relative; width: 120px; height: 120px; }
        .circle-box svg { width: 120px; height: 120px; transform: rotate(-90deg); }
        .circle-box circle { fill: none; stroke-width: 10; stroke-linecap: round; }
        .circle-bg { stroke: #1e293b; }
        .circle-progress {
          stroke: var(--accent-orange); stroke-dasharray: 314; stroke-dashoffset: 314; 
          transition: stroke-dashoffset 2s ease-out;
        }
        .circle-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 1.5rem; font-weight: 800; }

        .mid-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; margin-bottom: 30px; }
        .skill-item { margin-bottom: 20px; }
        .progress-bar { height: 10px; background: #1e293b; border-radius: 20px; overflow: hidden; margin-top: 8px; }
        .progress-fill {
          height: 100%; background: linear-gradient(90deg, #ff7a00, #ff9d42);
          width: 0; transition: width 1.5s cubic-bezier(0.1, 0.5, 0.5, 1);
        }

        .tag {
          background: #1e293b; padding: 10px 18px; border-radius: 12px; font-size: 0.85rem;
          display: inline-block; margin: 0 8px 8px 0; border: 1px solid transparent;
          cursor: pointer; transition: 0.3s;
        }
        .tag:hover { border-color: var(--accent-orange); color: var(--accent-orange); background: rgba(255,122,0,0.05); }

        .job-item {
          background: rgba(255,255,255,0.03); padding: 20px; border-radius: 18px;
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 12px; transition: 0.3s;
        }
        .job-item:hover { transform: scale(1.01); background: rgba(255,255,255,0.06); }

        .match-badge {
          background: var(--accent-orange); color: white; padding: 8px 16px;
          border-radius: 10px; font-weight: 700; font-size: 0.85rem;
        }

        .card:nth-child(1) { animation-delay: 0.1s; }
        .card:nth-child(2) { animation-delay: 0.2s; }
        
        @media (max-width: 1024px) {
          .top-stats, .mid-grid { grid-template-columns: 1fr; }
          .dashboard-main-content { padding: 20px; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;