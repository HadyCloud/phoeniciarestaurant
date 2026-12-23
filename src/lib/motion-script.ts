/** Runs before the first paint: `?motion=reduce` marks the page, and the choice follows the visitor for the session. */
export const MOTION_SCRIPT = `try{var m=new URLSearchParams(location.search).get("motion");if(m)sessionStorage.setItem("motion",m);if((m||sessionStorage.getItem("motion"))==="reduce")document.documentElement.dataset.motion="reduce"}catch(e){}`;
