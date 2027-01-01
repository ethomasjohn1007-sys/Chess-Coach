// Chess coach settings.
//
// LOGIN IS OFF while `firebase` is null: the app then works without accounts and
// saves everything on each device.
//
// To turn on login (email + password, "Continue with Google"), the Students page
// and cloud sync, follow SETUP-LOGIN.md, then replace `null` below with the
// config object Firebase gives you. It looks like this:
//
//   firebase: {
//     apiKey: "AIza...",
//     authDomain: "your-project.firebaseapp.com",
//     projectId: "your-project",
//     storageBucket: "your-project.appspot.com",
//     messagingSenderId: "1234567890",
//     appId: "1:1234567890:web:abc123"
//   },
//
// These values are safe to publish: your data is protected by the security rules
// in firestore.rules, not by hiding this config.

window.CHESS_COACH_CONFIG = {
  // Shown on the privacy policy page (privacy.html). Put the academy's contact email here.
  academyName: "GoChess Academy",
  contactEmail: "ethomasjohn1007@gmail.com",

  firebase: {
    apiKey: "AIzaSyCFiacM8p4OnjSby7QXb2YGm-f61STgQyc",
    authDomain: "gochess-coach.firebaseapp.com",
    projectId: "gochess-coach",
    storageBucket: "gochess-coach.firebasestorage.app",
    messagingSenderId: "1005641618086",
    appId: "1:1005641618086:web:b4dde5aef3082786515a67"
  },

  // Optional reminder: emails that should be admins. The app shows a note if one
  // of these signs in while still a "student". Admin rights themselves are set in
  // the Firebase console (see SETUP-LOGIN.md, step 6).
  adminEmails: []
};
