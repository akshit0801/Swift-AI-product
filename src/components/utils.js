export function bclass(st) {
  const m = {
    'Active': 'bgg',
    'Completed': 'bgg',
    'Scheduled': 'bgb',
    'Open': 'bga',
    'In Progress': 'bgc',
    'Resolved': 'bggr',
    'Flagged': 'bgr3',
    'Low Stock': 'bga',
    'Live': 'bgg',
    'Cancelled': 'bgr3',
    'Onboarding': 'bgp',
    'Partial': 'bga',
    'Pending': 'bggr',
    'Good': 'bgg',
    'Partial Damage': 'bgr3',
    'High': 'bgr3',
    'Medium': 'bga',
    'Low': 'bgb'
  };
  return m[st] || 'bggr';
}

export function pc(p) {
  return p >= 60 ? '#10B981' : p >= 30 ? '#F59E0B' : '#EF4444';
}
