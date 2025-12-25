// src/lib/utils.js
export const calculateRisk = (token) => {
  let score = 0;
  if (token.icon) score += 30;
  if (token.description) score += 30;
  if (token.links && token.links.length > 0) score += 40;

  if (score >= 100) return { label: 'DEGEN_PICK', color: '#00FF41', level: 'LOW_RISK' };
  if (score >= 60) return { label: 'NEEDS_RESEARCH', color: '#FFFF00', level: 'MID_RISK' };
  return { label: 'HIGH_RISK_SCAM', color: '#FF0055', level: 'EXTREME' };
};