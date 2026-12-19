import { useEffect, useRef } from "react";
function useScrollReveal(keyDep) {
  const refs = useRef([]);
  useEffect(() => {
    const elements = refs.current.filter(Boolean);
    if (elements.length === 0) return;
    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [keyDep]);
  const register = (index) => (el) => {
    refs.current[index] = el;
  };
  return register;
}
export {
  useScrollReveal
};
