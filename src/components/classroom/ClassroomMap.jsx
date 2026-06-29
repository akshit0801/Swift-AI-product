// src/components/classroom/ClassroomMap.jsx
import React from 'react';
import { pc } from '../utils';

// Seating positions: 15 on perimeter (3 sides: left, top, right), 5 in the center.
const STATIONS = [
  // LEFT WALL (Seats 1-5, posIdx 0-4)
  { id: 1, x: 60, y: 70, isPerim: true, label: "Seat 1" },
  { id: 2, x: 60, y: 135, isPerim: true, label: "Seat 2" },
  { id: 3, x: 60, y: 200, isPerim: true, label: "Seat 3" },
  { id: 4, x: 60, y: 265, isPerim: true, label: "Seat 4" },
  { id: 5, x: 60, y: 330, isPerim: true, label: "Seat 5" },

  // TOP WALL (Seats 6-10, posIdx 5-9)
  { id: 6, x: 145, y: 55, isPerim: true, label: "Seat 6" },
  { id: 7, x: 232, y: 55, isPerim: true, label: "Seat 7" },
  { id: 8, x: 320, y: 55, isPerim: true, label: "Seat 8" },
  { id: 9, x: 407, y: 55, isPerim: true, label: "Seat 9" },
  { id: 10, x: 495, y: 55, isPerim: true, label: "Seat 10" },

  // RIGHT WALL (Seats 11-15, posIdx 10-14)
  { id: 11, x: 580, y: 70, isPerim: true, label: "Seat 11" },
  { id: 12, x: 580, y: 135, isPerim: true, label: "Seat 12" },
  { id: 13, x: 580, y: 200, isPerim: true, label: "Seat 13" },
  { id: 14, x: 580, y: 265, isPerim: true, label: "Seat 14" },
  { id: 15, x: 580, y: 330, isPerim: true, label: "Seat 15" },

  // CENTER TABLE (Seats 16-20, posIdx 15-19)
  // grouped around center cx = 320, cy = 190. radius = 50.
  { id: 16, x: 320, y: 140, isPerim: false, label: "Seat 16" }, // top
  { id: 17, x: 368, y: 175, isPerim: false, label: "Seat 17" }, // top-right
  { id: 18, x: 349, y: 230, isPerim: false, label: "Seat 18" }, // bottom-right
  { id: 19, x: 291, y: 230, isPerim: false, label: "Seat 19" }, // bottom-left
  { id: 20, x: 272, y: 175, isPerim: false, label: "Seat 20" }, // top-left
];

const C = 2 * Math.PI * 13;

