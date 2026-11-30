import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

// 1. Anesthesia: Angled medical syringe with graduation marks and needle
export function AnesthesiaIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m18 2 4 4" />
      <path d="m17 7 3-3" />
      <path d="M19 9 8.7 19.3c-.4.4-1 .4-1.4 0l-2.6-2.6c-.4-.4-.4-1 0-1.4L15 5" />
      <path d="m9 11 4 4" />
      <path d="m5 19-3 3" />
      <path d="m14 16-1.5-1.5" />
      <path d="m11 13-1.5-1.5" />
    </svg>
  );
}

// 2. Critical Care: ICU hospital bed with heart monitor / ECG pulse
export function CriticalCareIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 19h20" />
      <path d="M4 19v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" />
      <path d="M6 11V7a2 2 0 0 1 2-2h3v6" />
      <path d="M4 14h16" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      {/* Mini ECG monitor */}
      <rect x="15" y="3" width="7" height="5" rx="1" />
      <path d="M16.5 5.5h1l.5-1 1 2 .5-1h1" strokeWidth="1.4" />
    </svg>
  );
}

// 3. General Medicine: Medicine bottle with prescription cross and measuring spoon
export function GeneralMedicineIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 6h10" />
      <path d="M9 3h6v3H9z" />
      <rect x="6" y="6" width="12" height="15" rx="2" />
      <path d="M12 10v6" />
      <path d="M9 13h6" />
      {/* Capsule / pill next to bottle */}
      <path d="M19 14a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-3a2 2 0 0 1 2-2z" strokeWidth="1.5" />
    </svg>
  );
}

// 4. General Surgery: Surgeon in mask & cap holding surgical scalpel
export function GeneralSurgeryIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2a5 5 0 0 0-5 5v1h10V7a5 5 0 0 0-5-5z" />
      <circle cx="12" cy="10" r="4" />
      <path d="M9 10h6" strokeWidth="1.4" />
      <path d="M8 12h8v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2z" />
      <path d="M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
      {/* Scalpel */}
      <path d="m19 11 3-3-1-1-3 3" strokeWidth="1.6" />
      <path d="m21 7-4 4" strokeWidth="1.6" />
    </svg>
  );
}

// 5. Orthopedic: Joint / bone structure & knee alignment
export function OrthopedicIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3v7" />
      <path d="M12 14v7" />
      <circle cx="12" cy="12" r="3" />
      <path d="M9 3.5a2 2 0 0 1 3-1.5 2 2 0 0 1 3 1.5c0 1.5-1 2.5-3 2.5s-3-1-3-2.5z" />
      <path d="M9 20.5a2 2 0 0 0 3 1.5 2 2 0 0 0 3-1.5c0-1.5-1-2.5-3-2.5s-3 1-3 2.5z" />
      <path d="M7 10c0-2 2-3 5-3s5 1 5 3" strokeDasharray="1.5 1.5" />
      <path d="M7 14c0 2 2 3 5 3s5-1 5-3" strokeDasharray="1.5 1.5" />
    </svg>
  );
}

// 6. ENT: Head profile with highlighted ear, nose and throat
export function ENTIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 3a6 6 0 0 0-6 6v2c0 1-.5 1.5-1.5 2H7l-2 2 2 1h1.5c1 0 1.5.5 1.5 1.5V20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4c0-2 1-3 3-3a5 5 0 0 0 5-5V9a6 6 0 0 0-6-6z" />
      {/* Ear detail */}
      <path d="M17 9a2 2 0 0 1 2 2c0 1.5-1 2-2 3" />
      <path d="M17 11a1 1 0 0 1 1 1" />
    </svg>
  );
}

// 7. Dermatology: Facial profile with beauty radiance / skin care
export function DermatologyIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3a7 7 0 0 0-7 7c0 3 1.5 5 3 6.5V20a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3.5c1.5-1.5 3-3.5 3-6.5a7 7 0 0 0-7-7z" />
      <path d="M10 9a1.5 1.5 0 0 1 3 0" />
      <path d="M10 14c1 .6 3 .6 4 0" />
      {/* Sparkles */}
      <path d="M19 4v3" strokeWidth="1.5" />
      <path d="M17.5 5.5h3" strokeWidth="1.5" />
      <path d="M5 8v2" strokeWidth="1.5" />
      <path d="M4 9h2" strokeWidth="1.5" />
    </svg>
  );
}

// 8. Ophthalmology: Detailed eye with iris and examination reticle
export function OphthalmologyIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      {/* Diagnostic scan lines */}
      <path d="M12 6v1.5" strokeWidth="1.4" />
      <path d="M12 16.5V18" strokeWidth="1.4" />
      <path d="M6 12H7.5" strokeWidth="1.4" />
      <path d="M16.5 12H18" strokeWidth="1.4" />
    </svg>
  );
}

// 9. Obs & Gynaecology: Maternal healthcare / pelvic womb symbol
export function GynaecologyIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="6" r="3.5" />
      <path d="M8 12a4 4 0 0 0 8 0v-2H8v2z" />
      <path d="M7 14c0 3 2 5.5 5 7.5 3-2 5-4.5 5-7.5" />
      <path d="M12 14v4" />
      <path d="M10 16h4" />
    </svg>
  );
}

// 10. Paediatric: Baby face with infant beanie / child care
export function PaediatricIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="13" r="7" />
      {/* Beanie / hair curl */}
      <path d="M12 3c-1.5 0-2.5 1-2.5 2.5a1.5 1.5 0 0 0 3 0c0-.8.5-1.5 1.5-1.5" />
      <circle cx="9.5" cy="12.5" r="1" fill="currentColor" />
      <circle cx="14.5" cy="12.5" r="1" fill="currentColor" />
      {/* Smile with pacifier / dimple */}
      <path d="M10 16c.8.8 3.2.8 4 0" />
      {/* Ears */}
      <path d="M5 13a2 2 0 0 0 0-4" />
      <path d="M19 9a2 2 0 0 1 0 4" />
    </svg>
  );
}

// 11. Psychiatry: Head silhouette with mental wellness brain / neural connections
export function PsychiatryIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 3a6 6 0 0 0-6 6v1H8a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1v4a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-4a5 5 0 0 0 5-5V9a6 6 0 0 0-6-6z" />
      {/* Brain convolutions inside */}
      <path d="M12 7c.8-.8 2.2-.8 3 0s.8 2.2 0 3" strokeWidth="1.4" />
      <path d="M15 10c.8.8.8 2.2 0 3s-2.2.8-3 0" strokeWidth="1.4" />
      <circle cx="13.5" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}

// 12. Physiotherapy: Rehabilitation exercise & active body movement
export function PhysiotherapyIcon({ className = 'w-6 h-6', size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="15" cy="5" r="2" />
      <path d="M13 8l-3 4-4-1" />
      <path d="M10 12l2 4 4 1" />
      <path d="M8 17l4-2 3 5" />
      <path d="M3 21h18" strokeWidth="1.4" strokeDasharray="2 2" />
    </svg>
  );
}
