export const DATA = {
  schools: [
    { id: 1, name: 'Sunrise Public School', city: 'Mumbai', state: 'Maharashtra', students: 187, teachers: 8, grade: 'VI–VIII', status: 'Active', setup: 'Complete', missions: 12, score: 84 },
    { id: 2, name: 'Delhi Model School', city: 'New Delhi', state: 'Delhi', students: 210, teachers: 9, grade: 'VI–VIII', status: 'Active', setup: 'Complete', missions: 9, score: 78 },
    { id: 3, name: 'Greenwood Academy', city: 'Bangalore', state: 'Karnataka', students: 165, teachers: 7, grade: 'VI–VIII', status: 'Active', setup: 'Partial', missions: 7, score: 71 },
    { id: 4, name: "St. Mary's School", city: 'Chennai', state: 'Tamil Nadu', students: 198, teachers: 8, grade: 'VI–VIII', status: 'Active', setup: 'Complete', missions: 11, score: 81 },
    { id: 5, name: 'Heritage School', city: 'Hyderabad', state: 'Telangana', students: 87, teachers: 4, grade: 'VI–VIII', status: 'Onboarding', setup: 'Pending', missions: 3, score: 62 },
  ],
  inventory: [
    { id: 1, name: 'Arduino UNO R3', sku: 'ARD-001', cat: 'Microcontroller', school: 'Sunrise Public School', shipped: 20, recv: 20, cond: 'Good', status: 'Active' },
    { id: 2, name: 'LED Pack (Mixed)', sku: 'LED-002', cat: 'Components', school: 'Delhi Model School', shipped: 200, recv: 195, cond: 'Good', status: 'Active' },
    { id: 3, name: 'Servo Motor SG90', sku: 'SRV-003', cat: 'Robotics', school: 'Greenwood Academy', shipped: 30, recv: 28, cond: 'Good', status: 'Active' },
    { id: 4, name: 'Ultrasonic Sensor HC-SR04', sku: 'SEN-004', cat: 'Sensors', school: 'Sunrise Public School', shipped: 25, recv: 25, cond: 'Good', status: 'Active' },
    { id: 5, name: 'Jumper Wires Pack', sku: 'JMP-005', cat: 'Components', school: "St. Mary's School", shipped: 100, recv: 100, cond: 'Good', status: 'Active' },
    { id: 6, name: 'Breadboard 830pt', sku: 'BRD-006', cat: 'Components', school: 'Heritage School', shipped: 20, recv: 18, cond: 'Good', status: 'Active' },
    { id: 7, name: 'Chromebook Lenovo 300e', sku: 'CHR-007', cat: 'Hardware', school: 'Sunrise Public School', shipped: 20, recv: 20, cond: 'Good', status: 'Active' },
    { id: 8, name: 'Raspberry Pi 4B', sku: 'RPI-008', cat: 'Microcontroller', school: 'Delhi Model School', shipped: 5, recv: 4, cond: 'Partial Damage', status: 'Flagged' },
    { id: 9, name: 'IR Sensor Module', sku: 'SEN-009', cat: 'Sensors', school: "St. Mary's School", shipped: 30, recv: 30, cond: 'Good', status: 'Active' },
    { id: 10, name: 'DC Motor + L298N', sku: 'MOT-010', cat: 'Robotics', school: 'Greenwood Academy', shipped: 15, recv: 12, cond: 'Good', status: 'Low Stock' },
  ],
  tickets: [
    { id: 'TKT-001', school: 'Sunrise Public School', component: 'Arduino UNO R3', qty: 3, type: 'Replacement', urgency: 'High', status: 'Open', desc: 'Three units stopped working after session 5', date: '2026-06-20' },
    { id: 'TKT-002', school: 'Delhi Model School', component: 'Raspberry Pi 4B', qty: 1, type: 'Repair', urgency: 'Medium', status: 'In Progress', desc: 'One unit has damaged USB port', date: '2026-06-18' },
    { id: 'TKT-003', school: 'Greenwood Academy', component: 'DC Motor + L298N', qty: 3, type: 'Resupply', urgency: 'Low', status: 'Resolved', desc: 'Additional stock needed for new batch', date: '2026-06-10' },
    { id: 'TKT-004', school: 'Heritage School', component: 'Jumper Wires', qty: 50, type: 'Resupply', urgency: 'Medium', status: 'Open', desc: 'Initial supply running low', date: '2026-06-24' },
  ],
  trainings: [
    { id: 1, batch: 'Batch MH-01', school: 'Sunrise Public School', teachers: 'Priya Sharma, Ankit Desai', topic: 'Digital Missions 1–8', trainer: 'Rajan Mehta', date: '2026-07-05', mode: 'Offline', status: 'Scheduled' },
    { id: 2, batch: 'Batch DL-01', school: 'Delhi Model School', teachers: 'Sunita Rao, Vikas Kumar', topic: 'Hands-On + Swiftee', trainer: 'Aisha Khan', date: '2026-07-08', mode: 'Online', status: 'Scheduled' },
    { id: 3, batch: 'Batch KA-01', school: 'Greenwood Academy', teachers: 'Deepa Nair', topic: 'Digital Missions 1–8', trainer: 'Rajan Mehta', date: '2026-06-15', mode: 'Offline', status: 'Completed' },
    { id: 4, batch: 'Batch TN-01', school: "St. Mary's School", teachers: 'Mary Joseph, Thomas Mathew', topic: 'Full Platform Orientation', trainer: 'Aisha Khan', date: '2026-06-22', mode: 'Offline', status: 'Completed' },
    { id: 5, batch: 'Batch TS-01', school: 'Heritage School', teachers: 'Ramesh Babu', topic: 'Digital Missions 1–8', trainer: 'Rajan Mehta', date: '2026-07-12', mode: 'Online', status: 'Scheduled' },
  ],
  teachers: [
    { id: 1, name: 'Priya Sharma', school: 'Sunrise Public School', subject: 'Science', mobile: '98765•••10', training: 'Completed', grade: 'VII' },
    { id: 2, name: 'Ankit Desai', school: 'Sunrise Public School', subject: 'Maths', mobile: '98765•••11', training: 'Completed', grade: 'VI' },
    { id: 3, name: 'Sunita Rao', school: 'Delhi Model School', subject: 'Science', mobile: '98765•••12', training: 'Scheduled', grade: 'VIII' },
    { id: 4, name: 'Vikas Kumar', school: 'Delhi Model School', subject: 'Computer', mobile: '98765•••13', training: 'Completed', grade: 'VII' },
    { id: 5, name: 'Deepa Nair', school: 'Greenwood Academy', subject: 'Science', mobile: '98765•••14', training: 'Completed', grade: 'VI' },
    { id: 6, name: 'Mary Joseph', school: "St. Mary's School", subject: 'Maths', mobile: '98765•••15', training: 'Completed', grade: 'VII' },
    { id: 7, name: 'Thomas Mathew', school: "St. Mary's School", subject: 'Science', mobile: '98765•••16', training: 'Completed', grade: 'VIII' },
    { id: 8, name: 'Ramesh Babu', school: 'Heritage School', subject: 'Computer', mobile: '98765•••17', training: 'Scheduled', grade: 'VI' },
  ],
  missions: [
    { id: 1, name: 'Mission 1: Hello AI', type: 'digital', topic: 'AI Basics', grade: 'VI', dur: 45, skills: ['AI Literacy', 'Curiosity'] },
    { id: 2, name: 'Mission 2: Data Patterns', type: 'digital', topic: 'Data Science', grade: 'VI', dur: 45, skills: ['Analysis', 'Observation'] },
    { id: 3, name: 'Mission 3: Robot Builder', type: 'hands-on', topic: 'Robotics', grade: 'VI', dur: 60, skills: ['Robotics', 'Teamwork'] },
    { id: 4, name: 'Mission 4: Smart Sensors', type: 'digital', topic: 'IoT', grade: 'VII', dur: 45, skills: ['IoT', 'Problem Solving'] },
    { id: 5, name: 'Mission 5: Circuit Lab', type: 'hands-on', topic: 'Electronics', grade: 'VII', dur: 60, skills: ['Electronics', 'Critical Thinking'] },
    { id: 6, name: 'Mission 6: AI Art Studio', type: 'digital', topic: 'Generative AI', grade: 'VII', dur: 45, skills: ['Creativity', 'AI Tools'] },
    { id: 7, name: 'Mission 7: Voice Bot', type: 'hands-on', topic: 'NLP', grade: 'VIII', dur: 60, skills: ['NLP', 'Communication'] },
    { id: 8, name: 'Mission 8: Data Dashboard', type: 'digital', topic: 'Data Viz', grade: 'VIII', dur: 45, skills: ['Visualization', 'Analysis'] },
  ],
  schedules: [
    { school: 'Sunrise Public School', grade: 'VII-A', half: 'Half A', mission: 'Mission 3: Robot Builder', date: '2026-06-26', time: '09:00', type: 'hands-on', status: 'Live', color: 'g' },
    { school: 'Sunrise Public School', grade: 'VII-A', half: 'Half B', mission: 'Mission 3: Robot Builder', date: '2026-06-26', time: '10:15', type: 'hands-on', status: 'Scheduled', color: 'g' },
    { school: 'Sunrise Public School', grade: 'VI-B', half: 'Half A', mission: 'Mission 2: Data Patterns', date: '2026-06-28', time: '10:00', type: 'digital', status: 'Scheduled', color: 'b' },
    { school: 'Sunrise Public School', grade: 'VI-B', half: 'Half B', mission: 'Mission 2: Data Patterns', date: '2026-06-28', time: '11:00', type: 'digital', status: 'Scheduled', color: 'b' },
    { school: 'Delhi Model School', grade: 'VII-A', half: 'Half A', mission: 'Mission 4: Smart Sensors', date: '2026-06-27', time: '09:00', type: 'digital', status: 'Scheduled', color: 'pu' },
    { school: 'Delhi Model School', grade: 'VII-A', half: 'Half B', mission: 'Mission 4: Smart Sensors', date: '2026-06-27', time: '10:00', type: 'digital', status: 'Scheduled', color: 'pu' },
    { school: 'Greenwood Academy', grade: 'VI-A', half: 'Half A', mission: 'Mission 1: Hello AI', date: '2026-06-30', time: '09:30', type: 'digital', status: 'Scheduled', color: 'c' },
    { school: 'Greenwood Academy', grade: 'VI-A', half: 'Half B', mission: 'Mission 1: Hello AI', date: '2026-06-30', time: '10:30', type: 'digital', status: 'Scheduled', color: 'c' },
    { school: "St. Mary's School", grade: 'VIII-A', half: 'Half A', mission: 'Mission 7: Voice Bot', date: '2026-07-02', time: '10:00', type: 'hands-on', status: 'Scheduled', color: 'a' },
    { school: "St. Mary's School", grade: 'VIII-A', half: 'Half B', mission: 'Mission 7: Voice Bot', date: '2026-07-02', time: '11:30', type: 'hands-on', status: 'Scheduled', color: 'a' },
  ],
};

