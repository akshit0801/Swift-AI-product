import React, { useState } from 'react';
import './App.css';
import { BirdSvgBlue } from './components/SVGIcons';
import { Toast } from './components/Toast';
import { DATA, initialStudents, initialSeatMap } from './data/mockData';
import { ThemeProvider } from './context/ThemeContext';
import UserDrawer from './components/common/UserDrawer';
import { CGAdminView } from './components/cg/CGAdminView';
import { SchoolAdminView } from './components/school/SchoolAdminView';
import { TeacherView } from './components/teacher/TeacherView';
import { ParentView } from './components/parent/ParentView';
import { SuperAdminView } from './components/super/SuperAdminView';

function App() {
  const [role, setRole] = useState(null); // 'super' | 'cg' | 'school' | 'teacher' | 'parent' | null
  const [selectedRoleCard, setSelectedRoleCard] = useState(null); // 'super' | 'cg' | 'school' | 'teacher' | 'parent' | null
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Login input values
  const [emailVal, setEmailVal] = useState('');
  const [mobileVal, setMobileVal] = useState('9876543210');

  // Shared state for platform data
  const [schools, setSchools] = useState(DATA.schools);
  const [teachers, setTeachers] = useState(DATA.teachers);
  const [students, setStudents] = useState(initialStudents);
  const [seatMap, setSeatMap] = useState(initialSeatMap);
  const [session, setSession] = useState('idle'); // 'idle' | 'active'

  // Admins state managed by Super Admin
  const [admins, setAdmins] = useState([
    { id: 1, name: 'CG Admin Primary', email: 'admin@convegenius.ai', role: 'cg', schoolManagement: true, teacherManagement: true },
    { id: 2, name: 'Sunrise Principal', email: 'principal@sunriseschool.edu', role: 'school', schoolManagement: true, teacherManagement: true }
  ]);

  // Active logged-in admin permissions
  const [activePermissions, setActivePermissions] = useState({ schoolManagement: true, teacherManagement: true });

  // Toast state
  const [toast, setToast] = useState({ message: '', type: 'g' });

  const showToast = (message, type = 'g') => {
    setToast({ message, type });
  };

  const handleRoleSelect = (roleKey) => {
    setSelectedRoleCard(roleKey);
    if (roleKey === 'super') {
      setEmailVal('super@convegenius.ai');
    } else if (roleKey === 'cg') {
      setEmailVal('admin@convegenius.ai');
    } else if (roleKey === 'school') {
      setEmailVal('principal@sunriseschool.edu');
    } else if (roleKey === 'teacher') {
      setMobileVal('9876543210');
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!selectedRoleCard) return;
    if (selectedRoleCard === 'super') {
      if (emailVal !== 'super@convegenius.ai') {
        showToast('Invalid super admin credentials', 'r');
        return;
      }
      setRole('super');
      showToast('Welcome back, Super Admin!', 'g');
    } else if (selectedRoleCard === 'cg' || selectedRoleCard === 'school') {
      const matchAdmin = admins.find(a => a.email.toLowerCase() === emailVal.toLowerCase() && a.role === selectedRoleCard);
      if (!matchAdmin) {
        showToast('Admin user account not found.', 'r');
        return;
      }
      setActivePermissions({
        schoolManagement: matchAdmin.schoolManagement,
        teacherManagement: matchAdmin.teacherManagement
      });
      setRole(selectedRoleCard);
      showToast(`Logged in as ${matchAdmin.name}!`, 'g');
    } else {
      setRole(selectedRoleCard);
      showToast('Logged in successfully!', 'g');
    }
  };

  const handleLogout = () => {
    setRole(null);
    setSelectedRoleCard(null);
    showToast('Signed out successfully.', 'g');
    setDrawerOpen(false);
  };

  const renderPortalSelection = () => (
    <div className="lw">
      <div className="lcard fade" style={{ maxWidth: '640px' }}>
        <div className="brd" style={{ marginBottom: '8px', justifyContent: 'center' }}>
          <BirdSvgBlue />
          <div style={{ marginLeft: '4px', textAlign: 'left' }}>
            <div className="brd-txt"><strong>SCAI</strong> <span>Space</span></div>
            <div className="brd-pow">Powered by SwiftAI Academy</div>
          </div>
        </div>
        <div className="tagline" style={{ textAlign: 'center', borderLeft: 'none', paddingLeft: 0 }}>Skills in the foreground · Domains in the background · The learner at the centre.</div>
        <div style={{ fontSize: '18px', fontWeight: 800, marginBottom: '4px', textAlign: 'center' }}>SCAI Space Entry Portal</div>
        <div style={{ fontSize: '13px', color: 'var(--t2)', marginBottom: '24px', textAlign: 'center' }}>Select your portal below to sign in</div>
        <div className="rg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1px))' }}>
          <div className="rc" onClick={() => handleRoleSelect('super')}><span className="re">👑</span><div className="rn">Super Admin</div><div className="rd">System configuration &amp; permissions</div></div>
          <div className="rc" onClick={() => handleRoleSelect('cg')}><span className="re">🛡️</span><div className="rn">CG Admin</div><div className="rd">Platform management</div></div>
          <div className="rc" onClick={() => handleRoleSelect('school')}><span className="re">🏫</span><div className="rn">School Admin</div><div className="rd">School operations</div></div>
          <div className="rc" onClick={() => handleRoleSelect('teacher')}><span className="re">👩‍🏫</span><div className="rn">Teacher Portal</div><div className="rd">Run classroom sessions</div></div>
          <div className="rc" onClick={() => handleRoleSelect('parent')}><span className="re">👪</span><div className="rn">Parent Portal</div><div className="rd">View child's progress</div></div>
        </div>
      </div>
    </div>
  );

  const renderRoleLoginScreen = () => {
    const portalNames = {
      super: 'Super Admin Portal',
      cg: 'CG Admin Portal',
      school: 'School Operations Portal',
      teacher: 'Teacher Session Portal',
      parent: 'Parent Progress Portal'
    };
    return (
      <div className="lw">
        <div className="lcard fade" style={{ maxWidth: '440px' }}>
          <div style={{ marginBottom: '14px' }}>
            <button className="btn bs bsm" onClick={() => setSelectedRoleCard(null)}>← Back to Portals</button>
          </div>
          <div className="brd" style={{ marginBottom: '8px' }}>
            <BirdSvgBlue />
            <div style={{ marginLeft: '4px' }}>
              <div className="brd-txt"><strong>SCAI</strong> <span>Space</span></div>
              <div className="brd-pow">{portalNames[selectedRoleCard]}</div>
            </div>
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, marginTop: '20px', marginBottom: '4px' }}>Sign In</div>
          <div style={{ fontSize: '13px', color: 'var(--t2)', marginBottom: '20px' }}>Please enter your credentials below</div>
          <form onSubmit={handleLoginSubmit}>
            {selectedRoleCard === 'teacher' ? (
              <div className="fc">
                <div>
                  <label className="lbl">Mobile Number</label>
                  <input className="inp" placeholder="Enter registered mobile" value={mobileVal} onChange={e => setMobileVal(e.target.value)} />
                </div>
                <button className="btn bp bfu blg" type="submit">Send OTP →</button>
              </div>
            ) : selectedRoleCard === 'parent' ? (
              <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg)', borderRadius: 'var(--rad)' }}>
                <div style={{ fontSize: '40px', marginBottom: '8px' }}>📱</div>
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>Scan QR Code</div>
                <div style={{ fontSize: '12px', color: 'var(--t2)', marginBottom: '14px' }}>Or click below to view demo report card</div>
                <button className="btn bp bfu" type="submit">View Report Card →</button>
              </div>
            ) : (
              <div className="fc">
                <div>
                  <label className="lbl">{selectedRoleCard === 'super' ? 'Super Admin Email' : selectedRoleCard === 'cg' ? 'Admin Email' : 'School Email'}</label>
                  <input className="inp" placeholder="Email" value={emailVal} onChange={e => setEmailVal(e.target.value)} />
                </div>
                <div>
                  <label className="lbl">Password</label>
                  <input className="inp" type="password" defaultValue="••••••••" />
                </div>
                <button className="btn bp bfu blg" type="submit">Sign In →</button>
              </div>
            )}
          </form>
        </div>
      </div>
    );
  };

  return (
    <ThemeProvider>
      <>
        {!role && !selectedRoleCard && renderPortalSelection()}
        {!role && selectedRoleCard && renderRoleLoginScreen()}
        {role === 'super' && (
          <SuperAdminView admins={admins} setAdmins={setAdmins} schools={schools} setSchools={setSchools} teachers={teachers} setTeachers={setTeachers} students={students} setStudents={setStudents} onLogout={handleLogout} showToast={showToast} openDrawer={() => setDrawerOpen(true)} />
        )}
        {role === 'cg' && (
          <CGAdminView data={DATA} onLogout={handleLogout} showToast={showToast} permissions={{ schoolManagement: admins.find(a => a.role === 'cg')?.schoolManagement !== false, teacherManagement: admins.find(a => a.role === 'cg')?.teacherManagement !== false }} schools={schools} setSchools={setSchools} teachers={teachers} setTeachers={setTeachers} students={students} setStudents={setStudents} openDrawer={() => setDrawerOpen(true)} />
        )}
        {role === 'school' && (
          <SchoolAdminView data={DATA} onLogout={handleLogout} showToast={showToast} permissions={{ schoolManagement: schools.find(s => s.name === 'Sunrise Public School')?.schoolManagement !== false, teacherManagement: schools.find(s => s.name === 'Sunrise Public School')?.teacherManagement !== false }} schools={schools} setSchools={setSchools} teachers={teachers} setTeachers={setTeachers} students={students} setStudents={setStudents} openDrawer={() => setDrawerOpen(true)} />
        )}
        {role === 'teacher' && (
          <TeacherView students={students} setStudents={setStudents} seatMap={seatMap} setSeatMap={setSeatMap} session={session} setSession={setSession} data={DATA} onLogout={handleLogout} showToast={showToast} />
        )}
        {role === 'parent' && (<ParentView students={students} onLogout={handleLogout} showToast={showToast} />)}
        <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'g' })} />
        {role && (role === 'teacher' || role === 'parent') && (
          <div className="avatarBtn" onClick={() => setDrawerOpen(true)} title="User menu"><span role="img" aria-label="user">👤</span></div>
        )}
        <UserDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onLogout={handleLogout} role={role} />
      </>
    </ThemeProvider>
  );
}

export default App;
