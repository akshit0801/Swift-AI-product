import React, { useState } from 'react';
import { BirdSvgWhite as WhiteBird } from '../SVGIcons';
import { Modal } from '../Modal';

export const SuperAdminView = ({
  admins,
  setAdmins,
  schools,
  setSchools,
  teachers,
  setTeachers,
  students,
  setStudents,
  onLogout,
  showToast,
  openDrawer
}) => {
  const [currentPage, setCurrentPage] = useState('admins'); // 'admins' | 'directory'
  const [activeDirectoryTab, setActiveDirectoryTab] = useState(0); // 0: Schools, 1: Teachers, 2: Students

  // Modal triggers
  const [isCreateAdminOpen, setIsCreateAdminOpen] = useState(false);
  const [isAddSchoolOpen, setIsAddSchoolOpen] = useState(false);
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);

  // Form states
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '', role: 'cg', schoolManagement: true, teacherManagement: true });
  const [newSchool, setNewSchool] = useState({ name: '', city: '', state: '', grade: 'VI–VIII' });
  const [newTeacher, setNewTeacher] = useState({ name: '', school: '', subject: 'Science', mobile: '98765•••10', grade: 'VII', training: 'Completed' });

  // Edit item states
  const [editSchoolItem, setEditSchoolItem] = useState(null);
  const [editTeacherItem, setEditTeacherItem] = useState(null);
  const [editStudentItem, setEditStudentItem] = useState(null);

  // Edit submit handlers
  const handleEditSchoolSubmit = (e) => {
    e.preventDefault();
    if (!editSchoolItem.name || !editSchoolItem.city || !editSchoolItem.state) {
      showToast('Please fill all fields', 'r');
      return;
    }
    setSchools(prev => prev.map(s => s.id === editSchoolItem.id ? editSchoolItem : s));
    setEditSchoolItem(null);
    showToast('School updated successfully!', 'g');
  };

  const handleEditTeacherSubmit = (e) => {
    e.preventDefault();
    if (!editTeacherItem.name || !editTeacherItem.school) {
      showToast('Please fill all fields', 'r');
      return;
    }
    setTeachers(prev => prev.map(t => t.id === editTeacherItem.id ? editTeacherItem : t));
    setEditTeacherItem(null);
    showToast('Teacher updated successfully!', 'g');
  };

  const handleEditStudentSubmit = (e) => {
    e.preventDefault();
    if (!editStudentItem.name || !editStudentItem.school || !editStudentItem.grade) {
      showToast('Please fill all fields', 'r');
      return;
    }
    setStudents(prev => prev.map(s => s.id === editStudentItem.id ? editStudentItem : s));
    setEditStudentItem(null);
    showToast('Student updated successfully!', 'g');
  };

  // Add handlers
  const handleCreateAdmin = (e) => {
    e.preventDefault();
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password) {
      showToast('Please fill all fields', 'r');
      return;
    }
    const admin = {
      id: admins.length + 1,
      name: newAdmin.name,
      email: newAdmin.email,
      role: newAdmin.role,
      schoolManagement: newAdmin.schoolManagement,
      teacherManagement: newAdmin.teacherManagement
    };
    setAdmins(prev => [...prev, admin]);
    setIsCreateAdminOpen(false);
    setNewAdmin({ name: '', email: '', password: '', role: 'cg', schoolManagement: true, teacherManagement: true });
    showToast('Admin user created successfully!', 'g');
  };

  const handleAddSchool = (e) => {
    e.preventDefault();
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

  const handleAddTeacher = (e) => {
    e.preventDefault();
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

  // Delete handlers
  const deleteAdmin = (id) => {
    setAdmins(prev => prev.filter(a => a.id !== id));
    showToast('Admin deleted.', 'g');
  };

  const deleteSchool = (id) => {
    setSchools(prev => prev.filter(s => s.id !== id));
    showToast('School deleted.', 'g');
  };

  const deleteTeacher = (id) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
    showToast('Teacher deleted.', 'g');
  };

  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    showToast('Student deleted.', 'g');
  };

  // Toggle permissions
  const togglePermission = (adminId, type) => {
    setAdmins(prev => prev.map(a => {
      if (a.id === adminId) {
        return {
          ...a,
          [type]: !a[type]
        };
      }
      return a;
    }));
    showToast('Permissions updated.', 'g');
  };

  const navItems = [
    { id: 'admins', ic: '🛡️', lb: 'Manage Admins' },
    { id: 'directory', ic: '📁', lb: 'User Directory' }
  ];

  return (
    <div className="al fade">
      <div className="sb">
        <div className="sbl">
          <WhiteBird />
          <div style={{ marginLeft: '6px' }}>
            <div className="sbt">SCAI Super</div>
            <div className="sbs">Super Admin Dashboard</div>
          </div>
        </div>
        <div className="sbn">
          <div className="sbs2">Super Menu</div>
          {navItems.map(n => (
            <div key={n.id} className={`ni ${currentPage === n.id ? 'on' : ''}`} onClick={() => setCurrentPage(n.id)}>
              <span className="nic">{n.ic}</span>
              {n.lb}
            </div>
          ))}
        </div>
        <div className="sbf" style={{ cursor: 'pointer' }} onClick={openDrawer}>
          <div className="av amd" style={{ background: 'linear-gradient(135deg,#DC2626,#EF4444)' }}>SA</div>
          <div>
            <div className="sbu">Super Admin</div>
            <div className="sbr">User Menu ➔</div>
          </div>
        </div>
      </div>

      <div className="mn">
        <div className="tb">
          <div>
            <div className="tbt">{currentPage === 'admins' ? 'Admin Management' : 'User Directory'}</div>
            <div className="tbs">SCAI Space Platform Controls</div>
          </div>
          <div className="tba">
            {currentPage === 'admins' && (
              <button className="btn bp bsm" onClick={() => setIsCreateAdminOpen(true)}>+ Create Admin</button>
            )}
            {currentPage === 'directory' && activeDirectoryTab === 0 && (
              <button className="btn bp bsm" onClick={() => setIsAddSchoolOpen(true)}>+ Add School</button>
            )}
            {currentPage === 'directory' && activeDirectoryTab === 1 && (
              <button className="btn bp bsm" onClick={() => setIsAddTeacherOpen(true)}>+ Register Teacher</button>
            )}
          </div>
        </div>

        <div className="pg">
          {currentPage === 'admins' ? (
            <div className="card fade">
              <div className="ch">
                <div className="ct">Active Platform Admins</div>
                <span className="badge bgb">{admins.length} Admins</span>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Allow School Management</th>
                      <th>Allow Teacher Management</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.map(a => (
                      <tr key={a.id}>
                        <td><div style={{ fontWeight: 600 }}>{a.name}</div></td>
                        <td>{a.email}</td>
                        <td>
                          <span className={`badge ${a.role === 'cg' ? 'bgb' : 'bgp'}`}>
                            {a.role === 'cg' ? 'CG Admin' : 'School Admin'}
                          </span>
                        </td>
                        <td>
                          <label className="chip cursor-pointer">
                            <input
                              type="checkbox"
                              checked={a.schoolManagement}
                              onChange={() => togglePermission(a.id, 'schoolManagement')}
                              style={{ marginRight: '5px', cursor: 'pointer' }}
                            />
                            School Manage
                          </label>
                        </td>
                        <td>
                          <label className="chip cursor-pointer">
                            <input
                              type="checkbox"
                              checked={a.teacherManagement}
                              onChange={() => togglePermission(a.id, 'teacherManagement')}
                              style={{ marginRight: '5px', cursor: 'pointer' }}
                            />
                            Teacher Manage
                          </label>
                        </td>
                        <td>
                          <button className="btn br2 bsm" onClick={() => deleteAdmin(a.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="fade">
              <div className="tabs">
                <div className={`tab ${activeDirectoryTab === 0 ? 'on' : ''}`} onClick={() => setActiveDirectoryTab(0)}>Schools</div>
                <div className={`tab ${activeDirectoryTab === 1 ? 'on' : ''}`} onClick={() => setActiveDirectoryTab(1)}>Teachers</div>
                <div className={`tab ${activeDirectoryTab === 2 ? 'on' : ''}`} onClick={() => setActiveDirectoryTab(2)}>Students</div>
              </div>

              {activeDirectoryTab === 0 && (
                <div className="card">
                  <div className="tw">
                    <table>
                      <thead>
                        <tr>
                          <th>School Name</th>
                          <th>Location</th>
                          <th>Grades</th>
                          <th>Missions</th>
                          <th>Score</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {schools.map(s => (
                          <tr key={s.id}>
                            <td><strong>{s.name}</strong></td>
                            <td>{s.city}, {s.state}</td>
                            <td>{s.grade}</td>
                            <td>{s.missions}</td>
                            <td>{s.score}%</td>
                            <td><span className={`badge ${s.status === 'Active' ? 'bgg' : 'bga'}`}>{s.status}</span></td>
                            <td>
                              <button className="btn bs bsm" style={{ marginRight: '5px' }} onClick={() => setEditSchoolItem(s)}>Edit</button>
                              <button className="btn br2 bsm" onClick={() => deleteSchool(s.id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeDirectoryTab === 1 && (
                <div className="card">
                  <div className="tw">
                    <table>
                      <thead>
                        <tr>
                          <th>Teacher</th>
                          <th>School</th>
                          <th>Subject</th>
                          <th>Grade</th>
                          <th>Mobile</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teachers.map(t => (
                          <tr key={t.id}>
                            <td><strong>{t.name}</strong></td>
                            <td>{t.school}</td>
                            <td>{t.subject}</td>
                            <td>{t.grade}</td>
                            <td><code>{t.mobile}</code></td>
                            <td>
                              <button className="btn bs bsm" style={{ marginRight: '5px' }} onClick={() => setEditTeacherItem(t)}>Edit</button>
                              <button className="btn br2 bsm" onClick={() => deleteTeacher(t.id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeDirectoryTab === 2 && (
                <div className="card">
                  <div className="tw">
                    <table>
                      <thead>
                        <tr>
                          <th>Student</th>
                          <th>School</th>
                          <th>Grade</th>
                          <th>Progress</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map(s => (
                          <tr key={s.id}>
                            <td><strong>{s.name}</strong></td>
                            <td>{s.school}</td>
                            <td>{s.grade}</td>
                            <td>{s.progress}%</td>
                            <td>
                              <button className="btn bs bsm" style={{ marginRight: '5px' }} onClick={() => setEditStudentItem(s)}>Edit</button>
                              <button className="btn br2 bsm" onClick={() => deleteStudent(s.id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add Admin Modal */}
      <Modal isOpen={isCreateAdminOpen} onClose={() => setIsCreateAdminOpen(false)} title="Create Admin User">
        <form onSubmit={handleCreateAdmin}>
          <div className="fc">
            <div>
              <label className="lbl">Full Name</label>
              <input className="inp" placeholder="John Doe" value={newAdmin.name} onChange={e => setNewAdmin({ ...newAdmin, name: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Email Address</label>
              <input className="inp" type="email" placeholder="admin@domain.com" value={newAdmin.email} onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Password</label>
              <input className="inp" type="password" placeholder="••••••••" value={newAdmin.password} onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })} />
            </div>
            <div>
              <label className="lbl">Role Type</label>
              <select className="fsel" style={{ width: '100%' }} value={newAdmin.role} onChange={e => setNewAdmin({ ...newAdmin, role: e.target.value })}>
                <option value="cg">CG Admin (ConveGenius Platform)</option>
                <option value="school">School Admin (Principal/Operations)</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>
                <input type="checkbox" checked={newAdmin.schoolManagement} onChange={e => setNewAdmin({ ...newAdmin, schoolManagement: e.target.checked })} />
                Allow School Manage
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>
                <input type="checkbox" checked={newAdmin.teacherManagement} onChange={e => setNewAdmin({ ...newAdmin, teacherManagement: e.target.checked })} />
                Allow Teacher Manage
              </label>
            </div>
          </div>
          <div className="mfr">
            <button className="btn bs" type="button" onClick={() => setIsCreateAdminOpen(false)}>Cancel</button>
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
      {/* Edit School Modal */}
      <Modal isOpen={!!editSchoolItem} onClose={() => setEditSchoolItem(null)} title="Edit School Details">
        {editSchoolItem && (
          <form onSubmit={handleEditSchoolSubmit}>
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

      {/* Edit Teacher Modal */}
      <Modal isOpen={!!editTeacherItem} onClose={() => setEditTeacherItem(null)} title="Edit Teacher Info">
        {editTeacherItem && (
          <form onSubmit={handleEditTeacherSubmit}>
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

      {/* Edit Student Modal */}
      <Modal isOpen={!!editStudentItem} onClose={() => setEditStudentItem(null)} title="Edit Student Profile">
        {editStudentItem && (
          <form onSubmit={handleEditStudentSubmit}>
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
            <div className="mfr">
              <button className="btn bs" type="button" onClick={() => setEditStudentItem(null)}>Cancel</button>
              <button className="btn bp" type="submit">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
