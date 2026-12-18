// Capacitor Android Google Sign-In bridge for Menara Gacha
// Activated automatically when running inside Capacitor Android APK
// with @codetrix-studio/capacitor-google-auth installed.
(function () {
  window.MG_CLOUD_HOOKS = window.MG_CLOUD_HOOKS || {};
  window.MG_CLOUD_HOOKS.nativeSignIn = async function () {
    const cap = window.Capacitor;
    const googleAuth = cap && cap.Plugins && cap.Plugins.GoogleAuth;
    if (!googleAuth) return null; // Fallback to standard web signInWithPopup
    try {
      await googleAuth.initialize();
      const user = await googleAuth.signIn();
      const idToken = user && (user.authentication?.idToken || user.idToken);
      if (!idToken) return null;
      return { idToken, email: user.email || '' };
    } catch (err) {
      console.error('Native GoogleAuth error:', err);
      throw err;
    }
  };
})();
