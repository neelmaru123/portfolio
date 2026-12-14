"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type MascotVariant = "waving" | "coding" | "idea";

interface DeveloperMascotProps {
  variant: MascotVariant;
  className?: string;
  showGreeting?: boolean;
}

const STROKE = "#1E293B";
const SKIN = "#FDE2C8";
const SKIN_SHADOW = "#F3C39D";
const HOODIE = "#4338CA";
const HOODIE_DARK = "#312E81";
const HAIR = "#1E293B";

/**
 * Shared head group ensuring identical facial structure, hair, glasses,
 * and line style across every mascot pose.
 */
function CharacterHead({
  shouldReduceMotion,
  happyEyes = false,
}: {
  shouldReduceMotion: boolean | null;
  happyEyes?: boolean;
}) {
  return (
    <g>
      {/* Ears */}
      <circle
        cx="52"
        cy="60"
        r="7"
        fill={SKIN}
        stroke={STROKE}
        strokeWidth="2.4"
      />
      <circle
        cx="108"
        cy="60"
        r="7"
        fill={SKIN}
        stroke={STROKE}
        strokeWidth="2.4"
      />

      {/* Face base */}
      <rect
        x="54"
        y="30"
        width="52"
        height="54"
        rx="24"
        fill={SKIN}
        stroke={STROKE}
        strokeWidth="2.4"
      />

      {/* Subtle warm cheek tint */}
      <ellipse cx="64" cy="65" rx="4.5" ry="2.5" fill={SKIN_SHADOW} opacity="0.55" />
      <ellipse cx="96" cy="65" rx="4.5" ry="2.5" fill={SKIN_SHADOW} opacity="0.55" />

      {/* Signature swept developer hair */}
      <path
        d="M52 50 C50 28, 66 17, 84 18 C98 19, 109 28, 108 50 C104 41, 96 36, 86 35 C78 34, 71 39, 66 41 C61 42, 56 44, 52 50 Z"
        fill={HAIR}
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Top hair tuft */}
      <path
        d="M73 19 C76 12, 85 11, 90 18"
        fill={HAIR}
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Glasses bridge & arms */}
      <line
        x1="54"
        y1="54"
        x2="58"
        y2="54"
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="102"
        y1="54"
        x2="106"
        y2="54"
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M77 54 Q80 52 83 54"
        fill="none"
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Left lens */}
      <rect
        x="58"
        y="46"
        width="19"
        height="15"
        rx="5"
        fill="#EEF2FF"
        fillOpacity="0.6"
        stroke={STROKE}
        strokeWidth="2.2"
      />
      {/* Right lens */}
      <rect
        x="83"
        y="46"
        width="19"
        height="15"
        rx="5"
        fill="#EEF2FF"
        fillOpacity="0.6"
        stroke={STROKE}
        strokeWidth="2.2"
      />

      {/* Subtle lens glint */}
      <line
        x1="61"
        y1="50"
        x2="65"
        y2="48"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <line
        x1="86"
        y1="50"
        x2="90"
        y2="48"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Eyes with subtle periodic blink */}
      {happyEyes ? (
        <>
          <path
            d="M64 54 Q67.5 50 71 54"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M89 54 Q92.5 50 96 54"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      ) : (
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { scaleY: [1, 1, 0.12, 1, 1] }
          }
          transition={{
            duration: 4.5,
            times: [0, 0.92, 0.95, 0.98, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "80px 54px" }}
        >
          <ellipse cx="67.5" cy="54" rx="2.3" ry="2.9" fill={STROKE} />
          <ellipse cx="92.5" cy="54" rx="2.3" ry="2.9" fill={STROKE} />
        </motion.g>
      )}

      {/* Friendly smile */}
      <path
        d="M73 69 Q80 74.5 87 69"
        fill="none"
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Shared indigo hoodie torso so character outfit stays 100% cohesive.
 */
