import React, { useState } from 'react';
import { BirdSvgWhite as WhiteBird, BirdSvgBlue as BlueBird } from '../SVGIcons';
import { bclass } from '../utils';
import { Bar, Doughnut, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
} from 'chart.js';
import { Modal } from '../Modal';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
);

export const CGAdminView = ({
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
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activeTab, setActiveTab] = useState(0); // Used for Inventory (Components/Tickets) and Registry (Schools/Teachers/Students)
  
  // Modals state
  const [isAddInvOpen, setIsAddInvOpen] = useState(false);
  const [isCreateBatchOpen, setIsCreateBatchOpen] = useState(false);

  // Directory Add modal states
  const [isAddSchoolOpen, setIsAddSchoolOpen] = useState(false);
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);

  // Directory Edit item states
  const [editSchoolItem, setEditSchoolItem] = useState(null);
  const [editTeacherItem, setEditTeacherItem] = useState(null);
  const [editStudentItem, setEditStudentItem] = useState(null);

  // Selected Calendar day for scheduling details
  const [selectedCalDay, setSelectedCalDay] = useState(null);

  // Drill down details state
  const [selectedSchoolDetails, setSelectedSchoolDetails] = useState(null);

  // Skills progress filter state (State-wide / School-wise)
  const [skillFilterSchool, setSkillFilterSchool] = useState('State-wide');

  // Form states
  const [newInv, setNewInv] = useState({ name: '', sku: '', cat: 'Microcontroller', school: schools[0]?.name || '', shipped: '' });
  const [newBatch, setNewBatch] = useState({ name: '', school: schools[0]?.name || '', topic: '', date: '2026-07-15', mode: 'Offline' });
  
  const [newSchool, setNewSchool] = useState({ name: '', city: '', state: '', grade: 'VI–VIII' });
  const [newTeacher, setNewTeacher] = useState({ name: '', school: '', subject: 'Science', mobile: '98765•••10', grade: 'VII', training: 'Completed' });
  const [newStudent, setNewStudent] = useState({ name: '', school: '', grade: 'VII-A', progress: 0 });

  // Filter states
  const [invSchoolFilter, setInvSchoolFilter] = useState('All Schools');
  const [invCatFilter, setInvCatFilter] = useState('All Categories');
  const [invStatusFilter, setInvStatusFilter] = useState('All Statuses');
  const [invSearch, setInvSearch] = useState('');

  // Analytics filters
  const [analSchool, setAnalSchool] = useState('All Schools');
  const [analGrade, setAnalGrade] = useState('All Grades');
  const [analMission, setAnalMission] = useState('All Missions');

  // Dynamic ticket list
  const [tickets, setTickets] = useState(data.tickets);
  const [inventory, setInventory] = useState(data.inventory);
  const [trainings, setTrainings] = useState(data.trainings);

  // --- Registry handlers ---
  const handleAddSchool = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Super Admin permission required for School Management.', 'r');
      return;
    }
    if (!newSchool.name || !newSchool.city || !newSchool.state) {
      showToast('Please fill all fields', 'r');
      return;
    }
    const school = {
      id: schools.length + 1,
      name: newSchool.name,
      city: newSchool.city,
      state: newSchool.state,
      students: 0,
      teachers: 0,
      grade: newSchool.grade,
      status: 'Active',
      setup: 'Complete',
      missions: 0,
      score: 0
    };
    setSchools(prev => [...prev, school]);
    setIsAddSchoolOpen(false);
    setNewSchool({ name: '', city: '', state: '', grade: 'VI–VIII' });
    showToast('School onboarded successfully!', 'g');
  };

  const handleEditSchool = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Permission required.', 'r');
      return;
    }
    if (!editSchoolItem.name || !editSchoolItem.city || !editSchoolItem.state) {
      showToast('Please fill all fields', 'r');
      return;
    }
    setSchools(prev => prev.map(s => s.id === editSchoolItem.id ? editSchoolItem : s));
    setEditSchoolItem(null);
    showToast('School updated successfully!', 'g');
  };

  const handleDeleteSchool = (id) => {
    if (!permissions.schoolManagement) {
      showToast('Restricted: Super Admin permission required for School Management.', 'r');
      return;
    }
    setSchools(prev => prev.filter(s => s.id !== id));
    showToast('School deleted.', 'g');
  };

  const handleAddTeacher = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Teacher Management.', 'r');
      return;
    }
    if (!newTeacher.name || !newTeacher.school) {
      showToast('Please fill all fields', 'r');
      return;
    }
    const teacher = {
      id: teachers.length + 1,
      name: newTeacher.name,
      school: newTeacher.school,
      subject: newTeacher.subject,
      mobile: newTeacher.mobile,
      training: newTeacher.training,
      grade: newTeacher.grade
    };
    setTeachers(prev => [...prev, teacher]);
    setIsAddTeacherOpen(false);
    setNewTeacher({ name: '', school: '', subject: 'Science', mobile: '98765•••10', grade: 'VII', training: 'Completed' });
    showToast('Teacher registered successfully!', 'g');
  };

  const handleEditTeacher = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Permission required.', 'r');
      return;
    }
    if (!editTeacherItem.name || !editTeacherItem.school) {
      showToast('Please fill all fields', 'r');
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
    if (!newStudent.name || !newStudent.school) {
      showToast('Please fill all fields', 'r');
      return;
    }
    const student = {
      id: students.length + 1,
      name: newStudent.name,
      initials: newStudent.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      color: '#1B3FA0',
      grade: newStudent.grade,
      school: newStudent.school,
      progress: parseInt(newStudent.progress) || 0,
      skills: { coding: 70, robotics: 70, aiml: 70, problem: 70, teamwork: 70 },
      sessions: []
    };
    setStudents(prev => [...prev, student]);
    setIsAddStudentOpen(false);
    setNewStudent({ name: '', school: '', grade: 'VII-A', progress: 0 });
    showToast('Student added successfully!', 'g');
  };

  const handleEditStudent = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Permission required.', 'r');
      return;
    }
    if (!editStudentItem.name || !editStudentItem.school || !editStudentItem.grade) {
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

  const resolveTicket = (tid) => {
    setTickets(prev => prev.map(t => t.id === tid ? { ...t, status: 'Resolved' } : t));
    showToast(`Ticket ${tid} resolved!`, 'g');
  };

  const addInventoryItem = (e) => {
    e.preventDefault();
    if (!permissions.schoolManagement) {
      showToast('Restricted: Super Admin permission required for School Management.', 'r');
      return;
    }
    if (!newInv.name || !newInv.sku || !newInv.shipped) {
      showToast('Please fill all fields', 'r');
      return;
    }
    const item = {
      id: inventory.length + 1,
      name: newInv.name,
      sku: newInv.sku,
      cat: newInv.cat,
      school: newInv.school,
      shipped: parseInt(newInv.shipped) || 0,
      recv: parseInt(newInv.shipped) || 0,
      cond: 'Good',
      status: 'Active'
    };
    setInventory(prev => [item, ...prev]);
    setIsAddInvOpen(false);
    setNewInv({ name: '', sku: '', cat: 'Microcontroller', school: data.schools[0]?.name || '', shipped: '' });
    showToast('Component added successfully!', 'g');
  };

  const createBatch = (e) => {
    e.preventDefault();
    if (!permissions.teacherManagement) {
      showToast('Restricted: Super Admin permission required for Teacher Management.', 'r');
      return;
    }
    if (!newBatch.name || !newBatch.topic) {
      showToast('Please fill all fields', 'r');
      return;
    }
    const batch = {
      id: trainings.length + 1,
      batch: newBatch.name,
      school: newBatch.school,
      teachers: 'New Trained Teachers',
      topic: newBatch.topic,
      trainer: 'Rajan Mehta',
      date: newBatch.date,
      mode: newBatch.mode,
      status: 'Scheduled'
    };
    setTrainings(prev => [batch, ...prev]);
    setIsCreateBatchOpen(false);
    setNewBatch({ name: '', school: data.schools[0]?.name || '', topic: '', date: '2026-07-15', mode: 'Offline' });
    showToast('Training batch created!', 'g');
  };

  // Navigations list
  const navItems = [
    { id: 'dashboard', ic: '📊', lb: 'Dashboard' },
    { id: 'inventory', ic: '📦', lb: 'Inventory', n: tickets.filter(t => t.status !== 'Resolved').length },
    { id: 'training', ic: '🎓', lb: 'Training' },
    { id: 'registry', ic: '🏫', lb: 'Registry management' },
    { id: 'analytics', ic: '📈', lb: 'Analytics' },
    { id: 'missions', ic: '🗓️', lb: 'Mission Schedule' }
  ];

  const pageTitles = {
    dashboard: 'Dashboard',
    inventory: 'Inventory',
    training: 'Training',
    registry: 'Registry management',
    analytics: 'Analytics',
    missions: 'Mission Schedule'
  };

  // --- CHART RENDERING ---
  const chartOptionsDef = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { color: '#F1F5F9' }, ticks: { font: { size: 10 } } }
    }
  };

  const renderDashboard = () => {
    const barData = {
      labels: data.schools.map(s => s.name.split(' ')[0]),
      datasets: [{
        data: data.schools.map(s => s.missions),
        backgroundColor: ['#1B3FA0', '#06B6D4', '#10B981', '#8B5CF6', '#F59E0B'],
        borderRadius: 6
      }]
    };

    const doughnutData = {
      labels: ['Digital', 'Hands-on'],
      datasets: [{
        data: [134, 100],
        backgroundColor: ['#1B3FA0', '#10B981'],
        borderWidth: 0
      }]
    };

    const recentActivity = [
      { t: '✅ Mission 3 completed — Sunrise Public School, VII-A', d: '10 mins ago', c: '#10B981' },
      { t: '🎓 Training Batch KA-01 marked Completed', d: '2 hrs ago', c: '#1B3FA0' },
      { t: '🎫 New ticket TKT-004 raised — Heritage School', d: '3 hrs ago', c: '#F59E0B' },
      { t: '🏫 Heritage School onboarded successfully', d: 'Yesterday', c: '#06B6D4' },
      { t: '📦 Inventory shipped to Delhi Model School', d: '2 days ago', c: '#8B5CF6' }
    ];

    return (
      <div className="fade">
        <div className="sg">
          <div className="sc bl"><div className="si2 bl">🏫</div><div className="sv">5</div><div className="sl">Onboarded Schools</div><div className="sd up">↑ +1 this month</div></div>
          <div className="sc gr"><div className="si2 gr">👩‍🎓</div><div className="sv">847</div><div className="sl">Total Students</div><div className="sd up">↑ +87 new</div></div>
          <div className="sc am"><div className="si2 am">👩‍🏫</div><div className="sv">36</div><div className="sl">Active Teachers</div><div className="sd up">↑ +4 trained</div></div>
          <div className="sc pu"><div className="si2 pu">🚀</div><div className="sv">234</div><div className="sl">Missions Completed</div><div className="sd up">↑ +42 this week</div></div>
        </div>

        <div className="g21" style={{ marginBottom: '18px' }}>
          <div className="card">
            <div className="ch"><div className="ct">Missions Completed by School</div><span className="badge bgb">This Month</span></div>
            <div style={{ height: '180px', position: 'relative' }}>
              <Bar data={barData} options={chartOptionsDef} />
            </div>
          </div>
          <div className="card">
            <div className="ch"><div className="ct">Mission Types</div></div>
            <div style={{ height: '180px', position: 'relative' }}>
              <Doughnut
                data={doughnutData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } },
                  cutout: '65%'
                }}
              />
            </div>
          </div>
        </div>

        <div className="g2">
          <div className="card">
            <div className="ch"><div className="ct">Recent Activity</div><span className="ld"></span></div>
            {recentActivity.map((a, i) => (
              <div className="tl2" key={i}>
                <div className="tl2-dot" style={{ backgroundColor: a.c }}></div>
                <div>
                  <div style={{ fontSize: '13px' }}>{a.t}</div>
                  <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '2px' }}>{a.d}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="ch">
              <div className="ct">Skills Progress & Attainment</div>
              <select className="fsel fsel-sm" style={{ padding: '2px 8px', fontSize: '11px', width: 'auto' }} value={skillFilterSchool} onChange={e => setSkillFilterSchool(e.target.value)}>
                <option>State-wide</option>
                {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--t2)', marginBottom: '12px' }}>
              Attainment scope (🔴 &lt; 50% Not Attained · 🟡 50–79% Partially · 🟢 &ge; 80% Fully)
            </div>
            
            {(() => {
              const scopeStudents = skillFilterSchool === 'State-wide'
                ? students
                : students.filter(st => st.school === skillFilterSchool);

              const totalStudentsCount = scopeStudents.length || 1;

              const skillsKeys = [
                { key: 'thinking', label: 'Thinking', icon: '💭' },
                { key: 'reasoning', label: 'Reasoning', icon: '⚙️' },
                { key: 'logicalThinking', label: 'Logical thinking', icon: '🧩' },
                { key: 'communication', label: 'Communication', icon: '🗣️' },
                { key: 'empathy', label: 'Empathy', icon: '❤️' },
                { key: 'understanding', label: 'Understanding', icon: '💡' },
                { key: 'judgment', label: 'Judgment', icon: '⚖️' },
                { key: 'selfDirection', label: 'Self-direction & Agency', icon: '🎯' }
              ];

              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {skillsKeys.map(({ key, label, icon }) => {
                    let notAttained = 0;
                    let partiallyAttained = 0;
                    let fullyAttained = 0;

                    scopeStudents.forEach(st => {
                      const score = st.skills?.[key] || 0;
                      if (score < 50) {
                        notAttained++;
                      } else if (score < 80) {
                        partiallyAttained++;
                      } else {
                        fullyAttained++;
                      }
                    });

                    const notPct = Math.round((notAttained / totalStudentsCount) * 100);
                    const partPct = Math.round((partiallyAttained / totalStudentsCount) * 100);
                    const fullyPct = Math.max(0, 100 - notPct - partPct); // Ensure sum is exactly 100%

                    return (
                      <div key={key}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
                          <span style={{ fontWeight: 600 }}>{icon} {label}</span>
                          <span style={{ fontSize: '11px', color: 'var(--t2)' }}>
                            🔴 {notPct}% · 🟡 {partPct}% · 🟢 {fullyPct}%
                          </span>
                        </div>
                        <div style={{ height: '8px', display: 'flex', borderRadius: '4px', overflow: 'hidden', background: '#F1F5F9' }}>
                          {notPct > 0 && <div style={{ width: `${notPct}%`, background: 'var(--r)' }} title={`Not Attained: ${notPct}%`} />}
                          {partPct > 0 && <div style={{ width: `${partPct}%`, background: 'var(--am)' }} title={`Partially Attained: ${partPct}%`} />}
                          {fullyPct > 0 && <div style={{ width: `${fullyPct}%`, background: 'var(--g)' }} title={`Fully Attained: ${fullyPct}%`} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    );
  };

  const renderInventory = () => {
    const filteredInv = inventory.filter(i => {
      const matchSchool = invSchoolFilter === 'All Schools' || i.school === invSchoolFilter;
      const matchCat = invCatFilter === 'All Categories' || i.cat === invCatFilter;
      const matchStatus = invStatusFilter === 'All Statuses' || i.status === invStatusFilter;
      const matchSearch = i.name.toLowerCase().includes(invSearch.toLowerCase()) || i.sku.toLowerCase().includes(invSearch.toLowerCase());
      return matchSchool && matchCat && matchStatus && matchSearch;
    });

    return (
      <div className="fade">
        <div className="tabs">
          <div className={`tab ${activeTab === 0 ? 'on' : ''}`} onClick={() => setActiveTab(0)}>Components</div>
          <div className={`tab ${activeTab === 1 ? 'on' : ''}`} onClick={() => setActiveTab(1)}>
            Tickets <span className="nbg" style={{ marginLeft: '5px' }}>{tickets.filter(t => t.status !== 'Resolved').length}</span>
          </div>
        </div>

        {activeTab === 0 ? (
          <>
            <div className="fb">
              <select className="fsel" value={invSchoolFilter} onChange={e => setInvSchoolFilter(e.target.value)}>
                <option>All Schools</option>
                {data.schools.map(s => <option key={s.id}>{s.name}</option>)}
              </select>
              <select className="fsel" value={invCatFilter} onChange={e => setInvCatFilter(e.target.value)}>
                <option>All Categories</option>
                <option>Microcontroller</option>
                <option>Robotics</option>
                <option>Sensors</option>
                <option>Components</option>
                <option>Hardware</option>
              </select>
              <select className="fsel" value={invStatusFilter} onChange={e => setInvStatusFilter(e.target.value)}>
                <option>All Statuses</option>
                <option>Active</option>
                <option>Flagged</option>
                <option>Low Stock</option>
              </select>
              <div className="siwrap">
                <span className="sico">🔍</span>
                <input className="sinp" placeholder="Search SKU or name..." value={invSearch} onChange={e => setInvSearch(e.target.value)} />
              </div>
            </div>
            <div className="card">
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>SKU</th>
                      <th>Category</th>
                      <th>School</th>
                      <th>Shipped</th>
                      <th>Received</th>
                      <th>Condition</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInv.map(i => (
                      <tr key={i.id}>
                        <td><div style={{ fontWeight: 600 }}>{i.name}</div></td>
                        <td><code style={{ fontSize: '11px', background: 'var(--bg)', padding: '2px 6px', borderRadius: '4px' }}>{i.sku}</code></td>
                        <td>{i.cat}</td>
                        <td style={{ fontSize: '12px', color: 'var(--t2)' }}>{i.school}</td>
                        <td>{i.shipped}</td>
                        <td>
                          {i.recv}
                          {i.recv < i.shipped && (
                            <span style={{ color: 'var(--r)', fontSize: '11px', marginLeft: '3px' }}>−{i.shipped - i.recv}</span>
                          )}
                        </td>
                        <td><span className={`badge ${bclass(i.cond)}`}>{i.cond}</span></td>
                        <td><span className={`badge ${bclass(i.status)}`}>{i.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="card">
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>School</th>
                    <th>Component</th>
                    <th>Type</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map(t => (
                    <tr key={t.id}>
                      <td><span style={{ fontWeight: 700, color: 'var(--p)' }}>{t.id}</span></td>
                      <td style={{ fontSize: '12px' }}>{t.school}</td>
                      <td>{t.component} ×{t.qty}</td>
                      <td>{t.type}</td>
                      <td><span className={`badge ${bclass(t.urgency)}`}>{t.urgency}</span></td>
                      <td><span className={`badge ${bclass(t.status)}`}>{t.status}</span></td>
                      <td style={{ fontSize: '12px', color: 'var(--t2)' }}>{t.date}</td>
                      <td>
                        {t.status !== 'Resolved' ? (
                          <button className="btn bg2 bsm" onClick={() => resolveTicket(t.id)}>Resolve</button>
                        ) : (
                          <span style={{ color: 'var(--t2)', fontSize: '11px' }}>Closed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderTraining = () => {
    return (
      <div className="fade">
        <div className="alert ali">📅 3 training sessions scheduled in July. Ensure trainers are confirmed 5 days before.</div>
        <div className="g21" style={{ marginBottom: '18px' }}>
          <div className="card">
            <div className="ch">
              <div className="ct">All Training Batches</div>
              <button className="btn bp bsm" onClick={() => setIsCreateBatchOpen(true)}>+ Create Batch</button>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Batch</th>
                    <th>School</th>
                    <th>Topic</th>
                    <th>Trainer</th>
                    <th>Date</th>
                    <th>Mode</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {trainings.map(t => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{t.batch}</div>
                        <div style={{ fontSize: '11px', color: 'var(--t2)' }}>{t.teachers}</div>
                      </td>
                      <td style={{ fontSize: '12px' }}>{t.school}</td>
                      <td style={{ fontSize: '12px' }}>{t.topic}</td>
                      <td>{t.trainer}</td>
                      <td>{t.date}</td>
                      <td><span className="chip">{t.mode === 'Online' ? '💻' : '🏢'} {t.mode}</span></td>
                      <td><span className={`badge ${bclass(t.status)}`}>{t.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="card">
            <div className="ct" style={{ marginBottom: '12px' }}>July 2026</div>
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
              <span key={d} style={{ display: 'inline-block', width: '30px', textAlign: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--t2)' }}>
                {d}
              </span>
            ))}
            <div style={{ marginTop: '5px' }}>
              {Array.from({ length: 31 }, (_, i) => {
                const d = i + 1;
                const marked = [5, 8, 12].includes(d);
                return (
                  <span
                    key={d}
                    style={{
                      display: 'inline-block',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      textAlign: 'center',
                      lineHeight: '30px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      ...(marked ? { backgroundColor: 'var(--p)', color: 'white' } : {})
                    }}
                  >
                    {d}
                  </span>
                );
              })}
            </div>
            <div className="divider"></div>
            <div style={{ fontSize: '12px', color: 'var(--t2)' }}>
              🟦 Jul 5 — Batch MH-01 (Mumbai)<br />
              🟦 Jul 8 — Batch DL-01 (Delhi)<br />
              🟦 Jul 12 — Batch TS-01 (Hyderabad)
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRegistry = () => {
    const tabs = ['Schools', 'Teachers', 'Students'];
    return (
      <div className="fade">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {tabs.map((t, i) => (
              <div key={t} className={`tab ${activeTab === i ? 'on' : ''}`} onClick={() => setActiveTab(i)}>{t}</div>
            ))}
          </div>
          <div>
            {activeTab === 0 && (
              <button className="btn bp bsm" onClick={() => setIsAddSchoolOpen(true)}>+ Onboard School</button>
            )}
            {activeTab === 1 && (
              <button className="btn bp bsm" onClick={() => setIsAddTeacherOpen(true)}>+ Add Teacher</button>
            )}
            {activeTab === 2 && (
              <button className="btn bp bsm" onClick={() => setIsAddStudentOpen(true)}>+ Add Student</button>
            )}
          </div>
        </div>
        
        {activeTab === 0 ? (
          <div className="g2">
            {schools.map(s => (
              <div className="card" style={{ display: 'flex', gap: '12px' }} key={s.id}>
                <div className="av alg" style={{ background: 'linear-gradient(135deg,#1B3FA0,#06B6D4)' }}>
                  {s.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px' }}>{s.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--t2)', marginTop: '2px' }}>
                    📍 {s.city}, {s.state} · {s.grade}
                  </div>
                  <div style={{ display: 'flex', gap: '14px', marginTop: '9px' }}>
                    {[
                      ['students', 'Students', students.filter(st => st.school === s.name).length],
                      ['teachers', 'Teachers', teachers.filter(t => t.school === s.name).length],
                      ['missions', 'Missions', s.missions]
                    ].map(([k, lb, count]) => (
                      <div key={k}>
                        <div style={{ fontSize: '18px', fontWeight: 800 }}>{count}</div>
                        <div style={{ fontSize: '10px', color: 'var(--t2)' }}>{lb}</div>
                      </div>
                    ))}
                  </div>

                  {/* School Admin Permissions Toggles */}
                  <div style={{ marginTop: '12px', padding: '10px', background: 'var(--bg)', borderRadius: 'var(--rad)', fontSize: '12px' }}>
                    <div style={{ fontWeight: 700, marginBottom: '6px', fontSize: '10px', color: 'var(--t2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      School Admin Permissions
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 500 }}>
                        <input
                          type="checkbox"
                          checked={s.schoolManagement !== false}
                          onChange={(e) => {
                            const updated = schools.map(sch => sch.id === s.id ? { ...sch, schoolManagement: e.target.checked } : sch);
                            setSchools(updated);
                            showToast(`School Management ${e.target.checked ? 'granted' : 'revoked'} for ${s.name}`, 'g');
                          }}
                        />
                        School Mgmt
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 500 }}>
                        <input
                          type="checkbox"
                          checked={s.teacherManagement !== false}
                          onChange={(e) => {
                            const updated = schools.map(sch => sch.id === s.id ? { ...sch, teacherManagement: e.target.checked } : sch);
                            setSchools(updated);
                            showToast(`Teacher Management ${e.target.checked ? 'granted' : 'revoked'} for ${s.name}`, 'g');
                          }}
                        />
                        Teacher Mgmt
                      </label>
                    </div>
                  </div>

                  <div style={{ marginTop: '12px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span className={`badge ${bclass(s.status)}`}>{s.status}</span>
                    <span className={`badge ${bclass(s.setup)}`}>Setup: {s.setup}</span>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
                      <button className="btn bp bsm" onClick={() => setSelectedSchoolDetails(s)}>View Users</button>
                      <button className="btn bs bsm" onClick={() => setEditSchoolItem(s)}>Edit</button>
                      <button className="btn br2 bsm" onClick={() => handleDeleteSchool(s.id)}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 1 ? (
          <div className="card">
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>School</th>
                    <th>Subject</th>
                    <th>Grade</th>
                    <th>Mobile</th>
                    <th>Training</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map(t => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="av asm" style={{ background: 'linear-gradient(135deg, #1B3FA0, #7C3AED)' }}>
                            {t.name.split(' ').map(w => w[0]).join('')}
                          </div>
                          <span style={{ fontWeight: 600 }}>{t.name}</span>
                        </div>
                      </td>
                      <td style={{ fontSize: '12px', color: 'var(--t2)' }}>{t.school}</td>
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
                    <th>School</th>
                    <th>Grade</th>
                    <th>Progress</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="av asm" style={{ background: s.color }}>{s.initials}</div>
                          <strong style={{ fontSize: '13px' }}>{s.name}</strong>
                        </div>
                      </td>
                      <td>{s.school}</td>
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
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderAnalytics = () => {
    const getMissionCompletionData = () => {
      const scopeStudents = analSchool === 'All Schools'
        ? students
        : students.filter(st => st.school === analSchool);

      return data.missions.map(m => {
        let total = 0;
        let completed = 0;
        scopeStudents.forEach(s => {
          const matchedSession = s.sessions.find(sess => sess.mission.split(':')[0] === m.name.split(':')[0]);
          if (matchedSession) {
            total++;
            if (matchedSession.score === 100) {
              completed++;
            }
          }
        });
        return total > 0 ? Math.round((completed / total) * 100) : 0;
      });
    };

    const analBarData = {
      labels: data.missions.map(m => m.name.split(':')[0]),
      datasets: [{
        label: '% Completed (100% finished in time)',
        data: getMissionCompletionData(),
        backgroundColor: '#1B3FA0',
        borderRadius: 5
      }]
    };

    const getSkillsAverageData = () => {
      const scopeStudents = analSchool === 'All Schools'
        ? students
        : students.filter(st => st.school === analSchool);

      const skillsKeys = ['thinking', 'reasoning', 'logicalThinking', 'communication', 'empathy', 'understanding', 'judgment', 'selfDirection'];
      return skillsKeys.map(key => {
        const total = scopeStudents.reduce((sum, st) => sum + (st.skills?.[key] || 0), 0);
        return scopeStudents.length > 0 ? Math.round(total / scopeStudents.length) : 0;
      });
    };

    const radarData = {
      labels: ['Thinking', 'Reasoning', 'Logical thinking', 'Communication', 'Empathy', 'Understanding', 'Judgment', 'Self-direction & Agency'],
      datasets: [{
        data: getSkillsAverageData(),
        borderColor: '#1B3FA0',
        backgroundColor: 'rgba(27, 63, 160, 0.15)',
        pointBackgroundColor: '#1B3FA0',
        borderWidth: 2,
        pointRadius: 4
      }]
    };

    return (
      <div className="fade">
        <div className="fb" style={{ marginBottom: '18px' }}>
          <select className="fsel" value={analSchool} onChange={e => setAnalSchool(e.target.value)}>
            <option>All Schools</option>
            {data.schools.map(s => <option key={s.id}>{s.name}</option>)}
          </select>
          <select className="fsel" value={analGrade} onChange={e => setAnalGrade(e.target.value)}>
            <option>All Grades</option>
            <option>Grade VI</option>
            <option>Grade VII</option>
            <option>Grade VIII</option>
          </select>
          <select className="fsel" value={analMission} onChange={e => setAnalMission(e.target.value)}>
            <option>All Missions</option>
            {data.missions.map(m => <option key={m.id}>{m.name}</option>)}
          </select>
        </div>

        <div className="sg" style={{ marginBottom: '18px' }}>
          <div className="sc bl"><div className="si2 bl">⏱️</div><div className="sv">38<span style={{ fontSize: '16px' }}>min</span></div><div className="sl">Avg Session Duration</div></div>
          <div className="sc gr">
            <div className="si2 gr">✅</div>
            <div className="sv">
              {(() => {
                const scopeStudents = analSchool === 'All Schools'
                  ? students
                  : students.filter(st => st.school === analSchool);
                let totalSess = 0;
                let completedSess = 0;
                scopeStudents.forEach(s => {
                  s.sessions.forEach(sess => {
                    totalSess++;
                    if (sess.score === 100) {
                      completedSess++;
                    }
                  });
                });
                return totalSess > 0 ? `${Math.round((completedSess / totalSess) * 100)}%` : '0%';
              })()}
            </div>
            <div className="sl">Avg Completion Rate (100% finished in time)</div>
          </div>
          <div className="sc am"><div className="si2 am">🤖</div><div className="sv">1,240</div><div className="sl">Swiftee Interactions</div></div>
          <div className="sc pu"><div className="si2 pu">🏆</div><div className="sv">142</div><div className="sl">Skills Badges Earned</div></div>
        </div>

        <div className="g21" style={{ marginBottom: '18px' }}>
          <div className="card">
            <div className="ch"><div className="ct">Mission Completion Rate</div></div>
            <div style={{ height: '200px', position: 'relative' }}>
              <Bar data={analBarData} options={chartOptionsDef} />
            </div>
          </div>
          <div className="card">
            <div className="ch"><div className="ct">Skills Distribution</div></div>
            <div style={{ height: '200px', position: 'relative' }}>
              <Radar
                data={radarData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    r: {
                      grid: { color: '#F1F5F9' },
                      ticks: { font: { size: 9 }, stepSize: 20, display: false },
                      pointLabels: { font: { size: 10 } }
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="ch">
            <div className="ct">Student Engagement Heatmap</div>
            <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Avg interactions per student per mission</div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '4px', marginTop: '8px' }}>
            {data.missions.map(m => (
              <div style={{ textAlign: 'center' }} key={m.id}>
                <div style={{ fontSize: '9px', color: 'var(--t2)', marginBottom: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {m.name.split(':')[0]}
                </div>
                {data.schools.map(s => {
                  const v = 40 + Math.floor(s.score * 0.6);
                  const op = (v / 100).toFixed(2);
                  return (
                    <div
                      key={s.id}
                      style={{
                        height: '30px',
                        background: `rgba(27, 63, 160, ${op})`,
                        borderRadius: '4px',
                        marginBottom: '3px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        color: parseFloat(op) > 0.45 ? 'white' : 'var(--t2)'
                      }}
                      title={`${s.name} - ${v} interactions`}
                    >
                      {v}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '9px', fontSize: '11px', color: 'var(--t2)' }}>
            Low 
            <div style={{ display: 'flex', gap: '2px' }}>
              {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map(v => (
                <div key={v} style={{ width: '20px', height: '7px', background: `rgba(27, 63, 160, ${v})`, borderRadius: '2px' }}></div>
              ))}
            </div> 
            High
          </div>
        </div>
      </div>
    );
  };

  const renderMissionsSchedule = () => {
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const evts = {
      '26': [{ t: 'Robot Builder — Sunrise ×2', c: 'g' }],
      '27': [{ t: 'Smart Sensors — Delhi ×2', c: 'pu' }],
      '28': [{ t: 'Data Patterns — Sunrise ×2', c: 'b' }],
      '30': [{ t: 'Hello AI — Greenwood ×2', c: 'c' }]
    };

    // June 2026 starts on Monday (1 fd prefix offset)
    const fd = 1;
    const prefixCells = Array.from({ length: fd }, (_, i) => 30 - fd + 1 + i);
    const mainDays = Array.from({ length: 30 }, (_, i) => i + 1);
    const suffixCells = Array.from({ length: 7 }, (_, i) => i + 1);

    return (
      <div className="g21 fade">
        <div className="card">
          <div className="ch">
            <div className="ct">June 2026 — All Schools</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn bs bsm">← Prev</button>
              <button className="btn bs bsm">Next →</button>
            </div>
          </div>
          <div className="cal">
            {days.map(d => <div className="calh" key={d}>{d}</div>)}
            {prefixCells.map(d => (
              <div className="cald oth" key={`pre-${d}`}>
                <div className="caldn">{d}</div>
              </div>
            ))}
            {mainDays.map(d => {
              const dayStr = `2026-06-${String(d).padStart(2, '0')}`;
              const daySchedules = data.schedules.filter(s => s.date === dayStr);
              const missionCount = daySchedules.length;

              return (
                <div
                  className={`cald ${d === 26 ? 'today' : ''}`}
                  key={`day-${d}`}
                  onClick={() => {
                    if (missionCount > 0) {
                      setSelectedCalDay(d);
                    } else {
                      showToast(`No sessions scheduled for June ${d}`, 'b');
                    }
                  }}
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div className="caldn">{d}</div>
                  {missionCount > 0 && (
                    <div
                      className="cev g"
                      style={{
                        fontSize: '11px',
                        textAlign: 'center',
                        padding: '4px 0',
                        marginTop: '6px',
                        fontWeight: 'bold',
                        borderRadius: '6px'
                      }}
                    >
                      🚀 {missionCount} Mission{missionCount > 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              );
            })}
            {suffixCells.map(d => (
              <div className="cald oth" key={`suf-${d}`}>
                <div className="caldn">{d}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <div className="ch">
            <div className="ct">Upcoming Sessions</div>
            <span className="ld"></span>
          </div>
          {data.schedules.map((s, idx) => (
            <div style={{ padding: '9px 0', borderBottom: '1px solid var(--br)' }} key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '13px' }}>{s.mission}</div>
                  <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '1px' }}>{s.school} · {s.grade}</div>
                </div>
                <span className={`badge ${bclass(s.status)}`}>{s.status}</span>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '4px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span>📅 {s.date} {s.time}</span>
                <span className={s.half === 'Half A' ? 'half-a' : 'half-b'}>{s.half}</span>
              </div>
            </div>
          ))}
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
            <div className="sbt">SCAI Space</div>
            <div className="sbs">Powered by SwiftAI Academy</div>
          </div>
        </div>
        <div className="sbn">
          <div className="sbs2">Main Menu</div>
          {navItems.map(n => (
            <div key={n.id} className={`ni ${currentPage === n.id ? 'on' : ''}`} onClick={() => { setCurrentPage(n.id); setActiveTab(0); }}>
              <span className="nic">{n.ic}</span>
              {n.lb}
              {n.n > 0 && <span className="nbg">{n.n}</span>}
            </div>
          ))}
        </div>
        <div className="sbf" style={{ cursor: 'pointer' }} onClick={openDrawer}>
          <div className="av amd" style={{ background: 'linear-gradient(135deg,#1B3FA0,#7C3AED)' }}>CA</div>
          <div>
            <div className="sbu">CG Admin</div>
            <div className="sbr">User Menu ➔</div>
          </div>
        </div>
      </div>
      
      <div className="mn">
        <div className="tb">
          <div>
            <div className="tbt">{pageTitles[currentPage]}</div>
            <div className="tbs">SCAI Space Platform</div>
          </div>
          <div className="tba">
            {currentPage === 'inventory' && activeTab === 0 && (
              <button className="btn bp bsm" onClick={() => setIsAddInvOpen(true)}>+ Add Component</button>
            )}
            <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'linear-gradient(135deg,#1B3FA0,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px', fontWeight: 700 }}>
              CA
            </div>
          </div>
        </div>
        
        <div className="pg">
          {currentPage === 'dashboard' && renderDashboard()}
          {currentPage === 'inventory' && renderInventory()}
          {currentPage === 'training' && renderTraining()}
          {currentPage === 'registry' && renderRegistry()}
          {currentPage === 'analytics' && renderAnalytics()}
          {currentPage === 'missions' && renderMissionsSchedule()}
        </div>
      </div>

      {/* Add Inventory Modal */}
      <Modal isOpen={isAddInvOpen} onClose={() => setIsAddInvOpen(false)} title="+ Add Component">
        <form onSubmit={addInventoryItem}>
          <div className="fc">
            <div>
              <label className="lbl">Component Name</label>
              <input className="inp" placeholder="e.g., Arduino UNO R3" value={newInv.name} onChange={e => setNewInv({ ...newInv, name: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">SKU</label>
                <input className="inp" placeholder="ARD-011" value={newInv.sku} onChange={e => setNewInv({ ...newInv, sku: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Category</label>
                <select className="fsel" style={{ width: '100%' }} value={newInv.cat} onChange={e => setNewInv({ ...newInv, cat: e.target.value })}>
                  <option>Microcontroller</option>
                  <option>Robotics</option>
                  <option>Sensors</option>
                  <option>Components</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">School</label>
                <select className="fsel" style={{ width: '100%' }} value={newInv.school} onChange={e => setNewInv({ ...newInv, school: e.target.value })}>
                  {data.schools.map(s => <option key={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="lbl">Qty Shipped</label>
                <input className="inp" type="number" placeholder="0" value={newInv.shipped} onChange={e => setNewInv({ ...newInv, shipped: e.target.value })} />
              </div>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsAddInvOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Save</button>
          </div>
        </form>
      </Modal>

      {/* Create Training Batch Modal */}
      <Modal isOpen={isCreateBatchOpen} onClose={() => setIsCreateBatchOpen(false)} title="Create Training Batch">
        <form onSubmit={createBatch}>
          <div className="fc">
            <div>
              <label className="lbl">Batch Name</label>
              <input className="inp" placeholder="e.g., Batch MH-02" value={newBatch.name} onChange={e => setNewBatch({ ...newBatch, name: e.target.value })} />
            </div>
            <div>
              <label className="lbl">School</label>
              <select className="fsel" style={{ width: '100%' }} value={newBatch.school} onChange={e => setNewBatch({ ...newBatch, school: e.target.value })}>
                {data.schools.map(s => <option key={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="lbl">Topic</label>
              <input className="inp" placeholder="Training topic" value={newBatch.topic} onChange={e => setNewBatch({ ...newBatch, topic: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">Date</label>
                <input className="inp" type="date" value={newBatch.date} onChange={e => setNewBatch({ ...newBatch, date: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Mode</label>
                <select className="fsel" style={{ width: '100%' }} value={newBatch.mode} onChange={e => setNewBatch({ ...newBatch, mode: e.target.value })}>
                  <option>Offline</option>
                  <option>Online</option>
                </select>
              </div>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsCreateBatchOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Create</button>
          </div>
        </form>
      </Modal>

      {/* Add School Modal */}
      <Modal isOpen={isAddSchoolOpen} onClose={() => setIsAddSchoolOpen(false)} title="Onboard New School">
        <form onSubmit={handleAddSchool}>
          <div className="fc">
            <div>
              <label className="lbl">School Name</label>
              <input className="inp" placeholder="St. Xavier's School" value={newSchool.name} onChange={e => setNewSchool({ ...newSchool, name: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">City</label>
                <input className="inp" placeholder="Mumbai" value={newSchool.city} onChange={e => setNewSchool({ ...newSchool, city: e.target.value })} />
              </div>
              <div>
                <label className="lbl">State</label>
                <input className="inp" placeholder="Maharashtra" value={newSchool.state} onChange={e => setNewSchool({ ...newSchool, state: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="lbl">Grades Offered</label>
              <select className="fsel" style={{ width: '100%' }} value={newSchool.grade} onChange={e => setNewSchool({ ...newSchool, grade: e.target.value })}>
                <option>VI–VIII</option>
                <option>IX–XII</option>
                <option>I–V</option>
              </select>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsAddSchoolOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Onboard</button>
          </div>
        </form>
      </Modal>

      {/* Edit School Modal */}
      <Modal isOpen={!!editSchoolItem} onClose={() => setEditSchoolItem(null)} title="Edit School Details">
        {editSchoolItem && (
          <form onSubmit={handleEditSchool}>
            <div className="fc">
              <div>
                <label className="lbl">School Name</label>
                <input className="inp" value={editSchoolItem.name} onChange={e => setEditSchoolItem({ ...editSchoolItem, name: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
                <div>
                  <label className="lbl">City</label>
                  <input className="inp" value={editSchoolItem.city} onChange={e => setEditSchoolItem({ ...editSchoolItem, city: e.target.value })} />
                </div>
                <div>
                  <label className="lbl">State</label>
                  <input className="inp" value={editSchoolItem.state} onChange={e => setEditSchoolItem({ ...editSchoolItem, state: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="lbl">Grades Offered</label>
                <select className="fsel" style={{ width: '100%' }} value={editSchoolItem.grade} onChange={e => setEditSchoolItem({ ...editSchoolItem, grade: e.target.value })}>
                  <option>VI–VIII</option>
                  <option>IX–XII</option>
                  <option>I–V</option>
                </select>
              </div>
            </div>
            <div className="mfr">
              <button className="btn bs" type="button" onClick={() => setEditSchoolItem(null)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Add Teacher Modal */}
      <Modal isOpen={isAddTeacherOpen} onClose={() => setIsAddTeacherOpen(false)} title="Register New Teacher">
        <form onSubmit={handleAddTeacher}>
          <div className="fc">
            <div>
              <label className="lbl">Teacher Name</label>
              <input className="inp" placeholder="Sarah Jenkins" value={newTeacher.name} onChange={e => setNewTeacher({ ...newTeacher, name: e.target.value })} />
            </div>
            <div>
              <label className="lbl">School Affiliation</label>
              <select className="fsel" style={{ width: '100%' }} value={newTeacher.school} onChange={e => setNewTeacher({ ...newTeacher, school: e.target.value })}>
                <option value="">Select School</option>
                {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">Subject</label>
                <input className="inp" placeholder="Science" value={newTeacher.subject} onChange={e => setNewTeacher({ ...newTeacher, subject: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Mobile</label>
                <input className="inp" placeholder="98765•••10" value={newTeacher.mobile} onChange={e => setNewTeacher({ ...newTeacher, mobile: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">Grade</label>
                <input className="inp" placeholder="VII" value={newTeacher.grade} onChange={e => setNewTeacher({ ...newTeacher, grade: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Training</label>
                <select className="fsel" style={{ width: '100%' }} value={newTeacher.training} onChange={e => setNewTeacher({ ...newTeacher, training: e.target.value })}>
                  <option>Completed</option>
                  <option>Scheduled</option>
                  <option>Pending</option>
                </select>
              </div>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsAddTeacherOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Register</button>
          </div>
        </form>
      </Modal>

      {/* Edit Teacher Modal */}
      <Modal isOpen={!!editTeacherItem} onClose={() => setEditTeacherItem(null)} title="Edit Teacher Info">
        {editTeacherItem && (
          <form onSubmit={handleEditTeacher}>
            <div className="fc">
              <div>
                <label className="lbl">Teacher Name</label>
                <input className="inp" value={editTeacherItem.name} onChange={e => setEditTeacherItem({ ...editTeacherItem, name: e.target.value })} />
              </div>
              <div>
                <label className="lbl">School Affiliation</label>
                <select className="fsel" style={{ width: '100%' }} value={editTeacherItem.school} onChange={e => setEditTeacherItem({ ...editTeacherItem, school: e.target.value })}>
                  {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
                <div>
                  <label className="lbl">Subject</label>
                  <input className="inp" value={editTeacherItem.subject} onChange={e => setEditTeacherItem({ ...editTeacherItem, subject: e.target.value })} />
                </div>
                <div>
                  <label className="lbl">Mobile</label>
                  <input className="inp" value={editTeacherItem.mobile} onChange={e => setEditTeacherItem({ ...editTeacherItem, mobile: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
                <div>
                  <label className="lbl">Grade</label>
                  <input className="inp" value={editTeacherItem.grade} onChange={e => setEditTeacherItem({ ...editTeacherItem, grade: e.target.value })} />
                </div>
                <div>
                  <label className="lbl">Training</label>
                  <select className="fsel" style={{ width: '100%' }} value={editTeacherItem.training} onChange={e => setEditTeacherItem({ ...editTeacherItem, training: e.target.value })}>
                    <option>Completed</option>
                    <option>Scheduled</option>
                    <option>Pending</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mfr">
              <button className="btn bs" type="button" onClick={() => setEditTeacherItem(null)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Add Student Modal */}
      <Modal isOpen={isAddStudentOpen} onClose={() => setIsAddStudentOpen(false)} title="Register New Student">
        <form onSubmit={handleAddStudent}>
          <div className="fc">
            <div>
              <label className="lbl">Student Name</label>
              <input className="inp" placeholder="Sarah Jenkins" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} />
            </div>
            <div>
              <label className="lbl">School</label>
              <select className="fsel" style={{ width: '100%' }} value={newStudent.school} onChange={e => setNewStudent({ ...newStudent, school: e.target.value })}>
                <option value="">Select School</option>
                {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
              <div>
                <label className="lbl">Grade</label>
                <input className="inp" placeholder="VII-A" value={newStudent.grade} onChange={e => setNewStudent({ ...newStudent, grade: e.target.value })} />
              </div>
              <div>
                <label className="lbl">Progress (%)</label>
                <input className="inp" type="number" min="0" max="100" placeholder="0" value={newStudent.progress} onChange={e => setNewStudent({ ...newStudent, progress: e.target.value })} />
              </div>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsAddStudentOpen(false)}>Cancel</button>
            <button className="btn bp" type="submit">Register</button>
          </div>
        </form>
      </Modal>

      {/* Edit Student Modal */}
      <Modal isOpen={!!editStudentItem} onClose={() => setEditStudentItem(null)} title="Edit Student Profile">
        {editStudentItem && (
          <form onSubmit={handleEditStudent}>
            <div className="fc">
              <div>
                <label className="lbl">Student Name</label>
                <input className="inp" value={editStudentItem.name} onChange={e => setEditStudentItem({ ...editStudentItem, name: e.target.value })} />
              </div>
              <div>
                <label className="lbl">School</label>
                <select className="fsel" style={{ width: '100%' }} value={editStudentItem.school} onChange={e => setEditStudentItem({ ...editStudentItem, school: e.target.value })}>
                  {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
                <div>
                  <label className="lbl">Grade</label>
                  <input className="inp" value={editStudentItem.grade} onChange={e => setEditStudentItem({ ...editStudentItem, grade: e.target.value })} />
                </div>
                <div>
                  <label className="lbl">Progress (%)</label>
                  <input className="inp" type="number" min="0" max="100" value={editStudentItem.progress} onChange={e => setEditStudentItem({ ...editStudentItem, progress: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '18px' }}>
              <button className="btn bs" type="button" onClick={() => setEditStudentItem(null)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>

      {/* School Drill Down Modal */}
      {selectedSchoolDetails && (
        <Modal isOpen={!!selectedSchoolDetails} onClose={() => setSelectedSchoolDetails(null)} title={`🏫 ${selectedSchoolDetails.name} — Users list`}>
          <div className="fc" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
            <div style={{ fontSize: '13px', color: 'var(--t2)', marginBottom: '14px' }}>
              📍 {selectedSchoolDetails.city}, {selectedSchoolDetails.state} · Grade: {selectedSchoolDetails.grade} · Status: {selectedSchoolDetails.status}
            </div>

            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '8px', borderBottom: '1px solid var(--br)', paddingBottom: '4px' }}>
                Teachers ({teachers.filter(t => t.school === selectedSchoolDetails.name).length})
              </div>
              <div className="tw" style={{ background: 'var(--bg)', borderRadius: 'var(--rad)' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Grade</th>
                      <th>Mobile</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teachers.filter(t => t.school === selectedSchoolDetails.name).map(t => (
                      <tr key={t.id}>
                        <td style={{ fontWeight: 600 }}>{t.name}</td>
                        <td>{t.subject}</td>
                        <td>{t.grade}</td>
                        <td style={{ fontFamily: 'monospace', fontSize: '11px' }}>{t.mobile}</td>
                      </tr>
                    ))}
                    {teachers.filter(t => t.school === selectedSchoolDetails.name).length === 0 && (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', color: 'var(--t2)', padding: '12px' }}>No teachers registered.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '8px', borderBottom: '1px solid var(--br)', paddingBottom: '4px' }}>
                Students ({students.filter(s => s.school === selectedSchoolDetails.name).length})
              </div>
              <div className="tw" style={{ background: 'var(--bg)', borderRadius: 'var(--rad)' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Grade</th>
                      <th>Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.filter(s => s.school === selectedSchoolDetails.name).map(s => (
                      <tr key={s.id}>
                        <td style={{ fontWeight: 600 }}>{s.name}</td>
                        <td>{s.grade}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className="pb" style={{ width: '80px', height: '6px' }}>
                              <div className="pf g" style={{ width: `${s.progress}%` }}></div>
                            </div>
                            <span>{s.progress}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {students.filter(s => s.school === selectedSchoolDetails.name).length === 0 && (
                      <tr>
                        <td colSpan="3" style={{ textAlign: 'center', color: 'var(--t2)', padding: '12px' }}>No students registered.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="mfr" style={{ marginTop: '18px' }}>
            <button className="btn bp" onClick={() => setSelectedSchoolDetails(null)}>Close</button>
          </div>
        </Modal>
      )}

      {/* Calendar Day Detail Modal */}
      {selectedCalDay && (() => {
        const dayStr = `2026-06-${String(selectedCalDay).padStart(2, '0')}`;
        const daySchedules = data.schedules.filter(s => s.date === dayStr);
        
        // Group by school
        const schoolGroups = {};
        daySchedules.forEach(s => {
          if (!schoolGroups[s.school]) {
            schoolGroups[s.school] = [];
          }
          schoolGroups[s.school].push(s);
        });

        return (
          <Modal isOpen={!!selectedCalDay} onClose={() => setSelectedCalDay(null)} title={`🗓️ June ${selectedCalDay}, 2026 — Schedule details`}>
            <div className="fc" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
              <div style={{ fontSize: '13px', color: 'var(--t2)', marginBottom: '14px' }}>
                Schools and session details scheduled for this day
              </div>
              {Object.keys(schoolGroups).map(schoolName => {
                const schoolSchedules = schoolGroups[schoolName];
                
                // Group by grade within the school
                const gradeGroups = {};
                schoolSchedules.forEach(s => {
                  if (!gradeGroups[s.grade]) {
                    gradeGroups[s.grade] = [];
                  }
                  gradeGroups[s.grade].push(s);
                });

                return (
                  <div key={schoolName} className="card" style={{ marginBottom: '14px', borderLeft: '4px solid var(--p)', background: 'var(--bg)' }}>
                    <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '8px', color: 'var(--tx)' }}>🏫 {schoolName}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {Object.keys(gradeGroups).map(grade => {
                        const gradeMissions = gradeGroups[grade];
                        return (
                          <div key={grade} style={{ fontSize: '13px', paddingLeft: '8px', borderLeft: '2px solid var(--br)' }}>
                            <strong>Grade {grade}:</strong> {gradeMissions.length} Session{gradeMissions.length > 1 ? 's' : ''}
                            <div style={{ color: 'var(--t2)', fontSize: '12px', marginTop: '2px' }}>
                              {gradeMissions.map((gm, idx) => (
                                <div key={idx}>• {gm.mission} ({gm.half} · {gm.time})</div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {daySchedules.length === 0 && (
                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--t2)' }}>
                  No sessions scheduled for this date.
                </div>
              )}
            </div>
            <div className="mfr" style={{ marginTop: '18px' }}>
              <button className="btn bp" onClick={() => setSelectedCalDay(null)}>Close</button>
            </div>
          </Modal>
        );
      })()}
    </div>
  );
};
