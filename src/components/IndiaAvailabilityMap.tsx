"use client";

import React, { useMemo } from "react";
import mapPaths from "@/data/indiaMapPaths.json";
import {
  AVAILABLE_STATE_IDS,
  availabilityStateMap,
  type AvailableStateId,
} from "@/data/availabilityStates";

interface IndiaAvailabilityMapProps {
  selectedStateId: AvailableStateId | null;
  onStateSelect: (stateId: AvailableStateId) => void;
}

const availableSet = new Set<string>(AVAILABLE_STATE_IDS);

export default function IndiaAvailabilityMap({
  selectedStateId,
  onStateSelect,
}: IndiaAvailabilityMapProps) {
  const paths = useMemo(() => mapPaths, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <svg
        viewBox="0 0 612 696"
        className="w-full h-auto outline-none"
        role="img"
        aria-label="Map of India showing LexusTec availability by state"
      >
        <defs>
          <pattern
            id="lexustec-logo-tile"
            patternUnits="userSpaceOnUse"
            width="90"
            height="30"
          >
            <image
              href="/Lexustec_blue_text_transparent.png"
              width="90"
              height="30"
              preserveAspectRatio="xMidYMid meet"
              opacity="0.35"
            />
          </pattern>
          <filter id="state-glow" x="-20%" y="-20%" width="140%" height="140%">
            {/* removed shadow as requested */}
          </filter>
        </defs>

        {paths.map((path) => {
          const isAvailable = availableSet.has(path.id);
          const isSelected = selectedStateId === path.id;
          const stateMeta = isAvailable
            ? availabilityStateMap[path.id as AvailableStateId]
            : null;

          if (!isAvailable) {
            return (
              <path
                key={path.id}
                id={path.id}
                d={path.d}
                fill="#f4f4f5"
                stroke="#d4d4d8"
                strokeWidth={0.6}
                className="dark:fill-zinc-800/60 dark:stroke-zinc-700"
              />
            );
          }

          return (
            <g key={path.id}>
              <path
                id={path.id}
                d={path.d}
                fill="#1294D2"
                stroke={isSelected ? "#0c6d96" : "#0e7fad"}
                strokeWidth={isSelected ? 1.4 : 0.8}
                filter={isSelected ? "url(#state-glow)" : undefined}
                className="cursor-pointer transition-all duration-300 hover:brightness-110 outline-none focus:outline-none"
                onClick={() => onStateSelect(path.id as AvailableStateId)}
                role="button"
                tabIndex={0}
                aria-label={`${path.name} — LexusTec available`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onStateSelect(path.id as AvailableStateId);
                  }
                }}
              />
              {stateMeta && (
                <image
                  href="/Lexustec_blue_text_transparent.png"
                  x={stateMeta.logoX}
                  y={stateMeta.logoY}
                  width={stateMeta.logoW}
                  height={stateMeta.logoH}
                  preserveAspectRatio="xMidYMid meet"
                  opacity={isSelected ? 0.95 : 0.78}
                  className="pointer-events-none transition-opacity duration-300"
                />
              )}
            </g>
          );
        })}
      </svg>

    </div>
  );
}
