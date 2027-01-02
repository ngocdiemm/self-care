/* Signing in uses Firebase (Google). With `firebase: null` the journal lives in this browser only.
   How to get these values: see "Bật đăng nhập" in README.md. They are not secret: who may read a note
   is decided by firebase/firestore.rules. Never put the Facebook App Secret here. */
const ACCOUNT_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyB57ABDesTTlK4suANlHn9ZKP5B15H70DQ',
    authDomain: 'bling-city.firebaseapp.com',
    projectId: 'bling-city',
    appId: '1:416891409068:web:e04eaf2b30bbc0e5118509',
  },
  providers: ['google'], // add 'facebook' once it is switched on in Firebase
};
