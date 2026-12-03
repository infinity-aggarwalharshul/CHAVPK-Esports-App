const firebaseVersion = '13.4.0';
const firebaseBaseUrl = `https://www.gstatic.com/firebasejs/${firebaseVersion}`;

function emit(name, detail) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

function publishUser(user, profile) {
  if (!user) {
    emit('chavpk-firebase-user', null);
    return;
  }

  const allowedRoles = ['Esports Player', 'Content Creator', 'Tournament Organizer'];
  const role = allowedRoles.includes(profile.role) ? profile.role : 'Esports Player';
  emit('chavpk-firebase-user', {
    uid: user.uid,
    name: profile.displayName || user.displayName || user.email || 'Player',
    email: user.email || '',
    role,
    provider: 'firebase'
  });
}

async function initializeFirebase() {
  try {
    const [appSdk, authSdk, firestoreSdk] = await Promise.all([
      import(`${firebaseBaseUrl}/firebase-app.js`),
      import(`${firebaseBaseUrl}/firebase-auth.js`),
      import(`${firebaseBaseUrl}/firebase-firestore.js`)
    ]);

    const app = appSdk.initializeApp(window.CHAVPK_FIREBASE_CONFIG);
    const auth = authSdk.getAuth(app);
    const db = firestoreSdk.getFirestore(app);
    await authSdk.setPersistence(auth, authSdk.browserLocalPersistence);
    let stopProfileListener = null;

    window.CHAVPK_FIREBASE_SERVICE = {
      signIn(email, password) {
        return authSdk.signInWithEmailAndPassword(auth, email, password);
      },
      async signUp(email, password, profile) {
        const credential = await authSdk.createUserWithEmailAndPassword(auth, email, password);
        await authSdk.updateProfile(credential.user, { displayName: profile.displayName });
        try {
          await firestoreSdk.setDoc(
            firestoreSdk.doc(db, 'users', credential.user.uid),
            {
              displayName: profile.displayName,
              role: profile.role,
              updatedAt: firestoreSdk.serverTimestamp()
            }
          );
        } catch (error) {
          throw new Error('Firebase created the account, but the Firestore profile could not be saved. Check that Firestore is enabled and firestore.rules are deployed. ' + error.message);
        }
        return credential;
      },
      signOut() {
        return authSdk.signOut(auth);
      }
    };

    authSdk.onAuthStateChanged(auth, (user) => {
      if (stopProfileListener) {
        stopProfileListener();
        stopProfileListener = null;
      }
      if (!user) {
        publishUser(null, {});
        return;
      }

      stopProfileListener = firestoreSdk.onSnapshot(
        firestoreSdk.doc(db, 'users', user.uid),
        (snapshot) => {
          const hasProfile = snapshot.exists();
          publishUser(user, hasProfile ? snapshot.data() : {});
          emit('chavpk-firebase-profile-ready', { exists: hasProfile });
        },
        (error) => {
          console.error('Firebase Firestore profile listener failed.', error);
          publishUser(user, {});
          emit('chavpk-firebase-profile-error', { message: error.message });
        }
      );
    });

    emit('chavpk-firebase-ready', { ok: true });
  } catch (error) {
    console.error('Firebase initialization failed.', error);
    emit('chavpk-firebase-ready', { ok: false, message: error.message });
  }
}

initializeFirebase();
