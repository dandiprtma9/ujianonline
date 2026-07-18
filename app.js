/*=====================================================
    CBT PREMIUM V9
    APP.JS
    PART 1
=====================================================*/

import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


//==============================
// CEK LOGIN
//==============================

const nama = localStorage.getItem("nama");
const kelas = localStorage.getItem("kelas");
const sekolah = localStorage.getItem("sekolah");

if (!nama || !kelas || !sekolah) {
    alert("Silakan isi identitas terlebih dahulu.");
    window.location.href = "index.html";
}


//==============================
// IDENTITAS PESERTA
//==============================

const peserta = {
    nama: nama,
    kelas: kelas,
    sekolah: sekolah
};


//==============================
// TAMPILKAN IDENTITAS
//==============================

document.getElementById("nm").textContent = peserta.nama;
document.getElementById("kl").textContent = "Kelas : " + peserta.kelas;
document.getElementById("sk").textContent = "Sekolah : " + peserta.sekolah;


//==============================
// ELEMENT HTML
//==============================

const txtSoal = document.getElementById("q");
const txtNomor = document.getElementById("no");
const txtTotal = document.getElementById("total");

const opsi = document.querySelectorAll(".opt");

const btnPrev = document.getElementById("prevBtn");
const btnNext = document.getElementById("nextBtn");
const btnFinish = document.getElementById("finishBtn");

const progressBar = document.getElementById("bar");

const nomorContainer =
document.getElementById("nomorContainer");

const loading =
document.getElementById("loading");


//==============================
// DATA SOAL
//==============================

const totalSoal = soal.length;

txtTotal.textContent = totalSoal;

let nomorAktif = 0;


//==============================
// JAWABAN
//==============================

let jawaban =
JSON.parse(
localStorage.getItem("jawaban")
)
||
new Array(totalSoal).fill("");


//==============================
// AUTO SAVE
//==============================

function simpanJawaban(){

    localStorage.setItem(
        "jawaban",
        JSON.stringify(jawaban)
    );

}


//==============================
// HITUNG PROGRESS
//==============================

function updateProgress(){

    const isi =
    jawaban.filter(j=>j!="").length;

    const persen =
    (isi/totalSoal)*100;

    progressBar.style.width =
    persen+"%";

}


//==============================
// PANEL NOMOR
//==============================

function buatNomor(){

    nomorContainer.innerHTML="";

    for(let i=0;i<totalSoal;i++){

        const box=
        document.createElement("div");

        box.className="nomor";

        box.innerHTML=i+1;

        box.onclick=function(){

            nomorAktif=i;

            tampilSoal();

        };

        nomorContainer.appendChild(box);

    }

}


//==============================
// UPDATE PANEL
//==============================

function updateNomor(){

    const daftar=
    document.querySelectorAll(".nomor");

    daftar.forEach(function(item,index){

        item.className="nomor";

        if(jawaban[index]!=""){

            item.classList.add("done");

        }

        if(index==nomorAktif){

            item.classList.add("active");

        }

    });

}


//==============================
// DEBUG
//==============================

console.log("CBT Premium V9");

console.log(peserta);

console.log("Total Soal :",totalSoal);


//==============================
// INIT
//==============================

buatNomor();

updateProgress();

/*=====================================================
    CBT PREMIUM V9
    APP.JS
    PART 2
    TAMPILKAN SOAL
=====================================================*/


//==============================
// TAMPILKAN SOAL
//==============================

function tampilSoal(){

    txtNomor.textContent = nomorAktif + 1;

    const s = soal[nomorAktif];

    txtSoal.innerHTML =
    "<b>" + (nomorAktif+1) + ".</b> " +
    s.pertanyaan;


    opsi.forEach(function(item,index){

        const huruf =
        String.fromCharCode(65+index);

        item.innerHTML =

        `
        <input
            type="radio"
            name="jawaban"
            value="${huruf}"
            ${jawaban[nomorAktif]===huruf?"checked":""}
        >

        <b>${huruf}.</b>

        ${s.pilihan[index]}
        `;

    });


    btnPrev.disabled =
    nomorAktif===0;


    if(nomorAktif===totalSoal-1){

        btnNext.style.display="none";

        btnFinish.style.display="inline-block";

    }else{

        btnNext.style.display="inline-block";

        btnFinish.style.display="none";

    }


    updateNomor();

    updateProgress();

}



//==============================
// PILIH JAWABAN
//==============================