export const ClassroomMap = ({
  seatMap,
  students,
  session,
  editMode,
  swapSel,
  frozen,
  onNodeClick,
  onEditSeating,
  onCancelEdit,
  onFreezePlan,
  showPromptDrawer
}) => {
  const activeCount = session === 'active' ? students.slice(0, 20).filter(s => s.progress > 50).length : 0;
  const avgProg = session === 'active' ? Math.round(students.slice(0, 20).reduce((a, s) => a + s.progress, 0) / 20) : 0;

  const renderNode = (station, posIdx) => {
    const stuIdx = seatMap[posIdx];
    const stu = students[stuIdx];
    if (!stu) return null;

    const p = session === 'active' ? stu.progress : 0;
    const col = pc(p);
    const off = (C * (1 - p / 100)).toFixed(1);
    const isSelected = swapSel === posIdx;
    const ringColor = isSelected ? '#F59E0B' : col;
    const ringWidth = isSelected ? '4' : '3.5';
    const bgStroke = isSelected ? '#F59E0B' : '#E2E8F0';

    return (
      <g
        className={`stu-node ${isSelected ? 'sel-swap' : ''}`}
        key={posIdx}
        onClick={() => onNodeClick(posIdx, stu.id)}
        style={{ cursor: editMode ? 'grab' : 'pointer' }}
      >
        <circle cx={station.x} cy={station.y} r="17" fill="white" stroke={bgStroke} strokeWidth={isSelected ? 2.5 : 1.5} />
        <circle
          cx={station.x}
          cy={station.y}
          r="13"
          fill="none"
          stroke={ringColor}
          strokeWidth={ringWidth}
          strokeDasharray={C.toFixed(1)}
          strokeDashoffset={off}
          strokeLinecap="round"
          transform={`rotate(-90 ${station.x} ${station.y})`}
        />
        <circle cx={station.x} cy={station.y} r="9" fill={stu.color} />
        <text
          x={station.x}
          y={station.y + 2.5}
          textAnchor="middle"
          fontSize="7"
          fontWeight="800"
          fill="white"
          fontFamily="Inter,sans-serif"
        >
          {stu.initials}
        </text>
        {/* Seat Number Tag */}
        <circle cx={station.x + 11} cy={station.y - 11} r="5" fill={station.isPerim ? '#1B3FA0' : '#10B981'} stroke="white" strokeWidth={1} />
        <text
          x={station.x + 11}
          y={station.y - 9}
          textAnchor="middle"
          fontSize="5.5"
          fontWeight="800"
          fill="white"
          fontFamily="Inter,sans-serif"
        >
          {station.id}
        </text>
      </g>
    );
  };

  return (
    <div>
      {session === 'active' && !editMode && (
        <div className="alert alg" style={{ marginBottom: '10px' }}>
          <span className="ld"></span>&nbsp;<strong>Session Live</strong> · {activeCount}/20 active students · Avg {avgProg}%
        </div>
      )}
      {session !== 'active' && (
        <div className="alert ali" style={{ marginBottom: '10px' }}>
          Session not started. Go to Home tab to start, or edit the seating plan below.
        </div>
      )}
      {editMode && (
        <div className="alert alw" style={{ marginBottom: '10px' }}>
          ✏️ <strong>Edit Mode</strong> — Tap a student, then tap another to swap their seats. Tap the same student again to deselect.
        </div>
      )}

      <div className="mapwrap" style={{ marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '9px' }}>
          <div style={{ fontWeight: 700, fontSize: '13px' }}>Classroom Layout — 20 Chromebook Stations</div>
          <div style={{ display: 'flex', gap: '7px' }}>
            {!frozen && !editMode && (
              <button className="btn bs bsm" onClick={onEditSeating}>✏️ Edit Seating</button>
            )}
            {editMode && (
              <button className="btn bs bsm" onClick={onCancelEdit}>✕ Cancel</button>
            )}
            {frozen && !editMode && (
              <span className="badge bgg">🔒 Plan Frozen</span>
            )}
          </div>
        </div>

        <div className="mapleg" style={{ marginBottom: '8px' }}>
          <div className="legit"><div className="legdot" style={{ background: '#1B3FA0' }}></div>Perimeter Stations (1-15)</div>
          <div className="legit"><div className="legdot" style={{ background: '#10B981' }}></div>Center Table (16-20)</div>
          {session === 'active' && (
            <>
              <div className="legit"><div className="legdot" style={{ background: '#10B981', border: '2px solid white', boxShadow: '0 0 0 1px #10B981' }}></div>60–100%</div>
              <div className="legit"><div className="legdot" style={{ background: '#F59E0B' }}></div>30–59%</div>
              <div className="legit"><div className="legdot" style={{ background: '#EF4444' }}></div>0–29%</div>
            </>
          )}
        </div>

        <svg id="classmap" viewBox="0 0 640 384" style={{ width: '100%', borderRadius: '8px', border: '1px solid var(--br)', backgroundColor: '#fff' }}>
          {/* Main Classroom Floor outline */}
          <rect x="14" y="14" width="612" height="356" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
          
          {/* FRONT SCREEN at the bottom (4th side) */}
          <rect x="180" y="356" width="280" height="14" rx="4" fill="#334155" />
          <path d="M 180 356 C 250 370, 390 370, 460 356" fill="none" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3,2" />
          <text x="320" y="366" textAnchor="middle" fontSize="8" fill="white" fontWeight="800" fontFamily="Inter,sans-serif" letterSpacing="0.1em">
            FRONT SCREEN / INTERACTIVE BOARD
          </text>
          
          {/* Collaborative Center Table */}
          <circle
            cx="320"
            cy="190"
            r="38"
            fill={session === 'active' ? '#F0FDF4' : '#F8FAFC'}
            stroke={editMode ? '#FCD34D' : session === 'active' ? '#A7F3D0' : '#E2E8F0'}
            strokeWidth="2"
            strokeDasharray="4,2"
          />
          <text x="320" y="193" textAnchor="middle" fontSize="8" fill="#065F46" fontWeight="700" fontFamily="Inter,sans-serif">
            Center Table
          </text>

          {/* Render all 20 stations */}
          {STATIONS.map((station, idx) => renderNode(station, idx))}
        </svg>
      </div>

      {session === 'active' && !editMode && (
        <button className="btn bp bfu" style={{ marginBottom: '14px' }} onClick={showPromptDrawer}>
          💡 Facilitator Prompts
        </button>
      )}
    </div>
  );
};
