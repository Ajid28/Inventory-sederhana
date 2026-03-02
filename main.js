// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
  apiKey: "AIzaSyBleSI4Embqmz0yRkvAjWNxzQwXc9yyOTg",
  authDomain: "insancemerlang-e8050.firebaseapp.com",
  projectId: "insancemerlang-e8050",
  storageBucket: "insancemerlang-e8050.firebasestorage.app",
  messagingSenderId: "1098824922175",
  appId: "1:1098824922175:web:fd9ac9be68435ebbba748a"
};
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const barangCollection = collection(db,"barang")
// fungsi untuk menampilkan daftar barang dan drama

export async function Daftarbarang () {
  
  // ambil snapshot data dari koleksi barang
  const snapshot = await getDocs(barangCollection)

  // ambil elemen tabel data
  const tabel = document.getElementById('tabelData')

  // kosongkan isi tabel nya
  tabel.innerHTML = ""

  // loop setiap dokumen dalam snapshot
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id

    // buat elemen baris baru
    const baris = document.createElement("tr")
    
    //buat elemen kolom untuk nomor
    const kolomnomorUrut = document.createElement("td")
    kolomnomorUrut.textContent = tabel.rows.length + 1


    // buat elemen kolom untuk nama barang
    const kolomNamabarang = document.createElement("td")
    kolomNamabarang.textContent = data.Namabarang

    // buat elemen untuk kolom harga
    const kolomHarga = document.createElement("td")
    kolomHarga.textContent = data.Harga

    // buat elemen kolom untuk stok
    const kolomStok = document.createElement('td')
    kolomStok.textContent = data.Stok

    // buat elemen kolom untuk aksi
    const kolomAksi = document.createElement('td')

    // tombol edit
    const tombolEdit = document.createElement('a')
    tombolEdit.textContent = 'Edit'
    tombolEdit.href = 'edit.html?id=' + id
    tombolEdit.className = 'button edit'

    // tombol hapus
    const tombolHapus = document.createElement('button')
    tombolHapus.textContent = 'Hapus'
    tombolHapus.className = 'button delete'
    tombolHapus.onclick = async () => {
      await hapusbarang(id)
    }

    // tambahkan elemen ke dalam kolom aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)

    // tambahkan kolom ke dalam baris
     baris.appendChild(kolomnomorUrut)
    baris.appendChild(kolomNamabarang)
    baris.appendChild(kolomHarga)
    baris.appendChild(kolomStok)
    baris.appendChild(kolomAksi)

    // tambahkan baris ke aalam tabel
    tabel.appendChild(baris)

  })
}
//fungsi untuk menambahkan barang atau drama baru
export async function tambahbarang(data) {
  //ambil nilai dari from
  const  Namabarang= document.getElementById('Namabarang').value
  const Harga = document.getElementById('Harga').value
  const Stok = document.getElementById('Stok').value

  // tambahkan data ke firestore
  await addDoc(barangCollection, {
    Namabarang: Namabarang,
    Harga: Harga,
    Stok: Stok,
  })

  // alihkan ke halaman daftar barang
  window.location.href = 'Daftar.html'
}
//fungsi untuk mengambil data barangbedasarkan id
//agar data ditampilkan di from ubah
    export async function ambilbarang(id){
      const docRef=doc(db, "barang",id)
      const docSnap=await getDoc(docRef)
      
      return await docSnap.data()
    }
    //fungsi untuk mengubah data barang
    export async function ubahbarang(id,Namabarang,Harga,Stok){
      await updateDoc(doc(db,"barang",id),{
        Namabarang:Namabarang,
        Harga:Harga,
        Stok:Stok,
      })
      //alihkan ke halaman daftar barang
      window.location.href ='daftar.html'
    }
    
    //fungsi untuk menghapus data barang
   export async function hapusbarang(id){
    if (!confirm("yakin ingin menghapus data ini? "))return
    //menghapus dokumen barang berdasarkan id
    await deleteDoc(doc(db,"barang",id)) 
    
  //refresh data film
  await Daftarbarang()
  } 