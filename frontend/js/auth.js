// Firebase Authentication
const FB_CONFIG={apiKey:'AIzaSyDFSPTGJghtGrC6mO8Cl4pZYBqnTPssRT4',authDomain:'chronozx.firebaseapp.com',projectId:'chronozx',storageBucket:'chronozx.firebasestorage.app',messagingSenderId:'943354659451',appId:'1:943354659451:web:8e7adca7a178350c5518de'};
const CDN='https://www.gstatic.com/firebasejs/13.5.0/';
const FB=Promise.all([import(CDN+'firebase-app.js'),import(CDN+'firebase-auth.js')]).then(([a,m])=>({m,auth:m.getAuth(a.initializeApp(FB_CONFIG))}));
const AUTH={async user(){const{auth}=await FB;await auth.authStateReady();const u=auth.currentUser;return u?.emailVerified?{id:u.uid,email:u.email}:null},
async token(){const{auth}=await FB;return await auth.currentUser?.getIdToken()??null},
async signOut(){const{m,auth}=await FB;await m.signOut(auth)}};
const ERR={'auth/invalid-credential':'Wrong email or password.','auth/email-already-in-use':'This email already has an account. Log in instead.','auth/weak-password':'Use a stronger password.','auth/invalid-email':'Enter a valid email.','auth/operation-not-allowed':'This sign-in method is not enabled in Firebase yet.','auth/unauthorized-domain':'Add this domain to Firebase authorized domains.'};
async function auth(mode){const say=t=>$('msg').textContent=t,email=val('em'),pw=$('pw')?.value;try{const{m,auth:a}=await FB;
if(mode==='reset'){await m.sendPasswordResetEmail(a,email);return say('If that account exists, a reset link is on its way.')}
if(mode==='google')await m.signInWithPopup(a,new m.GoogleAuthProvider());
else if(mode){const c=await m.createUserWithEmailAndPassword(a,email,pw);await m.sendEmailVerification(c.user);await m.signOut(a);return say('Check your email to verify, then log in.')}
else{const c=await m.signInWithEmailAndPassword(a,email,pw);if(!c.user.emailVerified){await m.sendEmailVerification(c.user);await m.signOut(a);return say('Verify your email first. We sent the link again.')}}
boot()}catch(e){say(ERR[e.code]||'Sign-in failed. Check your connection and try again.')}}
