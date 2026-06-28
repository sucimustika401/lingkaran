// --- JALUR NAVIGASI SINGLE PAGE ---
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const activePage = document.getElementById(pageId);
    activePage.classList.add('active');
    
    // Trigger animasi CSS reset ulang saat halaman berganti
    activePage.classList.remove('fade-in-up');
    void activePage.offsetWidth; 
    activePage.classList.add('fade-in-up');

    if(pageId === 'simulasi') {
        restartQuiz();
    }
}

// --- BANK DATA SOAL (5 PG, 5 ISIAN, 5 URAIAN) ---
const bankSoal = [
    // 1-5: PILIHAN GANDA
    { type: 'pg', question: "Daerah di dalam lingkaran yang dibatasi oleh dua jari-jari dan satu busur disebut...", options: ["Tembereng", "Juring", "Apotema", "Busur"], answer: 1 },
    { type: 'pg', question: "Jika jari-jari suatu lingkaran adalah 10 cm, berapakah diameternya?", options: ["5 cm", "15 cm", "20 cm", "30 cm"], answer: 2 },
    { type: 'pg', question: "Rumus Keliling lingkaran jika diketahui diameternya (d) adalah...", options: ["π × d", "2 × π × d", "π × r²", "2 × π × r²"], answer: 0 },
    { type: 'pg', question: "Hitunglah keliling lingkaran yang memiliki diameter 14 cm!", options: ["22 cm", "44 cm", "88 cm", "154 cm"], answer: 1 },
    { type: 'pg', question: "Sebuah lingkaran mempunyai luas 154 cm². Jari-jari lingkaran tersebut adalah...", options: ["7 cm", "14 cm", "21 cm", "28 cm"], answer: 0 },
    
    // 6-10: ISIAN SINGKAT
    { type: 'isian', question: "Garis terpendek yang menghubungkan titik pusat lingkaran dengan tali busur disebut...", answer: "apotema" },
    { type: 'isian', question: "Jika keliling lingkaran adalah 62,8 cm, berapakah diameternya? (Gunakan π = 3,14)", answer: "20" },
    { type: 'isian', question: "Perbandingan keliling lingkaran dengan diameternya menghasilkan konstanta yang dinamakan...", answer: "pi" },
    { type: 'isian', question: "Panjang diameter lingkaran sama dengan ... kali panjang jari-jarinya.", answer: "2" },
    { type: 'isian', question: "Luas lingkaran dengan jari-jari 20 cm adalah ... cm². (Gunakan π = 3,14)", answer: "1256" },

    // 11-15: URAIAN
    { type: 'uraian', question: "Sebuah taman berbentuk lingkaran memiliki jari-jari 21 meter. Di sekeliling taman tersebut akan ditanami pohon dengan jarak antar pohon 3 meter. Hitunglah banyak pohon yang dibutuhkan!", kunci: "Keliling = 2 × 22/7 × 21 = 132 meter. Banyak pohon = 132 / 3 = 44 pohon." },
    { type: 'uraian', question: "Jelaskan perbedaan mendasar antara Juring dan Tembereng lingkaran!", kunci: "Juring dibatasi oleh dua buah jari-jari dan satu busur, sedangkan Tembereng dibatasi oleh satu tali busur dan satu busur." },
    { type: 'uraian', question: "Hitunglah luas juring lingkaran jika sudut pusatnya 90 derajat dan jari-jarinya 14 cm!", kunci: "Luas Juring = (90/360) × Luas Lingkaran = 1/4 × (22/7 × 14 × 14) = 1/4 × 616 = 154 cm²." },
    { type: 'uraian', question: "Dua buah lingkaran memiliki perbandingan jari-jari 2 : 3. Tentukan perbandingan Luas kedua lingkaran tersebut!", kunci: "Perbandingan luas = (r1)² : (r2)² = 2² : 3² = 4 : 9." },
    { type: 'uraian', question: "Sebuah roda menggelinding sebanyak 500 kali dan menempuh jarak total 628 meter. Tentukan panjang jari-jari roda tersebut dalam cm! (π = 3,14)", kunci: "Jarak = Keliling × Putaran -> 628 m = Keliling × 500 -> Keliling = 1,256 m = 125,6 cm. Keliling = 2 × 3,14 × r -> 125,6 = 6,28 × r -> r = 20 cm." }
];

