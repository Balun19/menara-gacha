// Capacitor Android Google Sign-In bridge for Menara Gacha
// Activated automatically when running inside Capacitor Android APK
// with @codetrix-studio/capacitor-google-auth installed.
(function () {
  const WEB_CLIENT_ID = '522196306864-ocjgoi832ha62720bjmvabk6ng8qo05b.apps.googleusercontent.com';
  window.MG_CLOUD_HOOKS = window.MG_CLOUD_HOOKS || {};
  window.MG_CLOUD_HOOKS.nativeSignIn = async function () {
    const cap = window.Capacitor;
    const googleAuth = cap && cap.Plugins && cap.Plugins.GoogleAuth;
    if (!googleAuth) return null; // Fallback to web signInWithPopup
    await googleAuth.initialize({
      clientId: WEB_CLIENT_ID,
      scopes: ['profile', 'email'],
      grantOfflineAccess: true
    });
    const user = await googleAuth.signIn();
    const idToken = user && (user.authentication?.idToken || user.idToken);
    if (!idToken) throw new Error('NO_ID_TOKEN');
    return { idToken, email: user.email || '' };
  };
})();