export const NAMES = ['Aarav K', 'Priya R', 'Vidushi Singh', 'Saanvi M', 'Dhruv K', 'Riya N', 'Arjun J', 'Kavya P', 'Tanish S', 'Meera V', 'Rohan S', 'Naina K', 'Parth S', 'Vani K', 'Aditya M', 'Shruti R', 'Dev M', 'Ananya P', 'Raj K', 'Siya K', 'Trisha N', 'Pranav V', 'Kiara S', 'Mihir R', 'Aryan T', 'Sneha N', 'Divya P', 'Varun N', 'Rishi V', 'Kriti M'];
export const INITS = ['AK', 'PR', 'VS', 'SM', 'DK', 'RN', 'AJ', 'KP', 'TS', 'MV', 'RS', 'NK', 'PS', 'VK', 'AM', 'SR', 'DM', 'AP', 'RK', 'SK', 'TN', 'PV', 'KS', 'MR', 'AT', 'SN', 'DP', 'VN', 'RV', 'KM'];
export const AVACOLS = ['#1B3FA0', '#7C3AED', '#DB2777', '#DC2626', '#D97706', '#059669', '#0891B2', '#2563EB', '#7C3AED', '#B45309', '#0F766E', '#6D28D9', '#BE185D', '#1D4ED8', '#065F46', '#9D174D', '#92400E', '#1E40AF', '#4D7C0F', '#7E22CE', '#0E7490', '#A21CAF', '#B91C1C', '#1D4ED8', '#4338CA', '#047857', '#0369A1', '#9333EA', '#C2410C', '#15803D'];

