import React, { useEffect, useState } from "react";

type Color = "red" | "green" | "amber" | "cyan";

const COLOR_CLASS: Record<Color, string> = {
  red: "glow-red",
  green: "glow-green",
  amber: "glow-amber",
  cyan: "glow-cyan",
};

const CLOCK_COLOR_CLASS: Record<Color, string> = {
  red: "clock-red",
  green: "clock-green",
  amber: "clock-amber",
  cyan: "clock-cyan",
};

interface DigitalClockProps {
  timezone?: string;
  city?: string;
  color?: Color;
  size?: "sm" | "md" | "lg" | "xl";
  showSeconds?: boolean;
  format24?: boolean;
  showLabel?: boolean;
  variant?: "panel" | "inline" | "card";
  className?: string;
}

/**
 * Live updating LED-style digital clock — renders in any time zone.
 */
const DigitalClock: React.FC<DigitalClockProps> = ({
  timezone = "America/New_York",
  city = "Washington DC",
  color = "red",
  size = "md",
  showSeconds = false,
  format24 = true,
  showLabel = true,
  variant = "panel",
  className = "",
}) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12: !format24,
  });
  const parts = formatter.formatToParts(now);
  const hour = parts.find((p) => p.type === "hour")?.value ?? "00";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const second = parts.find((p) => p.type === "second")?.value;

  const sizeMap = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
    xl: "text-7xl md:text-8xl",
  };
  const secondsSizeMap = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-[clamp(2.25rem,12.5cqw,3.15rem)]",
    xl: "text-[clamp(2.75rem,13cqw,4rem)]",
  };
  const digitSizeClass = showSeconds ? secondsSizeMap[size] : sizeMap[size];
  const digitModeClass = showSeconds ? "clock-digits-seconds" : "";

  const colon = (
    <span className="blink-colon mx-0.5">:</span>
  );

  if (variant === "inline") {
    return (
      <span className={`seven-seg ${COLOR_CLASS[color]} ${digitSizeClass} ${className}`}>
        {hour}
        {colon}
        {minute}
        {second && (
          <>
            {colon}
            {second}
          </>
        )}
      </span>
    );
  }

  if (variant === "card") {
    return (
      <div className={`clock-shell clock-card ${CLOCK_COLOR_CLASS[color]} px-4 py-3 ${className}`}>
        <div className="clock-scan" />
        <div className={`seven-seg clock-digits ${digitModeClass} ${COLOR_CLASS[color]} ${digitSizeClass} text-center leading-none`}>
          {hour}
          {colon}
          {minute}
          {second && (
            <>
              {colon}
              {second}
            </>
          )}
        </div>
        {showLabel && (
          <div className="clock-label mt-1.5 text-[10px] tracking-[0.24em] uppercase text-center font-mono">
            {city}
          </div>
        )}
      </div>
    );
  }

  // panel
  return (
    <div className={`clock-shell ${CLOCK_COLOR_CLASS[color]} ${className}`}>
      <div className="clock-scan" />
      <div className="relative px-4 py-3">
        <div className={`seven-seg clock-digits ${digitModeClass} ${COLOR_CLASS[color]} ${digitSizeClass} leading-none text-center`}>
          {hour}
          {colon}
          {minute}
          {second && (
            <>
              {colon}
              {second}
            </>
          )}
        </div>
        {showLabel && (
          <div className="clock-label mt-1 text-[10px] tracking-[0.2em] uppercase text-center font-mono">
            {city}
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalClock;
