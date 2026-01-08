import React, { useState, useEffect } from 'react';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // PERSISTENCE: Initialize state from LocalStorage
  const [analysis, setAnalysis] = useState(() => {
    const saved = localStorage.getItem("resume_analysis");
    return saved ? JSON.parse(saved) : null;
  });

  // Reusable analysis function
  const runAnalysis = async (selectedFile) => {
    if (!selectedFile) return;
    setLoading(true);
    
    const dummyData = {
      score: 82,
      summary: "The overall structure of your resume follows the Harvard Standard. However, your 'Skills' section is slightly congested. By moving your technical stack to a dedicated column or a bulleted list at the bottom, you can increase the parsing speed by 15%.",
      missingKeywords: ["AWS Lambda", "Docker", "GraphQL", "Kubernetes", "Redis"],
      foundKeywords: ["React.js", "TypeScript", "UI/UX", "Agile", "Git", "Node.js", "Python"],
      improvements: [
        "Complex Layout: Double column detected in header. May cause reading errors.",
        "Image Found: Profile photo detected. Many US-based ATS reject resumes with photos.",
        "File Name: 'Resume_v2_final.pdf' is generic. Use 'Name_Role_Resume.pdf'.",
        "Quantifiable Metrics: Add more percentages or dollar amounts to your achievements."
      ],
      roleCompatibility: [
        { role: "Software Engineer", match: 92 },
        { role: "Product Manager", match: 45 },
        { role: "Data Analyst", match: 68 },
        { role: "DevOps Engineer", match: 30 }
      ],
      softSkills: ["Collaborative Leadership", "Critical Thinking", "Remote Communication", "Adaptability"]
    };

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setAnalysis(dummyData);
      localStorage.setItem("resume_analysis", JSON.stringify(dummyData));
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleInitialGenerate = () => {
    runAnalysis(file);
  };

  const handleRescan = (e) => {
    const newFile = e.target.files[0];
    if (newFile) {
      setFile(newFile);
      runAnalysis(newFile);
    }
  };

  const handleClose = () => {
    setAnalysis(null);
    setFile(null);
    localStorage.removeItem("resume_analysis");
  };

  useEffect(() => {
    if (analysis) {
      const targetScore = analysis.score || 0;
      const circle = document.getElementById('main-circle');
      const scoreDisplay = document.getElementById('main-score');
      const circumference = 2 * Math.PI * 70;
      
      if (circle) {
        // Force start at 0 (full circumference offset)
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference; 
        
        // Use requestAnimationFrame or a small timeout to ensure the "start" position is rendered
        setTimeout(() => {
          const offset = circumference - (targetScore / 100) * circumference;
          circle.style.strokeDashoffset = offset;
        }, 100);
      }

      let current = 0;
      const duration = 1500;
      const stepTime = Math.floor(duration / targetScore);
      let timer = setInterval(() => {
        if (current >= targetScore) {
          if (scoreDisplay) scoreDisplay.innerText = targetScore;
          clearInterval(timer);
        } else {
          current++;
          if (scoreDisplay) scoreDisplay.innerText = current;
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [analysis]);

  return (
    <div className="analyzer-container">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="resume-header-fixed">
        <div className="brand"></div> {/* Logo text removed */}
        <div className="header-right">
            <span className="status-indicator"><i className="fas fa-circle"></i> SYSTEM STABLE</span>
            
            {file && (
                <div className="file-info-badge">
                    <i className="fas fa-file-alt"></i> {file.name}
                </div>
            )}

            {analysis ? (
              <div style={{ display: 'flex', gap: '10px' }}>
                <input type="file" id="rescanUpload" hidden accept=".pdf,.doc,.docx" onChange={handleRescan} />
                <label htmlFor="rescanUpload" className="btn-action-primary">
                    <i className="fas fa-sync-alt"></i> RE-SCAN
                </label>
                <button className="btn-close-circle" onClick={handleClose}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
            ) : (
              <>
                <input type="file" id="resumeUpload" hidden accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files[0])} />
                <label htmlFor="resumeUpload" className="btn-action-primary">
                    <i className="fas fa-plus"></i> NEW UPLOAD
                </label>
              </>
            )}
        </div>
      </header>

      {loading ? (
        <div className="hero-center">
            <div className="upload-box">
                <i className="fas fa-spinner fa-spin" style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '20px' }}></i>
                <h1>Analyzing Intelligence</h1>
                <p>Decoding your resume structure and keyword density...</p>
            </div>
        </div>
      ) : !analysis ? (
        <div className="hero-center">
            <div className="upload-box">
                <div className="upload-icon-wrapper">
                    <i className="fas fa-cloud-upload-alt"></i>
                </div>
                <h1>Ready for Analysis</h1>
                <p>Upload your resume to see your ATS score and keyword gaps.</p>
                <button className="btn-generate" onClick={handleInitialGenerate} disabled={!file}>
                    <i className="fas fa-bolt"></i> GENERATE INTELLIGENCE
                </button>
            </div>
        </div>
      ) : (
        <main className="dashboard-grid">
          <div className="dash-col">
            <div className="glass-card">
              <div className="card-head"><i className="fas fa-bullseye"></i> ROLE COMPATIBILITY</div>
              {analysis.roleCompatibility.map((item, i) => (
                <div className="match-row" key={i}>
                    <div className="match-info"><span>{item.role}</span><span>{item.match}%</span></div>
                    <div className="bar-bg"><div className="bar-fill" style={{width: `${item.match}%`}}></div></div>
                </div>
              ))}
            </div>

            <div className="glass-card">
              <div className="card-head"><i className="fas fa-tags"></i> KEYWORD INTELLIGENCE</div>
              <div className="pill-container">
                {analysis.foundKeywords.map((kw, i) => <span key={i} className="pill found">{kw}</span>)}
                {analysis.missingKeywords.map((kw, i) => <span key={i} className="pill missing">{kw}</span>)}
              </div>
            </div>

            <div className="glass-card">
              <div className="card-head"><i className="fas fa-user-check"></i> SOFT SKILLS DETECTED</div>
              <div className="skill-list">
                {analysis.softSkills.map((s, i) => <div key={i} className="skill-item"><i className="fas fa-check"></i> {s}</div>)}
              </div>
            </div>
          </div>

          <div className="dash-col main-panel">
            <div className="hero-score-card">
              <div className="score-circle-box">
                <svg width="160" height="160">
                    <circle cx="80" cy="80" r="70" className="c-bg" />
                    <circle cx="80" cy="80" r="70" className="c-prog" id="main-circle" />
                </svg>
                <div className="score-text">
                    <h1 id="main-score">0</h1>
                    <span>ATS MATCH</span>
                </div>
              </div>
              <div className="score-msg">
                <h2>Looking Good, Muhammad Ahmed!</h2>
                <p>Your resume is optimized for **{analysis.score}% of ATS systems**. Focus on the red alerts to reach 100%.</p>
              </div>
            </div>

            <div className="white-summary">
                <h3>Executive Summary</h3>
                <p>{analysis.summary}</p>
            </div>

            <div className="timeline-card">
                <div className="card-head"><i className="fas fa-history"></i> TIMELINE ANALYSIS</div>
                <div className="timeline-item">
                    <h4>Experience Gaps</h4>
                    <p>No significant gaps detected in the last 5 years. Great consistency!</p>
                </div>
                <div className="timeline-item">
                    <h4>Promotion Velocity</h4>
                    <p>You typically promote every 1.8 years. High growth potential signal detected.</p>
                </div>
            </div>
          </div>

          <div className="dash-col">
            <div className="glass-card border-red">
                <div className="card-head text-red"><i className="fas fa-exclamation-triangle"></i> CRITICAL ISSUES</div>
                {analysis.improvements.map((text, i) => (
                    <div className="issue-box" key={i}>
                        <i className={`fas ${text.toLowerCase().includes('critical') || text.toLowerCase().includes('reject') ? 'fa-times-circle text-red' : 'fa-exclamation-circle text-orange'}`}></i>
                        <p>{text}</p>
                    </div>
                ))}
            </div>

            <div className="glass-card">
                <div className="card-head"><i className="fas fa-chart-line"></i> INDUSTRY BENCHMARKS</div>
                <div className="rank-box">
                    <span>TOP 8%</span>
                    <p>Compared to other applicants</p>
                </div>
                <div className="bench-row"><span>Readability Index</span><span className="text-white">High</span></div>
                <div className="bench-row"><span>Contact Score</span><span className="text-white">10/10</span></div>
                <div className="bench-row"><span>Action Verbs</span><span className="text-white">Optimal</span></div>
            </div>
          </div>
        </main>
      )}

      <style>{`
        .analyzer-container {
          --primary: #f97316; --bg: #030712; --card: #0f172a; --text: #94a3b8;
          background: var(--bg); min-height: 100vh; color: #fff; font-family: 'Inter', sans-serif;
          padding: 100px 20px 40px;
        }
        .resume-header-fixed {
          position: fixed; top: 0; left: 0; right: 0; height: 70px;
          background: rgba(3, 7, 18, 0.9); backdrop-filter: blur(15px);
          display: flex; justify-content: space-between; align-items: center;
          padding: 0 4%; border-bottom: 1px solid rgba(255,255,255,0.08); 
          z-index: 0; /* Updated as requested */
        }
        .header-right { display: flex; align-items: center; gap: 15px; }
        .status-indicator { color: #10b981; font-size: 10px; font-weight: 700; display: flex; align-items: center; gap: 5px; margin-right: 10px; }
        .file-info-badge { background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 6px; font-size: 11px; color: var(--text); border: 1px solid rgba(255,255,255,0.1); }
        .btn-action-primary { 
            background: var(--primary); color: #fff; padding: 10px 18px; border-radius: 8px; 
            font-weight: 700; font-size: 12px; cursor: pointer; transition: 0.2s;
            display: flex; align-items: center; gap: 8px;
        }
        .btn-close-circle {
            background: #1e293b; color: #fff; border: none; width: 34px; height: 34px; 
            border-radius: 50%; cursor: pointer; transition: 0.2s; display: flex;
            align-items: center; justify-content: center;
        }
        .btn-close-circle:hover { background: #ef4444; }

        .hero-center { display: flex; justify-content: center; align-items: center; height: 60vh; }
        .upload-box { text-align: center; }
        .upload-icon-wrapper { font-size: 3rem; color: var(--primary); margin-bottom: 20px; }
        .upload-box h1 { font-size: 1.5rem; margin-bottom: 10px; }
        .upload-box p { color: var(--text); font-size: 14px; margin-bottom: 30px; }
        .btn-generate {
          background: var(--primary); border: none; padding: 14px 28px; border-radius: 10px;
          color: #fff; font-weight: 700; cursor: pointer; transition: 0.3s;
        }
        .dashboard-grid {
          display: grid; grid-template-columns: 280px 1fr 280px; gap: 20px;
          max-width: 1400px; margin: 0 auto;
        }
        .dash-col { display: flex; flex-direction: column; gap: 20px; }
        .glass-card { background: var(--card); border: 1px solid rgba(255,255,255,0.05); border-radius: 14px; padding: 20px; }
        .card-head { font-size: 10px; font-weight: 800; color: #64748b; margin-bottom: 15px; display: flex; align-items: center; gap: 8px; text-transform: uppercase; }
        .hero-score-card { display: flex; align-items: center; gap: 30px; padding: 20px; }
        .score-circle-box { position: relative; }
        .c-bg { fill: none; stroke: #1e293b; stroke-width: 10; }
        .c-prog { fill: none; stroke: var(--primary); stroke-width: 10; stroke-linecap: round; transition: stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1); }
        .score-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; }
        .score-text h1 { font-size: 2.2rem; margin: 0; font-weight: 800; }
        .score-text span { font-size: 9px; font-weight: 800; color: var(--text); }
        .white-summary { background: #fff; color: #020617; padding: 25px; border-radius: 14px; }
        .pill-container { display: flex; flex-wrap: wrap; gap: 6px; }
        .pill { padding: 4px 10px; border-radius: 4px; font-size: 9px; font-weight: 700; border: 1px solid rgba(255,255,255,0.1); }
        .pill.found { border-color: #10b981; color: #10b981; }
        .pill.missing { border-color: #ef4444; color: #ef4444; }
        .match-row { margin-bottom: 12px; }
        .match-info { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 5px; font-weight: 600; }
        .bar-bg { height: 6px; background: #020617; border-radius: 10px; }
        .bar-fill { height: 100%; border-radius: 10px; background: var(--primary); transition: 1s; }
        .skill-item { display: flex; align-items: center; gap: 10px; font-size: 11px; color: #cbd5e1; margin-bottom: 8px; }
        .skill-item i { color: #10b981; font-size: 10px; }
        .issue-box { display: flex; gap: 10px; background: rgba(0,0,0,0.2); padding: 12px; border-radius: 10px; margin-bottom: 10px; }
        .issue-box p { font-size: 11px; margin: 0; color: #cbd5e1; line-height: 1.4; }
        .rank-box { text-align: center; padding-bottom: 15px; }
        .rank-box span { font-size: 1.5rem; font-weight: 800; color: #10b981; }
        .bench-row { display: flex; justify-content: space-between; font-size: 11px; color: var(--text); padding: 8px 0; border-top: 1px solid rgba(255,255,255,0.05); }
        .text-white { color: #fff; font-weight: 600; }
        .timeline-card { background: #0f172a; padding: 20px; border-radius: 12px; }
        .timeline-item { margin-bottom: 15px; border-left: 2px solid #1e293b; padding-left: 15px; }
        .timeline-item h4 { margin: 0 0 5px; font-size: 12px; color: #fff; }
        .timeline-item p { font-size: 11px; color: var(--text); margin: 0; }
      `}</style>
    </div>
  );
};

export default ResumeAnalyzer;