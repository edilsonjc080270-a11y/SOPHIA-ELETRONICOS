import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { SvgIllustrationType } from '../types/store';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  svgType?: SvgIllustrationType;
  className?: string;
}

function ArchitecturalHardwareSvg({ type }: { type: SvgIllustrationType }) {
  if (type === 'earbuds') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="eb-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>
          <linearGradient id="eb-case" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="eb-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#eb-bg)" />
        <ellipse cx="200" cy="238" rx="115" ry="16" fill="#94A3B8" opacity="0.28" />
        {/* Charging case */}
        <rect x="122" y="102" width="156" height="122" rx="34" fill="url(#eb-case)" />
        <rect x="126" y="106" width="148" height="44" rx="22" fill="#475569" opacity="0.45" />
        <line x1="122" y1="152" x2="278" y2="152" stroke="#64748B" strokeWidth="2" />
        <circle cx="200" cy="176" r="4" fill="#3B82F6" />
        {/* Left & Right earbuds */}
        <g transform="translate(82, 74)">
          <rect x="10" y="34" width="14" height="58" rx="7" fill="#1E293B" />
          <ellipse cx="20" cy="30" rx="20" ry="18" fill="url(#eb-blue)" />
          <ellipse cx="8" cy="30" rx="7" ry="10" fill="#0F172A" />
        </g>
        <g transform="translate(274, 74)">
          <rect x="16" y="34" width="14" height="58" rx="7" fill="#1E293B" />
          <ellipse cx="20" cy="30" rx="20" ry="18" fill="url(#eb-blue)" />
          <ellipse cx="32" cy="30" rx="7" ry="10" fill="#0F172A" />
        </g>
      </svg>
    );
  }

  if (type === 'smartwatch') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="sw-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>
          <linearGradient id="sw-strap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#sw-bg)" />
        <ellipse cx="200" cy="264" rx="82" ry="12" fill="#94A3B8" opacity="0.3" />
        {/* Top & Bottom straps */}
        <rect x="164" y="34" width="72" height="56" rx="12" fill="url(#sw-strap)" />
        <rect x="164" y="206" width="72" height="54" rx="12" fill="url(#sw-strap)" />
        {/* Titanium case */}
        <rect x="142" y="80" width="116" height="136" rx="28" fill="#64748B" />
        <rect x="146" y="84" width="108" height="128" rx="25" fill="#94A3B8" />
        <rect x="258" y="120" width="8" height="22" rx="3" fill="#475569" />
        <rect x="258" y="152" width="6" height="28" rx="2" fill="#2563EB" />
        {/* Watch screen */}
        <rect x="152" y="90" width="96" height="116" rx="20" fill="#0F172A" />
        <circle cx="200" cy="148" r="34" fill="none" stroke="#1E293B" strokeWidth="6" />
        <circle
          cx="200"
          cy="148"
          r="34"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="6"
          strokeDasharray="165 220"
          strokeLinecap="round"
        />
        <text
          x="200"
          y="153"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="18"
          fontWeight="700"
          fontFamily="monospace"
        >
          10:24
        </text>
      </svg>
    );
  }

  if (type === 'mouse') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="ms-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>
          <linearGradient id="ms-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#ms-bg)" />
        <ellipse cx="200" cy="242" rx="90" ry="15" fill="#94A3B8" opacity="0.3" />
        {/* Mouse silhouette */}
        <path
          d="M150 96 C150 56, 250 56, 250 96 L256 176 C258 220, 232 238, 200 238 C168 238, 142 220, 144 176 Z"
          fill="url(#ms-body)"
        />
        {/* Button split */}
        <path d="M148 128 Q200 134 252 128" fill="none" stroke="#0F172A" strokeWidth="2" />
        <line x1="200" y1="66" x2="200" y2="130" stroke="#0F172A" strokeWidth="2" />
        {/* Magnetic scroll wheel */}
        <rect x="193" y="84" width="14" height="30" rx="7" fill="#CBD5E1" />
        <rect x="196" y="88" width="8" height="22" rx="4" fill="#2563EB" />
        {/* Side thumb detail */}
        <rect x="142" y="138" width="6" height="34" rx="3" fill="#3B82F6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="ch-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#F8FAFC" />
        </linearGradient>
        <linearGradient id="ch-brick" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ch-bg)" />
      <ellipse cx="200" cy="236" rx="110" ry="15" fill="#94A3B8" opacity="0.28" />
      {/* Prongs */}
      <rect x="92" y="128" width="28" height="10" rx="5" fill="#94A3B8" />
      <rect x="92" y="156" width="28" height="10" rx="5" fill="#94A3B8" />
      {/* GaN Adapter Body */}
      <rect x="118" y="82" width="164" height="136" rx="18" fill="url(#ch-brick)" />
      <rect x="242" y="82" width="40" height="136" rx="16" fill="#1E293B" />
      {/* Ports */}
      <rect x="255" y="102" width="14" height="8" rx="4" fill="#3B82F6" />
      <rect x="255" y="122" width="14" height="8" rx="4" fill="#3B82F6" />
      <rect x="255" y="142" width="14" height="8" rx="4" fill="#64748B" />
      <rect x="254" y="164" width="16" height="18" rx="3" fill="#64748B" />
      {/* Typography accent */}
      <text
        x="140"
        y="156"
        fill="#E2E8F0"
        fontSize="19"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        140W GaN
      </text>
      <text
        x="140"
        y="174"
        fill="#60A5FA"
        fontSize="11"
        fontWeight="600"
        fontFamily="monospace"
      >
        USB-C PD 3.1
      </text>
    </svg>
  );
}

export function ProductVisual({
  name,
  imageUrl,
  svgType,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (svgType) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-100 ${className}`}>
        <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <ArchitecturalHardwareSvg type={svgType} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-200 via-slate-100 to-blue-50 text-slate-500 p-4 text-center ${className}`}
    >
      <Cpu className="w-8 h-8 text-blue-600" />
      <span className="text-xs font-medium text-slate-600 line-clamp-2">{name}</span>
    </div>
  );
}
