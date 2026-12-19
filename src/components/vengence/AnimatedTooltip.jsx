import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
const AnimatedTooltip = ({
  items,
  onSelectItem
}) => {
  const [hoveredId, setHoveredId] = useState(null);
  const [tiltDeg, setTiltDeg] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const half = rect.width / 2;
    const xFromCenter = e.clientX - rect.left - half;
    setTiltDeg(Math.max(-12, Math.min(12, xFromCenter * 0.4)));
    setOffsetX(Math.max(-14, Math.min(14, xFromCenter * 0.35)));
  };
  return /* @__PURE__ */ jsx("div", { className: "flex flex-row items-center", children: items.map((item, idx) => {
    const isHovered = hoveredId === item.id;
    return /* @__PURE__ */ jsxs(
      "div",
      {
        className: `relative group ${idx > 0 ? "-ml-3" : ""}`,
        children: [
          isHovered && /* @__PURE__ */ jsxs(
            "div",
            {
              role: "tooltip",
              style: {
                transform: `translateX(calc(-50% + ${offsetX}px)) rotate(${tiltDeg}deg) scale(1)`
              },
              className: "pointer-events-none absolute -top-16 left-1/2 z-30 flex flex-col items-center justify-center rounded-xl bg-[#051336] border border-[#38BDF8]/40 px-4 py-2 text-xs shadow-2xl whitespace-nowrap qyn-menu-reveal",
              children: [
                /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-white text-xs", children: item.name }),
                /* @__PURE__ */ jsx("div", { className: "text-[11px] text-[#7DD3FC]", children: item.role })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              "aria-label": `${item.name} \u2014 ${item.role}`,
              onMouseEnter: () => setHoveredId(item.id),
              onMouseLeave: () => {
                setHoveredId(null);
                setTiltDeg(0);
                setOffsetX(0);
              },
              onMouseMove: handleMouseMove,
              onClick: () => onSelectItem?.(item),
              className: "relative w-11 h-11 rounded-full border-2 border-[#03091E] bg-gradient-to-br from-[#0066FF] to-[#051336] text-white font-display text-xs font-bold flex items-center justify-center transition-transform duration-200 hover:scale-115 hover:z-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer shadow-md",
              children: item.initials
            }
          )
        ]
      },
      item.id
    );
  }) });
};
export {
  AnimatedTooltip
};
