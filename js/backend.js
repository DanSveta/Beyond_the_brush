/*
 * Beyond the Brush: backend adapter
 * ---------------------------------------------------------------
 * Every piece of user data goes through this file:
 *   who is signed in, which courses they own, which videos they watched,
 *   their notes, the AI tools and the waitlist.
 *
 * Right now everything is saved in the visitor's browser (localStorage).
 * To connect a real backend (Google sign in + database), only this file
 * changes. The rest of the site keeps calling the same functions.
 * See docs/BACKEND.md for the plan and docs/schema.sql for the tables.
 *
 * The site reads data synchronously (BTB.progress.all() etc.), so a real
 * backend should load the user's data into the in-memory cache once after
 * sign in (BTB.ready), then write changes to the database in the background.
 */
(function () {
  var CFG = window.BTB_CONFIG || {};

  // ---------- storage helpers (browser) ----------
  function read(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  var KEYS = { user: "btb-user2", watched: "btb-watched", notes: "btb-notes" };

  // One time clean up of keys from older demo versions.
  try {
    localStorage.removeItem("btb-user");
    localStorage.removeItem("btb-theme");
    localStorage.removeItem("btb-theme2");
    if (!localStorage.getItem("btb-v3")) {
      localStorage.removeItem(KEYS.watched);
      localStorage.removeItem(KEYS.notes);
      localStorage.setItem("btb-v3", "1");
    }
  } catch (e) {}

  // In-memory cache. A real backend fills these after sign in.
  var cache = {
    user: read(KEYS.user, null),          // { id, first, last, email, avatar }
    watched: read(KEYS.watched, {}),      // { courseId: [lessonIndex, ...] }
    notes: read(KEYS.notes, {})           // { "courseId:lessonIndex": [{ t: text, at: "mm:ss" }] }
  };

  function persist() {
    write(KEYS.user, cache.user);
    write(KEYS.watched, cache.watched);
    write(KEYS.notes, cache.notes);
    // REAL BACKEND: send the change to the database here (see docs/BACKEND.md).
  }

  // ---------- auth ----------
  var auth = {
    current: function () { return cache.user; },

    // Called when someone taps "Continue with Google".
    // Resolve with a user to sign in directly.
    // Resolve with null to show the name form (demo mode).
    google: function () {
      if (CFG.demo) return Promise.resolve(null);
      // REAL BACKEND: e.g. supabase.auth.signInWithOAuth({ provider: "google" })
      return Promise.resolve(null);
    },

    // Demo sign in with a name (also used to finish a profile).
    signIn: function (user) {
      cache.user = { id: user.id || "local", first: user.first || "", last: user.last || "", email: user.email || "", avatar: user.avatar || "" };
      if (CFG.demo && !Object.keys(cache.watched).length && !Object.keys(cache.notes).length) {
        // Sample progress so the dashboard is not empty in the demo.
        cache.watched = { "free": [0, 1], "blueprint": [0, 1, 2], "studio": [0] };
        cache.notes = {
          "blueprint:1": [{ t: "Pick 3 brand colours and use them on every highlight cover.", at: "01:12" }],
          "free:2": [{ t: "Raise prices for new clients first, keep old clients for 3 months.", at: "05:40" }]
        };
      }
      persist();
      return cache.user;
    },

    signOut: function () {
      cache.user = null;
      persist();
      // REAL BACKEND: supabase.auth.signOut()
    }
  };

  // ---------- access (which paid courses the user owns) ----------
  var access = {
    owned: function () {
      if (!cache.user) return [];
      if (CFG.demo) return (CFG.demoOwnedCourses || []).slice();
      // REAL BACKEND: courses from the "purchases" table, loaded after sign in.
      return cache.owned || [];
    }
  };

  // ---------- progress (watched videos) ----------
  var progress = {
    all: function () { return cache.watched; },
    set: function (courseId, index, watched) {
      var list = cache.watched[courseId] || [], k = list.indexOf(index);
      if (watched && k < 0) list.push(index);
      if (!watched && k >= 0) list.splice(k, 1);
      cache.watched[courseId] = list;
      persist();
    }
  };

  // ---------- notes ----------
  var notes = {
    all: function () { return cache.notes; },
    add: function (courseId, index, text, at) {
      var key = courseId + ":" + index;
      (cache.notes[key] = cache.notes[key] || []).push({ t: text, at: at });
      persist();
    },
    remove: function (courseId, index, k) {
      var key = courseId + ":" + index;
      (cache.notes[key] || []).splice(k, 1);
      persist();
    }
  };

  // ---------- AI tools ----------
  // Returns an object with .json(prompt, options) or null.
  // null makes every tool use its built in example answers.
  // Photos are shrunk in the browser before sending (max 1024px) so uploads stay small.
  function fileToDataUrl(f) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onerror = rej;
      r.onload = function () {
        var img = new Image();
        img.onload = function () {
          var k = Math.min(1, 1024 / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL("image/jpeg", 0.85));
        };
        img.onerror = function () { res(r.result); };
        img.src = r.result;
      };
      r.readAsDataURL(f);
    });
  }
  var endpointReady = null; // Promise<boolean>, checked once per visit
  var ai = {
    model: function () {
      try {
        if (window.claude && window.claude.use) {
          return window.claude.use("sample").catch(function () { return ai.endpointModel(); });
        }
      } catch (e) {}
      return ai.endpointModel();
    },
    // Live AI through /api/ai once the key is added in Vercel. Until then: null (example answers).
    endpointModel: function () {
      if (!CFG.aiEndpoint) return Promise.resolve(null);
      if (!endpointReady) {
        endpointReady = fetch(CFG.aiEndpoint, { method: "GET" })
          .then(function (r) { return r.ok ? r.json() : { ready: false }; })
          .then(function (j) { return !!(j && j.ready); })
          .catch(function () { return false; });
      }
      return endpointReady.then(function (ready) {
        if (!ready) return null;
        return {
          json: function (prompt, opts) {
            var imgs = (opts && opts.images) || [];
            return Promise.all(imgs.map(fileToDataUrl)).then(function (images) {
              return fetch(CFG.aiEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: prompt, images: images })
              });
            }).then(function (r) {
              if (r.status === 429) throw { code: "rate_limited" };
              if (!r.ok) throw new Error("ai " + r.status);
              return r.json();
            });
          }
        };
      });
    }
  };

  // ---------- waitlist ----------
  var waitlist = {
    // Resolves true when the email was sent, false when it could not be.
    join: function (email) {
      if (CFG.waitlist !== "netlify") return Promise.resolve(true);
      var body = "form-name=waitlist&email=" + encodeURIComponent(email);
      return fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
        .then(function (r) { return r.ok; })
        .catch(function () { return false; });
    }
  };

  window.BTB = { config: CFG, auth: auth, access: access, progress: progress, notes: notes, ai: ai, waitlist: waitlist };
})();
