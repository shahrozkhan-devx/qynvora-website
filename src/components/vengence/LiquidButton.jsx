import { jsx, jsxs } from "react/jsx-runtime";
import { useRef, useState } from "react";
const LiquidButton = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  onMouseMove,
  ...rest
}) => {
  const btnRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const handleMouseMove = (e) => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * 100;
      const y = (e.clientY - rect.top) / rect.height * 100;
      setCoords({ x, y });
    }
    onMouseMove?.(e);
  };
  const sizeStyles = size === "sm" ? "px-4 py-2 text-xs" : size === "lg" ? "px-8 py-4 text-sm" : "px-6 py-3.5 text-sm";
  const variantStyles = variant === "light" ? "bg-white text-[#051336] border border-white/20 hover:text-white shadow-lg shadow-black/15" : variant === "outline" ? "bg-transparent text-white border border-white/25 hover:border-[#38BDF8] hover:text-white" : "bg-[#0066FF] text-white border border-[#1D7BFF]/40 shadow-xl shadow-[#0066FF]/30";
  const liquidFillColor = variant === "light" ? "#0066FF" : variant === "outline" ? "#0066FF" : "#051336";
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref: btnRef,
      type: rest.type || "button",
      onMouseMove: handleMouseMove,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      className: `group relative overflow-hidden inline-flex items-center justify-center gap-2.5 font-semibold rounded-full transition-transform duration-200 active:scale-[0.97] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${sizeStyles} ${variantStyles} ${className}`,
      ...rest,
      children: [
        /* @__PURE__ */ jsx(
          "span",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            style: {
              left: `${coords.x}%`,
              top: `${coords.y}%`,
              width: "260%",
              aspectRatio: "1 / 1",
              background: `radial-gradient(circle, ${liquidFillColor} 0%, ${liquidFillColor} 65%, transparent 100%)`,
              transform: hovered ? "translate(-50%, -50%) scale(1)" : "translate(-50%, -50%) scale(0)"
            }
          }
        ),
        /* @__PURE__ */ jsx("span", { className: "relative z-10 inline-flex items-center gap-2.5", children })
      ]
    }
  );
};
export {
  LiquidButton
};
