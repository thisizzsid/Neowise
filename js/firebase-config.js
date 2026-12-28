// Firebase web config for the live visitor counter.
//
// HOW TO ENABLE THE REAL COUNTER (one time, ~2 minutes):
//   1. Create a project at https://console.firebase.google.com
//   2. Build > Realtime Database > Create Database (start in test mode).
//   3. Project settings > Your apps > add a Web app > copy the config values below.
//   4. Paste them here, save, reload. The counter switches from local fallback to live.
//
// Until real values are pasted, the site shows a local fallback (your own visit),
// so nothing looks broken.
window.NEOWISE_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  databaseURL: "https://PASTE_PROJECT-default-rtdb.firebaseio.com",
  projectId: "PASTE_PROJECT",
  appId: "PASTE_APP_ID"
};
