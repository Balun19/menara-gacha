# Panduan Singkat Build APK Menara Gacha (Google Cloud Save)

Paket ini sudah berisi seluruh file game + jembatan login Google untuk Android APK.
Yang perlu kamu lakukan hanya **5 langkah** ini:

## 1. Buat Project Firebase (Gratis)
1. Buka https://console.firebase.google.com/ lalu klik **Add project**.
2. Aktifkan **Authentication → Sign-in method → Google**.
3. Aktifkan **Firestore Database → Create database → Production mode**.
4. Di tab **Rules** Firestore, salin isi file `firestore.rules` lalu klik **Publish**.

## 2. Tempel Kode Config Firebase ke Game
1. Di Firebase Console, klik ikon ⚙️ **Project Settings → Your apps → Web (`</>`)**.
2. Salin 4 nilai ini: `apiKey`, `authDomain`, `projectId`, `appId`.
3. Buka `www/index.html`, cari `FIREBASE_CONFIG`, lalu tempel 4 nilai tersebut.
4. Buka `capacitor.config.json`, ganti `ISI_DENGAN_WEB_CLIENT_ID_DARI_FIREBASE...` dengan **Web client ID** dari Firebase (*Authentication → Sign-in method → Google → Web SDK configuration*).

## 3. Siapkan Project Android (di PC)
Pastikan **Node.js** dan **Android Studio** sudah terpasang, lalu jalankan di folder ini:
```bash
npm install
npm run cap:add
npm run cap:sync
```

## 4. Daftarkan SHA-1 Android ke Firebase
1. Di Android Studio, buka folder `android/` lalu jalankan Gradle task `signingReport` untuk melihat kode **SHA-1**.
2. Di Firebase Console → **Project Settings → Add app → Android**, isi package name `com.menaragacha.app` dan tempel kode **SHA-1** tersebut.
3. Unduh `google-services.json` lalu taruh di folder `android/app/google-services.json`.

## 5. Build APK
Jalankan:
```bash
npm run cap:open
```
Di Android Studio, pilih menu **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
File `.apk` siap dipasang di HP Android dan langsung bisa login Google untuk auto-simpan progres!
