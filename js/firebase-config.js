// Buat file firebase-config.js berisi konfigurasi koneksi ke Firebase.

// Konfigurasi Firebase Anda
// Ambil konfigurasi ini dari Firebase Console -> Project Settings -> General -> Your apps
const firebaseConfig = {
  apiKey : "AIzaSyBgoXraqL76rwaGIjJr_OO3RDVc9kfndJw" , 
  authDomain : "input-nilai-mahasiswa-e7beb.firebaseapp.com" , 
  projectId : "input-nilai-mahasiswa-e7beb" , 
  storageBucket : "input-nilai-mahasiswa-e7beb.firebasestorage.app" , 
  messageSenderId : "700764045745" , 
  appId : "1:700764045745:web:bd24a2906c668a397c3d90" , 
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);

// Inisialisasi Cloud Firestore
const db = firebase.firestore();

// Nama koleksi yang akan digunakan
const COLLECTION_NAME = "nilai";