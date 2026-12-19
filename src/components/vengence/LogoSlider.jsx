import { jsx, jsxs } from "react/jsx-runtime";
import { ECOSYSTEM_TOOLS } from "../../data/agencyContent";
const LogoSlider = ({
  variant = "dark",
  logos,
  speed,
  direction = "left",
  className = "",
  pauseOnHover = true
}) => {
  const isDark = variant === "dark";
  const duration = speed ?? (logos ? 60 : 32);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: `logo-slider py-4 overflow-hidden qyn-marquee-wrap ${isDark ? "border-t border-white/10 bg-[#040D29]/85" : "border-y border-slate-200 bg-[#F5F7FB]"} ${className}`,
      style: {
        "--logo-slider-speed": `${duration}s`,
        "--logo-slider-direction": direction === "right" ? "reverse" : "normal"
      },
      children: /* @__PURE__ */ jsx("div", { className: "logo-slider__container relative w-full min-h-[88px]", children: /* @__PURE__ */ jsx(
        "div",
        {
          className: `qyn-marquee-track logo-slider__track items-center gap-8 sm:gap-12 px-6 ${pauseOnHover ? "logo-slider__track--pause-on-hover" : ""}`,
          "data-direction": direction,
          children: logos ? [0, 1].flatMap(
            (copy) => logos.map((logo, index) => /* @__PURE__ */ jsx(
              "div",
              {
                className: "client-logo-slide",
                "aria-hidden": copy === 1 ? true : void 0,
                children: /* @__PURE__ */ jsxs("span", { className: "client-logo-slide-content", children: [
                  /* @__PURE__ */ jsx("img", { src: logo.src, alt: logo.alt, loading: "lazy", decoding: "async" }),
                  /* @__PURE__ */ jsx("span", { children: logo.alt })
                ] })
              },
              `client-logo-${copy}-${index}`
            ))
          ) : [...ECOSYSTEM_TOOLS, ...ECOSYSTEM_TOOLS].map((tool, i) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: "flex items-center gap-3 whitespace-nowrap text-xs group",
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `w-6 h-6 rounded-md inline-flex items-center justify-center font-mono-num text-[10px] font-bold border ${isDark ? "bg-white/5 border-white/15 text-[#38BDF8]" : "bg-white border-slate-200 text-[#0066FF]"}`,
                    children: tool.name.slice(0, 2).toUpperCase()
                  }
                ),
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `font-semibold ${isDark ? "text-white" : "text-[#051336]"}`,
                    children: tool.name
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "text-[#0066FF]", children: "\xB7" }),
                /* @__PURE__ */ jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: tool.role })
              ]
            },
            `${tool.name}-${i}`
          ))
        }
      ) })
    }
  );
};
export {
  LogoSlider
};
