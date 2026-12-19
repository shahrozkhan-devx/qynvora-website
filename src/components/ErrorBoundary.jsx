import { jsx, jsxs } from "react/jsx-runtime";
import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error.message || "An unexpected error occurred."
    };
  }
  componentDidCatch(error, info) {
    console.error("Application ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      let friendlyDetail = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed && typeof parsed === "object" && "error" in parsed) {
          friendlyDetail = `${parsed.error} (${parsed.operationType} on ${parsed.path || "database"})`;
        }
      } catch {
      }
      return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-slate-50 flex items-center justify-center p-6", children: /* @__PURE__ */ jsxs("div", { className: "max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-red-600 mb-4", children: [
          /* @__PURE__ */ jsx(AlertTriangle, { className: "w-6 h-6 shrink-0" }),
          /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold text-slate-900", children: "Action could not be completed" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed mb-6", children: friendlyDetail }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              this.setState({ hasError: false, errorMessage: "" });
              window.location.reload();
            },
            className: "inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#051336] hover:bg-[#0066FF] rounded-xl transition-colors",
            children: [
              /* @__PURE__ */ jsx(RotateCcw, { className: "w-4 h-4" }),
              "Reload Application"
            ]
          }
        )
      ] }) });
    }
    return this.props.children;
  }
}
export {
  ErrorBoundary
};
