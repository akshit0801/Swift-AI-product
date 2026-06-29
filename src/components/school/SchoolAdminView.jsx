import React, { useState, useContext } from 'react';
import { BirdSvgWhite as WhiteBird } from '../SVGIcons';
import { bclass } from '../utils';
import { Bar } from 'react-chartjs-2';
import { Modal } from '../Modal';
import { ThemeContext } from '../../context/ThemeContext';

export const SchoolAdminView = ({
  data,
  onLogout,
  showToast,
  permissions = { schoolManagement: true, teacherManagement: true },
  schools,
  setSchools,
  teachers,
  setTeachers,
  students,
  setStudents,
  openDrawer
}) => {
  const { theme } = useContext(ThemeContext);
  const [skillsGradeFilter, setSkillsGradeFilter] = useState('All'); // 'All' | 'VI' | 'VII' | 'VIII'
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [tickets, setTickets] = useState(data.tickets);
  const [geoFilter, setGeoFilter] = useState('All Regions');
  const [schedules, setSchedules] = useState(data.schedules);

  // Registry active tab: 0 = Teachers, 1 = Students
  const [activeTab, setActiveTab] = useState(0);

  // Modals state
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isRaiseTicketOpen, setIsRaiseTicketOpen] = useState(false);
  const [isDayDetailOpen, setIsDayDetailOpen] = useState(false);
  const [selectedDayDetail, setSelectedDayDetail] = useState(null);
  const [isEditSessionOpen, setIsEditSessionOpen] = useState(false);
  const [editSessionInfo, setEditSessionInfo] = useState(null);

  // Registry Modals state
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [editTeacherItem, setEditTeacherItem] = useState(null);
  const [editStudentItem, setEditStudentItem] = useState(null);

  // Form states
  const [newTicket, setNewTicket] = useState({ component: data.inventory[0]?.name || '', type: 'Replacement', qty: 1, urgency: 'High', desc: '' });
  const [newSched, setNewSched] = useState({ mission: data.missions[0]?.name || '', grade: 'VII-A', half: 'a', date: '2026-07-01', time: '09:00' });
  const [editSched, setEditSched] = useState({ mission: '', date: '', time: '', half: 'Half A' });
  const [newTeacher, setNewTeacher] = useState({ name: '', subject: 'Science', mobile: '98765•••10', grade: 'VII', training: 'Completed' });
  const [newStudent, setNewStudent] = useState({ name: '', grade: 'VII-A', progress: 0 });

  // Navigation Items
  const navItems = [
    { id: 'dashboard', ic: '📊', lb: 'Dashboard' },
    { id: 'schedule', ic: '🗓️', lb: 'Lab Schedule' },
    { id: 'tickets', ic: '🎫', lb: 'Inventory Tickets' },
    { id: 'skills', ic: '📈', lb: 'School Performance' },
    { id: 'registry', ic: '🏫', lb: 'Registry management' }
  ];

  const pageTitles = {
    dashboard: 'Dashboard',
    schedule: 'Lab Schedule',
    tickets: 'Inventory Tickets',
    skills: 'School Performance',
    registry: 'Registry management'
  };

  // --- Actions ---
  const handleRaiseTicket = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Super Admin permission required for School Management.', 'r');
      return;
    }
    if (!newTicket.desc) {
      showToast('Please enter a description of the issue', 'r');
      return;
    }
    const tkt = {
      id: `TKT-00${tickets.length + 1}`,
      school: 'Sunrise Public School',
      component: newTicket.component,
      qty: parseInt(newTicket.qty) || 1,
      type: newTicket.type,
      urgency: newTicket.urgency,
      status: 'Open',
      desc: newTicket.desc,
      date: new Date().toISOString().split('T')[0]
    };
    setTickets(prev => [tkt, ...prev]);
    setIsRaiseTicketOpen(false);
    setNewTicket({ component: data.inventory[0]?.name || '', type: 'Replacement', qty: 1, urgency: 'High', desc: '' });
    showToast('Ticket raised! CG Admin notified.', 'g');
  };

  const handleScheduleMission = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Teacher/Session Management.', 'r');
      return;
    }
    const isHandsOn = newSched.mission.toLowerCase().includes('hands-on') || newSched.mission.toLowerCase().includes('robot') || newSched.mission.toLowerCase().includes('circuit') || newSched.mission.toLowerCase().includes('voice');
    
    const sched = {
      school: 'Sunrise Public School',
      grade: newSched.grade,
      half: newSched.half === 'a' ? 'Half A' : 'Half B',
      mission: newSched.mission,
      date: newSched.date,
      time: newSched.time,
      type: isHandsOn ? 'hands-on' : 'digital',
      status: 'Scheduled',
      color: isHandsOn ? 'g' : 'cy'
    };
    setSchedules(prev => [...prev, sched]);
    setIsScheduleOpen(false);
    showToast('Session scheduled!', 'g');
  };

  const handleOpenEditSession = (s) => {
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Teacher/Session Management.', 'r');
      return;
    }
    setEditSessionInfo(s);
    setEditSched({
      mission: s.mission,
      date: s.date,
      time: s.time,
      half: s.half
    });
    setIsEditSessionOpen(true);
  };

  const handleSaveEditSession = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required.', 'r');
      return;
    }
    setSchedules(prev => prev.map(s => {
      if (s.school === 'Sunrise Public School' && s.half === editSessionInfo.half && s.date === editSessionInfo.date) {
        const isHandsOn = editSched.mission.toLowerCase().includes('hands-on') || editSched.mission.toLowerCase().includes('robot') || editSched.mission.toLowerCase().includes('circuit') || editSched.mission.toLowerCase().includes('voice');
        return {
          ...s,
          mission: editSched.mission,
          date: editSched.date,
          time: editSched.time,
          half: editSched.half,
          type: isHandsOn ? 'hands-on' : 'digital',
          color: isHandsOn ? 'g' : 'cy'
        };
      }
      return s;
    }));
    setIsEditSessionOpen(false);
    showToast('Session updated!', 'g');
  };

  const handleCancelSession = (sessionToCancel) => {
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Session Management.', 'r');
      return;
    }
    setSchedules(prev => prev.filter(s => !(s.school === sessionToCancel.school && s.half === sessionToCancel.half && s.date === sessionToCancel.date)));
    showToast('Session cancelled.', 'g');
  };

  // --- User Registry Handlers ---
  const handleAddTeacher = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Teacher Management.', 'r');
      return;
    }
    if (!newTeacher.name) {
      showToast('Please enter teacher name', 'r');
      return;
    }
    const teacher = {
      id: teachers.length + 1,
      name: newTeacher.name,
      school: 'Sunrise Public School',
      subject: newTeacher.subject,
      mobile: newTeacher.mobile,
      training: newTeacher.training,
      grade: newTeacher.grade
    };
    setTeachers(prev => [...prev, teacher]);
    setIsAddTeacherOpen(false);
    setNewTeacher({ name: '', subject: 'Science', mobile: '98765•••10', grade: 'VII', training: 'Completed' });
    showToast('Teacher registered successfully!', 'g');
  };

  const handleEditTeacher = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Permission required.', 'r');
      return;
    }
    if (!editTeacherItem.name) {
      showToast('Please enter teacher name', 'r');
      return;
    }
    setTeachers(prev => prev.map(t => t.id === editTeacherItem.id ? editTeacherItem : t));
    setEditTeacherItem(null);
    showToast('Teacher updated successfully!', 'g');
  };

  const handleDeleteTeacher = (id) => {
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Teacher Management.', 'r');
      return;
    }
    setTeachers(prev => prev.filter(t => t.id !== id));
    showToast('Teacher deleted.', 'g');
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Super Admin permission required for School Management.', 'r');
      return;
    }
    if (!newStudent.name) {
      showToast('Please enter student name', 'r');
      return;
    }
    const student = {
      id: students.length + 1,
      name: newStudent.name,
      initials: newStudent.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      color: '#1B3FA0',
      grade: newStudent.grade,
      school: 'Sunrise Public School',
      progress: parseInt(newStudent.progress) || 0,
      skills: { coding: 70, robotics: 70, aiml: 70, problem: 70, teamwork: 70 },
      sessions: []
    };
    setStudents(prev => [...prev, student]);
    setIsAddStudentOpen(false);
    setNewStudent({ name: '', grade: 'VII-A', progress: 0 });
    showToast('Student added successfully!', 'g');
  };

  const handleEditStudent = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Permission required.', 'r');
      return;
    }
    if (!editStudentItem.name || !editStudentItem.grade) {
      showToast('Please fill all fields', 'r');
      return;
    }
    setStudents(prev => prev.map(s => s.id === editStudentItem.id ? editStudentItem : s));
    setEditStudentItem(null);
    showToast('Student updated successfully!', 'g');
  };

  const handleDeleteStudent = (id) => {
    if (!permissions.schoolManagement) {
      showToast('Restricted: Super Admin permission required for School Management.', 'r');
      return;
    }
    setStudents(prev => prev.filter(s => s.id !== id));
    showToast('Student deleted.', 'g');
  };

  const renderRegistry = () => {
    const tabs = ['Teachers', 'Students'];
    const myTeachers = teachers.filter(t => t.school === 'Sunrise Public School');
    const myStudents = students.filter(s => s.school === 'Sunrise Public School');

    return (
      <div className="fade">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {tabs.map((t, i) => (
              <div key={t} className={`tab ${activeTab === i ? 'on' : ''}`} onClick={() => setActiveTab(i)}>{t}</div>
            ))}
          </div>
          <div>
            {activeTab === 0 ? (
              <button className="btn bp bsm" onClick={() => setIsAddTeacherOpen(true)}>+ Add Teacher</button>
            ) : (
              <button className="btn bp bsm" onClick={() => setIsAddStudentOpen(true)}>+ Add Student</button>
            )}
          </div>
        </div>

        {activeTab === 0 ? (
          <div className="card">
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Grade</th>
                    <th>Mobile</th>
                    <th>Training</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myTeachers.map(t => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="av asm" style={{ background: 'linear-gradient(135deg, #1B3FA0, #7C3AED)' }}>
                            {t.name.split(' ').map(w => w[0]).join('')}
                          </div>
                          <span style={{ fontWeight: 600 }}>{t.name}</span>
                        </div>
                      </td>
                      <td>{t.subject}</td>
                      <td>{t.grade}</td>
                      <td style={{ fontSize: '12px', fontFamily: 'monospace' }}>{t.mobile}</td>
                      <td><span className={`badge ${bclass(t.training)}`}>{t.training}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button className="btn bs bsm" onClick={() => setEditTeacherItem(t)}>Edit</button>
                          <button className="btn br2 bsm" onClick={() => handleDeleteTeacher(t.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {myTeachers.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '16px', color: 'var(--t2)' }}>
                        No teachers found in Sunrise Public School.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="card">
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Grade</th>
                    <th>Progress</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myStudents.map(s => (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="av asm" style={{ background: s.color }}>{s.initials}</div>
                          <strong style={{ fontSize: '13px' }}>{s.name}</strong>
                        </div>
                      </td>
                      <td>{s.grade}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="pb" style={{ width: '80px', height: '6px' }}>
                            <div className="pf g" style={{ width: `${s.progress}%` }}></div>
                          </div>
                          <span>{s.progress}%</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button className="btn bs bsm" onClick={() => setEditStudentItem(s)}>Edit</button>
                          <button className="btn br2 bsm" onClick={() => handleDeleteStudent(s.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {myStudents.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '16px', color: 'var(--t2)' }}>
                        No students found in Sunrise Public School.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  // --- Sub-page Renders ---
  const renderDashboard = () => {
    const sunriseSchedules = schedules.filter(s => s.school === 'Sunrise Public School' && s.date === '2026-06-26');
    
    const sortedSchools = [...data.schools].sort((a, b) => b.score - a.score);
    const globalRank = sortedSchools.findIndex(s => s.name === 'Sunrise Public School') + 1;

    const filteredSchools = geoFilter === 'All Regions'
      ? sortedSchools
      : sortedSchools.filter(s => s.state === geoFilter || s.city === geoFilter);

    const regionalRank = filteredSchools.findIndex(s => s.name === 'Sunrise Public School') + 1;
    const rankToShow = regionalRank > 0 ? regionalRank : null;

    return (
      <div className="fade">
        <div className="alert alg">
          📅 Today: <strong>Mission 3: Robot Builder</strong> — VII-A at 09:00 (Half A) is <strong>Live now</strong>. <span className="ld"></span>
        </div>

        <div className="sg">
          <div className="sc gr"><div className="si2 gr">👩‍🎓</div><div className="sv">187</div><div className="sl">Total Students</div></div>
          <div className="sc bl"><div className="si2 bl">👩‍🏫</div><div className="sv">8</div><div className="sl">Teachers</div></div>
          <div className="sc am"><div className="si2 am">🚀</div><div className="sv">12</div><div className="sl">Missions Done</div></div>
          <div className="sc pu"><div className="si2 pu">🏆</div><div className="sv">84%</div><div className="sl">Avg Skills Score</div></div>
        </div>

        <div className="g2" style={{ marginBottom: '18px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="ch"><div className="ct">Today's Sessions</div><span className="ld"></span></div>
            <div style={{ flex: 1 }}>
              {sunriseSchedules.map((s, idx) => (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 0', borderBottom: '1px solid var(--br)' }} key={idx}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <span style={{ fontWeight: 700, fontSize: '13px' }}>{s.mission}</span>
                      <span className={s.half === 'Half A' ? 'half-a' : 'half-b'}>{s.half}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '2px' }}>
                      ⏰ {s.time} · Grade {s.grade} · {s.type === 'digital' ? '💻 Digital' : '🔧 Hands-on'}
                    </div>
                  </div>
                  <span className={`badge ${bclass(s.status)}`}>{s.status}</span>
                </div>
              ))}
              {sunriseSchedules.length === 0 && (
                <div style={{ padding: '16px 0', textAlign: 'center', color: 'var(--t2)' }}>No sessions scheduled for today</div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="ch">
              <div className="ct">🏆 School Leaderboard</div>
              <select className="fsel fsel-sm" style={{ padding: '2px 8px', fontSize: '11px', width: 'auto' }} value={geoFilter} onChange={e => setGeoFilter(e.target.value)}>
                <option>All Regions</option>
                <option value="Delhi">Delhi</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Telangana">Telangana</option>
              </select>
            </div>

            {/* School Rank Badge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '14px', background: 'linear-gradient(135deg, rgba(27,63,160,0.06), rgba(6,182,212,0.06))', borderRadius: 'var(--rad)', border: '1px solid var(--br)', marginBottom: '14px', textAlign: 'center' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--t2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {geoFilter === 'All Regions' ? 'Global Rank' : `Rank in ${geoFilter}`}
              </div>
              <div style={{ fontSize: '38px', fontWeight: 900, color: 'var(--p)', lineHeight: '1.1' }}>
                #{rankToShow !== null ? rankToShow : 'N/A'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '2px' }}>
                {rankToShow !== null 
                  ? `Out of ${filteredSchools.length} school${filteredSchools.length > 1 ? 's' : ''}` 
                  : `Sunrise Public School is in Maharashtra (Overall: #${globalRank})`}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '250px', overflowY: 'auto' }}>
              {filteredSchools.map((s, idx) => {
                const globalIndex = sortedSchools.findIndex(sch => sch.id === s.id);
                const isOurs = s.name === 'Sunrise Public School';

                return (
                  <div 
                    className="lbi" 
                    key={s.id} 
                    style={{
                      padding: '8px 12px',
                      marginBottom: '0',
                      ...(isOurs ? { border: '2px solid var(--p)', background: 'rgba(27,63,160,0.03)' } : {})
                    }}
                  >
                    <div className={`lbr ${globalIndex === 0 ? 'r1' : globalIndex === 1 ? 'r2' : globalIndex === 2 ? 'r3' : 'rn'}`} style={{ width: '22px', height: '22px', fontSize: '11px' }}>
                      {idx + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '12px' }}>
                        {s.name.split(' ').slice(0, 2).join(' ')}
                        {isOurs && <span style={{ fontSize: '9px', color: 'var(--p)', background: 'var(--pl)', padding: '1px 4px', borderRadius: '3px', marginLeft: '4px' }}>Ours</span>}
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--t2)' }}>{s.city} · {s.missions} missions</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 800, color: globalIndex === 0 ? 'var(--am)' : 'var(--p)', fontSize: '13px' }}>{s.score}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSchedule = () => {
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    
    // Group schedules of Sunrise Public School by day of the month (June 2026)
    const evMap = {};
    schedules.filter(s => s.school === 'Sunrise Public School').forEach(s => {
      const d = parseInt(s.date.split('-')[2]);
      if (!evMap[d]) evMap[d] = [];
      evMap[d].push(s);
    });

    const fd = 1; // June 2026 offset
    const prefixCells = Array.from({ length: fd }, (_, i) => 30 - fd + 1 + i);
    const mainDays = Array.from({ length: 30 }, (_, i) => i + 1);
    const suffixCells = Array.from({ length: 7 }, (_, i) => i + 1);

    const openDayDetail = (d) => {
      const dateStr = `2026-06-${String(d).padStart(2, '0')}`;
      const daySessions = schedules.filter(s => s.school === 'Sunrise Public School' && s.date === dateStr);
      if (daySessions.length === 0) {
        showToast('No sessions scheduled for this day');
        return;
      }
      setSelectedDayDetail({ day: d, sessions: daySessions });
      setIsDayDetailOpen(true);
    };

    // Group all schedules by date for listing
    const groupedByDate = {};
    schedules.filter(s => s.school === 'Sunrise Public School').forEach(s => {
      if (!groupedByDate[s.date]) groupedByDate[s.date] = [];
      groupedByDate[s.date].push(s);
    });

    return (
      <div className="g21 fade">
        <div className="card">
          <div className="ch">
            <div className="ct">June 2026 — Scheduled Sessions</div>
            <div style={{ display: 'flex', gap: '7px' }}>
              <button className="btn bs bsm">← May</button>
              <button className="btn bs bsm">July →</button>
            </div>
          </div>
          <div className="cal">
            {days.map(d => <div className="calh" key={d}>{d}</div>)}
            {prefixCells.map(d => (
              <div className="cald oth" key={`pre-${d}`}><div className="caldn">{d}</div></div>
            ))}
            {mainDays.map(d => {
              const dayEvs = evMap[d] || [];
              return (
                <div
                  className={`cald ${d === 26 ? 'today' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => openDayDetail(d)}
                  key={`day-${d}`}
                >
                  <div className="caldn">{d}</div>
                  {dayEvs.map((e, idx) => (
                    <div className={`cev ${e.color}`} title={e.half} key={idx}>
                      {e.half === 'Half A' ? 'A' : 'B'}: {e.mission.split(':')[0]}
                    </div>
                  ))}
                </div>
              );
            })}
            {suffixCells.map(d => (
              <div className="cald oth" key={`suf-${d}`}><div className="caldn">{d}</div></div>
            ))}
          </div>
          <div style={{ marginTop: '12px', display: 'flex', gap: '10px', fontSize: '11px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '12px', height: '8px', background: 'var(--p)', borderRadius: '3px' }}></div>Half A session
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '12px', height: '8px', background: 'var(--g)', borderRadius: '3px' }}></div>Hands-on
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '12px', height: '8px', background: 'var(--cy)', borderRadius: '3px' }}></div>Digital
            </div>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '12px' }}>Scheduled Sessions</div>
          {Object.keys(groupedByDate).sort().map(date => (
            <div style={{ marginBottom: '14px' }} key={date}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--t2)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '6px' }}>
                {date} {date === '2026-06-26' ? '· TODAY' : ''}
              </div>
              {groupedByDate[date].map((s, sidx) => (
                <div className="card" style={{ padding: '12px', marginBottom: '7px', borderLeft: `3px solid ${s.half === 'Half A' ? '#1B3FA0' : '#8B5CF6'}` }} key={sidx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <span className={s.half === 'Half A' ? 'half-a' : 'half-b'}>{s.half}</span>
                      <span style={{ fontWeight: 700, fontSize: '12px' }}>{s.mission}</span>
                    </div>
                    <span className={`badge ${bclass(s.status)}`}>{s.status}</span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '5px' }}>
                    ⏰ {s.time} · 👥 {s.grade} (15 students) · {s.type === 'digital' ? '💻 Digital' : '🔧 Hands-on'}
                  </div>
                  <div style={{ marginTop: '8px', display: 'flex', gap: '6px' }}>
                    <button className="btn bs bsm" onClick={() => handleOpenEditSession(s)}>✏️ Edit</button>
                    {s.status !== 'Live' && (
                      <button className="btn br2 bsm" onClick={() => handleCancelSession(s)}>Cancel</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTickets = () => {
    const schoolTickets = tickets.filter(t => t.school === 'Sunrise Public School');
    return (
      <div className="card fade">
        <div className="ch">
          <div className="ct">My Tickets</div>
          <span className="badge bga">{schoolTickets.filter(t => t.status !== 'Resolved').length} Open</span>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Component</th>
                <th>Type</th>
                <th>Urgency</th>
                <th>Description</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {schoolTickets.map(t => (
                <tr key={t.id}>
                  <td><span style={{ fontWeight: 700, color: 'var(--p)' }}>{t.id}</span></td>
                  <td>{t.component} ×{t.qty}</td>
                  <td>{t.type}</td>
                  <td><span className={`badge ${bclass(t.urgency)}`}>{t.urgency}</span></td>
                  <td style={{ maxWidth: '200px', fontSize: '12px', color: 'var(--t2)' }}>{t.desc}</td>
                  <td><span className={`badge ${bclass(t.status)}`}>{t.status}</span></td>
                  <td style={{ fontSize: '12px' }}>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderSkills = () => {
    // Theme-aware chart colors
    const isDark = theme === 'dark';
    const gridColor = isDark ? '#334155' : '#F1F5F9';
    const textColor = isDark ? '#94A3B8' : '#64748B';
    const primaryChartColor = isDark ? '#60A5FA' : '#1B3FA0';

    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { 
          display: false 
        } 
      },
      scales: {
        x: { 
          grid: { display: false }, 
          ticks: { color: textColor, font: { size: 10 } } 
        },
        y: { 
          grid: { color: gridColor }, 
          ticks: { color: textColor, font: { size: 10 } } 
        }
      }
    };

    // Calculate Skills averages dynamically
    const getSkillsAvgForGrade = (gradePrefix) => {
      const gradeStudents = students.filter(s => s.school === 'Sunrise Public School' && s.grade.startsWith(gradePrefix));
      if (gradeStudents.length === 0) {
        // fallback mock values if no students in grade
        const mockAverages = {
          'VI': [72, 68, 70, 75, 65, 74, 69, 73],
          'VII': [82, 78, 80, 86, 77, 83, 81, 80],
          'VIII': [76, 72, 74, 79, 70, 77, 75, 76]
        };
        return mockAverages[gradePrefix] || [70, 70, 70, 70, 70, 70, 70, 70];
      }
      
      const skillsKeys = ['thinking', 'reasoning', 'logicalThinking', 'communication', 'empathy', 'understanding', 'judgment', 'selfDirection'];
      return skillsKeys.map(key => {
        const sum = gradeStudents.reduce((acc, s) => acc + (s.skills?.[key] || 0), 0);
        return Math.round(sum / gradeStudents.length);
      });
    };

    const datasetColors = isDark 
      ? { VI: '#60A5FA', VII: '#34D399', VIII: '#22D3EE' } 
      : { VI: '#1B3FA0', VII: '#10B981', VIII: '#06B6D4' };

    // Build dataset for Skills by Grade chart
    const getSkillsDatasets = () => {
      if (skillsGradeFilter === 'All') {
        return [
          { label: 'Grade VI', data: getSkillsAvgForGrade('VI'), backgroundColor: datasetColors.VI, borderRadius: 4 },
          { label: 'Grade VII', data: getSkillsAvgForGrade('VII'), backgroundColor: datasetColors.VII, borderRadius: 4 },
          { label: 'Grade VIII', data: getSkillsAvgForGrade('VIII'), backgroundColor: datasetColors.VIII, borderRadius: 4 }
        ];
      } else {
        return [
          { 
            label: `Grade ${skillsGradeFilter}`, 
            data: getSkillsAvgForGrade(skillsGradeFilter), 
            backgroundColor: datasetColors[skillsGradeFilter] || datasetColors.VI, 
            borderRadius: 4 
          }
        ];
      }
    };

    const barData1 = {
      labels: ['Thinking', 'Reasoning', 'Logical thinking', 'Communication', 'Empathy', 'Understanding', 'Judgment', 'Self-direction & Agency'],
      datasets: getSkillsDatasets()
    };

    // Calculate Mission completion rates dynamically
    const getMissionCompletion = (mission) => {
      const gradePrefix = mission.grade;
      const schoolStudents = students.filter(s => s.school === 'Sunrise Public School' && s.grade.startsWith(gradePrefix));
      
      if (schoolStudents.length === 0) {
        const mockCompletions = { 1: 95, 2: 88, 3: 82, 4: 78, 5: 90, 6: 85, 7: 72, 8: 76 };
        return mockCompletions[mission.id] || 0;
      }
      
      const completedCount = schoolStudents.filter(s => 
        s.sessions?.some(se => se.mission.startsWith(`Mission ${mission.id}:`) && se.done)
      ).length;
      
      return Math.round((completedCount / schoolStudents.length) * 100);
    };

    const filteredMissions = data.missions.filter(m => {
      if (skillsGradeFilter === 'All') return true;
      return m.grade === skillsGradeFilter;
    });

    const completionColors = [
      '#1B3FA0', '#06B6D4', '#10B981', '#8B5CF6', '#F59E0B', '#DB2777', '#F97316', '#7C3AED'
    ].map(col => isDark ? col + 'BB' : col); // slightly lighter opacity in dark mode

    const barData2 = {
      labels: filteredMissions.map(m => m.name.split(':')[0]),
      datasets: [{
        label: '% Completion',
        data: filteredMissions.map(m => getMissionCompletion(m)),
        backgroundColor: completionColors.slice(0, filteredMissions.length),
        borderRadius: 5
      }]
    };

    // Classroom dynamic calculations
    const classroomsList = [
      { c: 'VI-A', defaultN: 30, defaultM: 10, defaultS: 79, t: 'AI Literacy' },
      { c: 'VI-B', defaultN: 28, defaultM: 8, defaultS: 72, t: 'Robotics' },
      { c: 'VII-A', defaultN: 30, defaultM: 12, defaultS: 86, t: 'Problem Solving' },
      { c: 'VII-B', defaultN: 29, defaultM: 11, defaultS: 81, t: 'Data Analysis' },
      { c: 'VIII-A', defaultN: 30, defaultM: 9, defaultS: 75, t: 'Circuit Design' }
    ];

    const computedClassrooms = classroomsList
      .filter(item => {
        if (skillsGradeFilter === 'All') return true;
        return item.c.startsWith(skillsGradeFilter);
      })
      .map(item => {
        const classStudents = students.filter(s => s.school === 'Sunrise Public School' && s.grade === item.c);
        if (classStudents.length > 0) {
          const n = classStudents.length;
          const completedMissions = new Set(classStudents.flatMap(s => 
            s.sessions?.filter(se => se.done).map(se => se.mission) || []
          ));
          const m = completedMissions.size || 1;
          const s = Math.round(classStudents.reduce((sum, st) => sum + st.progress, 0) / n);
          return { c: item.c, n, m, s, t: item.t };
        }
        return { c: item.c, n: item.defaultN, m: item.defaultM, s: item.defaultS, t: item.t };
      });

    return (
      <div className="fade">
        {/* Grade Filter Tab Bar */}
        <div className="fb card" style={{ marginBottom: '18px', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '14px', background: 'var(--su)' }}>
          <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--t2)' }}>Filter by Grade:</div>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {['All', 'VI', 'VII', 'VIII'].map(g => (
              <div key={g} className={`tab ${skillsGradeFilter === g ? 'on' : ''}`} onClick={() => setSkillsGradeFilter(g)} style={{ padding: '6px 16px', fontSize: '12px' }}>
                {g === 'All' ? 'All Grades' : `Grade ${g}`}
              </div>
            ))}
          </div>
        </div>

        <div className="g2" style={{ marginBottom: '18px' }}>
          <div className="card">
            <div className="ch"><div className="ct">Skills Progress</div></div>
            <div style={{ height: '220px', position: 'relative' }}>
              <Bar
                data={barData1}
                options={{
                  ...chartOptions,
                  plugins: { 
                    legend: { 
                      display: true, 
                      position: 'top', 
                      labels: { color: textColor, font: { size: 10 } } 
                    } 
                  }
                }}
              />
            </div>
          </div>
          <div className="card">
            <div className="ch"><div className="ct">Mission Completion Rates</div></div>
            <div style={{ height: '220px', position: 'relative' }}>
              <Bar 
                data={barData2} 
                options={{
                  ...chartOptions,
                  plugins: {
                    legend: { display: false }
                  }
                }} 
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="ch"><div className="ct">Classroom Breakdown</div></div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Students</th>
                  <th>Missions Completed</th>
                  <th>Avg Score (Classroom Completion)</th>
                  <th>Top Skill</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {computedClassrooms.map((r, idx) => (
                  <tr key={idx}>
                    <td><span style={{ fontWeight: 700 }}>{r.c}</span></td>
                    <td>{r.n}</td>
                    <td>{r.m}</td>
                    <td>
                      <span style={{ color: r.s >= 80 ? 'var(--g)' : 'var(--am)', fontWeight: 700 }}>
                        {r.s}%
                      </span>
                    </td>
                    <td><span className="chip">{r.t}</span></td>
                    <td style={{ width: '90px' }}>
                      <div className="pb">
                        <div className={`pf ${r.s >= 80 ? 'g' : 'a'}`} style={{ width: `${r.s}%` }}></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="al fade">
      <div className="sb">
        <div className="sbl">
          <WhiteBird />
          <div style={{ marginLeft: '6px' }}>
            <div className="sbt">Sunrise Public</div>
            <div className="sbs">School Admin</div>
          </div>
        </div>
        <div className="sbn">
          <div className="sbs2">School Menu</div>
          {navItems.map(n => (
            <div key={n.id} className={`ni ${currentPage === n.id ? 'on' : ''}`} onClick={() => setCurrentPage(n.id)}>
              <span className="nic">{n.ic}</span>
              {n.lb}
            </div>
          ))}
        </div>
        <div className="sbf" style={{ cursor: 'pointer' }} onClick={openDrawer}>
          <div className="av amd" style={{ background: 'linear-gradient(135deg,#7C3AED,#06B6D4)' }}>SM</div>
          <div>
            <div className="sbu">School Admin</div>
            <div className="sbr">User Menu ➔</div>
          </div>
        </div>
      </div>

      <div className="mn">
        <div className="tb">
          <div>
            <div className="tbt">{pageTitles[currentPage]}</div>
            <div className="tbs">Sunrise Public School</div>
          </div>
          <div className="tba">
            {currentPage === 'schedule' && (
              <button className="btn bp bsm" onClick={() => setIsScheduleOpen(true)}>+ Schedule Session</button>
            )}
            {currentPage === 'tickets' && (
              <button className="btn bam bsm" onClick={() => setIsRaiseTicketOpen(true)}>+ Raise Ticket</button>
            )}
            {currentPage === 'registry' && activeTab === 0 && (
              <button className="btn bp bsm" onClick={() => setIsAddTeacherOpen(true)}>+ Add Teacher</button>
            )}
            {currentPage === 'registry' && activeTab === 1 && (
              <button className="btn bp bsm" onClick={() => setIsAddStudentOpen(true)}>+ Add Student</button>
            )}
          </div>
        </div>

        <div className="pg">
          {currentPage === 'dashboard' && renderDashboard()}
          {currentPage === 'schedule' && renderSchedule()}
          {currentPage === 'tickets' && renderTickets()}
          {currentPage === 'skills' && renderSkills()}
          {currentPage === 'registry' && renderRegistry()}
        </div>
      </div>

      {/* Schedule Lab Session Modal */}
      <Modal isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} title="Schedule Lab Session">
        <form onSubmit={handleScheduleMission}>
          <div className="fc">
            <div>
              <label className="lbl">Mission</label>
              <select className="fsel" style={{ width: '100%' }} value={newSched.mission} onChange={e => setNewSched({ ...newSched, mission: e.target.value })}>
                {data.missions.map(m => <option key={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="lbl">Grade / Section</label>
              <select className="fsel" style={{ width: '100%' }} value={newSched.grade} onChange={e => setNewSched({ ...newSched, grade: e.target.value })}>
                <option>VI-A</option>
                <option>VI-B</option>
                <option>VII-A</option>
                <option>VII-B</option>
                <option>VIII-A</option>
              </select>
            </div>
            <div>
              <label className="lbl">Half</label>
              <select className="fsel" style={{ width: '100%' }} value={newSched.half} onChange={e => setNewSched({ ...newSched, half: e.target.value })}>
                <option value="a">Half A (Students 1–15 · Perimeter Chromebooks)</option>
                <option value="b">Half B (Students 16–30 · Centre Tables + Swiftee)</option>
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">Date</label>
                <input className="inp" type="date" value={newSched.date} onChange={e => setNewSched({ ...newSched, date: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Start Time</label>
                <input className="inp" type="time" value={newSched.time} onChange={e => setNewSched({ ...newSched, time: e.target.value })} />
              </div>
            </div>
            <div className="alert ali" style={{ marginTop: '4px' }}>
              💡 Schedule both Half A and Half B for the same date to run a full class session (30 students)
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsScheduleOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Schedule</button>
          </div>
        </form>
      </Modal>

      {/* Raise Ticket Modal */}
      <Modal isOpen={isRaiseTicketOpen} onClose={() => setIsRaiseTicketOpen(false)} title="Raise Inventory Ticket">
        <form onSubmit={handleRaiseTicket}>
          <div className="fc">
            <div>
              <label className="lbl">Component</label>
              <select className="fsel" style={{ width: '100%' }} value={newTicket.component} onChange={e => setNewTicket({ ...newTicket, component: e.target.value })}>
                {data.inventory.map(i => <option key={i.id}>{i.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">Issue Type</label>
                <select className="fsel" style={{ width: '100%' }} value={newTicket.type} onChange={e => setNewTicket({ ...newTicket, type: e.target.value })}>
                  <option>Replacement</option>
                  <option>Repair</option>
                  <option>Resupply</option>
                </select>
              </div>
              <div>
                <label className="lbl">Quantity</label>
                <input className="inp" type="number" placeholder="1" value={newTicket.qty} onChange={e => setNewTicket({ ...newTicket, qty: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="lbl">Urgency</label>
              <select className="fsel" style={{ width: '100%' }} value={newTicket.urgency} onChange={e => setNewTicket({ ...newTicket, urgency: e.target.value })}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div>
              <label className="lbl">Description</label>
              <textarea className="inp" rows="3" placeholder="Describe the issue..." value={newTicket.desc} onChange={e => setNewTicket({ ...newTicket, desc: e.target.value })}></textarea>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsRaiseTicketOpen(false)}>Cancel</button>
            <button className="btn bam" type="submit">Raise Ticket</button>
          </div>
        </form>
      </Modal>

      {/* Day Detail Modal */}
      {selectedDayDetail && (
        <Modal isOpen={isDayDetailOpen} onClose={() => setIsDayDetailOpen(false)} title={`📅 Jun ${selectedDayDetail.day}, 2026`}>
          <div style={{ fontSize: '12px', color: 'var(--t2)', marginBottom: '14px' }}>Sessions scheduled for this day</div>
          {selectedDayDetail.sessions.map((s, idx) => (
            <div style={{ padding: '13px', background: 'var(--bg)', borderRadius: 'var(--rad)', marginBottom: '9px', borderLeft: `3px solid ${s.half === 'Half A' ? '#1B3FA0' : '#8B5CF6'}` }} key={idx}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className={s.half === 'Half A' ? 'half-a' : 'half-b'}>{s.half}</span>
                <span style={{ fontWeight: 700, fontSize: '13px' }}>{s.mission}</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>
                ⏰ {s.time} · 👥 {s.grade} · 15 students · {s.type === 'digital' ? '💻 Digital' : '🔧 Hands-on'}
              </div>
              <div style={{ marginTop: '8px' }}>
                <span className={`badge ${bclass(s.status)}`}>{s.status}</span>
              </div>
            </div>
          ))}
          <div className="mfr">
            <button className="btn bp" onClick={() => setIsDayDetailOpen(false)}>Close</button>
          </div>
        </Modal>
      )}

      {/* Edit Session Modal */}
      {editSessionInfo && (
        <Modal isOpen={isEditSessionOpen} onClose={() => setIsEditSessionOpen(false)} title={`✏️ Edit Session — ${editSessionInfo.half}`}>
          <form onSubmit={handleSaveEditSession}>
            <div className="fc">
              <div>
                <label className="lbl">Mission</label>
                <select className="fsel" style={{ width: '100%' }} value={editSched.mission} onChange={e => setEditSched({ ...editSched, mission: e.target.value })}>
                  {data.missions.map(m => <option key={m.id}>{m.name}</option>)}
                </select>
              </div>
              <div>
                <label className="lbl">Date</label>
                <input className="inp" type="date" value={editSched.date} onChange={e => setEditSched({ ...editSched, date: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Start Time</label>
                <input className="inp" type="time" value={editSched.time} onChange={e => setEditSched({ ...editSched, time: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Half</label>
                <select className="fsel" style={{ width: '100%' }} value={editSched.half} onChange={e => setEditSched({ ...editSched, half: e.target.value })}>
                  <option>Half A</option>
                  <option>Half B</option>
                </select>
              </div>
            </div>
            <div className="mfr">
              <button className="btn bs" type="button" onClick={() => setIsEditSessionOpen(false)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Add Teacher Modal */}
      <Modal isOpen={isAddTeacherOpen} onClose={() => setIsAddTeacherOpen(false)} title="Add Teacher">
        <form onSubmit={handleAddTeacher}>
          <div className="fc">
            <div>
              <label className="lbl">Teacher Name</label>
              <input className="inp" placeholder="e.g. Shalini Roy" value={newTeacher.name} onChange={e => setNewTeacher({ ...newTeacher, name: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Subject</label>
              <input className="inp" value={newTeacher.subject} onChange={e => setNewTeacher({ ...newTeacher, subject: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Grade</label>
              <input className="inp" value={newTeacher.grade} onChange={e => setNewTeacher({ ...newTeacher, grade: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Mobile</label>
              <input className="inp" value={newTeacher.mobile} onChange={e => setNewTeacher({ ...newTeacher, mobile: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Training Status</label>
              <select className="fsel" style={{ width: '100%' }} value={newTeacher.training} onChange={e => setNewTeacher({ ...newTeacher, training: e.target.value })}>
                <option>Completed</option>
                <option>Scheduled</option>
                <option>Pending</option>
              </select>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsAddTeacherOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Add Teacher</button>
          </div>
        </form>
      </Modal>

      {/* Edit Teacher Modal */}
      {editTeacherItem && (
        <Modal isOpen={!!editTeacherItem} onClose={() => setEditTeacherItem(null)} title="Edit Teacher">
          <form onSubmit={handleEditTeacher}>
            <div className="fc">
              <div>
                <label className="lbl">Teacher Name</label>
                <input className="inp" value={editTeacherItem.name} onChange={e => setEditTeacherItem({ ...editTeacherItem, name: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Subject</label>
                <input className="inp" value={editTeacherItem.subject} onChange={e => setEditTeacherItem({ ...editTeacherItem, subject: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Grade</label>
                <input className="inp" value={editTeacherItem.grade} onChange={e => setEditTeacherItem({ ...editTeacherItem, grade: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Mobile</label>
                <input className="inp" value={editTeacherItem.mobile} onChange={e => setEditTeacherItem({ ...editTeacherItem, mobile: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Training Status</label>
                <select className="fsel" style={{ width: '100%' }} value={editTeacherItem.training} onChange={e => setEditTeacherItem({ ...editTeacherItem, training: e.target.value })}>
                  <option>Completed</option>
                  <option>Scheduled</option>
                  <option>Pending</option>
                </select>
              </div>
            </div>
            <div className="mfr">
              <button className="btn bs" type="button" onClick={() => setEditTeacherItem(null)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Add Student Modal */}
      <Modal isOpen={isAddStudentOpen} onClose={() => setIsAddStudentOpen(false)} title="Add Student">
        <form onSubmit={handleAddStudent}>
          <div className="fc">
            <div>
              <label className="lbl">Student Name</label>
              <input className="inp" placeholder="e.g. Kabir Sen" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Grade / Section</label>
              <input className="inp" value={newStudent.grade} onChange={e => setNewStudent({ ...newStudent, grade: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Initial Progress (%)</label>
              <input className="inp" type="number" min="0" max="100" value={newStudent.progress} onChange={e => setNewStudent({ ...newStudent, progress: parseInt(e.target.value) || 0 })} />
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsAddStudentOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Add Student</button>
          </div>
        </form>
      </Modal>

      {/* Edit Student Modal */}
      {editStudentItem && (
        <Modal isOpen={!!editStudentItem} onClose={() => setEditStudentItem(null)} title="Edit Student">
          <form onSubmit={handleEditStudent}>
            <div className="fc">
              <div>
                <label className="lbl">Student Name</label>
                <input className="inp" value={editStudentItem.name} onChange={e => setEditStudentItem({ ...editStudentItem, name: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Grade / Section</label>
                <input className="inp" value={editStudentItem.grade} onChange={e => setEditStudentItem({ ...editStudentItem, grade: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Progress (%)</label>
                <input className="inp" type="number" min="0" max="100" value={editStudentItem.progress} onChange={e => setEditStudentItem({ ...editStudentItem, progress: parseInt(e.target.value) || 0 })} />
              </div>
            </div>
            <div className="mfr">
              <button className="btn bs" type="button" onClick={() => setEditStudentItem(null)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