function CharacterHoodie({
  showPocket = true,
}: {
  showPocket?: boolean;
}) {
  return (
    <g>
      {/* Neck */}
      <rect
        x="73"
        y="80"
        width="14"
        height="11"
        rx="5"
        fill={SKIN}
        stroke={STROKE}
        strokeWidth="2.2"
      />

      {/* Back hood collar */}
      <path
        d="M57 90 Q80 100 103 90 L98 84 Q80 91 62 84 Z"
        fill={HOODIE_DARK}
        stroke={STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Hoodie body */}
      <path
        d="M52 93 C52 87, 63 85, 80 85 C97 85, 108 87, 108 93 L111 138 C111 142, 107 145, 102 145 L58 145 C53 145, 49 142, 49 138 Z"
        fill={HOODIE}
        stroke={STROKE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Hoodie drawstrings */}
      <line
        x1="73"
        y1="91"
        x2="73"
        y2="108"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="87"
        y1="91"
        x2="87"
        y2="105"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="73" cy="109" r="1.7" fill="#FFFFFF" />
      <circle cx="87" cy="106" r="1.7" fill="#FFFFFF" />

      {/* Subtle front kangaroo pocket */}
      {showPocket && (
        <path
          d="M62 124 L98 124 L101 139 L59 139 Z"
          fill={HOODIE_DARK}
          fillOpacity="0.45"
          stroke={STROKE}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

/**
 * Reusable consistent developer mascot with 3 animated variants:
 * - "waving": Hero section friendly greeting
 * - "coding": Skills section working at desk on laptop
 * - "idea": Projects "The Idea" section holding glowing lightbulb
 */
export function DeveloperMascot({
  variant,
  className = "",
  showGreeting = true,
}: DeveloperMascotProps) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === "waving") {
    return (
      <div
        className={`relative inline-flex items-center justify-center select-none ${className}`}
        aria-hidden="true"
      >
        {showGreeting && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6, scale: 0.92 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: [0, -3, 0], scale: 1 }
            }
            transition={{
              opacity: { duration: 0.4, delay: 0.3 },
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -top-2 right-1 z-10 rounded-full border border-indigo-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-indigo-700 shadow-sm"
          >
            HI THERE!
          </motion.div>
        )}

        <motion.svg
          viewBox="0 0 160 165"
          className="h-full w-full overflow-visible"
          animate={shouldReduceMotion ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Ground shadow */}
          <ellipse cx="80" cy="154" rx="34" ry="5.5" fill="#1E293B" opacity="0.09" />

          {/* Left resting arm */}
          <path
            d="M52 94 C41 102, 38 118, 44 128"
            fill="none"
            stroke={HOODIE}
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M52 94 C41 102, 38 118, 44 128"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle
            cx="45"
            cy="130"
            r="6.5"
            fill={SKIN}
            stroke={STROKE}
            strokeWidth="2.2"
          />

          {/* Torso */}
          <CharacterHoodie />

          {/* Animated waving right arm */}
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: [-8, 16, -6, 16, -8] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: "easeInOut",
            }}
            style={{ originX: "106px", originY: "96px" }}
          >
            {/* Sleeve */}
            <path
              d="M106 96 C120 90, 129 77, 131 61"
              fill="none"
              stroke={STROKE}
              strokeWidth="17"
              strokeLinecap="round"
            />
            <path
              d="M106 96 C120 90, 129 77, 131 61"
              fill="none"
              stroke={HOODIE}
              strokeWidth="12.2"
              strokeLinecap="round"
            />
            {/* Hand */}
            <circle
              cx="132"
              cy="56"
              r="7.5"
              fill={SKIN}
              stroke={STROKE}
              strokeWidth="2.2"
            />
            {/* Friendly wave accent lines */}
            <path
              d="M142 46 Q146 51 144 57"
              fill="none"
              stroke="#4338CA"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
          </motion.g>

          {/* Head */}
          <CharacterHead shouldReduceMotion={shouldReduceMotion} />
        </motion.svg>
      </div>
    );
  }

  if (variant === "coding") {
    return (
      <div
        className={`relative inline-flex items-center justify-center select-none ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 220 175" className="h-full w-full overflow-visible">
          {/* Desk ambient shadow */}
          <ellipse cx="110" cy="164" rx="82" ry="6" fill="#1E293B" opacity="0.09" />

          {/* Subtle floating code symbol */}
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -5, 0], opacity: [0.55, 1, 0.55] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect
              x="148"
              y="18"
              width="38"
              height="22"
              rx="8"
              fill="#EEF2FF"
              stroke="#C7D2FE"
              strokeWidth="1.6"
            />
            <text
              x="167"
              y="33"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill="#4338CA"
            >
              {"</>"}
            </text>
          </motion.g>

          {/* Character shifted to center at x=110 (base head/torso centered at x=80 -> +30 offset) */}
          <motion.g
            transform="translate(30, 6)"
            animate={shouldReduceMotion ? undefined : { y: [0, 1.5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <CharacterHoodie showPocket={false} />
            <CharacterHead shouldReduceMotion={shouldReduceMotion} />
          </motion.g>

          {/* Screen glow illuminating glasses/desk */}
          <motion.ellipse
            cx="110"
            cy="96"
            rx="38"
            ry="20"
            fill="#6366F1"
            animate={
              shouldReduceMotion
                ? { opacity: 0.14 }
                : { opacity: [0.08, 0.22, 0.08] }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Desk surface */}
          <rect
            x="24"
            y="142"
            width="172"
            height="12"
            rx="6"
            fill="#E7E5E4"
            stroke={STROKE}
            strokeWidth="2.4"
          />
          {/* Coffee mug on desk */}
          <rect
            x="38"
            y="122"
            width="16"
            height="20"
            rx="3"
            fill="#FFFFFF"
            stroke={STROKE}
            strokeWidth="2.2"
          />
          <path
            d="M54 127 C59 127, 59 136, 54 136"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.2"
          />
          {/* Subtle mug steam */}
          <motion.path
            d="M44 117 Q42 112 46 108"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -3, 0], opacity: [0.3, 0.85, 0.3] }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Typing hands */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { y: [0, -2.5, 0] }}
            transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle
              cx="84"
              cy="137"
              r="6"
              fill={SKIN}
              stroke={STROKE}
              strokeWidth="2.2"
            />
          </motion.g>
          <motion.g
            animate={shouldReduceMotion ? undefined : { y: [-2.5, 0, -2.5] }}
            transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle
              cx="136"
              cy="137"
              r="6"
              fill={SKIN}
              stroke={STROKE}
              strokeWidth="2.2"
            />
          </motion.g>

          {/* Laptop back lid (facing viewer) */}
          <rect
            x="76"
            y="102"
            width="68"
            height="40"
            rx="6"
            fill="#334155"
            stroke={STROKE}
            strokeWidth="2.4"
          />
          {/* Glowing laptop emblem */}
          <motion.circle
            cx="110"
            cy="122"
            r="4.5"
            fill="#A5B4FC"
            animate={
              shouldReduceMotion
                ? { opacity: 0.9 }
                : { opacity: [0.6, 1, 0.6], scale: [0.95, 1.08, 0.95] }
            }
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "110px 122px" }}
          />
        </svg>
      </div>
    );
  }

  // variant === "idea"
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 165 160" className="h-full w-full overflow-visible">
        {/* Soft warm glow behind lightbulb */}
        <motion.circle
          cx="128"
          cy="44"
          r="24"
          fill="#FDE68A"
          animate={
            shouldReduceMotion
              ? { opacity: 0.45 }
              : { opacity: [0.3, 0.72, 0.3], scale: [0.92, 1.08, 0.92] }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "128px 44px" }}
        />

        {/* Character with slight thoughtful head/body tilt */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "75px 120px" }}
        >
          {/* Left arm holding small sketchpad */}
          <path
            d="M52 96 C41 105, 42 121, 53 127"
            fill="none"
            stroke={STROKE}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M52 96 C41 105, 42 121, 53 127"
            fill="none"
            stroke={HOODIE}
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <rect
            x="40"
            y="116"
            width="22"
            height="26"
            rx="3"
            transform="rotate(-10 51 129)"
            fill="#FFFFFF"
            stroke={STROKE}
            strokeWidth="2.2"
          />
          <line
            x1="46"
            y1="124"
            x2="56"
            y2="122"
            stroke="#4338CA"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="47"
            y1="130"
            x2="57"
            y2="128"
            stroke="#94A3B8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <CharacterHoodie />

          {/* Right arm raised holding lightbulb */}
          <path
            d="M104 96 C116 90, 123 80, 125 68"
            fill="none"
            stroke={STROKE}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M104 96 C116 90, 123 80, 125 68"
            fill="none"
            stroke={HOODIE}
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <circle
            cx="126"
            cy="64"
            r="6.5"
            fill={SKIN}
            stroke={STROKE}
            strokeWidth="2.2"
          />

          <CharacterHead shouldReduceMotion={shouldReduceMotion} happyEyes />
        </motion.g>

        {/* Glowing Lightbulb */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { y: [0, -2.5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Bulb base */}
          <rect
            x="122"
            y="54"
            width="12"
            height="6"
            rx="2"
            fill="#94A3B8"
            stroke={STROKE}
            strokeWidth="2"
          />
          {/* Bulb glass */}
          <path
            d="M117 42 C117 34.5, 122 29, 128 29 C134 29, 139 34.5, 139 42 C139 46.5, 135 49.5, 134 54 L122 54 C121 49.5, 117 46.5, 117 42 Z"
            fill="#FBBF24"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Filament */}
          <path
            d="M125 46 L128 40 L131 46"
            fill="none"
            stroke="#FFFBEB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Spark rays */}
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [0.4, 1, 0.4] }
            }
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <line x1="128" y1="18" x2="128" y2="23" />
            <line x1="145" y1="26" x2="141" y2="30" />
            <line x1="150" y1="42" x2="145" y2="42" />
            <line x1="111" y1="26" x2="115" y2="30" />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}

export default DeveloperMascot;
