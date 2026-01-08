import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Landing = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showSnackbar, setShowSnackbar] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });

    const handleScroll = () => {
      const sections = ['home', 'features', 'howitswork', 'Reveiw', 'Price'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="career-pilot-wrapper">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      {/* --- Navigation --- */}
      <nav className="nav-cp">
        <div className="logo-cp">Career<span>Pilot</span></div>
        <ul className="nav-links-cp">
          <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
          <li><a href="#features" className={activeSection === 'features' ? 'active' : ''}>Features</a></li>
          <li><a href="#howitswork" className={activeSection === 'howitswork' ? 'active' : ''}>How it Works</a></li>
          <li><a href="#Reveiw" className={activeSection === 'Reveiw' ? 'active' : ''}>Reviews</a></li>
          <li><a href="#Price" className={activeSection === 'Price' ? 'active' : ''}>Pricing</a></li>
        </ul>
        <div className="nav-btns-cp">
          <Link to="/auth" className="login-link-cp">Sign In</Link>
          <Link to="/auth" className="signup-btn-cp">Get Started</Link>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <header className="hero-cp" id="home">
        <div className="hero-content-cp" data-aos="fade-up" data-aos-duration="1200">
          <h1>Get Your Dream Career Path</h1>
          <p>Don't leave your future to chance. CareerPilot uses proprietary AI and deep industry insights to map your personalized roadmap to success.</p>
          <div className="hero-btns-cp">
            <Link to="/auth" className="btn-cp btn-primary-cp">Start Assessment</Link>
            <a href="#features" className="btn-cp btn-outline-cp">Explore Solutions</a>
          </div>
        </div>
      </header>

      {/* --- Features Section --- */}
      <section className="section-cp" id="features">
        <h2 className="section-title-cp" data-aos="fade-up">Transform Your Career</h2>
        <p className="section-subtitle-cp" data-aos="fade-up" data-aos-delay="100">Professional tools for every stage of your career journey.</p>
        
        <div className="card-grid-cp">
          <div className="feature-card-cp" data-aos="fade-up">
            <i className="fa-solid fa-bullseye"></i>
            <h3>Stuck in Your Career?</h3>
            <p>Join CareerPilot to receive an international score indicating your standing and potential career paths.</p>
            <Link to="/auth" className="card-btn-cp">Get Your Score</Link>
          </div>
          <div className="feature-card-cp" data-aos="fade-up" data-aos-delay="100">
            <i className="fa-solid fa-rocket"></i>
            <h3>Starting Your Career?</h3>
            <p>We offer a wide range of internships to kickstart your journey with top-tier professional guidance.</p>
            <Link to="/auth" className="card-btn-cp">Find Internships</Link>
          </div>
          <div className="feature-card-cp" data-aos="fade-up" data-aos-delay="200">
            <i className="fa-solid fa-users-viewfinder"></i>
            <h3>Looking to Accelerate?</h3>
            <p>Get direct access to industry veterans and professional mentors in our exclusive marketplace.</p>
            <Link to="/auth" className="card-btn-cp">Get Guidance</Link>
          </div>
          <div className="feature-card-cp" data-aos="fade-up" data-aos-delay="300">
            <i className="fa-solid fa-pen-nib"></i>
            <h3>Build Your Resume?</h3>
            <p>Our AI smart-builder tails your resume to specific job descriptions to beat the ATS every time.</p>
            <Link to="/auth" className="card-btn-cp">Build Resume</Link>
          </div>
        </div>
      </section>

      {/* --- How it Works --- */}
      <section className="section-cp" style={{ background: '#ffffff' }} id="howitswork">
        <h2 className="section-title-cp" data-aos="fade-up">Your Transformation Starts Here</h2>
        <p className="section-subtitle-cp" data-aos="fade-up">The most comprehensive AI career platform ever built.</p>
        
        <div className="trans-layout-cp">
          <div className="trans-box-cp" data-aos="fade-right">
            <div>
              <div className="trans-header-cp">
                <i className="fas fa-microchip"></i>
                <h3>AI-Driven Assessment</h3>
              </div>
              <ul className="process-list-cp">
                <li><b>1. Upload & Analyze</b> AI parses your existing experience to map hidden skill gaps.</li>
                <li><b>2. Measure Potential</b> Cognitive assessments to discover your natural aptitudes.</li>
                <li><b>3. Showcase Skills</b> Demonstrate practical abilities through field-specific challenges.</li>
                <li><b>4. Reveal Strengths</b> Behavioral evaluations to find your perfect workplace culture.</li>
              </ul>
            </div>
            <Link to="/auth" className="btn-cp btn-primary-cp">Start Process</Link>
          </div>

          <div className="trans-box-cp" data-aos="fade-left">
            <div>
              <div className="trans-header-cp">
                <i className="fas fa-layer-group"></i>
                <h3>Comprehensive Services</h3>
              </div>
              <div className="services-grid-cp">
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Smart Resume Builder</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> AI Career Navigator</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Internship Matching</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Skill Assessment</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Career ScoreCard</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Job Matching AI</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Salary Insights Tool</div>
                <div className="service-point-cp"><i className="fas fa-check-circle"></i> Priority Alerts</div>
              </div>
            </div>
            <Link to="/auth" className="btn-cp btn-primary-cp">View All Services</Link>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="section-cp" id="Reveiw">
        <h2 className="section-title-cp" data-aos="fade-up">Real People, Real Results</h2>
        <div className="card-grid-cp">
          <div className="testimonial-card-cp" data-aos="zoom-in">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600" className="testimonial-img-cp" alt="Sarah" />
            <div className="testimonial-content-cp">
              <h4>"Salary Jumped 40%!"</h4>
              <p>"The Career ScoreCard revealed I was being underpaid. I used the insights to negotiate a 40% raise."</p>
              <br /><strong>- Sarah Jenkins</strong>
            </div>
          </div>
          <div className="testimonial-card-cp" data-aos="zoom-in" data-aos-delay="100">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600" className="testimonial-img-cp" alt="Marcus" />
            <div className="testimonial-content-cp">
              <h4>"Landed Google Internship"</h4>
              <p>"I followed the AI Navigator's advice on which skills to learn. Two months later, I was at Google."</p>
              <br /><strong>- Marcus Chen</strong>
            </div>
          </div>
          <div className="testimonial-card-cp" data-aos="zoom-in" data-aos-delay="200">
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600" className="testimonial-img-cp" alt="Elena" />
            <div className="testimonial-content-cp">
              <h4>"Perfect Career Clarity"</h4>
              <p>"I was lost in my career. The behavioral evaluation showed me exactly where I belong."</p>
              <br /><strong>- Elena Rodriguez</strong>
            </div>
          </div>
        </div>
      </section>

      {/* --- Pricing Section --- */}
      <section className="section-cp" id="Price" style={{ background: '#f8fafc' }}>
        <h2 className="section-title-cp" data-aos="fade-up">Simple, Transparent Pricing</h2>
        <p className="section-subtitle-cp" data-aos="fade-up">Choose the plan that fits your career ambitions.</p>

        <div className="pricing-grid-cp">
          <div className="pricing-card-cp" data-aos="fade-right">
            <h3>Starter</h3>
            <div className="price-tag-cp">$0<span>/month</span></div>
            <p>Perfect for exploring options.</p>
            <ul className="pricing-features-cp">
              <li><i className="fas fa-check"></i> Basic Career Scorecard</li>
              <li><i className="fas fa-check"></i> Limited Job Matching</li>
              <li><i className="fas fa-check"></i> Community Support</li>
              <li className="disabled-cp"><i className="fas fa-times"></i> AI Resume Builder</li>
              <li className="disabled-cp"><i className="fas fa-times"></i> Priority Internship Access</li>
            </ul>
            <Link to="/auth" className="btn-cp btn-outline-cp dark-border">Get Started</Link>
          </div>

          <div className="pricing-card-cp popular-cp" data-aos="fade-up">
            <div className="badge-cp">Most Popular</div>
            <h3>Professional</h3>
            <div className="price-tag-cp">$29<span>/month</span></div>
            <p>Complete tools for growth.</p>
            <ul className="pricing-features-cp">
              <li><i className="fas fa-check"></i> Advanced AI Scorecard</li>
              <li><i className="fas fa-check"></i> Unlimited Resume Building</li>
              <li><i className="fas fa-check"></i> AI Career Navigator</li>
              <li><i className="fas fa-check"></i> Priority Internship Alerts</li>
              <li><i className="fas fa-check"></i> Salary Negotiation Tools</li>
            </ul>
            <Link to="/auth" className="btn-cp btn-primary-cp full-width">Go Professional</Link>
          </div>

          <div className="pricing-card-cp" data-aos="fade-left">
            <h3>Executive</h3>
            <div className="price-tag-cp">$99<span>/month</span></div>
            <p>Tailored for high-level shifts.</p>
            <ul className="pricing-features-cp">
              <li><i className="fas fa-check"></i> Everything in Pro</li>
              <li><i className="fas fa-check"></i> 1-on-1 Mentor Credits</li>
              <li><i className="fas fa-check"></i> Executive Branding</li>
              <li><i className="fas fa-check"></i> Direct Recruiter Access</li>
              <li><i className="fas fa-check"></i> Lifetime Data Insights</li>
            </ul>
            <Link to="/auth" className="btn-cp btn-outline-cp dark-border">Subscribe Now</Link>
          </div>
        </div>
      </section>

      {/* --- Snackbar --- */}
      <div className={`snackbar-cp ${showSnackbar ? 'show' : ''}`}>
        <i className="fas fa-check-circle"></i> Welcome to CareerPilot.
      </div>

      {/* --- Auth CTA --- */}
      <section className="auth-cta-cp">
        <div className="auth-card-cp" data-aos="zoom-out">
          <h2>Ready to Fast-Track?</h2>
          <p>Join 50,000+ professionals who have already transformed their career trajectory with CareerPilot.</p>
          <div className="auth-flex-cp">
            <Link to="/auth" className="btn-cp btn-primary-cp">Register Now</Link>
            <Link to="/auth" className="btn-cp btn-outline-cp">Login to Account</Link>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="footer-cp">
        <div className="footer-main-cp">
          <div className="footer-brand-cp">
            <div className="footer-logo-cp">Career<span>Pilot</span></div>
            <p>The global leader in AI-driven career development. Empowering the workforce of tomorrow.</p>
          </div>
          <div className="footer-links-cp">
            <h4>Solutions</h4>
            <ul>
              <li><a href="#features">Assessments</a></li>
              <li><a href="#howitswork">Internships</a></li>
              <li><a href="#Price">Mentorship</a></li>
            </ul>
          </div>
          <div className="footer-links-cp">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>
          <div className="footer-links-cp">
            <h4>Contact</h4>
            <p>support@careerpilot.com<br />Pakistan, KHI 75350</p>
          </div>
        </div>
        <div className="footer-bottom-cp">
          © 2026 CareerPilot. Built for Success.
        </div>
      </footer>

      <style>{`
        .career-pilot-wrapper {
          background-color: #f1f5f9;
          color: #0f172a;
          font-family: 'Inter', sans-serif;
          line-height: 1.6;
          /* Removed overflow-x: hidden to prevent sticky issues */
        }

        /* --- Nav --- */
        .nav-cp {
          display: flex; justify-content: space-between; align-items: center;
          padding: 15px 8%; background: #ffffff; 
          position: sticky; top: 0; left: 0; right: 0;
          z-index: 10000; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        }
        .logo-cp { font-size: 26px; font-weight: 800; color: #020617; letter-spacing: -1px; }
        .logo-cp span { color: #f97316; }
        .nav-links-cp { display: flex; list-style: none; gap: 25px; margin: 0; padding: 0; }
        .nav-links-cp a { text-decoration: none; color: #0f172a; font-weight: 500; font-size: 14px; transition: 0.3s; position: relative; }
        .nav-links-cp a:hover, .nav-links-cp a.active { color: #f97316; }
        .nav-links-cp a.active::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #f97316;
        }
        .nav-btns-cp { display: flex; align-items: center; gap: 20px; }
        .login-link-cp { text-decoration: none; color: #0f172a; font-weight: 600; font-size: 14px; }
        .signup-btn-cp { 
          padding: 10px 24px; background: #f97316; color: white; border-radius: 8px; 
          text-decoration: none; font-weight: 600; transition: 0.3s; box-shadow: 0 4px 10px rgba(249, 115, 22, 0.3);
        }
        .signup-btn-cp:hover { background: #ea580c; transform: translateY(-2px); }

        /* --- Hero --- */
        .hero-cp {
          position: relative; padding: 160px 8% 140px;
          background: linear-gradient(rgba(2, 6, 23, 0.85), rgba(2, 6, 23, 0.85)), 
                      url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80');
          background-size: cover; background-position: center; text-align: center; color: white;
        }
        .hero-content-cp h1 { font-size: 3.8rem; font-weight: 800; margin-bottom: 25px; letter-spacing: -2px; line-height: 1.1; }
        .hero-content-cp p { font-size: 1.25rem; margin-bottom: 45px; max-width: 800px; margin-left: auto; margin-right: auto; color: #cbd5e1; }
        .hero-btns-cp { display: flex; justify-content: center; gap: 20px; }

        .btn-cp { padding: 16px 36px; border-radius: 8px; text-decoration: none; font-weight: 700; transition: 0.3s; border: none; cursor: pointer; display: inline-block; text-align: center; }
        .btn-primary-cp { background: #f97316; color: white; box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4); }
        .btn-primary-cp:hover { background: #ea580c; transform: scale(1.05); }
        .btn-outline-cp { background: transparent; color: white; border: 2px solid white; }
        .btn-outline-cp:hover { background: white; color: #020617; }
        .dark-border { border-color: #020617; color: #020617; width: 100%; }
        .full-width { width: 100%; }

        /* --- Sections --- */
        .section-cp { padding: 100px 8%; text-align: center; }
        .section-title-cp { font-size: 2.8rem; font-weight: 800; color: #020617; margin-bottom: 15px; }
        .section-subtitle-cp { color: #64748b; margin-bottom: 60px; font-size: 1.15rem; max-width: 700px; margin-left: auto; margin-right: auto; }

        /* --- Cards --- */
        .card-grid-cp { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin-bottom: 20px; }
        .feature-card-cp { 
          background: #ffffff; padding: 50px 35px; border-radius: 16px; 
          box-shadow: 0 10px 30px rgba(0,0,0,0.03); transition: 0.3s; 
          display: flex; flex-direction: column; align-items: center; justify-content: space-between; border: 1px solid #e2e8f0;
        }
        .feature-card-cp:hover { transform: translateY(-12px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); border-color: #f97316; }
        .feature-card-cp i { font-size: 44px; color: #f97316; margin-bottom: 25px; }
        .feature-card-cp h3 { margin-bottom: 15px; font-size: 1.4rem; color: #020617; font-weight: 700; }
        .feature-card-cp p { font-size: 1rem; color: #64748b; margin-bottom: 30px; flex-grow: 1; }
        .card-btn-cp { 
          width: 100%; padding: 12px; background: #f8fafc; color: #0f172a; text-decoration: none; 
          border-radius: 8px; font-weight: 700; font-size: 14px; transition: 0.3s; border: 1px solid #e2e8f0; text-align: center;
        }
        .feature-card-cp:hover .card-btn-cp { background: #f97316; color: white; border-color: #f97316; }

        /* --- Transformation Layout --- */
        .trans-layout-cp { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; text-align: left; max-width: 1200px; margin: 0 auto; }
        .trans-box-cp { 
          background: #ffffff; padding: 50px; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.04); 
          display: flex; flex-direction: column; justify-content: space-between; height: 100%; border: 1px solid #f1f5f9;
        }
        .trans-header-cp { display: flex; align-items: center; gap: 20px; margin-bottom: 30px; }
        .trans-header-cp i { font-size: 26px; color: #f97316; background: #fff7ed; padding: 15px; border-radius: 50%; }
        .process-list-cp { list-style: none; margin-bottom: 40px; padding: 0; }
        .process-list-cp li { margin-bottom: 20px; font-size: 1rem; color: #1e293b; border-left: 3px solid #e2e8f0; padding-left: 15px; }
        .process-list-cp li b { color: #020617; display: block; margin-bottom: 4px; }
        .services-grid-cp { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 40px; }
        .service-point-cp { display: flex; align-items: center; gap: 10px; font-size: 0.95rem; color: #1e293b; }
        .service-point-cp i { color: #f97316; }

        /* --- Testimonials --- */
        .testimonial-card-cp { 
          background: #ffffff; border-radius: 20px; overflow: hidden; text-align: left; 
          box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: 0.3s; border: 1px solid #f1f5f9;
        }
        .testimonial-card-cp:hover { transform: scale(1.02); }
        .testimonial-img-cp { width: 100%; height: 260px; object-fit: cover; }
        .testimonial-content-cp { padding: 30px; }
        .testimonial-content-cp h4 { color: #f97316; font-size: 1.2rem; margin-bottom: 12px; font-weight: 700; }
        .testimonial-content-cp p { font-style: italic; color: #1e293b; line-height: 1.7; }

        /* --- Pricing --- */
        .pricing-grid-cp { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; align-items: center; }
        .pricing-card-cp { background: #ffffff; padding: 50px 40px; border-radius: 24px; border: 1px solid #e2e8f0; text-align: center; transition: 0.3s; position: relative; }
        .popular-cp { border: 2.5px solid #f97316; transform: scale(1.05); box-shadow: 0 20px 40px rgba(0,0,0,0.1); z-index: 2; }
        .badge-cp { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); background: #f97316; color: white; padding: 6px 20px; border-radius: 50px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
        .price-tag-cp { font-size: 3.5rem; font-weight: 800; color: #020617; margin-bottom: 10px; }
        .price-tag-cp span { font-size: 1rem; color: #64748b; font-weight: 400; }
        .pricing-features-cp { list-style: none; margin: 30px 0; text-align: left; padding: 0; }
        .pricing-features-cp li { margin-bottom: 15px; color: #1e293b; font-size: 0.95rem; display: flex; align-items: center; gap: 10px; }
        .pricing-features-cp li i { color: #22c55e; }
        .disabled-cp { color: #cbd5e1 !important; text-decoration: line-through; }
        .disabled-cp i { color: #cbd5e1 !important; }

        /* --- Snackbar Styles --- */
        .snackbar-cp {
          position: fixed; bottom: -100px; left: 50%; transform: translateX(-50%);
          background: #020617; color: white; padding: 16px 32px;
          border-radius: 50px; font-weight: 600; display: flex; align-items: center;
          gap: 12px; transition: 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);
          z-index: 3000; box-shadow: 0 10px 25px rgba(0,0,0,0.3); border: 1px solid #f97316;
        }
        .snackbar-cp.show { bottom: 40px; }
        .snackbar-cp i { color: #22c55e; font-size: 20px; }

        /* --- Auth CTA --- */
        .auth-cta-cp { background: #020617; padding: 120px 8%; color: white; }
        .auth-card-cp { max-width: 1100px; margin: 0 auto; background: #0f172a; padding: 80px 50px; border-radius: 30px; border: 1px solid #1e293b; text-align: center; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); }
        .auth-card-cp h2 { font-size: 2.8rem; margin-bottom: 25px; font-weight: 800; }
        .auth-card-cp p { color: #94a3b8; margin-bottom: 45px; font-size: 1.2rem; }
        .auth-flex-cp { display: flex; justify-content: center; gap: 25px; }

        /* --- Footer --- */
        .footer-cp { background: #000000; color: #94a3b8; padding: 100px 8% 40px; }
        .footer-main-cp { display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 60px; margin-bottom: 60px; text-align: left; }
        .footer-logo-cp { color: white; font-size: 28px; font-weight: 800; margin-bottom: 25px; }
        .footer-logo-cp span { color: #f97316; }
        .footer-links-cp h4 { color: white; margin-bottom: 30px; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; }
        .footer-links-cp ul { list-style: none; padding: 0; }
        .footer-links-cp li { margin-bottom: 15px; }
        .footer-links-cp a { color: #94a3b8; text-decoration: none; transition: 0.3s; font-size: 15px; }
        .footer-links-cp a:hover { color: #f97316; padding-left: 5px; }
        .footer-bottom-cp { text-align: center; border-top: 1px solid #1e293b; padding-top: 30px; }

        /* --- Responsive --- */
        @media (max-width: 1024px) { 
          .trans-layout-cp, .footer-main-cp { grid-template-columns: 1fr; } 
          .hero-content-cp h1 { font-size: 3rem; }
          .popular-cp { transform: scale(1); margin: 20px 0; }
          .nav-links-cp { display: none; }
        }
        @media (max-width: 600px) { 
          .auth-flex-cp { flex-direction: column; } 
          .services-grid-cp { grid-template-columns: 1fr; }
          .hero-btns-cp { flex-direction: column; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Landing;