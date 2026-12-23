import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
const PerspectiveCarousel = ({
  items,
  onSelectProject
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [imgErrors, setImgErrors] = useState({});
  const count = items.length;
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % count);
  const getRelativeOffset = (index) => {
    let diff = index - activeIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };
  return /* @__PURE__ */ jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "perspective-carousel-stage relative h-[440px] sm:h-[470px] flex items-center justify-center overflow-visible",
        style: { perspective: "1300px" },
        children: items.map((project, idx) => {
          const offset = getRelativeOffset(idx);
          const isCenter = offset === 0;
          const abs = Math.abs(offset);
          const translateX = offset * 62;
          const scale = isCenter ? 1 : Math.max(0.82, 1 - abs * 0.14);
          const rotateY = offset * -14;
          const opacity = abs > 1 ? 0 : isCenter ? 1 : 0.72;
          const zIndex = 20 - abs * 5;
          return /* @__PURE__ */ jsxs(
            "article",
            {
              onClick: () => isCenter ? onSelectProject(project.id) : setActiveIdx(idx),
              role: "button",
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (isCenter) {
                    onSelectProject(project.id);
                  } else {
                    setActiveIdx(idx);
                  }
                }
              },
              style: {
                "--carousel-offset": `${translateX}%`,
                "--carousel-scale": scale,
                "--carousel-rotation": `${rotateY}deg`,
                opacity,
                zIndex,
                transition: "transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms ease"
              },
              "data-active": isCenter,
              className: "perspective-carousel-card absolute w-full max-w-[440px] h-[410px] sm:h-[430px] sm-media-card group cursor-pointer bg-[#051336] shadow-2xl",
              children: [
                !imgErrors[project.id] && /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: project.imageUrl,
                    alt: project.title,
                    loading: "lazy",
                    referrerPolicy: "no-referrer",
                    onError: () => setImgErrors((prev) => ({ ...prev, [project.id]: true })),
                    className: "absolute inset-0 w-full h-full object-cover sm-media-card-img"
                  }
                ),
                project.logoUrl && /* @__PURE__ */ jsx("span", { className: "portfolio-project-logo portfolio-project-logo-carousel", children: /* @__PURE__ */ jsx("img", { src: project.logoUrl, alt: `${project.title} logo`, loading: "lazy" }) }),
                /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#03091E] via-[#03091E]/60 to-[#03091E]/25" }),
                /* @__PURE__ */ jsxs("div", { className: "relative h-full p-6 sm:p-7 flex flex-col justify-between text-white", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ jsxs("span", { className: "text-xs font-medium text-[#7DD3FC]", children: [
                      project.proofLabel,
                      " \xB7 ",
                      project.industry
                    ] }),
                    /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: `w-10 h-10 rounded-full inline-flex items-center justify-center transition-colors ${isCenter ? "bg-[#0066FF] text-white" : "bg-white/15 text-white"}`,
                        children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("h3", { className: "font-display text-xl sm:text-2xl font-bold leading-snug mb-2", children: project.title }),
                    /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-200 leading-relaxed line-clamp-2 mb-4", children: project.deliverable })
                  ] })
                ] })
              ]
            },
            project.id
          );
        })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-center gap-4", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          "aria-label": "Previous demo card",
          onClick: goPrev,
          className: "w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#051336] hover:text-white hover:border-[#051336] text-[#051336] inline-flex items-center justify-center transition-colors cursor-pointer",
          children: /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2", children: items.map((item, idx) => /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          "aria-label": `View ${item.title}`,
          onClick: () => setActiveIdx(idx),
          className: `h-2 rounded-full transition-all duration-300 cursor-pointer ${activeIdx === idx ? "w-8 bg-[#0066FF]" : "w-2 bg-slate-300 hover:bg-slate-400"}`
        },
        item.id
      )) }),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          "aria-label": "Next demo card",
          onClick: goNext,
          className: "w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#051336] hover:text-white hover:border-[#051336] text-[#051336] inline-flex items-center justify-center transition-colors cursor-pointer",
          children: /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
        }
      )
    ] })
  ] });
};
export {
  PerspectiveCarousel
};
