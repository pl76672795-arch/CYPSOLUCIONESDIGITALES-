import React from 'react';

export function Icon3D({ name, className = 'h-7 w-7' }) {
  switch (name) {
    case 'nfc':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypNfc" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <rect x="4" y="8" width="28" height="20" rx="4" fill="#0C1E38" stroke="url(#cypNfc)" strokeWidth="2" />
          <path d="M18 14C20.2 15.5 20.2 20.5 18 22M22 12C25.5 14.8 25.5 21.2 22 24" stroke="#00D2FF" strokeWidth="2" strokeLinecap="round" />
          <rect x="9" y="14" width="6" height="8" rx="1.5" fill="#FDE68A" />
        </svg>
      );
    case 'globe':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypGlobe" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="13" fill="url(#cypGlobe)" fillOpacity="0.18" stroke="url(#cypGlobe)" strokeWidth="2" />
          <ellipse cx="18" cy="18" rx="6" ry="13" stroke="url(#cypGlobe)" strokeWidth="1.6" />
          <path d="M5.5 14H30.5M5.5 22H30.5" stroke="#BAE6FD" strokeWidth="1.4" />
        </svg>
      );
    case 'layers':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypLay" x1="4" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <path d="M18 5L32 12L18 19L4 12L18 5Z" fill="url(#cypLay)" stroke="#E0F2FE" strokeWidth="1" />
          <path d="M4 18L18 25L32 18" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 24L18 31L32 24" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'store':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypSt" x1="5" y1="5" x2="31" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <path d="M5 13L8 6H28L31 13H5Z" fill="url(#cypSt)" />
          <rect x="7" y="13" width="22" height="17" rx="2.5" fill="#0C1E38" stroke="url(#cypSt)" strokeWidth="1.8" />
          <rect x="14" y="20" width="8" height="10" rx="1.2" fill="#00D2FF" />
        </svg>
      );
    case 'cpu':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypCpu" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#075985" />
            </linearGradient>
          </defs>
          <rect x="9" y="9" width="18" height="18" rx="4" fill="#0C1E38" stroke="url(#cypCpu)" strokeWidth="2" />
          <rect x="14" y="14" width="8" height="8" rx="1.5" fill="url(#cypCpu)" />
          <path d="M14 4V9M22 4V9M14 27V32M22 27V32M4 14H9M4 22H9M27 14H32M27 22H32" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'video':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypVid" x1="4" y1="8" x2="32" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <rect x="4" y="9" width="20" height="18" rx="4" fill="url(#cypVid)" />
          <path d="M24 14.5L32 10.5V25.5L24 21.5V14.5Z" fill="#38BDF8" />
          <path d="M12 14.5L18 18L12 21.5V14.5Z" fill="#040B16" />
        </svg>
      );
    case 'scale':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypSc" x1="5" y1="4" x2="31" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <path d="M18 6V30M11 30H25M8 12H28" stroke="url(#cypSc)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 12L4.5 21H11.5L8 12ZM28 12L24.5 21H31.5L28 12Z" fill="url(#cypSc)" fillOpacity="0.3" stroke="url(#cypSc)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'filecheck':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypFc" x1="6" y1="4" x2="30" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <path d="M9 5H21L27 11V31H9V5Z" fill="#0C1E38" stroke="url(#cypFc)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M13.5 20.5L16.5 23.5L22.5 17" stroke="#00D2FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'palette':
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypPal" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <path d="M18 5C10.8 5 5 10.6 5 17.5C5 24.4 10.8 30 18 30C20.2 30 21.5 28.5 21.5 26.8C21.5 25.8 21.1 25 21.1 24.3C21.1 23.2 22 22.3 23.1 22.3H25.5C29.1 22.3 31 19.8 31 16.5C31 10.1 25.2 5 18 5Z" fill="#0C1E38" stroke="url(#cypPal)" strokeWidth="2" />
          <circle cx="12.5" cy="14.5" r="2" fill="#00D2FF" />
          <circle cx="18" cy="11.5" r="2" fill="#FDE68A" />
          <circle cx="23.5" cy="14.5" r="2" fill="#38BDF8" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cypSp" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <path d="M18 4L21.5 14.5L32 18L21.5 21.5L18 32L14.5 21.5L4 18L14.5 14.5L18 4Z" fill="url(#cypSp)" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2.5 22l4.78-1.25A9.96 9.96 0 0 0 12.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.31-5.1-4.51-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.04-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}
