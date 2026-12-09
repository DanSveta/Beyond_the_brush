/*
 * Beyond the Brush: site settings
 * ---------------------------------------------------------------
 * One place for the things that change when the site goes live.
 */
window.BTB_CONFIG = {

  siteName: "Beyond the Brush",
  siteUrl: "https://www.arafinartistry.com",     // also in index.html, robots.txt, sitemap.xml
  instagram: "https://www.instagram.com/arafinartistry",

  // DEMO MODE
  // true  = no backend yet. Sign in asks for a name, progress and notes are saved
  //         in the visitor's browser, new accounts get sample progress so the
  //         dashboard looks alive, and paid courses are unlocked for everyone.
  // false = use the real backend in js/backend.js (Google sign in, database).
  demo: true,

  // Courses every signed in user can open in demo mode.
  demoOwnedCourses: ["free", "blueprint", "studio"],

  // Waitlist ("Join free" email form)
  //   "netlify" = sent to Netlify Forms (works automatically when hosted on Netlify)
  //   "none"    = not sent anywhere (shows a thank you only)
  waitlist: "none",

  // AI tools
  //   Inside Claude the tools use Claude directly. On the live site they use
  //   built in example answers until aiEndpoint is set (see docs/BACKEND.md).
  aiEndpoint: ""                              // e.g. "/api/ai"
};
