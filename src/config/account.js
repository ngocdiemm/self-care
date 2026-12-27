/* Signing in uses Firebase (Google). Until `firebase` is filled in, the journal lives in this browser only.
   How to get these values: see "Bật đăng nhập" in README.md. They are not secret: who may read a note
   is decided by firebase/firestore.rules. Never put the Facebook App Secret here. */
const ACCOUNT_CONFIG = {
  firebase: null, // { apiKey: '…', authDomain: '…', projectId: '…', appId: '…' }
  providers: ['google'], // add 'facebook' once it is switched on in Firebase
};