document.addEventListener(

"change",

function(e){

    if(e.target.name!=="jawaban") return;

    jawaban[nomorAktif]=

    e.target.value;

    simpanJawaban();

    updateNomor();

    updateProgress();

}

);




//==============================
// NEXT
//==============================

btnNext.onclick=function(){

    if(jawaban[nomorAktif]==""){

        alert(

        "Silakan pilih salah satu jawaban."

        );

        return;

    }

    nomorAktif++;

    tampilSoal();

};




//==============================
// PREVIOUS
//==============================

btnPrev.onclick=function(){

    if(nomorAktif>0){

        nomorAktif--;

        tampilSoal();

    }

};




//==============================
// KLIK NOMOR
//==============================

nomorContainer.addEventListener(

"click",

function(e){

    if(

        e.target.classList.contains("nomor")

    ){

        nomorAktif=

        Number(e.target.textContent)-1;

        tampilSoal();

    }

}

);




//==============================
// KEYBOARD
//==============================

document.addEventListener(

"keydown",

function(e){

    if(

        e.key==="ArrowRight"

        &&

        nomorAktif<totalSoal-1

    ){

        nomorAktif++;

        tampilSoal();

    }

    if(

        e.key==="ArrowLeft"

        &&

        nomorAktif>0

    ){

        nomorAktif--;

        tampilSoal();

    }

}

);




//==============================
// JUMLAH TERJAWAB
//==============================

function jumlahTerjawab(){

    return jawaban.filter(

        j=>j!=""

    ).length;

}




//==============================
// SEMUA TERJAWAB
//==============================

function semuaTerjawab(){

    return jumlahTerjawab()

    ===

    totalSoal;

}




//==============================
// LOAD SOAL PERTAMA
//==============================

tampilSoal();

/*=====================================================
    CBT PREMIUM V9
    APP.JS
    PART 3
    HITUNG NILAI & SIMPAN FIREBASE
=====================================================*/


//==============================
// HITUNG HASIL
//==============================

function hitungHasil(){

    let benar = 0;
    let salah = 0;

    for(let i=0;i<totalSoal;i++){

        if(jawaban[i]===soal[i].jawaban){

            benar++;

        }else{

            salah++;

        }

    }

    const nilai =
    Math.round(
        (benar/totalSoal)*100
    );

    return{

        benar,
        salah,
        nilai

    };

}



//==============================
// TOMBOL SELESAI
//==============================

btnFinish.onclick = async function(){

    if(!semuaTerjawab()){

        const sisa =
        totalSoal -
        jumlahTerjawab();

        const lanjut = confirm(

        "Masih ada "

        + sisa +

        " soal belum dijawab.\n\n"

        +

        "Tetap ingin mengakhiri ujian?"

        );

        if(!lanjut){

            return;

        }

    }



    btnFinish.disabled = true;

    if(loading){

        loading.style.display="flex";

    }



    const hasil =

    hitungHasil();



    try{

        const docRef =

        await addDoc(

            collection(db,"hasil"),

            {

                nama:

                peserta.nama,

                kelas:

                peserta.kelas,

                sekolah:

                peserta.sekolah,

                jawaban:

                jawaban,

                benar:

                hasil.benar,

                salah:

                hasil.salah,

                nilai:

                hasil.nilai,

                totalSoal:

                totalSoal,

                createdAt:

                serverTimestamp()

            }

        );



        console.log(

        "ID Dokumen :",

        docRef.id

        );



        localStorage.setItem(

            "benar",

            hasil.benar

        );



        localStorage.setItem(

            "salah",

            hasil.salah

        );



        localStorage.setItem(

            "nilai",

            hasil.nilai

        );



        localStorage.setItem(

            "dataTerkirim",

            "YA"

        );



        localStorage.setItem(

            "docID",

            docRef.id

        );



        window.location.href=

        "hasil.html";



    }

    catch(error){

        console.error(error);

        btnFinish.disabled=false;

        if(loading){

            loading.style.display="none";

        }

        alert(

        "Data gagal dikirim ke Firebase.\n\n"

        +

        error.message

        );

    }

};



//==============================
// AUTO SAVE
//==============================

window.addEventListener(

"beforeunload",

function(){

    simpanJawaban();

}

);



//==============================
// STATUS INTERNET
//==============================

window.addEventListener(

"offline",

function(){

    alert(

    "Koneksi internet terputus."

    );

}

);

window.addEventListener(

"online",

function(){

    console.log(

    "Koneksi internet kembali."

    );

}
);