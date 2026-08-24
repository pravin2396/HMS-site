import React, { useState } from 'react';

/**
 * Universal Fail-Safe Avatar Component
 * - Attempts to load image
 * - If image fails or is missing, gracefully falls back to colored initials avatar with medical gradients
 */
export const Avatar = ({
  src,
  alt = 'Avatar',
  name = '',
  size = 'md',
  className = '',
  gender = 'other',
}) => {
  const [hasError, setHasError] = useState(false);

  const getInitials = (n) => {
    if (!n) return alt ? alt.slice(0, 2).toUpperCase() : 'MP';
    const parts = n.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s+/i, '').trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0]?.slice(0, 2).toUpperCase() || 'MP';
  };

  const initials = getInitials(name || alt);

  // Determine a deterministic gradient based on name/initials
  const gradients = [
    'from-emerald-500 to-teal-600 text-white',
    'from-cyan-500 to-blue-600 text-white',
    'from-indigo-500 to-purple-600 text-white',
    'from-teal-500 to-emerald-600 text-white',
    'from-amber-500 to-orange-600 text-white',
    'from-rose-500 to-pink-600 text-white',
  ];

  const charCode = (initials.charCodeAt(0) || 0) + (initials.charCodeAt(1) || 0);
  const selectedGradient = gradients[charCode % gradients.length];

  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px] rounded-lg',
    sm: 'w-8 h-8 text-xs rounded-xl',
    md: 'w-10 h-10 text-xs rounded-xl',
    lg: 'w-16 h-16 text-sm rounded-2xl',
    xl: 'w-20 h-20 text-lg rounded-2xl',
  };

  // Pre-configured ultra-reliable high-res fallbacks
  const defaultFallbackUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name || alt)}&background=059669&color=fff&bold=true&rounded=false`;

  if (!src || hasError) {
    return (
      <div
        className={`${sizeClasses[size] || sizeClasses.md} bg-gradient-to-tr ${selectedGradient} font-bold flex items-center justify-center shadow-sm select-none shrink-0 border border-white/20 ${className}`}
        title={name || alt}
      >
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || name}
      onError={() => setHasError(true)}
      className={`${sizeClasses[size] || sizeClasses.md} object-cover border border-slate-200 dark:border-slate-800 shadow-sm shrink-0 ${className}`}
    />
  );
};
