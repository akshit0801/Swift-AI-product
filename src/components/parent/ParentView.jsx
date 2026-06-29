import React from 'react';
import { BirdSvgWhite as WhiteBird } from '../SVGIcons';

export const ParentView = ({ students, onLogout, showToast }) => {
  // By default, show the 3rd student (index 2: Vivaan S)
  const student = students[2] || students[0];

  const skillIcons = {
    thinking: '💭',
    reasoning: '⚙️',
    logicalThinking: '🧩',
    communication: '🗣️',
    empathy: '❤️',
    understanding: '💡',
    judgment: '⚖️',
    selfDirection: '🎯'
  };
  const skillNames = {
    thinking: 'Thinking',
    reasoning: 'Reasoning',
    logicalThinking: 'Logical thinking',
    communication: 'Communication',
    empathy: 'Empathy',
    understanding: 'Understanding',
    judgment: 'Judgment',
    selfDirection: 'Self-direction and agency'
  };

  const handleDownload = () => {
    showToast('Downloading PDF...', 'b');
  };

  return (
    <div className="rcwrap">
      <div className="rc fade">
        <div className="rch">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', cursor: 'pointer' }} onClick={onLogout} title="Click to Sign Out">
            <WhiteBird style={{ width: '48px', height: '40px' }} />
          </div>
          <div style={{ fontSize: '11px', fontWeight: 700, opacity: 0.6, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '6px' }}>
            SCAI Space · Skills Report
          </div>
          <div style={{ fontSize: '22px', fontWeight: 900, marginBottom: '3px' }}>{student.name}</div>
          <div style={{ opacity: 0.8, fontSize: '13px' }}>Grade VII-A · Sunrise Public School · Mumbai</div>
          
          <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'center', gap: '22px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 900 }}>{student.sessions.length}</div>
              <div style={{ fontSize: '11px', opacity: 0.7 }}>Missions Done</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 900 }}>
                {Math.round(student.sessions.reduce((acc, s) => acc + s.score, 0) / student.sessions.length)}%
              </div>
              <div style={{ fontSize: '11px', opacity: 0.7 }}>Avg Score</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 900 }}>5</div>
              <div style={{ fontSize: '11px', opacity: 0.7 }}>Badges Earned</div>
            </div>
          </div>
        </div>

        <div className="rcb">
          <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '13px' }}>🏆 Skills Progress</div>
          {Object.keys(student.skills).map(k => {
            const v = student.skills[k];
            return (
              <div className="skrow" key={k}>
                <div className="skico" style={{ background: v >= 80 ? '#ECFDF5' : v >= 60 ? '#EEF2FF' : '#FFFBEB' }}>
                  {skillIcons[k]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, fontSize: '13px' }}>{skillNames[k]}</span>
                    <span style={{ fontWeight: 700, color: v >= 80 ? 'var(--g)' : v >= 60 ? 'var(--p)' : 'var(--am)' }}>{v}%</span>
                  </div>
                  <div className="pb">
                    <div className={`pf ${v >= 80 ? 'g' : v >= 60 ? 'b' : 'a'}`} style={{ width: `${v}%` }}></div>
                  </div>
                </div>
              </div>
            );
          })}
          
          <div className="divider"></div>
          
          <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '13px' }}>🚀 Mission Report</div>
          {student.sessions.map((s, i) => (
            <div style={{ padding: '12px', background: 'var(--bg)', borderRadius: 'var(--rad)', marginBottom: '8px', border: '1px solid var(--br)' }} key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'linear-gradient(135deg,#1B3FA0,#06B6D4)', display: 'flex', alignItems: 'center', justifycontent: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
                  {['🤖', '📊', '🔧'][i % 3]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>{s.mission}</div>
                  <div style={{ fontSize: '11px', color: 'var(--t2)', marginTop: '1px' }}>{s.date} · {s.type === 'digital' ? '💻 Digital' : '🔧 Hands-on'}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 900, color: s.score >= 80 ? 'var(--g)' : s.score >= 60 ? 'var(--p)' : 'var(--am)' }}>
                    {s.score}%
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '8px' }}>
                {Array.from({ length: 5 }).map((_, j) => (
                  <div
                    key={j}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      background: j < Math.ceil(s.score / 20) ? 'var(--g)' : 'var(--br)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      color: j < Math.ceil(s.score / 20) ? 'white' : 'var(--t2)'
                    }}
                  >
                    {j < Math.ceil(s.score / 20) ? '✓' : '·'}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ textAlign: 'center', padding: '13px', background: 'linear-gradient(135deg,#EEF2FF,#ECFEFF)', borderRadius: 'var(--radl)', border: '1px solid #C7D2FE', marginTop: '10px' }}>
            <div style={{ fontSize: '12px', color: 'var(--t2)', marginBottom: '5px' }}>Report updated weekly after each mission</div>
            <div style={{ fontWeight: 700, color: 'var(--p)' }}>Next Mission: Jun 28 · Data Patterns</div>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '14px', justifyContent: 'center' }}>
            <button className="btn bp" onClick={handleDownload}>📄 Download PDF</button>
            <button className="btn bs" onClick={onLogout}>Sign Out</button>
          </div>
        </div>
      </div>
    </div>
  );
};
