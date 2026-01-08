import React, { useState, useEffect } from 'react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [darkMode, setDarkMode] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  
  const [snackbar, setSnackbar] = useState({ show: false, message: '', type: 'success' });

  const showToast = (msg, type = 'success') => {
    setSnackbar({ show: true, message: msg, type });
  };

  useEffect(() => {
    if (snackbar.show) {
      const timer = setTimeout(() => {
        setSnackbar({ ...snackbar, show: false });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [snackbar.show]);

  const handleUpdate = (feature) => {
    showToast(`${feature} updated successfully!`);
  };

  const handleDownload = (title) => {
    showToast(`Downloading ${title}...`, 'info');
    setTimeout(() => {
      showToast(`${title} Download Complete!`, 'success');
    }, 2000);
  };

  const TabButton = ({ id, icon, label }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`settings-nav-item ${activeTab === id ? 'active' : ''}`}
    >
      <i className={`fas ${icon}`}></i> {label}
    </button>
  );

  return (
    <div className="settings-inner-page">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <div className={`snackbar ${snackbar.show ? 'show' : ''} ${snackbar.type}`}>
        <i className={`fas ${snackbar.type === 'success' ? 'fa-check-circle' : snackbar.type === 'info' ? 'fa-sync fa-spin' : 'fa-exclamation-circle'}`}></i>
        {snackbar.message}
      </div>

      <div className="settings-grid">
        <aside className="settings-sub-sidebar">
          <div className="sub-sidebar-sticky">
            <h3 className="settings-menu-title">Settings</h3>
            <nav className="settings-nav-list">
              <TabButton id="profile" icon="fa-user-circle" label="Profile Info" />
              <TabButton id="ui" icon="fa-sliders-h" label="UI Preferences" />
              <TabButton id="security" icon="fa-shield-alt" label="Security" />
              <TabButton id="downloads" icon="fa-file-download" label="Downloads" />
            </nav>
          </div>
        </aside>

        <div className="settings-content-area">
          
          {/* PROFILE SECTION */}
          {activeTab === 'profile' && (
            <section className="settings-card animate-fade">
              <div className="settings-card-header">
                <h2 className="settings-card-title">Career Profile</h2>
                <p className="settings-card-desc">Detailed professional information for AI matching.</p>
              </div>
              
              <div className="settings-form-grid">
                <div className="settings-input-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue="Muhammad Ahmed" />
                </div>
                <div className="settings-input-group">
                  <label>Current Role</label>
                  <input type="text" defaultValue="Senior Software Engineer" />
                </div>
                <div className="settings-input-group">
                  <label>Your Email</label>
                  <input type="Email" placeholder='ahmed@gmail.com' />
                </div>
                <div className="settings-input-group">
                  <label>Target Industry</label>
                  <input type="text" defaultValue="FinTech / AI" />
                </div>
                <div className="settings-input-group">
                  <label>Primary Skills</label>
                  <input type="text" defaultValue="React, Node.js, Python, AWS" />
                </div>
                <div className="settings-input-group">
                  <label>LinkedIn URL</label>
                  <input type="text" defaultValue="linkedin.com/in/mahmed" />
                </div>
                <div className="settings-input-group full-width">
                  <label>Short Bio</label>
                  <textarea rows="4" defaultValue="Passionate software engineer focused on building scalable web applications and AI integration. Currently exploring LLM fine-tuning and vector databases."></textarea>
                </div>
              </div>
              
              <button 
                className="btn-settings-primary" 
                style={{ marginTop: '20px' }}
                onClick={() => handleUpdate('Career Profile')}
              >
                Update Profile
              </button>
            </section>
          )}

          {/* UI PREFERENCES */}
          {activeTab === 'ui' && (
            <section className="settings-card animate-fade">
              <div className="settings-card-header">
                <h2 className="settings-card-title">UI Preferences</h2>
                <p className="settings-card-desc">Customize your dashboard viewing experience.</p>
              </div>
              <div className="pref-row">
                <div>
                  <h4>Dark Theme</h4>
                  <p className="pref-sub">Reduces eye strain in low-light environments.</p>
                </div>
                <div className={`switch-track ${darkMode ? 'checked' : ''}`} onClick={() => {setDarkMode(!darkMode); handleUpdate('Theme');}}>
                  <div className="switch-thumb"></div>
                </div>
              </div>
              <div className="pref-row">
                <div>
                  <h4>Compact Mode</h4>
                  <p className="pref-sub">Show more data in less space.</p>
                </div>
                <div className={`switch-track ${compactMode ? 'checked' : ''}`} onClick={() => {setCompactMode(!compactMode); handleUpdate('Display mode');}}>
                  <div className="switch-thumb"></div>
                </div>
              </div>
            </section>
          )}

          {/* SECURITY SECTION */}
          {activeTab === 'security' && (
            <section className="settings-card animate-fade">
              <div className="settings-card-header">
                <h2 className="settings-card-title">Security & Privacy</h2>
                <p className="settings-card-desc">Manage account access and active sessions.</p>
              </div>
              
              <div className="settings-form-grid" style={{ marginBottom: '30px' }}>
                <div className="settings-input-group">
                  <label>Current Password</label>
                  <input type="password" placeholder="••••••••" />
                </div>
                <div className="settings-input-group">
                  <label>New Password</label>
                  <input type="password" placeholder="Min. 8 characters" />
                </div>
              </div>

              <div className="inline-action-box">
                <div>
                  <h4 style={{margin: '0 0 5px 0'}}>Two-Factor Authentication (2FA)</h4>
                  <p className="pref-sub" style={{margin: 0}}>Secure your account with a mobile authenticator.</p>
                </div>
                <div className={`switch-track ${twoFA ? 'checked' : ''}`} onClick={() => {setTwoFA(!twoFA); handleUpdate(twoFA ? '2FA Disabled' : '2FA Enabled');}}>
                  <div className="switch-thumb"></div>
                </div>
              </div>

              <div className="session-manager" style={{ marginTop: '30px' }}>
                <label className="section-label-tiny">Active Sessions</label>
                <div className="session-item">
                  <div className="session-info">
                    <i className="fas fa-desktop"></i>
                    <div>
                      <p className="session-name">Chrome on Windows (Current)</p>
                      <p className="pref-sub">Karachi, Pakistan • Active now</p>
                    </div>
                  </div>
                  <button className="btn-logout-tiny">Log out</button>
                </div>
              </div>
              
              <button className="btn-settings-primary" style={{ marginTop: '25px' }} onClick={() => handleUpdate('Security')}>
                Save Security Settings
              </button>
            </section>
          )}

          {/* DOWNLOADS SECTION */}
          {activeTab === 'downloads' && (
            <section className="settings-card animate-fade">
              <div className="settings-card-header">
                <h2 className="settings-card-title">Report Downloads</h2>
                <p className="settings-card-desc">Access your high-resolution ATS reports and insights.</p>
              </div>

              {[
                { title: "Full ATS Intelligence Audit", date: "Dec 28, 2025", type: "PDF" },
                { title: "Keyword Gap Spreadsheet", date: "Dec 24, 2025", type: "XLSX" },
                { title: "Career Roadmap (Senior Path)", date: "Dec 20, 2025", type: "PDF" }
              ].map((item, index) => (
                <div key={index} className="report-item">
                  <div>
                    <h4 style={{margin: '0 0 5px 0'}}>{item.title}</h4>
                    <p className="pref-sub" style={{margin: 0}}>Format: {item.type} • {item.date}</p>
                  </div>
                  <button className="btn-settings-download" onClick={() => handleDownload(item.title)}>
                    <i className="fas fa-download"></i>
                  </button>
                </div>
              ))}
            </section>
          )}

        </div>
      </div>

      <style>{`
        .settings-inner-page { background-color: #0a0f1a; min-height: 100vh; color: #f8fafc; padding: 40px; }

        .snackbar {
          position: fixed; bottom: -60px; left: 50%; transform: translateX(-50%);
          background: #1e293b; color: white; padding: 12px 24px; border-radius: 12px;
          display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 14px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.5); transition: 0.4s; z-index: 1000;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .snackbar.show { bottom: 30px; }
        .snackbar.success { border-left: 4px solid #10b981; }
        .snackbar.info { border-left: 4px solid #f97316; }

        .settings-grid { display: grid; grid-template-columns: 260px 1fr; gap: 40px; max-width: 1200px; margin: 0 auto; }
        .settings-menu-title { font-size: 12px; color: #f97316; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 20px; font-weight: 800; padding-left: 15px;}

        .settings-nav-item {
          padding: 12px 15px; border-radius: 10px; color: #94a3b8; font-size: 14px; font-weight: 600;
          display: flex; align-items: center; gap: 12px; transition: 0.2s; cursor: pointer;
          background: transparent; border: none; text-align: left; width: 100%;
        }
        .settings-nav-item:hover { background: rgba(255, 255, 255, 0.05); color: #fff; transform: translateX(5px); }
        .settings-nav-item.active { background: rgba(249, 115, 22, 0.1); color: #f97316; }

        .settings-card { background: #0f172a; border-radius: 20px; border: 1px solid rgba(255,255,255,0.06); padding: 35px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .settings-card:hover { border-color: rgba(249, 115, 22, 0.3); }

        .settings-card-title { font-size: 22px; font-weight: 700; margin: 0 0 8px 0; }
        .settings-card-desc { color: #64748b; font-size: 14px; margin-bottom: 30px; }

        .settings-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .full-width { grid-column: span 2; }
        .settings-input-group label { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 8px; display: block; }
        
        .settings-input-group input, .settings-input-group textarea {
          width: 100%; background: #020617; border: 1px solid rgba(255,255,255,0.1);
          padding: 12px 16px; border-radius: 10px; color: white; outline: none; transition: 0.2s;
        }

        /* RESIZE NONE ADDED HERE */
        .settings-input-group textarea { resize: none; }

        .settings-input-group input:focus, .settings-input-group textarea:focus { border-color: #f97316; box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.1); }

        .pref-row { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .pref-sub { font-size: 13px; color: #64748b; }
        h4 { margin: 0; }

        .switch-track { width: 44px; height: 24px; background: #1e293b; border-radius: 20px; position: relative; cursor: pointer; transition: 0.3s; }
        .switch-track.checked { background: #f97316; }
        .switch-thumb { width: 18px; height: 18px; background: white; border-radius: 50%; position: absolute; top: 3px; left: 3px; transition: 0.3s; }
        .switch-track.checked .switch-thumb { left: 23px; }

        .inline-action-box { background: #020617; padding: 20px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; }

        .session-item { display: flex; justify-content: space-between; align-items: center; background: #020617; padding: 15px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05); }
        .session-info { display: flex; gap: 15px; align-items: center; }
        .session-name { margin: 0; font-weight: 600; font-size: 14px; }
        .section-label-tiny { font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 800; margin-bottom: 10px; display: block; }
        .btn-logout-tiny { background: transparent; border: 1px solid rgba(255,255,255,0.1); color: #ef4444; padding: 5px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; }

        .report-item { display: flex; justify-content: space-between; align-items: center; background: #020617; padding: 15px 20px; border-radius: 12px; margin-bottom: 12px; border: 1px solid rgba(255,255,255,0.05); transition: 0.2s; }
        .report-item:hover { transform: scale(1.01); border-color: rgba(249, 115, 22, 0.4); }

        .btn-settings-primary { background: #f97316; color: white; padding: 12px 25px; border-radius: 10px; border: none; font-weight: 700; cursor: pointer; transition: 0.2s; }
        .btn-settings-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(249, 115, 22, 0.3); }

        .btn-settings-download { background: rgba(249, 115, 22, 0.1); color: #f97316; border: none; width: 35px; height: 35px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
        .btn-settings-download:hover { background: #f97316; color: white; }
        
        .animate-fade { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default Settings;