export const initialStudents = NAMES.map((n, i) => ({
  id: i + 1,
  name: n,
  initials: INITS[i],
  color: AVACOLS[i],
  grade: i % 4 === 0 ? 'VI-A' : i % 4 === 1 ? 'VI-B' : i % 4 === 2 ? 'VII-A' : 'VIII-A',
  school: 'Sunrise Public School',
  progress: [72, 88, 45, 60, 95, 30, 55, 78, 42, 67, 83, 51, 70, 38, 92, 65, 48, 80, 35, 72, 58, 90, 44, 77, 62, 85, 50, 68, 40, 75][i],
  skills: {
    thinking: [80, 90, 45, 65, 95, 35, 55, 82, 48, 70, 88, 55, 75, 40, 95, 68, 50, 84, 38, 75, 62, 92, 48, 80, 65, 88, 52, 72, 42, 78][i],
    reasoning: [70, 75, 55, 72, 88, 42, 65, 75, 50, 80, 78, 60, 68, 45, 85, 72, 55, 80, 42, 68, 65, 85, 52, 75, 58, 80, 48, 70, 45, 72][i],
    logicalThinking: [75, 85, 50, 68, 90, 38, 60, 78, 45, 72, 85, 52, 72, 42, 90, 65, 52, 82, 40, 70, 60, 88, 46, 78, 62, 86, 50, 68, 40, 76][i],
    communication: [82, 88, 52, 70, 92, 40, 62, 80, 50, 75, 86, 58, 74, 46, 92, 70, 54, 82, 44, 72, 63, 90, 50, 80, 64, 88, 52, 72, 44, 78][i],
    empathy: [68, 72, 60, 75, 85, 48, 70, 72, 55, 78, 80, 65, 70, 50, 88, 75, 58, 78, 48, 70, 68, 82, 56, 76, 60, 82, 55, 72, 50, 74][i],
    understanding: [72, 88, 45, 60, 95, 30, 55, 78, 42, 67, 83, 51, 70, 38, 92, 65, 48, 80, 35, 72, 58, 90, 44, 77, 62, 85, 50, 68, 40, 75][i],
    judgment: [85, 78, 65, 72, 80, 45, 60, 88, 52, 75, 79, 62, 70, 48, 87, 74, 58, 82, 44, 70, 66, 85, 54, 78, 60, 82, 53, 75, 48, 76][i],
    selfDirection: [78, 82, 58, 68, 88, 42, 62, 80, 48, 72, 84, 58, 72, 44, 90, 70, 52, 80, 40, 74, 62, 88, 50, 76, 58, 84, 51, 72, 45, 74][i]
  },
  sessions: [
    { mission: 'Mission 1: Hello AI', type: 'digital', score: i % 4 === 0 ? 100 : 85, date: 'Jun 10', done: true },
    { mission: 'Mission 2: Data Patterns', type: 'digital', score: i % 3 === 0 ? 100 : (i % 2 === 0 ? 72 : 88), date: 'Jun 17', done: true },
    { mission: 'Mission 3: Robot Builder', type: 'hands-on', score: i < 10 ? 100 : (i % 3 === 0 ? 90 : i % 3 === 1 ? 75 : 82), date: 'Jun 26', done: i < 20 },
  ]
}));

export const initialSeatMap = Array.from({ length: 30 }, (_, i) => i);
