import React from "react";

interface SekitarLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "sage" | "white";
}

export function SekitarEmblem({
  className = "w-10 h-14",
  color = "#5F7856",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Emblem Sekitar Coffee and Chill"
    >
      {/* Outer capsule */}
      <rect
        x="8"
        y="8"
        width="104"
        height="164"
        rx="52"
        stroke={color}
        strokeWidth="2.5"
      />
      {/* Inner capsule */}
      <rect
        x="14"
        y="14"
        width="92"
        height="152"
        rx="46"
        stroke={color}
        strokeWidth="2"
      />

      {/* Top vertical ray */}
      <line x1="60" y1="14" x2="60" y2="38" stroke={color} strokeWidth="2" />

      {/* Radiating sunbeams around coffee bean */}
      <line x1="46" y1="22" x2="52" y2="39" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="74" y1="22" x2="68" y2="39" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="27" y1="34" x2="43" y2="47" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="93" y1="34" x2="77" y2="47" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="20" y1="58" x2="39" y2="58" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="100" y1="58" x2="81" y2="58" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="30" y1="77" x2="44" y2="69" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="90" y1="77" x2="76" y2="69" stroke={color} strokeWidth="1.8" strokeLinecap="round" />

      {/* Coffee bean */}
      <ellipse
        cx="60"
        cy="58"
        rx="16"
        ry="21"
        stroke={color}
        strokeWidth="2.2"
        fill="none"
      />
      {/* Coffee bean S-crease */}
      <path
        d="M60 37C55 46 65 56 60 66C57.5 71 58.5 75 60 79"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Central stem */}
      <line x1="60" y1="79" x2="60" y2="132" stroke={color} strokeWidth="2" />

      {/* Left leaf */}
      <path
        d="M60 95C47 85 27 83 16 86C22 98 39 104 60 95Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="60" y1="95" x2="18" y2="87" stroke={color} strokeWidth="1.6" />
      <line x1="45" y1="92" x2="38" y2="86" stroke={color} strokeWidth="1.4" />
      <line x1="34" y1="90" x2="28" y2="85" stroke={color} strokeWidth="1.4" />
      <line x1="43" y1="92" x2="37" y2="98" stroke={color} strokeWidth="1.4" />

      {/* Right leaf */}
      <path
        d="M60 95C73 85 93 83 104 86C98 98 81 104 60 95Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="60" y1="95" x2="102" y2="87" stroke={color} strokeWidth="1.6" />
      <line x1="75" y1="92" x2="82" y2="86" stroke={color} strokeWidth="1.4" />
      <line x1="86" y1="90" x2="92" y2="85" stroke={color} strokeWidth="1.4" />
      <line x1="77" y1="92" x2="83" y2="98" stroke={color} strokeWidth="1.4" />

      {/* Wave lines */}
      <path
        d="M14 111C28 107 42 115 60 111C78 107 92 115 106 111"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 119C28 115 42 123 60 119C78 115 92 123 106 119"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Bottom location pin / target */}
      <circle cx="60" cy="145" r="13" stroke={color} strokeWidth="2" />
      <circle cx="60" cy="145" r="8" stroke={color} strokeWidth="1.8" />
      <circle cx="60" cy="145" r="3" fill={color} />
      <line x1="60" y1="158" x2="60" y2="166" stroke={color} strokeWidth="2" />
    </svg>
  );
}

export function SekitarLogo({
  className = "",
  showText = true,
  size = "md",
  variant = "sage",
}: SekitarLogoProps) {
  const color = variant === "white" ? "#FFFFFF" : "#5F7856";
  const textColor = variant === "white" ? "text-white" : "text-[#1F2421]";
  const subTextColor = variant === "white" ? "text-white/80" : "text-[#6B7268]";

  const emblemSizes = {
    sm: "w-7 h-10",
    md: "w-8 h-12",
    lg: "w-11 h-16",
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <SekitarEmblem className={emblemSizes[size]} color={color} />
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif font-semibold tracking-wide ${
              size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-base"
            } ${textColor}`}
          >
            SEKITAR
          </span>
          <span
            className={`text-[10px] font-medium tracking-[0.2em] uppercase mt-1 ${subTextColor}`}
          >
            COFFEE &amp; CHILL
          </span>
        </div>
      )}
    </div>
  );
}

