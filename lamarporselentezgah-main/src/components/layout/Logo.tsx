interface LogoProps {
  variant?: "light" | "dark"; // light = logo on dark bg (white text), dark = logo on light bg (dark text)
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { main: "text-xl", dot: "text-sm", sub: "text-[7px]" },
  md: { main: "text-2xl", dot: "text-base", sub: "text-[8px]" },
  lg: { main: "text-3xl", dot: "text-xl", sub: "text-[9px]" },
};

export default function Logo({ variant = "light", size = "md", className = "" }: LogoProps) {
  const s = sizes[size];
  const tezgahColor = variant === "light" ? "text-white" : "text-slate-900";
  const myColor = variant === "light" ? "text-slate-400" : "text-slate-500";
  const lineColor = variant === "light" ? "bg-white/20" : "bg-slate-200";
  const subColor = variant === "light" ? "text-slate-400" : "text-slate-400";

  return (
    <div className={`flex flex-col leading-none ${className}`}>
      <div className="flex items-baseline gap-0">
        <span className={`${s.main} font-light ${myColor}`} style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
          my
        </span>
        <span className={`${s.main} font-bold ${tezgahColor}`} style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
          {" "}tezgah
        </span>
        <span className={`${s.dot} font-normal text-sky-500`} style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
          .com
        </span>
      </div>
      <div className={`h-px ${lineColor} my-1`} />
      <div className={`${s.sub} font-semibold tracking-[0.5em] ${subColor} uppercase`}>
        MUTFAK TEZGAHI İMALATI
      </div>
    </div>
  );
}