let indeksSekarang = 0;
let skorPG = 0;
let skorIsian = 0;

function tampilkanSoal() {
    const qBox = document.getElementById('question-area');
    const headerTitle = document.getElementById('tipe-soal-title');
    const progressText = document.getElementById('progress-text');

    if (indeksSekarang < bankSoal.length) {
        let s = bankSoal[indeksSekarang];
        progressText.innerText = `Soal ${indeksSekarang + 1} dari ${bankSoal.length}`;
        
        if (s.type === 'pg') {
            headerTitle.innerText = "Tipe Soal: Pilihan Ganda 🎀";
            qBox.innerHTML = `
                <p><strong>${s.question}</strong></p>
                ${s.options.map((opt, i) => `<button class="btn-option" onclick="jawabPG(${i})">${opt}</button>`).join('')}
            `;
        } else if (s.type === 'isian') {
            headerTitle.innerText = "Tipe Soal: Isian Singkat 🎀";
            qBox.innerHTML = `
                <p><strong>${s.question}</strong></p>
                <input type="text" id="ans-isian" class="input-isian" placeholder="Ketik jawabanmu disini (huruf kecil semua / angka saja)...">
                <button class="btn-submit" onclick="jawabIsian()">Kirim Jawaban</button>
            `;
        } else if (s.type === 'uraian') {
            headerTitle.innerText = "Tipe Soal: Uraian Mandiri 🎀";
            qBox.innerHTML = `
                <p><strong>${s.question}</strong></p>
                <textarea id="ans-uraian" class="input-uraian" rows="4" placeholder="Tuliskan langkah pengerjaanmu di sini..."></textarea>
                <button class="btn-submit" onclick="jawabUraian()">Simpan Jawaban & Lanjut</button>
            `;
        }
    } else {
        selesaiKuis();
    }
}

function jawabPG(pilihan) {
    if(pilihan === bankSoal[indeksSekarang].answer) skorPG++;
    indeksSekarang++;
    tampilkanSoal();
}

function jawabIsian() {
    const userAns = document.getElementById('ans-isian').value.trim().toLowerCase();
    if(userAns === bankSoal[indeksSekarang].answer) skorIsian++;
    indeksSekarang++;
    tampilkanSoal();
}

function jawabUraian() {
    // Jawaban uraian disimpan (bisa dikembangkan untuk dikirim ke email guru)
    indeksSekarang++;
    tampilkanSoal();
}

function selesaiKuis() {
    document.getElementById('quiz-box').style.display = "none";
    document.getElementById('result-box').style.display = "block";
    
    document.getElementById('score-text-pg').innerText = `Benar Pilihan Ganda: ${skorPG} / 5`;
    document.getElementById('score-text-isian').innerText = `Benar Isian Singkat: ${skorIsian} / 5`;
    
    const kunciUraianArea = document.getElementById('kunci-uraian-area');
    kunciUraianArea.innerHTML = "";
    bankSoal.filter(s => s.type === 'uraian').forEach((s, idx) => {
        kunciUraianArea.innerHTML += `
            <p><strong>Soal ${idx + 11}:</strong> ${s.question}</p>
            <p class="pembahasan" style="margin-bottom:15px;">${s.kunci}</p>
        `;
    });
}

function restartQuiz() {
    indeksSekarang = 0;
    skorPG = 0;
    skorIsian = 0;
    document.getElementById('quiz-box').style.display = "block";
    document.getElementById('result-box').style.display = "none";
    tampilkanSoal();
}