// src/components/common/UserDrawer.jsx
import React, { useContext, useState } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

const UserDrawer = ({ open, onClose, onLogout, role }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [subview, setSubview] = useState(null); // null | 'faq' | 'help'

  if (!open) return null;

  const getProfileDetails = () => {
    switch (role) {
      case 'super':
        return { name: 'Super Admin', email: 'super@convegenius.ai', avatar: '👑' };
      case 'cg':
        return { name: 'CG Admin Primary', email: 'admin@convegenius.ai', avatar: '🛡️' };
      case 'school':
        return { name: 'Sunrise Principal', email: 'principal@sunriseschool.edu', avatar: '🏫' };
      case 'teacher':
        return { name: 'Priya Sharma (Teacher)', email: 'priya.sharma@sunriseschool.edu', avatar: '👩‍🏫' };
      case 'parent':
        return { name: 'Parent Account', email: 'parent@student.edu', avatar: '👪' };
      default:
        return { name: 'Guest User', email: 'guest@convegenius.ai', avatar: '👤' };
    }
  };

  const profile = getProfileDetails();

  const handleClose = () => {
    setSubview(null);
    onClose();
  };

  return (
    <div className="userDrawerOverlay" onClick={handleClose}>
      <div className="userDrawer" onClick={e => e.stopPropagation()}>
        <div className="drawerHeader">
          <h3>User Menu</h3>
          <button className="closeBtn" onClick={handleClose} aria-label="Close drawer">✕</button>
        </div>

        <div className="drawerProfile">
          <div className="drawerProfileAvatar">{profile.avatar}</div>
          <div className="drawerProfileInfo">
            <div className="drawerProfileName">{profile.name}</div>
            <div className="drawerProfileEmail">{profile.email}</div>
          </div>
        </div>

        <div className="drawerBody">
          {/* Main Menu Panel */}
          <ul className="drawerList">
            <li>
              <button className="drawerBtn" onClick={toggleTheme}>
                <span style={{ fontSize: '16px' }}>{theme === 'light' ? '🌙' : '☀️'}</span>
                {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              </button>
            </li>
            <li>
              <button className="drawerBtn" onClick={() => setSubview('faq')}>
                <span style={{ fontSize: '16px' }}>❓</span>
                Frequently Asked Questions
              </button>
            </li>
            <li>
              <button className="drawerBtn" onClick={() => setSubview('help')}>
                <span style={{ fontSize: '16px' }}>ℹ️</span>
                Help &amp; Support
              </button>
            </li>
          </ul>

          <button className="drawerBtn signOutBtn" onClick={onLogout}>
            <span style={{ fontSize: '16px' }}>🚪</span>
            Sign Out
          </button>

          {/* Inline FAQ Subview */}
          {subview === 'faq' && (
            <div className="drawerSubview">
              <div className="subviewHeader">
                <button className="subviewBackBtn" onClick={() => setSubview(null)}>← Back</button>
                <span className="subviewTitle">FAQ</span>
              </div>
              <div className="subviewContent">
                <div className="faqItem">
                  <div className="faqQuestion">What is SCAI Space?</div>
                  <div className="faqAnswer">
                    SCAI Space is a Skills Lab Platform powered by SwiftAI Academy focusing on thinking, reasoning, and learner agency in the classroom.
                  </div>
                </div>
                <div className="faqItem">
                  <div className="faqQuestion">How do I run a session?</div>
                  <div className="faqAnswer">
                    As a teacher, go to the Teacher Session Portal, complete the checklist, and click "Start Session". Progress updates live!
                  </div>
                </div>
                <div className="faqItem">
                  <div className="faqQuestion">How is the average score calculated?</div>
                  <div className="faqAnswer">
                    The average score is calculated as the average progress or completion percentage of the classroom based on active student sessions.
                  </div>
                </div>
                <div className="faqItem">
                  <div className="faqQuestion">How are skills defined?</div>
                  <div className="faqAnswer">
                    We evaluate 8 main skills (Thinking, Reasoning, Logical Thinking, etc.) categorized as Not Attained (&lt;50%), Partially Attained (50-79%), or Fully Attained (&ge;80%).
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Inline Help Subview */}
          {subview === 'help' && (
            <div className="drawerSubview">
              <div className="subviewHeader">
                <button className="subviewBackBtn" onClick={() => setSubview(null)}>← Back</button>
                <span className="subviewTitle">Help &amp; Support</span>
              </div>
              <div className="subviewContent">
                <div style={{ fontSize: '13px', color: 'var(--tx)', marginBottom: '16px', lineHeight: '1.4' }}>
                  If you are experiencing any technical issues or need help facilitating a lab session, please reach out to our team:
                </div>
                <div className="helpContact">
                  <div className="helpContactTitle">Support Email</div>
                  <div className="helpContactVal">support@convegenius.ai</div>
                </div>
                <div className="helpContact">
                  <div className="helpContactTitle">Helpline (Toll-Free)</div>
                  <div className="helpContactVal">+91 1800 572 4321</div>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--t2)', marginTop: '8px' }}>
                  Hours: Mon - Sat (9:00 AM to 6:00 PM)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDrawer;
