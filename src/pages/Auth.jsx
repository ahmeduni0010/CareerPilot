import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  // State for form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    professionalTitle: '',
    keySkills: '',
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const endpoint = isSignUp ? '/api/auth/register' : '/api/auth/login';
      const res = await axios.post(`http://localhost:5000${endpoint}`, formData);

      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        
        // --- LOGIC: Redirect based on user status ---
        if (res.data.isNewUser) {
          navigate('/chat');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || (isSignUp ? "Registration failed" : "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-body-wrapper">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <div className={`container-auth ${isSignUp ? "right-panel-active" : ""}`} id="container">
        
        {/* --- SIGN UP (BUILD PROFILE) --- */}
        <div className="form-container-auth sign-up-container">
          <form onSubmit={handleAuth}>
            <h1>Build Profile</h1>
            <div className="google-btn-auth">
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" />
              Register with Google
            </div>
            <span>or complete your career details</span>
            
            {errorMsg && isSignUp && <span style={{color: 'red', fontSize: '12px'}}>{errorMsg}</span>}
            
            <input type="text" name="fullName" placeholder="Full Name" required onChange={handleInputChange} />
            <input type="email" name="email" placeholder="Email Address" required onChange={handleInputChange} />
            <input type="text" name="professionalTitle" placeholder="Professional Title (e.g. Web Developer)" required onChange={handleInputChange} />
            <input type="text" name="keySkills" placeholder="Key Skills (comma separated)" required onChange={handleInputChange} />
            
            <div className="file-input-group-auth">
              <label>Upload Resume (PDF only)</label>
              <input type="file" accept=".pdf" />
            </div>

            <input type="password" name="password" placeholder="Password" required onChange={handleInputChange} />
            <button type="submit" className="main-btn-auth">
              {loading ? "Processing..." : "Get Started"}
            </button>
          </form>
        </div>

        {/* --- SIGN IN --- */}
        <div className="form-container-auth sign-in-container">
          <form onSubmit={handleAuth}>
            <h1>Sign In</h1>
            <div className="google-btn-auth">
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" />
              Login with Google
            </div>
            <span>or use your email</span>
            
            {errorMsg && !isSignUp && <span style={{color: 'red', fontSize: '12px'}}>{errorMsg}</span>}
            
            <input type="email" name="email" placeholder="Email" required onChange={handleInputChange} />
            <input type="password" name="password" placeholder="Password" required onChange={handleInputChange} />
            <a href="#" className="forgot-auth">Forgot password?</a>
            <button type="submit" className="main-btn-auth">
              {loading ? "Loading..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* --- OVERLAY PANELS --- */}
        <div className="overlay-container-auth">
          <div className="overlay-auth">
            <div className="overlay-panel-auth overlay-left-auth">
              <h1>Already a Member?</h1>
              <p>Log in to access your saved jobs, skill assessments, and career dashboard.</p>
              <button className="ghost-auth" onClick={() => setIsSignUp(false)}>Sign In</button>
            </div>
            <div className="overlay-panel-auth overlay-right-auth">
              <h1>Hello, Talent!</h1>
              <p>Register today, upload your resume, and let top companies find your unique skills.</p>
              <button className="ghost-auth" onClick={() => setIsSignUp(true)}>Register Now</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .auth-body-wrapper {
          background: #f0f2f5;
          background-image: radial-gradient(#1c2533 0.5px, transparent 0.5px);
          background-size: 30px 30px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Montserrat', sans-serif;
          height: 100vh;
          width: 100vw;
          margin: 0;
          overflow: hidden;
        }

        .container-auth {
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 14px 28px rgba(0,0,0,0.2), 0 10px 10px rgba(0,0,0,0.1);
          position: relative;
          overflow: hidden;
          width: 850px;
          max-width: 95%;
          height: 580px;
          transition: all 0.6s ease-in-out;
        }

        .form-container-auth {
          position: absolute;
          top: 0;
          height: 100%;
          transition: all 0.6s ease-in-out;
        }

        .container-auth form {
          background-color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          padding: 0 40px;
          height: 100%;
          text-align: center;
        }

        .container-auth h1 {
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #ff4b2b;
        }

        .google-btn-auth {
          border: 1px solid #ddd;
          border-radius: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin: 15px 0;
          padding: 8px 20px;
          cursor: pointer;
          transition: background 0.3s;
          font-size: 13px;
          font-weight: 600;
          width: 100%;
          background-color: #1c2533;
          color: white;
        }
        .google-btn-auth:hover { background-color: #f9f9f9; border-color: #bbb; color:#1c2533; }
        .google-btn-auth img { width: 18px; }

        .container-auth span { font-size: 11px; color: #666; margin-bottom: 10px; }

        .container-auth input {
          background-color: #eeeeee;
          border: 2px solid transparent;
          padding: 10px 15px;
          margin: 5px 0;
          width: 100%;
          border-radius: 6px;
          font-size: 13px;
          outline: none;
          transition: 0.3s;
        }

        .container-auth input:focus {
          background-color: #ffffff;
          border-color: #ff4b2b;
        }

        .file-input-group-auth {
          width: 100%;
          text-align: left;
          margin: 5px 0;
        }
        .file-input-group-auth label {
          font-size: 11px;
          font-weight: 700;
          color: #1c2533;
          margin-left: 5px;
        }

        .main-btn-auth {
          border-radius: 25px;
          border: none;
          background-color: #ff4b2b;
          color: #ffffff;
          font-size: 12px;
          font-weight: bold;
          padding: 12px 50px;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          margin-top: 15px;
          transition: transform 0.2s, background-color 0.2s;
        }
        .main-btn-auth:hover { background-color: #e63e1f; transform: translateY(-1px); }
        .main-btn-auth:active { transform: scale(0.95); }

        .ghost-auth {
          background-color: transparent;
          border: 1.5px solid #ffffff;
          border-radius: 25px;
          color: #ffffff;
          font-size: 12px;
          font-weight: bold;
          padding: 12px 50px;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          margin-top: 20px;
          transition: 0.3s;
        }
        .ghost-auth:hover {
          background-color: #ffffff;
          color: #1c2533;
        }

        .forgot-auth {
          font-size: 12px;
          color: #333;
          margin: 12px 0;
          text-decoration: none;
        }

        .sign-in-container { left: 0; width: 50%; z-index: 2; }
        .container-auth.right-panel-active .sign-in-container { transform: translateX(100%); }

        .sign-up-container { left: 0; width: 50%; opacity: 0; z-index: 1; }
        .container-auth.right-panel-active .sign-up-container {
          transform: translateX(100%);
          opacity: 1;
          z-index: 5;
          animation: show-auth 0.6s;
        }

        @keyframes show-auth {
          0%, 49.99% { opacity: 0; z-index: 1; }
          50%, 100% { opacity: 1; z-index: 5; }
        }

        .overlay-container-auth {
          position: absolute;
          top: 0;
          left: 50%;
          width: 50%;
          height: 100%;
          overflow: hidden;
          transition: transform 0.6s ease-in-out;
          z-index: 100;
        }
        .container-auth.right-panel-active .overlay-container-auth { transform: translateX(-100%); }

        .overlay-auth {
          background: #1c2533;
          background: linear-gradient(135deg, #1c2533 0%, #2c3e50 100%);
          color: #ffffff;
          position: relative;
          left: -100%;
          height: 100%;
          width: 200%;
          transform: translateX(0);
          transition: transform 0.6s ease-in-out;
        }
        .container-auth.right-panel-active .overlay-auth { transform: translateX(50%); }

        .overlay-panel-auth {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          padding: 0 40px;
          text-align: center;
          top: 0;
          height: 100%;
          width: 50%;
          transition: transform 0.6s ease-in-out;
        }

        .overlay-panel-auth p {
          font-size: 14px;
          line-height: 22px;
          margin: 20px 0;
          font-weight: 300;
        }

        .overlay-left-auth { transform: translateX(-20%); }
        .container-auth.right-panel-active .overlay-left-auth { transform: translateX(0); }
        .overlay-right-auth { right: 0; transform: translateX(0); }
        .container-auth.right-panel-active .overlay-right-auth { transform: translateX(20%); }

        @media (max-width: 768px) {
          .container-auth { width: 100%; height: 100vh; border-radius: 0; }
        }
      `}</style>
    </div>
  );
};

export default Auth;