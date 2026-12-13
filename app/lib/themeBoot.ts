/**
 * Runs before paint. The paper theme is the default; a saved choice still wins.
 */
export const themeBootScript = `(function(){try{document.documentElement.classList.toggle("dark",localStorage.getItem("theme")==="dark");}catch(e){}var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.motion=reduce?"reduce":"ok";})();`;
