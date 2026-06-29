import React, { useState, useEffect } from 'react';
import { BirdSvgWhite as WhiteBird } from '../SVGIcons';
import { ClassroomMap } from '../classroom/ClassroomMap';
import { bclass, pc } from '../utils';
import { Modal } from '../Modal';

export const TeacherView = ({
  students,
  setStudents,
  seatMap,
  setSeatMap,
  session,
  setSession,
  data,
  onLogout,
  showToast
}) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [editMode, setEditMode] = useState(false);
  const [swapSel, setSwapSel] = useState(null);
  const [frozen, setFrozen] = useState(false);
  
  const [expandedMission, setExpandedMission] = useState(null);
  const [selStu, setSelStu] = useState(null);
  const [isEndSessionOpen, setIsEndSessionOpen] = useState(false);
  const [isPromptDrawerOpen, setIsPromptDrawerOpen] = useState(false);

  // Prep Checklist checklist items
  const [checklist, setChecklist] = useState([
    { text: 'Chromebooks charged & logged in', checked: true },
    { text: 'Activity cards on tables', checked: true },
    { text: 'Arduino kits distributed', checked: false },
    { text: 'Swiftee URL loaded on centre CBs', checked: false },
    { text: 'Seating plan reviewed', checked: false }
  ]);

  const [activeMissionId, setActiveMissionId] = useState(3);

  // Live simulation tick timer
  useEffect(() => {
    let timer = null;
    if (session === 'active' && !editMode) {
      timer = setInterval(() => {
        setStudents(prev =>
          prev.map(s => {
            if (s.progress < 100 && Math.random() > 0.72) {
              return {
                ...s,
                progress: Math.min(100, s.progress + Math.floor(Math.random() * 3) + 1)
              };
            }
            return s;
          })
        );
      }, 3000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [session, editMode, setStudents]);

  const toggleChecklist = (idx) => {
    setChecklist(prev => prev.map((item, i) => i === idx ? { ...item, checked: !item.checked } : item));
  };

  const handleStartSession = (missionId) => {
    setActiveMissionId(missionId);
    setSession('active');
    setEditMode(false);
    setFrozen(false);
    setCurrentPage('classroom');
    const name = missionId === 3 ? 'Mission 3: Robot Builder' : 'Mission 2: Data Patterns';
    showToast(`Session for ${name} is now LIVE! 🔴`, 'g');
  };

  const handleResumeSession = (missionId) => {
    setActiveMissionId(missionId);
    setCurrentPage('classroom');
  };

  const handleNodeClick = (posIdx, studentId) => {
    if (editMode) {
      if (swapSel === null) {
        setSwapSel(posIdx);
      } else if (swapSel === posIdx) {
        setSwapSel(null);
      } else {
        const a = swapSel;
        const b = posIdx;
        setSeatMap(prev => {
          const next = [...prev];
          const temp = next[a];
          next[a] = next[b];
          next[b] = temp;
          return next;
        });
        setSwapSel(null);
        showToast('Students swapped! ✓', 'g');
      }
    } else {
      const student = students.find(s => s.id === studentId);
      if (student) {
        setSelStu({ student, posIdx });
      }
    }
  };

  const handleFreezePlan = () => {
    setFrozen(true);
    setEditMode(false);
    setSwapSel(null);
    showToast('Seating plan frozen! 🔒 Students are locked in.', 'g');
  };

  const handleEndSessionConfirm = () => {
    setIsEndSessionOpen(false);
    setSession('idle');
    setCurrentPage('home');
    showToast('Session ended. Great class! 🎉', 'g');
  };

  const handleSubmitChecklist = () => {
    const allChecked = checklist.every(item => item.checked);
    if (allChecked) {
      showToast('Checklist submitted! Classroom lab is ready. ✓', 'g');
    } else {
      showToast('Please check all items in the prep checklist first.', 'r');
    }
  };

  const pageTitles = {
    home: 'Good Morning, Priya! 👋',
    classroom: session === 'active' ? (editMode ? '✏️ Edit Seating Plan' : `🔴 Live: ${activeMissionId === 3 ? 'Mission 3' : 'Mission 2'}`) : 'Classroom Preview',
    history: 'Session History',
    prompts: 'Facilitator Guide'
  };

  const renderHome = () => {
    // Both missions are active for selection
    const activeMissions = [
      {
        id: 3,
        name: 'M3: Robot Builder',
        date: 'Today · Jun 26',
        type: '🔧 Hands-on',
        duration: '60m',
        grade: 'Grade VII-A',
        overview: 'Build Arduino obstacle robots with sensors.',
        skills: ['🤖 Robotics', '⚡ Electronics'],
      },
      {
        id: 2,
        name: 'M2: Data Patterns',
        date: 'Jun 28',
        type: '💻 Digital',
        duration: '45m',
        grade: 'Grade VI-B',
        overview: 'Analyze climate datasets & forecast trends.',
        skills: ['📊 Data Sci', '🧩 Logic'],
      }
    ];

    return (
      <div className="fade" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* Scheduled Missions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {activeMissions.map((m) => {
            const isCurrentActive = session === 'active' && activeMissionId === m.id;
            return (
              <div 
                className="card" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between', 
                  padding: '10px', 
                  margin: 0,
                  borderLeft: `3px solid ${isCurrentActive ? 'var(--g)' : 'var(--p)'}`,
                  background: isCurrentActive ? 'rgba(16,185,129,0.02)' : 'var(--card-bg)'
                }} 
                key={m.id}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--t2)' }}>{m.date}</span>
                    {isCurrentActive && <span className="badge bgg" style={{ fontSize: '8px', padding: '1px 4px' }}>LIVE</span>}
                  </div>
                  <h4 style={{ fontSize: '13px', fontWeight: 800, marginBottom: '2px', color: 'var(--tx)' }}>{m.name}</h4>
                  <div style={{ fontSize: '9.5px', color: 'var(--t2)', marginBottom: '6px' }}>
                    {m.type} · {m.duration} · {m.grade}
                  </div>
                  <p style={{ fontSize: '10.5px', color: 'var(--t2)', marginBottom: '8px', lineHeight: '1.3', minHeight: '28px' }}>
                    {m.overview}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                  {isCurrentActive ? (
                    <button className="btn bg2 bsm" style={{ flex: 1, padding: '3px 0', fontSize: '10.5px' }} onClick={() => handleResumeSession(m.id)}>
                      🟢 Resume
                    </button>
                  ) : (
                    <button className="btn bp bsm" style={{ flex: 1, padding: '3px 0', fontSize: '10.5px' }} onClick={() => handleStartSession(m.id)}>
                      ▶ {session === 'active' ? 'Switch' : 'Start'}
                    </button>
                  )}
                  <button className="btn bs bsm" style={{ flex: 1, padding: '3px 0', fontSize: '10.5px' }} onClick={() => { handleResumeSession(m.id); }}>
                    Map
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Timings row (Extremely compact) */}
        <div className="card" style={{ padding: '6px 10px', margin: 0, display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
          <span style={{ fontSize: '11px', color: 'var(--t2)' }}>⏰</span>
          <span style={{ fontSize: '11px', fontWeight: 600 }}>Timings:</span>
          <span style={{ fontSize: '11px', color: 'var(--t2)' }}>
            VII-A Half A (9:00 AM) <span style={{ color: 'var(--g)', fontWeight: 700 }}>· Live</span> | Half B (10:15 AM)
          </span>
        </div>

        {/* Prep Checklist on a single line with slightly larger font & zero whitespace */}
        <div className="card" style={{ padding: '6px 10px', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span style={{ fontWeight: 800, fontSize: '13px', color: 'var(--tx)', whiteSpace: 'nowrap', flexShrink: 0 }}>📋 Prep:</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflowX: 'auto', flex: 1, padding: '2px 0' }} className="no-scrollbar">
            {checklist.map((item, i) => {
              const shortNames = ['Chromebooks', 'Cards', 'Arduino', 'Swiftee', 'Seating'];
              return (
                <label key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', cursor: 'pointer', margin: 0, fontSize: '12.5px', fontWeight: 600, flexShrink: 0 }}>
                  <input type="checkbox" checked={item.checked} onChange={() => toggleChecklist(i)} style={{ width: '14px', height: '14px', accentColor: 'var(--p)', cursor: 'pointer' }} />
                  <span style={{ color: 'var(--tx)' }}>{shortNames[i]}</span>
                </label>
              );
            })}
          </div>
          <button className="btn bp" style={{ padding: '2px 8px', fontSize: '11px', flexShrink: 0, whiteSpace: 'nowrap' }} onClick={handleSubmitChecklist}>
            Submit ✓
          </button>
        </div>
      </div>
    );
  };

  const renderClassroom = () => {
    // Seated students list mapping first 20 seats (0-19)
    const seatedList = Array.from({ length: 20 }, (_, seatIdx) => {
      const studentIdx = seatMap[seatIdx];
      const student = students[studentIdx];
      return {
        seatNumber: seatIdx + 1,
        student: student || null,
        stationType: seatIdx < 15 ? '💻 Perimeter Station' : '🔧 Center Table'
      };
    });

    return (
      <div className="fade">
        <ClassroomMap
          seatMap={seatMap}
          students={students}
          session={session}
          editMode={editMode}
          swapSel={swapSel}
          frozen={frozen}
          onNodeClick={handleNodeClick}
          onEditSeating={() => { setEditMode(true); setSwapSel(null); }}
          onCancelEdit={() => { setEditMode(false); setSwapSel(null); }}
          onFreezePlan={handleFreezePlan}
          showPromptDrawer={() => setIsPromptDrawerOpen(true)}
          activeMissionId={activeMissionId}
        />

        {/* Seating Registry List */}
        <div className="card" style={{ marginTop: '16px' }}>
          <div className="ch">
            <div className="ct">📋 Seating Assignments Registry</div>
            <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Linked to Seating Chart Above</div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th style={{ width: '80px' }}>Seat</th>
                  <th>Student Name</th>
                  <th style={{ width: '80px' }}>Shortcut</th>
                  <th>Station Type</th>
                  {session === 'active' && <th>Progress</th>}
                </tr>
              </thead>
              <tbody>
                {seatedList.map((item) => (
                  <tr key={item.seatNumber} style={item.student?.name === 'Vidushi Singh' ? { background: 'rgba(27,63,160,0.06)', fontWeight: 600 } : {}}>
                    <td>
                      <span style={{ 
                        background: item.seatNumber <= 15 ? 'var(--p)' : 'var(--g)', 
                        color: 'white', 
                        fontSize: '11px', 
                        fontWeight: 800, 
                        padding: '3px 8px', 
                        borderRadius: 'var(--radf)' 
                      }}>
                        Seat {item.seatNumber}
                      </span>
                    </td>
                    <td>
                      {item.student ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="av asm" style={{ background: item.student.color, width: '22px', height: '22px', fontSize: '9px' }}>
                            {item.student.initials}
                          </div>
                          <span>{item.student.name}</span>
                          {item.student.name === 'Vidushi Singh' && (
                            <span style={{ fontSize: '9px', background: 'var(--pl)', color: 'var(--p)', padding: '1px 4px', borderRadius: '3px', marginLeft: '4px' }}>Example</span>
                          )}
                        </div>
                      ) : (
                        <span style={{ color: 'var(--t3)', fontStyle: 'italic' }}>Empty Desk</span>
                      )}
                    </td>
                    <td style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '13px' }}>
                      {item.student ? item.student.initials : '—'}
                    </td>
                    <td>
                      <span style={{ fontSize: '12.5px', color: 'var(--t2)' }}>
                        {item.stationType}
                      </span>
                    </td>
                    {session === 'active' && (
                      <td>
                        {item.student ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className="pb" style={{ width: '70px', height: '5px' }}>
                              <div className={`pf ${item.student.progress >= 80 ? 'g' : 'b'}`} style={{ width: `${item.student.progress}%` }}></div>
                            </div>
                            <span style={{ fontSize: '11px', fontWeight: 700 }}>{item.student.progress}%</span>
                          </div>
                        ) : '—'}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderHistory = () => {
    const histData = [
      {
        week: 'Week of Jun 23–29, 2026',
        days: [
          {
            date: 'Jun 26, 2026 (Friday)',
            tag: 'TODAY',
            sessions: [
              { id: 'm3a', mission: 'Mission 3: Robot Builder', grade: 'VII-A', half: 'Half A', type: 'hands-on', status: session === 'active' ? 'Live' : 'Completed', avg: 76, submitted: 12, total: 15 },
              { id: 'm3b', mission: 'Mission 3: Robot Builder', grade: 'VII-A', half: 'Half B', type: 'hands-on', status: 'Scheduled', avg: 0, submitted: 0, total: 15 },
            ]
          },
        ]
      },
      {
        week: 'Week of Jun 16–22, 2026',
        days: [
          {
            date: 'Jun 17, 2026 (Tuesday)',
            tag: '',
            sessions: [
              { id: 'm2a', mission: 'Mission 2: Data Patterns', grade: 'VII-A', half: 'Half A', type: 'digital', status: 'Completed', avg: 80, submitted: 15, total: 15 },
              { id: 'm2b', mission: 'Mission 2: Data Patterns', grade: 'VII-A', half: 'Half B', type: 'digital', status: 'Completed', avg: 77, submitted: 15, total: 15 },
            ]
          },
        ]
      },
      {
        week: 'Week of Jun 9–15, 2026',
        days: [
          {
            date: 'Jun 10, 2026 (Tuesday)',
            tag: '',
            sessions: [
              { id: 'm1a', mission: 'Mission 1: Hello AI', grade: 'VII-A', half: 'Half A', type: 'digital', status: 'Completed', avg: 85, submitted: 15, total: 15 },
              { id: 'm1b', mission: 'Mission 1: Hello AI', grade: 'VII-A', half: 'Half B', type: 'digital', status: 'Completed', avg: 82, submitted: 14, total: 15 },
            ]
          },
        ]
      },
    ];

    return (
      <div className="fade">
        {histData.map((wk, wki) => (
          <div className="wk-grp" key={wki}>
            <div className="wk-hd">{wk.week}</div>
            {wk.days.map((day, di) => (
              <div className="day-grp" key={di}>
                <div className="day-hd">
                  {day.date} {day.tag && <span className="badge bgg" style={{ fontSize: '10px' }}>{day.tag}</span>}
                </div>
                {day.sessions.map((sess, si) => {
                  const isOpen = expandedMission === sess.id;
                  return (
                    <div className={`mis-row ${isOpen ? 'open' : ''}`} key={si}>
                      <div className="mis-row-hd" onClick={() => setExpandedMission(isOpen ? null : sess.id)} style={{ cursor: 'pointer' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                          <span className={sess.half === 'Half A' ? 'half-a' : 'half-b'}>{sess.half}</span>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '13px' }}>{sess.mission}</div>
                            <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '1px' }}>
                              {sess.grade} · {sess.type === 'digital' ? '💻 Digital' : '🔧 Hands-on'} · {sess.submitted}/{sess.total} submitted
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {sess.status === 'Completed' && (
                            <span style={{ fontWeight: 800, color: sess.avg >= 80 ? 'var(--g)' : 'var(--am)' }}>{sess.avg}%</span>
                          )}
                          <span className={`badge ${bclass(sess.status)}`}>{sess.status}</span>
                          <span style={{ fontSize: '14px', color: 'var(--t2)', transition: 'transform .2s', transform: isOpen ? 'rotate(90deg)' : 'none' }}>
                            ›
                          </span>
                        </div>
                      </div>
                      
                      {isOpen && (
                        <div className="mis-row-body">
                          <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--t2)', marginBottom: '8px' }}>
                            Student Progress
                          </div>
                          {students.slice(sess.half === 'Half A' ? 0 : 15, sess.half === 'Half A' ? 15 : 30).map(stu => {
                            const prog = sess.status === 'Completed' ? stu.progress : stu.progress;
                            return (
                              <div className="stu-prog-row" key={stu.id}>
                                <div className="av asm" style={{ background: stu.color }}>{stu.initials}</div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {stu.name}
                                  </div>
                                </div>
                                <div style={{ width: '80px' }}>
                                  <div className="pb" style={{ height: '5px' }}>
                                    <div className={`pf ${prog >= 80 ? 'g' : prog >= 60 ? 'b' : 'a'}`} style={{ width: `${prog}%` }}></div>
                                  </div>
                                </div>
                                <div style={{ width: '32px', textAlign: 'right', fontSize: '12px', fontWeight: 700, color: prog >= 80 ? 'var(--g)' : prog >= 60 ? 'var(--p)' : 'var(--am)' }}>
                                  {prog}%
                                </div>
                                {sess.status === 'Live' && prog >= 80 && (
                                  <span style={{ fontSize: '11px', color: 'var(--g)', marginLeft: '4px' }}>✓</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  };

  const renderPrompts = () => {
    const steps = [
      { step: 'Step 1', title: 'Seating Students', ic: '🪑', desc: 'Seat Half A (15 students) at perimeter Chromebooks, going clockwise from the door. Seat Half B (5 students) at the center table. Ask students to put bags under chairs.' },
      { step: 'Step 2', title: 'Switching On Chromebooks', ic: '💻', desc: 'Students open the Chromebook lid — it powers on automatically. They see the SCAI Space login screen. Class code is on the sticker at the bottom of each Chromebook.' },
      { step: 'Step 3', title: 'Navigating Perimeter CBs (Half A)', ic: '🖥️', desc: '(1) Read the mission brief. (2) Click Start. (3) Answer each task in order. (4) Click Submit when done. Do not skip tasks.' },
      { step: 'Step 4', title: 'Using Swiftee — Center Table (Half B)', ic: '🤖', desc: "(1) Read the activity card on the table. (2) Click \"Chat with Swiftee\". (3) Type question or describe what they are building. (4) Follow Swiftee's instructions step by step." },
      { step: 'Prompt A', title: 'Encouraging Table Collaboration', ic: '🤝', desc: 'Circulate and ask the center table: "What are you constructing? Did you check each other\'s Arduino wiring?" Encourage peer feedback: "Vidushi, does Seat 17\'s sensor code look correct? Let\'s check it together."' },
      { step: 'Prompt B', title: 'Handling Technical Blockers', ic: '🔧', desc: 'If a student at a perimeter Chromebook gets stuck or loses connection, instruct them: "Don\'t panic. Switch to offline local mode, or pull your chair next to Seat 4 and work together on their console. Collaborative troubleshooting is key!"' },
      { step: 'Prompt C', title: 'Utilizing Early Finishers', ic: '⚡', desc: 'If a student completes their climate data spreadsheet early, assign them as a helper: "Great job! You are now a SCAI Mentor. Go to the center table and assist them with ultrasonic sensor logic, but let them type the code."' },
      { step: 'Prompt D', title: 'Guiding Critical Thinking', ic: '🧩', desc: 'When students ask for direct solutions, respond with a check question: "What does the console error say? Let\'s check if we forgot a semicolon or if the pin assignments in our code match the physical board wires."' },
      { step: 'Prompt E', title: 'Mid-Session Progress Reflection', ic: '📢', desc: 'At the 30-minute mark, call for attention: "Halfway check! Look at the front board screen. We have 14 active stations. Center table, share one bug you successfully resolved. Perimeter, share one AI fact you learned."' },
      { step: 'Step 5', title: 'Ending the Session', ic: '✅', desc: 'When all students submitted, click "End Session". Review pending approvals. The session is marked complete and syncs to school admin and CG Admin. Collect styluses, pack kits.' },
    ];

    return (
      <div className="fade">
        {steps.map((f, i) => (
          <div key={i} style={{ background: 'linear-gradient(135deg,#EEF2FF,#ECFEFF)', borderRadius: 'var(--radl)', padding: '16px', marginBottom: '10px', border: '1px solid #C7D2FE' }}>
            <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--p)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '5px' }}>{f.step}</div>
            <div style={{ fontSize: '22px', marginBottom: '5px' }}>{f.ic}</div>
            <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '5px' }}>{f.title}</div>
            <div style={{ fontSize: '13px', color: 'var(--t2)', lineHeight: '1.6' }}>{f.desc}</div>
          </div>
        ))}
      </div>
    );
  };

  const tabs = [
    { id: 'home', ic: '🏠', lb: 'Home' },
    { id: 'classroom', ic: '🗺️', lb: 'Classroom' },
    { id: 'history', ic: '📋', lb: 'History' },
    { id: 'prompts', ic: '💡', lb: 'Prompts' }
  ];

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#CBD5E1', padding: '10px 0' }}>
      <div className="tl fade">
        <div className="ttop">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <WhiteBird />
            <div>
              <div style={{ fontSize: '15px', fontWeight: 800 }}>SCAI Space</div>
              <div style={{ fontSize: '11px', opacity: 0.7 }}>{pageTitles[currentPage]}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {currentPage === 'classroom' && session === 'active' && !editMode && (
              <button className="btn br2 bsm" onClick={() => setIsEndSessionOpen(true)}>End Session</button>
            )}
            {currentPage === 'classroom' && editMode && (
              <button className="btn bg2 bsm" onClick={handleFreezePlan}>🔒 Freeze Plan</button>
            )}
            <div
              style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
              onClick={onLogout}
              title="Sign Out"
            >
              PS
            </div>
          </div>
        </div>

        <div className="tpg">
          {currentPage === 'home' && renderHome()}
          {currentPage === 'classroom' && renderClassroom()}
          {currentPage === 'history' && renderHistory()}
          {currentPage === 'prompts' && renderPrompts()}
        </div>

        <div className="tbot">
          {tabs.map(t => (
            <div key={t.id} className={`tni ${currentPage === t.id ? 'on' : ''}`} onClick={() => { setCurrentPage(t.id); setEditMode(false); setSwapSel(null); }}>
              <div className="ico">{t.ic}</div>
              <div className="lbl">{t.lb}</div>
            </div>
          ))}
        </div>
      </div>

      {/* End Session Modal */}
      <Modal isOpen={isEndSessionOpen} onClose={() => setIsEndSessionOpen(false)} title="✅ End Session">
        <p style={{ color: 'var(--t2)', fontSize: '13px', marginBottom: '14px' }}>
          End <strong>Mission 3: Robot Builder — Half A</strong>? This will be marked as Completed.
        </p>
        <div style={{ background: 'var(--bg)', borderRadius: 'var(--rad)', padding: '12px', marginBottom: '14px' }}>
          <div style={{ fontSize: '13px' }}><span style={{ fontWeight: 700 }}>12/15</span> students submitted</div>
          <div style={{ fontSize: '13px', marginTop: '4px' }}><span style={{ fontWeight: 700 }}>3</span> pending approvals</div>
        </div>
        <div className="mfr">
          <button className="btn bs" onClick={() => setIsEndSessionOpen(false)}>Cancel</button>
          <button className="btn br2" onClick={handleEndSessionConfirm}>End Session</button>
        </div>
      </Modal>

      {/* Student Details Panel Drawer (from right) */}
      {selStu && (
        <div className="spov" onClick={(e) => e.target.className === 'spov' && setSelStu(null)}>
          <div className="sp">
            <div className="sph">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div className="av alg" style={{ background: selStu.student.color }}>{selStu.student.initials}</div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 800 }}>{selStu.student.name}</div>
                  <div style={{ fontSize: '12px', opacity: 0.8 }}>
                    {selStu.student.grade} · {selStu.posIdx >= 0 && selStu.posIdx < 15 ? '💻 Perimeter (Digital)' : `🔧 Centre Table ${Math.floor((selStu.posIdx - 15) / 3) + 1}`}
                  </div>
                </div>
                <button onClick={() => setSelStu(null)} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontSize: '14px' }}>
                  ✕
                </button>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '9px', padding: '11px', display: 'flex', gap: '16px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 900 }}>{selStu.student.progress}%</div>
                  <div style={{ fontSize: '10px', opacity: 0.7 }}>Progress</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 900 }}>{selStu.student.sessions.length}</div>
                  <div style={{ fontSize: '10px', opacity: 0.7 }}>Missions</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 900 }}>{Math.round(Object.values(selStu.student.skills).reduce((a, b) => a + b, 0) / 5)}%</div>
                  <div style={{ fontSize: '10px', opacity: 0.7 }}>Avg Skills</div>
                </div>
              </div>
            </div>
            
            <div className="spb">
              <div style={{ fontWeight: 700, marginBottom: '10px' }}>Current Session</div>
              <div className="pb" style={{ height: '9px', marginBottom: '4px' }}>
                <div className="pf g" style={{ width: `${selStu.student.progress}%` }}></div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--t2)', marginBottom: '14px' }}>
                {selStu.student.progress}% complete {session === 'active' ? '· ' : ''}
                {session === 'active' && <span className="ld"></span>}
                {session === 'active' && ' Live'}
              </div>
              
              <div className="divider"></div>
              
              <div style={{ fontWeight: 700, marginBottom: '10px' }}>Skills</div>
              {Object.keys(selStu.student.skills).map(k => {
                const v = selStu.student.skills[k];
                const nm = { coding: 'Coding', robotics: 'Robotics', aiml: 'AI/ML', problem: 'Problem Solving', teamwork: 'Teamwork' };
                return (
                  <div style={{ marginBottom: '8px' }} key={k}>
                    <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: '12px' }}>{nm[k]}</span>
                      <span style={{ fontSize: '12px', fontWeight: 700 }}>{v}%</span>
                    </div>
                    <div className="pb">
                      <div className="pf b" style={{ width: `${v}%` }}></div>
                    </div>
                  </div>
                );
              })}
              
              <div className="divider"></div>
              
              <div style={{ fontWeight: 700, marginBottom: '10px' }}>Past Missions</div>
              {selStu.student.sessions.map((s, idx) => (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid var(--br)' }} key={idx}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{s.mission}</div>
                    <div style={{ fontSize: '11px', color: 'var(--t2)' }}>{s.date}</div>
                  </div>
                  <span style={{ fontWeight: 800, color: s.score >= 80 ? 'var(--g)' : 'var(--am)' }}>{s.score}%</span>
                </div>
              ))}

              {session === 'active' && selStu.student.progress >= 80 && (
                <div className="alert alg" style={{ marginTop: '11px' }}>
                  🎉 Submitted!{' '}
                  <button
                    className="btn bg2 bsm"
                    onClick={() => {
                      setSelStu(null);
                      showToast('Submission approved! 🎉', 'g');
                    }}
                  >
                    Approve
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Prompts Drawer (Bottom Drawer Overlay for teacher prompts) */}
      {isPromptDrawerOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 200 }} onClick={() => setIsPromptDrawerOpen(false)}>
          <div
            style={{ position: 'fixed', bottom: 0, left: 0, right: 0, backgroundColor: 'var(--su)', borderRadius: 'var(--radxl) var(--radxl) 0 0', boxShadow: '0 -8px 24px rgba(0,0,0,.12)', zIndex: 201, maxHeight: '75vh', overflowY: 'auto', padding: '20px', animation: 'sib .3s ease' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '13px' }}>
              <div style={{ fontWeight: 800, fontSize: '15px' }}>💡 Facilitator Guide</div>
              <button onClick={() => setIsPromptDrawerOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '17px' }}>✕</button>
            </div>
            {renderPrompts()}
          </div>
        </div>
      )}
    </div>
  );
};
