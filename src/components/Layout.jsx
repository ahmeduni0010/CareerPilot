import { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  FileText, 
  Settings as SettingsIcon, 
  LogOut, 
  MessageSquare, 
  Plus, 
  ChevronLeft, 
  Menu,
  Trash2,
  CreditCard,
  Info,
  ShieldCheck,
  Zap,
  CheckCircle2,
  X,
  Lock,
  Globe,
  Award,
  Users,
  Download
} from 'lucide-react';

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeModal, setActiveModal] = useState(null); 
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const menuRef = useRef(null);
  
  const [aiPlan, setAiPlan] = useState('Free Edition');

  const [historyItems, setHistoryItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_chat_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cp_chat_history', JSON.stringify(historyItems));
  }, [historyItems]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const deleteHistory = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    setHistoryItems(historyItems.filter(item => item.id !== id));
  };

  const handleNewChat = () => navigate('/chat', { state: { reset: Date.now() } });
  const openChat = (item) => navigate('/chat', { state: { chatData: item } });
  
  const addToHistory = (title, currentMessages, originalId = null) => {
    setHistoryItems(prevItems => {
      if (originalId) {
        const existingIndex = prevItems.findIndex(item => item.id === originalId);
        if (existingIndex !== -1) {
          const updatedItems = [...prevItems];
          updatedItems[existingIndex] = { 
            ...updatedItems[existingIndex], 
            messages: currentMessages,
            title: title || updatedItems[existingIndex].title 
          };
          return updatedItems;
        }
      }
      const newEntry = { 
        id: Date.now(), 
        title: title || "New Conversation", 
        messages: currentMessages 
      };
      return [newEntry, ...prevItems];
    });
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setActiveModal(null);
      setAiPlan(`${selectedPlan.name} Edition 2026`);
      setShowSnackbar(true);
      setTimeout(() => setShowSnackbar(false), 6000);
    }, 2000);
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Resume Analysis', path: '/resume', icon: <FileText size={20} /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon size={20} /> },
  ];

  const Modal = ({ id, title, children, width = "700px" }) => (
    <AnimatePresence>
      {activeModal === id && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="modal-container"
            style={{ width: width, maxWidth: '95vw' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{title}</h3>
              <button onClick={() => setActiveModal(null)} className="close-btn"><X size={22} /></button>
            </div>
            <div className="modal-content custom-scroll">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#0a0f1a', color: '#fff', fontFamily: "'Inter', sans-serif", overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <aside className="sidebar-container" style={{ 
        width: isCollapsed ? '80px' : '260px', 
        background: '#0d121f', borderRight: '1px solid rgba(255,255,255,0.05)', 
        display: 'flex', flexDirection: 'column', padding: '20px 15px',
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', zIndex: 100,
        height: '100vh'
      }}>
        {/* Header Section - LOGO UPDATED TO H1 AND SPAN */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: isCollapsed ? 'center' : 'space-between', marginBottom: '30px', height: '40px', flexShrink: 0 }}>
          {!isCollapsed && (
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', letterSpacing: '-0.5px' }}>
              Career<span style={{ color: '#f97316' }}>Pilot</span>
            </h1>
          )}
          <button onClick={() => setIsCollapsed(!isCollapsed)} className="icon-btn-toggle">
            {isCollapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <button onClick={handleNewChat} className="new-chat-btn" style={{ flexShrink: 0 }}>
          <Plus size={22} /> {!isCollapsed && <span>New Chat</span>}
        </button>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, marginBottom: '10px' }}>
          {!isCollapsed && (
            <>
              <p className="sidebar-label" style={{ flexShrink: 0 }}>History</p>
              <div className="custom-scroll" style={{ overflowY: 'auto', flex: 1, paddingRight: '4px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {historyItems.length === 0 ? (
                    <div style={{fontSize: '12px', color: '#475569', padding: '10px', fontStyle: 'italic'}}>No history yet</div>
                  ) : (
                    historyItems.map((item) => (
                      <div key={item.id} onClick={() => openChat(item)} className="history-item-container nav-item-hover">
                        <MessageSquare size={16} />
                        <span className="truncate">{item.title}</span>
                        <Trash2 size={14} className="delete-history-btn" onClick={(e) => deleteHistory(item.id, e)} />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Nav Section */}
        <nav style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className="nav-item-hover"
              style={{
                display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', borderRadius: '10px',
                textDecoration: 'none', fontSize: '14px',
                color: location.pathname === item.path ? '#fff' : '#94a3b8',
                backgroundColor: location.pathname === item.path ? 'rgba(255,255,255,0.08)' : 'transparent',
                justifyContent: isCollapsed ? 'center' : 'flex-start'
              }}>
              {item.icon} {!isCollapsed && <span>{item.name}</span>}
            </Link>
          ))}

          <div style={{ position: 'relative', marginTop: '10px' }} ref={menuRef}>
            <button onClick={() => setShowProfileMenu(!showProfileMenu)} className={`profile-trigger-btn ${showProfileMenu ? 'active' : ''}`} style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
              <div className="avatar-box">MA</div>
              {!isCollapsed && (
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <p className="user-name-text">Muhammad Ahmed</p>
                  <p className="user-plan-text">{aiPlan}</p>
                </div>
              )}
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }} className="profile-popup-menu" style={{ left: isCollapsed ? '60px' : '0' }}>
                  <div className="popup-header-plan"><Zap size={14} fill="#f97316" color="#f97316" /><span>{aiPlan}</span></div>
                  <div className="popup-divider" />
                  <button className="popup-item" onClick={() => {setActiveModal('pricing'); setShowProfileMenu(false);}}><CreditCard size={16} /> Pricing Plans</button>
                  <button className="popup-item" onClick={() => {setActiveModal('about'); setShowProfileMenu(false);}}><Info size={16} /> About Us</button>
                  <button className="popup-item" onClick={() => {setActiveModal('privacy'); setShowProfileMenu(false);}}><ShieldCheck size={16} /> Privacy Policy</button>
                  <div className="popup-divider" />
                  <button onClick={handleLogout} className="popup-item logout-red"><LogOut size={16} /> Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </aside>

      <main style={{ flex: 1, overflowY: 'auto', backgroundColor: '#0a0f1a', height: '100vh' }}>
        <Outlet context={{ addToHistory }} />
      </main>

      {/* PRICING MODAL */}
      <Modal id="pricing" title="Upgrade Your Career Support" width="850px">
        <div className="pricing-layout">
          {[
            { name: 'Free', price: '$0', features: ['5 AI Resume Audits/mo', 'Basic Interview Prep', 'Standard Response Time'] },
            { name: 'Professional', price: '$19', features: ['Unlimited AI Audits', 'ATS Keyword Optimizer', 'AI Mock Interviews', 'Priority Support'], popular: true },
            { name: 'Enterprise', price: '$49', features: ['Custom AI Career Pathing', 'Team Dashboard', 'Unlimited Everything', '24/7 Dedicated Manager'] }
          ].map((plan, i) => (
            <div key={i} className={`p-card ${plan.popular ? 'p-popular' : ''}`}>
              {plan.popular && <div className="p-tag">Recommended</div>}
              <h4>{plan.name}</h4>
              <h2>{plan.price}<span>/month</span></h2>
              <ul>{plan.features.map((f, idx) => <li key={idx}><CheckCircle2 size={14} color="#f97316" /> {f}</li>)}</ul>
              <button className="p-btn" onClick={() => { setSelectedPlan(plan); setActiveModal('payment'); }}>Upgrade Now</button>
            </div>
          ))}
        </div>
      </Modal>

      {/* SECURE PAYMENT MODAL */}
      <Modal id="payment" title="Secure Payment" width="500px">
        <div className="payment-form-container">
          <div className="selected-plan-pill">
            <span>Plan: <strong>{selectedPlan?.name}</strong></span>
            <span>{selectedPlan?.price}</span>
          </div>
          <div className="input-field">
            <label>Cardholder Name</label>
            <input type="text" placeholder="John Doe" className="payment-input" />
          </div>
          <div className="input-field">
            <label>Card Number</label>
            <div className="input-with-icon">
              <input type="text" placeholder="0000 0000 0000 0000" className="payment-input" />
              <CreditCard size={18} className="icon-right" />
            </div>
          </div>
          <div className="input-grid-2">
            <div className="input-field">
              <label>Expiry Date</label>
              <input type="text" placeholder="MM/YY" className="payment-input" />
            </div>
            <div className="input-field">
              <label>CVV</label>
              <input type="password" placeholder="***" className="payment-input" />
            </div>
          </div>
          <button className="pay-now-action" onClick={handlePayment} disabled={isProcessing}>
            {isProcessing ? "Validating Card..." : `Pay ${selectedPlan?.price} Now`}
          </button>
          <div className="security-note"><Lock size={14} /> Encrypted via AES-256</div>
        </div>
      </Modal>

      {/* ABOUT US MODAL */}
      <Modal id="about" title="About CareerPilot AI" width="800px">
        <div className="about-content">
          <p className="lead-text">Empowering professionals through AI-driven career intelligence.</p>
          <div className="about-grid">
            <div className="about-card"><Globe size={24} color="#f97316" /><h4>Our Vision</h4><p>Making elite career coaching accessible to every professional worldwide.</p></div>
            <div className="about-card"><Award size={24} color="#f97316" /><h4>Our Tech</h4><p>Proprietary LLM training focused on global recruitment standards.</p></div>
            <div className="about-card"><Users size={24} color="#f97316" /><h4>Community</h4><p>Trusted by 500k+ users across technical and creative industries.</p></div>
          </div>
          <div className="stat-row">
            <div className="stat"><h3>98%</h3><p>ATS Match Rate</p></div>
            <div className="stat"><h3>24/7</h3><p>Support</p></div>
            <div className="stat"><h3>50k+</h3><p>Monthly Audits</p></div>
          </div>
        </div>
      </Modal>

      {/* PRIVACY POLICY MODAL */}
      <Modal id="privacy" title="Privacy & Data Security" width="700px">
        <div className="privacy-body">
          <p className="privacy-intro">Your data security is our highest priority. We employ military-grade encryption to protect your professional information.</p>
          <div className="privacy-item-box">
            <div className="item-icon"><ShieldCheck size={22} color="#10b981" /></div>
            <div className="item-text">
              <h4>Data Ownership</h4>
              <p>You own your data. We do not sell your personal information or resumes to third-party recruiters or advertisers.</p>
            </div>
          </div>
          <div className="privacy-item-box">
            <div className="item-icon"><Lock size={22} color="#10b981" /></div>
            <div className="item-text">
              <h4>Encrypted Storage</h4>
              <p>Resumes are analyzed in isolated temporary environments and encrypted at rest using AES-256 protocols.</p>
            </div>
          </div>
        </div>
      </Modal>

      {/* SNACKBAR */}
      <AnimatePresence>
        {showSnackbar && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="upgrade-snackbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle2 size={24} color="#10b981" />
              <div>
                <strong style={{ display: 'block' }}>Payment Successful!</strong>
                <span style={{ fontSize: '13px', opacity: 0.8 }}>You are now on the {aiPlan}</span>
              </div>
            </div>
            <button className="snack-btn"><Download size={16} /> Invoice</button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(10px); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .modal-container { background: #0d121f; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); overflow: hidden; box-shadow: 0 30px 60px rgba(0,0,0,0.5); }
        .modal-header { padding: 20px 30px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; }
        .modal-header h3 { margin: 0; color: #fff; font-size: 20px; }
        .modal-content { padding: 30px; max-height: 80vh; overflow-y: auto; }
        .close-btn { background: transparent; border: none; color: #64748b; cursor: pointer; transition: 0.2s; }
        .close-btn:hover { color: #f97316; }
        .pricing-layout { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 25px; }
        .p-card { background: #020617; padding: 30px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05); position: relative; }
        .p-popular { border-color: #f97316; transform: scale(1.03); background: #0f172a; }
        .p-tag { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #f97316; font-size: 11px; padding: 4px 15px; border-radius: 20px; font-weight: 800; }
        .p-card h4 { margin: 0; color: #94a3b8; text-transform: uppercase; font-size: 12px; }
        .p-card h2 { font-size: 36px; margin: 15px 0; color: #fff; }
        .p-card h2 span { font-size: 14px; color: #64748b; }
        .p-card ul { list-style: none; padding: 0; margin: 25px 0; }
        .p-card li { margin-bottom: 12px; display: flex; align-items: center; gap: 10px; font-size: 14px; color: #cbd5e1; }
        .p-btn { width: 100%; padding: 12px; border-radius: 12px; border: none; background: #1e293b; color: white; cursor: pointer; font-weight: bold; }
        .p-popular .p-btn { background: #f97316; }
        .payment-form-container { display: flex; flex-direction: column; gap: 20px; width: 100%; }
        .selected-plan-pill { background: #fff7ed; color: #9a3412; padding: 15px; border-radius: 12px; display: flex; justify-content: space-between; font-size: 14px; border: 1px solid #ffedd5; }
        .input-field { display: flex; flex-direction: column; gap: 8px; width: 100%; }
        .input-field label { font-size: 13px; color: #94a3b8; font-weight: 500; }
        .payment-input { background: #020617; border: 1px solid rgba(255,255,255,0.1); padding: 12px; border-radius: 10px; color: #fff; width: 100%; box-sizing: border-box; }
        .payment-input:focus { border-color: #f97316; outline: none; }
        .input-with-icon { position: relative; width: 100%; }
        .icon-right { position: absolute; right: 12px; top: 12px; color: #475569; }
        .input-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; width: 100%; }
        .pay-now-action { margin-top: 10px; padding: 16px; border-radius: 12px; border: none; background: #f97316; color: white; font-weight: 800; cursor: pointer; font-size: 16px; box-shadow: 0 10px 20px rgba(249,115,22,0.2); }
        .security-note { text-align: center; font-size: 12px; color: #64748b; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .privacy-body { display: flex; flex-direction: column; gap: 20px; }
        .privacy-intro { color: #94a3b8; font-size: 15px; line-height: 1.6; margin-bottom: 10px; }
        .privacy-item-box { display: flex; gap: 15px; background: #020617; padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05); align-items: flex-start; }
        .item-text h4 { margin: 0 0 5px 0; color: #fff; }
        .item-text p { margin: 0; color: #94a3b8; font-size: 14px; line-height: 1.5; }
        .about-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 30px 0; }
        .about-card { background: #020617; padding: 25px; border-radius: 15px; text-align: center; border: 1px solid rgba(255,255,255,0.05); }
        .about-card h4 { color: #fff; margin: 15px 0 10px; }
        .about-card p { font-size: 12px; color: #94a3b8; line-height: 1.5; }
        .stat-row { display: flex; justify-content: space-around; background: #0f172a; padding: 25px; border-radius: 20px; }
        .stat h3 { color: #f97316; font-size: 28px; margin: 0; }
        .stat p { color: #64748b; margin: 5px 0 0; font-size: 13px; }
        .upgrade-snackbar { position: fixed; bottom: 30px; right: 30px; background: #111827; border: 1px solid rgba(255,255,255,0.1); color: white; padding: 20px 25px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between; min-width: 380px; box-shadow: 0 20px 40px rgba(0,0,0,0.6); z-index: 3000; gap: 40px; }
        .snack-btn { background: #1e293b; border: none; color: white; padding: 8px 15px; border-radius: 10px; cursor: pointer; font-weight: 600; display: flex; align-items: center; gap: 8px; font-size: 13px; }
        .icon-btn-toggle { background: rgba(255,255,255,0.05); border: none; border-radius: 8px; color: #94a3b8; cursor: pointer; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; }
        .new-chat-btn { display: flex; align-items: center; justify-content: center; gap: 10px; background: #f97316; color: white; border: none; border-radius: 12px; padding: 14px 0; font-weight: 600; cursor: pointer; margin-bottom: 40px; width: 100%; box-shadow: 0 4px 12px rgba(249, 115, 22, 0.2); }
        .sidebar-label { font-size: 11px; font-weight: bold; color: #f97316; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 20px; padding-left: 10px; }
        .nav-item-hover:hover { background-color: rgba(255,255,255,0.05) !important; color: #fff !important; }
        .history-item-container { display: flex; align-items: center; gap: 12px; padding: 10px; border-radius: 10px; font-size: 13px; color: #94a3b8; cursor: pointer; position: relative; }
        .truncate { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
        .delete-history-btn { opacity: 0; color: #ef4444; transition: 0.2s; }
        .history-item-container:hover .delete-history-btn { opacity: 1; }
        .profile-trigger-btn { display: flex; align-items: center; gap: 12px; padding: 10px; width: 100%; background: transparent; border: 1px solid transparent; border-radius: 12px; cursor: pointer; transition: 0.2s; }
        .profile-trigger-btn:hover, .profile-trigger-btn.active { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); }
        .avatar-box { width: 32px; height: 32px; background: #f97316; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; color: #fff; flex-shrink: 0; }
        .user-name-text { font-size: 13px; font-weight: 600; margin: 0; color: #fff; }
        .user-plan-text { font-size: 10px; color: #94a3b8; margin: 0; }
        .profile-popup-menu { position: absolute; bottom: 65px; left: 0; width: 229px; background: #111827; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 8px; z-index: 1000; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
        .popup-header-plan { display: flex; align-items: center; gap: 8px; padding: 10px; font-size: 12px; font-weight: 700; color: #f97316; }
        .popup-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; background: transparent; border: none; border-radius: 8px; color: #e2e8f0; font-size: 13px; cursor: pointer; text-align: left; }
        .popup-item:hover { background: rgba(255,255,255,0.05); }
        .logout-red { color: #ef4444 !important; }
        .popup-divider { height: 1px; background: rgba(255,255,255,0.08); margin: 4px 0; }
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Layout;