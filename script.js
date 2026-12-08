
// ======================================
// 1. KONEKSI SUPABASE
// ======================================

const SUPABASE_URL = "https://mzqsohoqkmcpttgjfmvb.supabase.co";
const SUPABASE_KEY = "sb_publishable_gtFkuIlZm6N-Ll0V7FXEXg_9kxRAY0J";
const ADMIN_UID = "0ff97080-e6f0-4514-af2e-eb215af20b65";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const publicClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
            storageKey: "pai-a4-public-client"
        }
    }
);

console.log("Supabase berhasil dimuat:", !!supabaseClient);


// ======================================
// 2. ELEMEN WEBSITE
// ======================================

const formMahasiswa = document.getElementById("formMahasiswa");
const formLogin = document.getElementById("formLogin");
const formBuatAkun = document.getElementById("formBuatAkun");

const panelAkunMahasiswa = document.getElementById("panelAkunMahasiswa");
const loginPanel = document.getElementById("loginPanel");

const tombolLogout = document.getElementById("tombolLogout");
const statusAkun = document.getElementById("statusAkun");

const inputEmail = document.getElementById("adminEmail");
const inputPassword = document.getElementById("adminPassword");

const ingatEmail = document.getElementById("ingatEmail");
const pesanLogin = document.getElementById("pesanLogin");

const pilihMahasiswa = document.getElementById("pilihMahasiswa");
const usernameAkun = document.getElementById("usernameAkun");
const passwordAkun = document.getElementById("passwordAkun");
const pesanAkun = document.getElementById("pesanAkun");

const tempatMahasiswa = document.getElementById("daftarMahasiswa");
const jumlahMahasiswa = document.getElementById("jumlahMahasiswa");
const pencarian = document.getElementById("pencarian");

const tombolLihatPassword = document.getElementById("togglePassword");
const tombolExportExcel = document.getElementById("tombolExportExcel");

// Elemen edit data mahasiswa oleh admin
const panelEditMahasiswa = document.getElementById("panelEditMahasiswa");
const formEditMahasiswa = document.getElementById("formEditMahasiswa");
const editMahasiswaId = document.getElementById("editMahasiswaId");
const editNamaMahasiswa = document.getElementById("editNamaMahasiswa");
const editNimMahasiswa = document.getElementById("editNimMahasiswa");
const editKelasMahasiswa = document.getElementById("editKelasMahasiswa");
const editStatusMahasiswa = document.getElementById("editStatusMahasiswa");
const tombolSimpanEditMahasiswa = document.getElementById("tombolSimpanEditMahasiswa");
const tombolBatalEditMahasiswa = document.getElementById("tombolBatalEditMahasiswa");
const pesanEditMahasiswa = document.getElementById("pesanEditMahasiswa");

// Elemen profil mahasiswa
const panelProfilMahasiswa = document.getElementById("panelProfilMahasiswa");
const fotoProfilMahasiswa = document.getElementById("fotoProfilMahasiswa");
const namaProfilMahasiswa = document.getElementById("namaProfilMahasiswa");
const nimProfilMahasiswa = document.getElementById("nimProfilMahasiswa");
const kelasProfilMahasiswa = document.getElementById("kelasProfilMahasiswa");
const inputFotoProfil = document.getElementById("inputFotoProfil");
const tombolUploadFoto = document.getElementById("tombolUploadFoto");
const pesanFotoProfil = document.getElementById("pesanFotoProfil");

// Elemen edit profil
const tombolEditProfil = document.getElementById("tombolEditProfil");
const formEditProfil = document.getElementById("formEditProfil");
const inputNamaProfil = document.getElementById("inputNamaProfil");
const inputNimProfil = document.getElementById("inputNimProfil");
const tombolBatalEditProfil = document.getElementById("tombolBatalEditProfil");
const tombolSimpanProfil = document.getElementById("tombolSimpanProfil");
const pesanEditProfil = document.getElementById("pesanEditProfil");

// Elemen ganti password
const tombolGantiPassword = document.getElementById("tombolGantiPassword");
const formGantiPassword = document.getElementById("formGantiPassword");
const inputPasswordBaru = document.getElementById("inputPasswordBaru");
const inputKonfirmasiPassword = document.getElementById("inputKonfirmasiPassword");
const tombolSimpanPassword = document.getElementById("tombolSimpanPassword");
const tombolBatalPassword = document.getElementById("tombolBatalPassword");
const pesanGantiPassword = document.getElementById("pesanGantiPassword");

const FOTO_DEFAULT = "https://placehold.co/300x300?text=Foto+Profil";


// ======================================
// 3. STATUS WEBSITE
// ======================================

let mahasiswa = [];

let adminLogin = false;
let mahasiswaLogin = false;
let mahasiswaAktif = null;
let peranAktif = "pengunjung";


// ======================================
// 4. POP-UP NOTIFIKASI
// ======================================

function tampilkanPopup(pesan, jenis) {

    const popupLama = document.querySelector(".toast-notification");

    if (popupLama) {
        popupLama.remove();
    }

    const popup = document.createElement("div");
    popup.className = "toast-notification " + jenis;

    const ikon = document.createElement("span");
    ikon.style.fontSize = "22px";
    ikon.textContent = jenis === "success" ? "✓" : "✕";

    const teks = document.createElement("span");
    teks.textContent = pesan;

    popup.appendChild(ikon);
    popup.appendChild(teks);

    document.body.appendChild(popup);

    setTimeout(function() {
        popup.classList.add("hide");

        setTimeout(function() {
            popup.remove();
        }, 400);

    }, 3000);
}


// ======================================
// 5. MENGATUR TAMPILAN BERDASARKAN PERAN
// ======================================

function aturTampilanAkun() {

    document.querySelectorAll(".admin-panel").forEach(function(panel) {
        panel.style.display = adminLogin ? "block" : "none";
    });

    document.querySelectorAll(".admin-menu").forEach(function(menu) {
        menu.style.display = adminLogin ? "flex" : "none";
    });

    if (formMahasiswa) {
        formMahasiswa.style.display = adminLogin ? "flex" : "none";
    }

    if (panelAkunMahasiswa) {
        panelAkunMahasiswa.style.display = adminLogin ? "block" : "none";
    }

    if (tombolExportExcel) {
        tombolExportExcel.style.display = adminLogin ? "inline-flex" : "none";
    }

    if (panelProfilMahasiswa) {
        panelProfilMahasiswa.style.display =
            peranAktif === "mahasiswa" ? "block" : "none";
    }

    if (loginPanel) {
        loginPanel.style.display =
            peranAktif === "pengunjung" ? "block" : "none";
    }

    if (tombolLogout) {
        tombolLogout.style.display =
            peranAktif !== "pengunjung" ? "inline-flex" : "none";
    }

    if (statusAkun) {
        if (peranAktif === "admin") {
            statusAkun.textContent = "Administrator";
        } else if (peranAktif === "mahasiswa") {
            statusAkun.textContent = "Mahasiswa";
        } else {
            statusAkun.textContent = "Pengunjung";
        }
    }
}


// ======================================
// 6. MEMERIKSA IDENTITAS PENGGUNA
// ======================================

async function periksaPeran(session) {

    adminLogin = false;
    mahasiswaLogin = false;
    mahasiswaAktif = null;
    peranAktif = "pengunjung";

    if (!session || !session.user) {
        aturTampilanAkun();
        return "pengunjung";
    }

    const userId = session.user.id;

    if (userId === ADMIN_UID) {
        adminLogin = true;
        peranAktif = "admin";

        aturTampilanAkun();

        return "admin";
    }

    const { data, error } = await supabaseClient
        .from("akun_mahasiswa")
        .select("mahasiswa_id, username")
        .eq("auth_user_id", userId)
        .maybeSingle();

    if (error) {
        console.error("Gagal memeriksa akun:", error.message);
        aturTampilanAkun();
        return "gagal";
    }

    if (!data) {
        aturTampilanAkun();
        return "tidak_dikenal";
    }

    mahasiswaLogin = true;
    mahasiswaAktif = data;
    peranAktif = "mahasiswa";

    aturTampilanAkun();

    await muatProfilMahasiswa();

    return "mahasiswa";
}


// ======================================
// 7. MEMERIKSA SESI ADMIN
// ======================================

async function pastikanAdmin() {

    const { data, error } =
        await supabaseClient.auth.getSession();

    if (error || !data.session) {
        return false;
    }

    return data.session.user.id === ADMIN_UID;
}


// ======================================
// 8. MENGAMBIL DATA MAHASISWA
// ======================================

async function ambilMahasiswa() {

    if (!tempatMahasiswa) return;

    tempatMahasiswa.textContent = "Sedang memuat data mahasiswa...";

    const { data, error } = await publicClient
        .from("mahasiswa")
        .select("id, nama, nim, kelas, status, foto_profil, created_at")
        .order("created_at", { ascending: true });

    if (error) {
        console.error("Gagal mengambil data:", error.message);
        tempatMahasiswa.textContent = "Gagal memuat data mahasiswa.";
        tampilkanPopup("Gagal mengambil data mahasiswa!", "error");
        return;
    }

    mahasiswa = data || [];

    tampilkanMahasiswa(mahasiswa);

    if (adminLogin) {
        isiPilihanMahasiswa();
    }

    console.log("Data mahasiswa berhasil dimuat:", mahasiswa);
}


// ======================================
// 9. MEMBUKA FORM EDIT DATA MAHASISWA
// ======================================

function bukaFormEditMahasiswa(orang) {

    if (!adminLogin || !panelEditMahasiswa) {
        tampilkanPopup("Hanya admin yang dapat mengedit data!", "error");
        return;
    }

    editMahasiswaId.value = orang.id;
    editNamaMahasiswa.value = orang.nama || "";
    editNimMahasiswa.value = orang.nim || "";
    editKelasMahasiswa.value = orang.kelas || "A4";
    editStatusMahasiswa.value = orang.status || "Aktif";

    pesanEditMahasiswa.textContent = "";
    panelEditMahasiswa.style.display = "block";

    panelEditMahasiswa.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    editNamaMahasiswa.focus();
}


// ======================================
// 10. MEMBATALKAN FORM EDIT ADMIN
// ======================================

if (tombolBatalEditMahasiswa) {

    tombolBatalEditMahasiswa.addEventListener("click", function() {

        if (formEditMahasiswa) {
            formEditMahasiswa.reset();
        }

        if (panelEditMahasiswa) {
            panelEditMahasiswa.style.display = "none";
        }

        if (pesanEditMahasiswa) {
            pesanEditMahasiswa.textContent = "";
        }
    });
}


// ======================================
// 11. MENYIMPAN PERUBAHAN DATA MAHASISWA
// ======================================

if (formEditMahasiswa) {

    formEditMahasiswa.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!await pastikanAdmin()) {
            tampilkanPopup("Akses admin tidak ditemukan!", "error");
            await mulaiWebsite();
            return;
        }

        const id = Number(editMahasiswaId.value);
        const nama = editNamaMahasiswa.value.trim();
        const nim = editNimMahasiswa.value.trim();
        const kelas = editKelasMahasiswa.value;
        const status = editStatusMahasiswa.value;

        if (!id || !Number.isSafeInteger(id)) {
            pesanEditMahasiswa.textContent = "ID mahasiswa tidak valid.";
            return;
        }

        if (nama.length < 3 || nama.length > 100) {
            pesanEditMahasiswa.textContent =
                "Nama harus terdiri dari 3 sampai 100 karakter.";
            return;
        }

        if (!nim) {
            pesanEditMahasiswa.textContent = "NIM harus diisi.";
            return;
        }

        if (!kelas || !["A4"].includes(kelas)) {
            pesanEditMahasiswa.textContent = "Pilihan kelas tidak valid.";
            return;
        }

        if (!["Aktif", "Tidak Aktif"].includes(status)) {
            pesanEditMahasiswa.textContent = "Status mahasiswa tidak valid.";
            return;
        }

        tombolSimpanEditMahasiswa.disabled = true;
        tombolSimpanEditMahasiswa.textContent = "Menyimpan...";

        pesanEditMahasiswa.textContent =
            "Sedang menyimpan perubahan ke database...";

        try {

            const { data, error } = await supabaseClient
                .from("mahasiswa")
                .update({
                    nama: nama,
                    nim: nim,
                    kelas: kelas,
                    status: status
                })
                .eq("id", id)
                .select("id")
                .maybeSingle();

            if (error) {
                console.error("Gagal mengedit mahasiswa:", error.message);
                pesanEditMahasiswa.textContent =
                    "Gagal menyimpan: " + error.message;
                tampilkanPopup("Data mahasiswa gagal diperbarui!", "error");
                return;
            }

            if (!data) {
                pesanEditMahasiswa.textContent =
                    "Data tidak berubah. Periksa izin UPDATE dan kebijakan akses database.";
                tampilkanPopup("Perubahan tidak berhasil disimpan!", "error");
                return;
            }

            await ambilMahasiswa();

            formEditMahasiswa.reset();
            panelEditMahasiswa.style.display = "none";
            pesanEditMahasiswa.textContent = "";

            tampilkanPopup("Data mahasiswa berhasil diperbarui!", "success");

        } catch (error) {

            console.error("Kesalahan edit data:", error);
            pesanEditMahasiswa.textContent =
                "Terjadi kesalahan: " + error.message;
            tampilkanPopup("Terjadi kesalahan saat mengedit data!", "error");

        } finally {

            tombolSimpanEditMahasiswa.disabled = false;
            tombolSimpanEditMahasiswa.textContent = "Simpan Perubahan";
        }
    });
}


// ======================================
// 12. MENAMPILKAN DATA MAHASISWA
// ======================================

function tampilkanMahasiswa(data) {

    if (!tempatMahasiswa) return;

    tempatMahasiswa.innerHTML = "";

    if (data.length === 0) {
        tempatMahasiswa.textContent = "Belum ada data mahasiswa.";
    }

    data.forEach(function(orang) {

        const kartu = document.createElement("div");
        kartu.className = "kartu";

        const foto = document.createElement("img");
        foto.src = orang.foto_profil || FOTO_DEFAULT;
        foto.alt = "Foto " + orang.nama;

        foto.onerror = function() {
            this.onerror = null;
            this.src = FOTO_DEFAULT;
        };

        const nama = document.createElement("h3");
        nama.textContent = orang.nama;

        const nim = document.createElement("p");
        nim.textContent = "NIM: " + orang.nim;

        const kelas = document.createElement("p");
        kelas.textContent = "Kelas: " + orang.kelas;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = orang.status;

        kartu.appendChild(foto);
        kartu.appendChild(nama);
        kartu.appendChild(nim);
        kartu.appendChild(kelas);
        kartu.appendChild(status);

        if (adminLogin) {

            const wadahTombol = document.createElement("div");
            wadahTombol.className = "aksi-kartu-mahasiswa";

            const tombolEdit = document.createElement("button");
            tombolEdit.type = "button";
            tombolEdit.textContent = "Edit";
            tombolEdit.className = "tombol-edit";

            tombolEdit.addEventListener("click", function() {
                bukaFormEditMahasiswa(orang);
            });

            const tombolHapus = document.createElement("button");
            tombolHapus.type = "button";
            tombolHapus.textContent = "Hapus";
            tombolHapus.className = "tombol-hapus";

            tombolHapus.addEventListener("click", async function() {

                const yakin = confirm(
                    "Yakin ingin menghapus data mahasiswa ini?"
                );

                if (!yakin) return;

                if (!await pastikanAdmin()) {
                    tampilkanPopup("Akses admin tidak ditemukan!", "error");
                    await mulaiWebsite();
                    return;
                }

                const { error } = await supabaseClient
                    .from("mahasiswa")
                    .delete()
                    .eq("id", orang.id);

                if (error) {
                    console.error("Gagal menghapus:", error.message);
                    tampilkanPopup("Gagal menghapus data mahasiswa!", "error");
                    return;
                }

                if (
                    panelEditMahasiswa &&
                    editMahasiswaId.value === String(orang.id)
                ) {
                    panelEditMahasiswa.style.display = "none";
                }

                await ambilMahasiswa();

                tampilkanPopup("Data mahasiswa berhasil dihapus!", "success");
            });

            wadahTombol.appendChild(tombolEdit);
            wadahTombol.appendChild(tombolHapus);

            kartu.appendChild(wadahTombol);
        }

        tempatMahasiswa.appendChild(kartu);
    });

    if (jumlahMahasiswa) {
        jumlahMahasiswa.textContent = mahasiswa.length;
    }
}


// ======================================
// 13. FITUR PENCARIAN
// ======================================

if (pencarian) {

    pencarian.addEventListener("input", function() {

        const kata = this.value.toLowerCase();

        const hasil = mahasiswa.filter(function(orang) {

            return String(orang.nama || "").toLowerCase().includes(kata) ||
                String(orang.nim || "").toLowerCase().includes(kata);
        });

        tampilkanMahasiswa(hasil);
    });
}


// ======================================
// 14. FORM TAMBAH MAHASISWA
// ======================================

if (formMahasiswa) {

    formMahasiswa.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!await pastikanAdmin()) {
            tampilkanPopup("Akses khusus admin!", "error");
            await mulaiWebsite();
            return;
        }

        const nama = document.getElementById("nama").value.trim();
        const nim = document.getElementById("nim").value.trim();
        const kelas = document.getElementById("kelas").value;
        const status = document.getElementById("status").value;

        if (!nama || !nim) {
            tampilkanPopup("Nama dan NIM harus diisi!", "error");
            return;
        }

        const { error } = await supabaseClient
            .from("mahasiswa")
            .insert({
                nama: nama,
                nim: nim,
                kelas: kelas,
                status: status
            });

        if (error) {
            console.error("Gagal menyimpan:", error.message);
            tampilkanPopup("Gagal menyimpan mahasiswa!", "error");
            return;
        }

        formMahasiswa.reset();

        await ambilMahasiswa();

        tampilkanPopup("Mahasiswa berhasil disimpan!", "success");
    });
}


// ======================================
// 15. MENGISI PILIHAN MAHASISWA
// ======================================

function isiPilihanMahasiswa() {

    if (!pilihMahasiswa) return;

    const pilihanLama = pilihMahasiswa.value;

    pilihMahasiswa.innerHTML = "";

    const pilihanAwal = document.createElement("option");
    pilihanAwal.value = "";
    pilihanAwal.textContent = "Pilih mahasiswa";

    pilihMahasiswa.appendChild(pilihanAwal);

    mahasiswa.forEach(function(orang) {

        const pilihan = document.createElement("option");
        pilihan.value = orang.id;
        pilihan.textContent = orang.nama + " — " + orang.nim;

        pilihMahasiswa.appendChild(pilihan);
    });

    if (
        pilihanLama &&
        mahasiswa.some(function(orang) {
            return String(orang.id) === pilihanLama;
        })
    ) {
        pilihMahasiswa.value = pilihanLama;
    }
}


// ======================================
// 16. MEMBUAT AKUN MAHASISWA
// ======================================

if (formBuatAkun) {

    formBuatAkun.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!await pastikanAdmin()) {
            tampilkanPopup("Hanya admin yang boleh membuat akun!", "error");
            await mulaiWebsite();
            return;
        }

        const mahasiswaId = Number(pilihMahasiswa.value);
        const username = usernameAkun.value.trim().toLowerCase();
        const password = passwordAkun.value;

        if (!mahasiswaId || !username || !password) {
            pesanAkun.textContent =
                "Lengkapi semua data terlebih dahulu.";
            return;
        }

        if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
            pesanAkun.textContent =
                "Username harus 3–30 karakter dan hanya menggunakan huruf kecil, angka, titik, garis bawah, atau tanda hubung.";
            return;
        }

        if (password.length < 8) {
            pesanAkun.textContent = "Password minimal 8 karakter.";
            return;
        }

        const tombol = formBuatAkun.querySelector('button[type="submit"]');

        if (tombol) tombol.disabled = true;

        pesanAkun.textContent = "Sedang membuat akun...";

        try {

            const { data, error } =
                await supabaseClient.functions.invoke(
                    "buat-akun-mahasiswa",
                    {
                        body: {
                            mahasiswa_id: mahasiswaId,
                            username: username,
                            password: password
                        }
                    }
                );

            if (error) {
                console.error("Gagal membuat akun:", error);
                pesanAkun.textContent =
                    "Gagal membuat akun: " + error.message;
                tampilkanPopup("Pembuatan akun gagal!", "error");
                return;
            }

            if (!data || !data.success) {
                pesanAkun.textContent =
                    data && data.error
                        ? data.error
                        : "Gagal membuat akun mahasiswa.";
                tampilkanPopup("Pembuatan akun gagal!", "error");
                return;
            }

            formBuatAkun.reset();

            pesanAkun.textContent =
                "Akun berhasil dibuat untuk " + data.username;

            tampilkanPopup("Akun mahasiswa berhasil dibuat!", "success");

            console.log("Akun berhasil dibuat:", data);

        } catch (error) {

            console.error("Kesalahan pembuatan akun:", error);
            pesanAkun.textContent =
                "Terjadi kesalahan saat menghubungkan ke server.";
            tampilkanPopup("Terjadi kesalahan!", "error");

        } finally {

            if (tombol) tombol.disabled = false;
        }
    });
}


// ======================================
// 17. MEMUAT PROFIL MAHASISWA
// ======================================

async function muatProfilMahasiswa() {

    if (!mahasiswaAktif || !mahasiswaAktif.mahasiswa_id) {
        return;
    }

    const { data, error } = await supabaseClient
        .from("mahasiswa")
        .select("id, nama, nim, kelas, status, foto_profil")
        .eq("id", mahasiswaAktif.mahasiswa_id)
        .single();

    if (error) {
        console.error("Gagal memuat profil:", error.message);

        if (pesanFotoProfil) {
            pesanFotoProfil.textContent = "Gagal memuat profil mahasiswa.";
        }

        return;
    }

    if (namaProfilMahasiswa) {
        namaProfilMahasiswa.textContent = data.nama;
    }

    if (nimProfilMahasiswa) {
        nimProfilMahasiswa.textContent = "NIM: " + data.nim;
    }

    if (kelasProfilMahasiswa) {
        kelasProfilMahasiswa.textContent = "Kelas: " + data.kelas;
    }

    if (inputNamaProfil) {
        inputNamaProfil.value = data.nama || "";
    }

    if (inputNimProfil) {
        inputNimProfil.value = data.nim || "";
    }

    if (fotoProfilMahasiswa) {
        fotoProfilMahasiswa.src = data.foto_profil || FOTO_DEFAULT;

        fotoProfilMahasiswa.onerror = function() {
            this.onerror = null;
            this.src = FOTO_DEFAULT;
        };
    }

    console.log("Profil mahasiswa berhasil dimuat:", data);
}


// ======================================
// 18. FITUR EDIT PROFIL MAHASISWA
// ======================================

if (tombolEditProfil) {

    tombolEditProfil.addEventListener("click", async function() {

        if (peranAktif !== "mahasiswa" || !mahasiswaAktif) {
            tampilkanPopup("Silakan login sebagai mahasiswa!", "error");
            return;
        }

        await muatProfilMahasiswa();

        if (formEditProfil) {
            formEditProfil.style.display = "block";
        }

        tombolEditProfil.style.display = "none";

        if (pesanEditProfil) {
            pesanEditProfil.textContent = "";
        }

        if (inputNamaProfil) {
            inputNamaProfil.focus();
        }
    });
}


if (tombolBatalEditProfil) {

    tombolBatalEditProfil.addEventListener("click", async function() {

        if (formEditProfil) {
            formEditProfil.style.display = "none";
        }

        if (tombolEditProfil) {
            tombolEditProfil.style.display = "inline-flex";
        }

        if (pesanEditProfil) {
            pesanEditProfil.textContent = "";
        }

        await muatProfilMahasiswa();
    });
}


if (formEditProfil) {

    formEditProfil.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (peranAktif !== "mahasiswa" || !mahasiswaAktif) {
            tampilkanPopup("Akses edit profil tidak diizinkan!", "error");
            return;
        }

        const namaBaru = inputNamaProfil.value.trim();

        if (namaBaru.length < 3 || namaBaru.length > 100) {
            pesanEditProfil.textContent =
                "Nama harus terdiri dari 3 sampai 100 karakter.";
            return;
        }

        const { data: sesiData, error: sesiError } =
            await supabaseClient.auth.getSession();

        if (
            sesiError ||
            !sesiData.session ||
            sesiData.session.user.id === ADMIN_UID
        ) {
            tampilkanPopup("Sesi mahasiswa tidak valid!", "error");
            return;
        }

        tombolSimpanProfil.disabled = true;
        tombolSimpanProfil.textContent = "Menyimpan...";

        pesanEditProfil.textContent = "Sedang menyimpan perubahan...";

        try {

            const { data, error } = await supabaseClient
                .from("mahasiswa")
                .update({
                    nama: namaBaru
                })
                .eq("id", mahasiswaAktif.mahasiswa_id)
                .select("id")
                .maybeSingle();

            if (error) {
                console.error("Gagal mengubah nama:", error.message);
                pesanEditProfil.textContent =
                    "Gagal menyimpan perubahan: " + error.message;
                tampilkanPopup("Nama gagal diperbarui!", "error");
                return;
            }

            if (!data) {
                pesanEditProfil.textContent =
                    "Data tidak diperbarui. Periksa izin database dan kebijakan akses.";
                tampilkanPopup("Perubahan tidak berhasil disimpan!", "error");
                return;
            }

            await muatProfilMahasiswa();
            await ambilMahasiswa();

            formEditProfil.style.display = "none";
            tombolEditProfil.style.display = "inline-flex";
            pesanEditProfil.textContent = "";

            tampilkanPopup("Nama profil berhasil diperbarui!", "success");

        } catch (error) {

            console.error("Kesalahan edit profil:", error);
            pesanEditProfil.textContent =
                "Terjadi kesalahan: " + error.message;
            tampilkanPopup("Terjadi kesalahan saat menyimpan!", "error");

        } finally {

            tombolSimpanProfil.disabled = false;
            tombolSimpanProfil.textContent = "Simpan Perubahan";
        }
    });
}


// ======================================
// 19. FITUR GANTI PASSWORD MAHASISWA
// ======================================

if (tombolGantiPassword) {

    tombolGantiPassword.addEventListener("click", function() {

        if (peranAktif !== "mahasiswa" || !mahasiswaAktif) {
            tampilkanPopup("Silakan login sebagai mahasiswa!", "error");
            return;
        }

        formGantiPassword.style.display = "block";
        tombolGantiPassword.style.display = "none";

        pesanGantiPassword.textContent = "";

        inputPasswordBaru.value = "";
        inputKonfirmasiPassword.value = "";

        inputPasswordBaru.focus();
    });
}


if (tombolBatalPassword) {

    tombolBatalPassword.addEventListener("click", function() {

        formGantiPassword.style.display = "none";
        tombolGantiPassword.style.display = "inline-flex";

        inputPasswordBaru.value = "";
        inputKonfirmasiPassword.value = "";

        pesanGantiPassword.textContent = "";
    });
}


if (formGantiPassword) {

    formGantiPassword.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (peranAktif !== "mahasiswa" || !mahasiswaAktif) {
            tampilkanPopup(
                "Hanya mahasiswa yang dapat mengganti password!",
                "error"
            );
            return;
        }

        const passwordBaru = inputPasswordBaru.value;
        const konfirmasiPassword = inputKonfirmasiPassword.value;

        if (passwordBaru.length < 8) {
            pesanGantiPassword.textContent =
                "Password baru minimal 8 karakter.";
            tampilkanPopup("Password minimal 8 karakter!", "error");
            return;
        }

        if (passwordBaru !== konfirmasiPassword) {
            pesanGantiPassword.textContent =
                "Konfirmasi password tidak sama.";
            tampilkanPopup("Konfirmasi password tidak cocok!", "error");
            return;
        }

        const { data: sesiData, error: sesiError } =
            await supabaseClient.auth.getSession();

        if (
            sesiError ||
            !sesiData.session ||
            sesiData.session.user.id === ADMIN_UID
        ) {
            pesanGantiPassword.textContent =
                "Sesi mahasiswa tidak valid. Silakan login kembali.";
            tampilkanPopup("Sesi login tidak valid!", "error");
            return;
        }

        tombolSimpanPassword.disabled = true;
        tombolSimpanPassword.textContent = "Menyimpan...";

        pesanGantiPassword.textContent =
            "Sedang memperbarui password akun...";

        try {

            const { data, error } =
                await supabaseClient.auth.updateUser({
                    password: passwordBaru
                });

            if (error) {
                console.error("Gagal mengganti password:", error.message);
                pesanGantiPassword.textContent =
                    "Gagal mengganti password: " + error.message;
                tampilkanPopup("Password gagal diperbarui!", "error");
                return;
            }

            if (!data || !data.user) {
                pesanGantiPassword.textContent =
                    "Server tidak memberikan konfirmasi perubahan password.";
                tampilkanPopup(
                    "Password belum dapat dipastikan berubah!",
                    "error"
                );
                return;
            }

            inputPasswordBaru.value = "";
            inputKonfirmasiPassword.value = "";

            formGantiPassword.style.display = "none";
            tombolGantiPassword.style.display = "inline-flex";

            pesanGantiPassword.textContent = "";

            tampilkanPopup(
                "Password akun berhasil diperbarui!",
                "success"
            );

            console.log("Password mahasiswa berhasil diperbarui.");

        } catch (error) {

            console.error("Kesalahan ganti password:", error);
            pesanGantiPassword.textContent =
                "Terjadi kesalahan: " + error.message;
            tampilkanPopup(
                "Terjadi kesalahan saat mengganti password!",
                "error"
            );

        } finally {

            tombolSimpanPassword.disabled = false;
            tombolSimpanPassword.textContent = "Simpan Password";
        }
    });
}


// ======================================
// 20. UNGGAH FOTO PROFIL MAHASISWA
// ======================================

if (tombolUploadFoto) {

    tombolUploadFoto.addEventListener("click", async function() {

        if (peranAktif !== "mahasiswa" || !mahasiswaAktif) {
            tampilkanPopup("Silakan login sebagai mahasiswa!", "error");
            return;
        }

        const file = inputFotoProfil.files[0];

        if (!file) {
            tampilkanPopup("Pilih foto terlebih dahulu!", "error");
            return;
        }

        const tipeDiizinkan = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!tipeDiizinkan.includes(file.type)) {
            tampilkanPopup("Gunakan foto JPG, PNG, atau WEBP!", "error");
            return;
        }

        const ukuranMaksimal = 3 * 1024 * 1024;

        if (file.size > ukuranMaksimal) {
            tampilkanPopup("Ukuran foto maksimal 3 MB!", "error");
            return;
        }

        const { data: sesiData, error: sesiError } =
            await supabaseClient.auth.getSession();

        if (sesiError || !sesiData.session) {
            tampilkanPopup("Sesi login tidak ditemukan!", "error");
            return;
        }

        const userId = sesiData.session.user.id;

        const ekstensi = file.type === "image/jpeg"
            ? "jpg"
            : file.type === "image/png"
                ? "png"
                : "webp";

        const namaFile =
            userId + "/profil-" + Date.now() + "." + ekstensi;

        tombolUploadFoto.disabled = true;
        tombolUploadFoto.textContent = "Sedang mengunggah...";

        if (pesanFotoProfil) {
            pesanFotoProfil.textContent = "Mengunggah foto ke server...";
        }

        try {

            const { data: uploadData, error: uploadError } =
                await supabaseClient.storage
                    .from("foto-profil")
                    .upload(namaFile, file, {
                        cacheControl: "3600",
                        upsert: false,
                        contentType: file.type
                    });

            if (uploadError) {
                console.error("Upload foto gagal:", uploadError.message);
                tampilkanPopup("Gagal mengunggah foto!", "error");

                if (pesanFotoProfil) {
                    pesanFotoProfil.textContent =
                        "Upload gagal: " + uploadError.message;
                }

                return;
            }

            const { data: urlData } =
                supabaseClient.storage
                    .from("foto-profil")
                    .getPublicUrl(uploadData.path);

            const urlFoto = urlData.publicUrl;

            const { error: updateError } = await supabaseClient
                .from("mahasiswa")
                .update({
                    foto_profil: urlFoto
                })
                .eq("id", mahasiswaAktif.mahasiswa_id);

            if (updateError) {
                console.error(
                    "Gagal menyimpan URL foto:",
                    updateError.message
                );

                tampilkanPopup(
                    "Foto terunggah, tetapi gagal menyimpan profil!",
                    "error"
                );

                if (pesanFotoProfil) {
                    pesanFotoProfil.textContent =
                        "Foto sudah diunggah, tetapi database gagal diperbarui.";
                }

                return;
            }

            if (fotoProfilMahasiswa) {
                fotoProfilMahasiswa.src = urlFoto;
            }

            await ambilMahasiswa();
            await muatProfilMahasiswa();

            inputFotoProfil.value = "";

            if (pesanFotoProfil) {
                pesanFotoProfil.textContent =
                    "Foto profil berhasil diperbarui.";
            }

            tampilkanPopup("Foto profil berhasil diperbarui!", "success");

        } catch (error) {

            console.error("Kesalahan unggah foto:", error);
            tampilkanPopup(
                "Terjadi kesalahan saat mengunggah foto!",
                "error"
            );

            if (pesanFotoProfil) {
                pesanFotoProfil.textContent =
                    "Terjadi kesalahan: " + error.message;
            }

        } finally {

            tombolUploadFoto.disabled = false;
            tombolUploadFoto.textContent = "Unggah / Ganti Foto";
        }
    });
}


// ======================================
// 21. LOGIN ADMIN DAN MAHASISWA
// ======================================

const emailTersimpan = localStorage.getItem("emailAdminPAIA4");

if (emailTersimpan && inputEmail && ingatEmail) {
    inputEmail.value = emailTersimpan;
    ingatEmail.checked = true;
}


// Tombol lihat password
if (tombolLihatPassword && inputPassword) {

    tombolLihatPassword.addEventListener("click", function() {

        if (inputPassword.type === "password") {
            inputPassword.type = "text";
            this.textContent = "🙈";
            this.setAttribute("aria-label", "Sembunyikan password");
        } else {
            inputPassword.type = "password";
            this.textContent = "👁";
            this.setAttribute("aria-label", "Lihat password");
        }
    });
}


// Proses login
if (formLogin) {

    formLogin.addEventListener("submit", async function(event) {

        event.preventDefault();

        const identitas = inputEmail.value.trim();
        const password = inputPassword.value;

        if (!identitas || !password) {
            pesanLogin.textContent =
                "Isi identitas dan password terlebih dahulu.";
            return;
        }

        pesanLogin.textContent = "Sedang memproses login...";

        const loginEmail = identitas.includes("@")
            ? identitas
            : identitas.toLowerCase() + "@akun.pai-a4.invalid";

        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: loginEmail,
                password: password
            });

        if (error) {
            console.error("Login gagal:", error.message);

            pesanLogin.textContent =
                "Login gagal. Periksa identitas dan password.";

            tampilkanPopup(
                "Login gagal! Periksa identitas dan password.",
                "error"
            );

            return;
        }

        const peran = await periksaPeran(data.session);

        if (peran === "tidak_dikenal" || peran === "gagal") {

            await supabaseClient.auth.signOut();

            pesanLogin.textContent =
                "Akun belum terdaftar sebagai admin atau mahasiswa.";

            tampilkanPopup("Akun tidak memiliki hak akses!", "error");

            await mulaiWebsite();

            return;
        }

        if (peran === "admin") {

            pesanLogin.textContent =
                "Login berhasil sebagai Administrator.";

            tampilkanPopup("Login berhasil sebagai Admin!", "success");

            if (ingatEmail && ingatEmail.checked) {
                localStorage.setItem("emailAdminPAIA4", identitas);
            } else {
                localStorage.removeItem("emailAdminPAIA4");
            }

        } else {

            pesanLogin.textContent =
                "Login berhasil sebagai mahasiswa.";

            tampilkanPopup("Selamat datang di PAI A4!", "success");

            localStorage.removeItem("emailAdminPAIA4");
        }

        inputPassword.value = "";
        inputPassword.type = "password";

        if (tombolLihatPassword) {
            tombolLihatPassword.textContent = "👁";
        }

        await ambilMahasiswa();

        console.log("Login berhasil. Peran:", peran);
    });
}


// ======================================
// 22. LOGOUT
// ======================================

async function logoutAkun() {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        console.error("Gagal logout:", error.message);
        tampilkanPopup("Gagal keluar dari akun.", "error");
        return;
    }

    adminLogin = false;
    mahasiswaLogin = false;
    mahasiswaAktif = null;
    peranAktif = "pengunjung";

    if (panelProfilMahasiswa) {
        panelProfilMahasiswa.style.display = "none";
    }

    if (fotoProfilMahasiswa) {
        fotoProfilMahasiswa.src = FOTO_DEFAULT;
    }

    if (formEditProfil) {
        formEditProfil.style.display = "none";
    }

    if (tombolEditProfil) {
        tombolEditProfil.style.display = "inline-flex";
    }

    if (formGantiPassword) {
        formGantiPassword.style.display = "none";
    }

    if (tombolGantiPassword) {
        tombolGantiPassword.style.display = "inline-flex";
    }

    if (inputPasswordBaru) {
        inputPasswordBaru.value = "";
    }

    if (inputKonfirmasiPassword) {
        inputKonfirmasiPassword.value = "";
    }

    if (panelEditMahasiswa) {
        panelEditMahasiswa.style.display = "none";
    }

    if (formEditMahasiswa) {
        formEditMahasiswa.reset();
    }

    aturTampilanAkun();

    tampilkanPopup("Berhasil keluar dari akun.", "success");

    await ambilMahasiswa();
}


if (tombolLogout) {
    tombolLogout.addEventListener("click", logoutAkun);
}


// ======================================
// 23. INISIALISASI WEBSITE
// ======================================

async function mulaiWebsite() {

    adminLogin = false;
    mahasiswaLogin = false;
    mahasiswaAktif = null;
    peranAktif = "pengunjung";

    if (panelEditMahasiswa) {
        panelEditMahasiswa.style.display = "none";
    }

    aturTampilanAkun();

    const { data, error } =
        await supabaseClient.auth.getSession();

    if (error) {
        console.error("Gagal memeriksa sesi:", error.message);
        return;
    }

    const peran = await periksaPeran(data.session || null);

    console.log("Status akun:", peran);

    await ambilMahasiswa();
}


// ======================================
// 24. MEMANTAU PERUBAHAN SESI
// ======================================

supabaseClient.auth.onAuthStateChange(function(event) {

    if (event === "SIGNED_OUT") {

        adminLogin = false;
        mahasiswaLogin = false;
        mahasiswaAktif = null;
        peranAktif = "pengunjung";

        if (panelProfilMahasiswa) {
            panelProfilMahasiswa.style.display = "none";
        }

        if (fotoProfilMahasiswa) {
            fotoProfilMahasiswa.src = FOTO_DEFAULT;
        }

        if (formEditProfil) {
            formEditProfil.style.display = "none";
        }

        if (tombolEditProfil) {
            tombolEditProfil.style.display = "inline-flex";
        }

        if (formGantiPassword) {
            formGantiPassword.style.display = "none";
        }

        if (tombolGantiPassword) {
            tombolGantiPassword.style.display = "inline-flex";
        }

        if (inputPasswordBaru) {
            inputPasswordBaru.value = "";
        }

        if (inputKonfirmasiPassword) {
            inputKonfirmasiPassword.value = "";
        }

        if (panelEditMahasiswa) {
            panelEditMahasiswa.style.display = "none";
        }

        if (formEditMahasiswa) {
            formEditMahasiswa.reset();
        }

        aturTampilanAkun();
    }
});


// ======================================
// 25. MULAI WEBSITE
// ======================================

aturTampilanAkun();

mulaiWebsite();


// ======================================
// 26. FITUR IMPORT DATA DARI EXCEL
// ======================================

const inputFileExcel = document.getElementById("inputFileExcel");
const panelPreviewExcel = document.getElementById("panelPreviewExcel");
const informasiPreviewExcel = document.getElementById("informasiPreviewExcel");
const isiPreviewExcel = document.getElementById("isiPreviewExcel");
const tombolImportExcel = document.getElementById("tombolImportExcel");
const tombolBatalImportExcel = document.getElementById("tombolBatalImportExcel");
const pesanImportExcel = document.getElementById("pesanImportExcel");

let dataSiapImportExcel = [];


// Membersihkan tampilan pratinjau
function bersihkanPreviewExcel(kosongkanInput = true) {

    dataSiapImportExcel = [];

    if (isiPreviewExcel) {
        isiPreviewExcel.innerHTML = "";
    }

    if (panelPreviewExcel) {
        panelPreviewExcel.style.display = "none";
    }

    if (tombolImportExcel) {
        tombolImportExcel.disabled = true;
    }

    if (kosongkanInput && inputFileExcel) {
        inputFileExcel.value = "";
    }

    if (pesanImportExcel) {
        pesanImportExcel.textContent = "";
    }
}


// Mengubah nama kolom menjadi format seragam
function normalisasiKolomExcel(namaKolom) {

    return String(namaKolom || "")
        .toLowerCase()
        .trim()
        .replace(/[\s_-]+/g, "");
}


// Membaca file Excel atau CSV
if (inputFileExcel) {

    inputFileExcel.addEventListener("change", async function() {

        const file = this.files && this.files[0];

        bersihkanPreviewExcel(false);

        if (!file) return;

        if (!window.XLSX) {

            pesanImportExcel.textContent =
                "Library Excel belum berhasil dimuat. Periksa koneksi internet.";

            console.error("Library XLSX tidak ditemukan.");

            return;
        }

        if (!await pastikanAdmin()) {

            tampilkanPopup("Hanya admin yang dapat mengimpor data!", "error");

            await mulaiWebsite();

            return;
        }

        pesanImportExcel.textContent =
            "Sedang membaca file Excel...";

        try {

            const buffer = await file.arrayBuffer();

            const workbook = window.XLSX.read(buffer, {
                type: "array"
            });

            const namaSheet = workbook.SheetNames[0];

            if (!namaSheet) {
                throw new Error("File tidak memiliki lembar kerja.");
            }

            const worksheet = workbook.Sheets[namaSheet];

            const barisExcel = window.XLSX.utils.sheet_to_json(
                worksheet,
                {
                    defval: "",
                    raw: false
                }
            );

            if (!barisExcel.length) {
                throw new Error("File Excel tidak berisi data.");
            }

            if (barisExcel.length > 500) {
                throw new Error(
                    "Maksimal 500 mahasiswa dalam satu kali import."
                );
            }

            const dataBersih = [];
            const nimDalamFile = new Set();
            const kesalahan = [];

            barisExcel.forEach(function(baris, index) {

                const kolom = {};

                Object.keys(baris).forEach(function(kunci) {

                    kolom[normalisasiKolomExcel(kunci)] =
                        String(baris[kunci] ?? "").trim();
                });

                const nama = kolom.nama || "";
                const nim = kolom.nim || "";
                const kelas = (kolom.kelas || "").toUpperCase();
                const status = kolom.status || "";

                const nomorBaris = index + 2;

                if (!nama || !nim || !kelas || !status) {

                    kesalahan.push(
                        "Baris " + nomorBaris +
                        ": Nama, NIM, Kelas, dan Status wajib diisi."
                    );

                    return;
                }

                if (nama.length < 3 || nama.length > 100) {

                    kesalahan.push(
                        "Baris " + nomorBaris + ": Nama tidak valid."
                    );

                    return;
                }

                if (!/^[0-9]+$/.test(nim)) {

                    kesalahan.push(
                        "Baris " + nomorBaris + ": NIM harus berupa angka."
                    );

                    return;
                }

                if (kelas !== "A4") {

                    kesalahan.push(
                        "Baris " + nomorBaris + ": Kelas harus A4."
                    );

                    return;
                }

                const statusNormal = status.toLowerCase() === "aktif"
                    ? "Aktif"
                    : status.toLowerCase() === "tidak aktif"
                        ? "Tidak Aktif"
                        : "";

                if (!statusNormal) {

                    kesalahan.push(
                        "Baris " + nomorBaris +
                        ": Status harus Aktif atau Tidak Aktif."
                    );

                    return;
                }

                if (nimDalamFile.has(nim)) {

                    kesalahan.push(
                        "Baris " + nomorBaris +
                        ": NIM " + nim + " muncul lebih dari sekali."
                    );

                    return;
                }

                nimDalamFile.add(nim);

                dataBersih.push({
                    nama: nama,
                    nim: nim,
                    kelas: kelas,
                    status: statusNormal
                });
            });

            if (kesalahan.length > 0) {

                pesanImportExcel.textContent =
                    "Import dibatalkan. Ditemukan " +
                    kesalahan.length +
                    " kesalahan: " +
                    kesalahan.slice(0, 8).join(" ");

                return;
            }

            const { data: dataLama, error } = await supabaseClient
                .from("mahasiswa")
                .select("nim");

            if (error) {
                throw new Error(
                    "Gagal memeriksa NIM di database: " + error.message
                );
            }

            const nimSudahAda = new Set(
                (dataLama || []).map(function(item) {
                    return String(item.nim);
                })
            );

            const duplikat = dataBersih.filter(function(item) {
                return nimSudahAda.has(item.nim);
            });

            if (duplikat.length > 0) {

                pesanImportExcel.textContent =
                    "Import dibatalkan. NIM berikut sudah terdaftar: " +
                    duplikat.map(function(item) {
                        return item.nim;
                    }).join(", ");

                return;
            }

            dataSiapImportExcel = dataBersih;

            isiPreviewExcel.innerHTML = "";

            dataSiapImportExcel.forEach(function(item) {

                const baris = document.createElement("tr");

                [item.nama, item.nim, item.kelas, item.status]
                    .forEach(function(nilai) {

                        const sel = document.createElement("td");
                        sel.textContent = nilai;

                        baris.appendChild(sel);
                    });

                isiPreviewExcel.appendChild(baris);
            });

            informasiPreviewExcel.textContent =
                dataSiapImportExcel.length +
                " data siap diimpor. Periksa kembali sebelum melanjutkan.";

            panelPreviewExcel.style.display = "block";

            tombolImportExcel.disabled = false;

            pesanImportExcel.textContent =
                "File berhasil dibaca dan tidak ditemukan NIM ganda.";

            panelPreviewExcel.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        } catch (error) {

            console.error("Gagal membaca Excel:", error);

            pesanImportExcel.textContent =
                "Gagal membaca file: " + error.message;

            tampilkanPopup("File Excel gagal dibaca!", "error");
        }
    });
}


// ======================================
// 27. MENGIMPOR DATA KE DATABASE
// ======================================

if (tombolImportExcel) {

    tombolImportExcel.addEventListener("click", async function() {

        if (!dataSiapImportExcel.length) {

            tampilkanPopup(
                "Belum ada data yang siap diimpor!",
                "error"
            );

            return;
        }

        if (!await pastikanAdmin()) {

            tampilkanPopup(
                "Hanya admin yang dapat mengimpor data!",
                "error"
            );

            await mulaiWebsite();

            return;
        }

        const yakin = confirm(
            "Yakin ingin mengimpor " +
            dataSiapImportExcel.length +
            " data mahasiswa ke database?"
        );

        if (!yakin) return;

        tombolImportExcel.disabled = true;
        tombolImportExcel.textContent = "Mengimpor...";

        pesanImportExcel.textContent =
            "Sedang menyimpan data ke database...";

        try {

            const { data: dataLama, error: cekError } =
                await supabaseClient
                    .from("mahasiswa")
                    .select("nim");

            if (cekError) {
                throw new Error(cekError.message);
            }

            const nimSudahAda = new Set(
                (dataLama || []).map(function(item) {
                    return String(item.nim);
                })
            );

            const adaDuplikat = dataSiapImportExcel.some(function(item) {
                return nimSudahAda.has(item.nim);
            });

            if (adaDuplikat) {

                throw new Error(
                    "Ada NIM yang baru saja terdaftar. Silakan pilih ulang file Excel."
                );
            }

            const { error } = await supabaseClient
                .from("mahasiswa")
                .insert(dataSiapImportExcel);

            if (error) {
                throw new Error(error.message);
            }

            const jumlahBerhasil = dataSiapImportExcel.length;

            bersihkanPreviewExcel();

            tombolImportExcel.textContent = "Import ke Database";

            await ambilMahasiswa();

            tampilkanPopup(
                jumlahBerhasil +
                " data mahasiswa berhasil diimpor!",
                "success"
            );

        } catch (error) {

            console.error("Gagal import Excel:", error);

            pesanImportExcel.textContent =
                "Import gagal: " + error.message;

            tampilkanPopup("Data gagal diimpor!", "error");

        } finally {

            tombolImportExcel.disabled = false;
            tombolImportExcel.textContent = "Import ke Database";
        }
    });
}


// ======================================
// 28. MEMBATALKAN IMPORT
// ======================================

if (tombolBatalImportExcel) {

    tombolBatalImportExcel.addEventListener("click", function() {

        bersihkanPreviewExcel();

        tampilkanPopup("Import dibatalkan.", "success");
    });
}


// ======================================
// 29. FITUR EXPORT DATA KE EXCEL
// ======================================

if (tombolExportExcel) {

    tombolExportExcel.addEventListener("click", async function() {

        // Memastikan pengguna adalah administrator
        if (!await pastikanAdmin()) {

            tampilkanPopup(
                "Hanya administrator yang dapat mengekspor data!",
                "error"
            );

            await mulaiWebsite();

            return;
        }

        // Memastikan library Excel tersedia
        if (!window.XLSX) {

            tampilkanPopup(
                "Library Excel belum dimuat. Periksa koneksi internet!",
                "error"
            );

            return;
        }

        tombolExportExcel.disabled = true;
        tombolExportExcel.textContent = "Menyiapkan Excel...";

        try {

            // Mengambil data terbaru langsung dari Supabase
            const { data, error } = await supabaseClient
                .from("mahasiswa")
                .select("nama, nim, kelas, status, created_at")
                .order("created_at", { ascending: true });

            if (error) {
                throw new Error(error.message);
            }

            if (!data || data.length === 0) {

                tampilkanPopup(
                    "Belum ada data mahasiswa untuk diekspor!",
                    "error"
                );

                return;
            }

            // Menyiapkan isi file Excel
            const dataExcel = data.map(function(orang, index) {

                return {
                    "No": index + 1,
                    "Nama": orang.nama || "",
                    "NIM": String(orang.nim || ""),
                    "Kelas": orang.kelas || "",
                    "Status": orang.status || ""
                };
            });

            // Membuat lembar kerja
            const worksheet = window.XLSX.utils.json_to_sheet(dataExcel);

            // Mengatur lebar kolom
            worksheet["!cols"] = [
                { wch: 8 },
                { wch: 35 },
                { wch: 20 },
                { wch: 15 },
                { wch: 20 }
            ];

            // Membuat workbook
            const workbook = window.XLSX.utils.book_new();

            window.XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                "Data Mahasiswa"
            );

            // Membuat nama file berdasarkan tanggal
            const tanggal = new Date().toISOString().slice(0, 10);

            const namaFile = "Data_Mahasiswa_PAI_A4_" +
                tanggal +
                ".xlsx";

            // Mengunduh file Excel
            window.XLSX.writeFile(workbook, namaFile);

            tampilkanPopup(
                dataExcel.length +
                " data mahasiswa berhasil diekspor!",
                "success"
            );

        } catch (error) {

            console.error("Gagal export Excel:", error);

            tampilkanPopup(
                "Gagal mengekspor data: " + error.message,
                "error"
            );

        } finally {

            tombolExportExcel.disabled = false;
            tombolExportExcel.textContent = "↓ Export Excel";
        }
    });
}

// ======================================
// 30. FITUR BACKUP DAN RESTORE DATABASE
// ======================================

// Membuat panel Backup dan Restore secara otomatis
(function buatPanelBackupRestore() {

    const menu = document.querySelector(".sidebar-menu");
    const panelImport = document.getElementById("panelImportExcel");

    if (!menu || !panelImport) {
        console.error("Lokasi panel Backup dan Restore tidak ditemukan.");
        return;
    }

    // Membuat menu sidebar
    const menuBackup = document.createElement("a");
    menuBackup.href = "#panelBackupRestore";
    menuBackup.className = "menu-item admin-menu";
    menuBackup.innerHTML = "<span>▣</span> Backup & Restore";
    menu.appendChild(menuBackup);

    // Membuat panel
    const panel = document.createElement("section");
    panel.id = "panelBackupRestore";
    panel.className = "content-panel admin-panel";
    panel.style.display = "none";

    panel.innerHTML = `
        <div class="panel-header">
            <div>
                <span class="eyebrow">DATABASE SECURITY</span>
                <h2>Backup & Restore Database</h2>
                <p>Simpan dan pulihkan data mahasiswa PAI A4.</p>
            </div>
        </div>

        <div class="import-excel-information">
            <h3>Backup Database</h3>
            <p>
                Unduh salinan data mahasiswa dalam format JSON
                untuk disimpan sebagai cadangan.
            </p>
            <button
                type="button"
                class="primary-button"
                id="tombolBackupDatabase"
            >
                ↓ Download Backup
            </button>
        </div>

        <div class="import-excel-information" style="margin-top: 20px;">
            <h3>Restore Database</h3>
            <p>
                Pilih file JSON hasil backup untuk memasukkan
                kembali data mahasiswa yang belum terdaftar.
            </p>

            <div class="form-group">
                <label for="inputRestoreDatabase">
                    Pilih File Backup JSON
                </label>
                <input
                    type="file"
                    id="inputRestoreDatabase"
                    accept=".json,application/json"
                >
            </div>

            <button
                type="button"
                class="primary-button"
                id="tombolRestoreDatabase"
                disabled
            >
                ↑ Pulihkan Data
            </button>
        </div>

        <p id="pesanBackupRestore"></p>
    `;

    panelImport.parentNode.insertBefore(
        panel,
        panelImport.nextSibling
    );

    // Menyembunyikan menu untuk pengunjung dan mahasiswa
    menuBackup.style.display = adminLogin ? "flex" : "none";

    // Menambahkan kontrol panel pada perubahan peran
    const fungsiTampilanLama = aturTampilanAkun;

    aturTampilanAkun = function() {

        fungsiTampilanLama();

        menuBackup.style.display = adminLogin ? "flex" : "none";

        panel.style.display = adminLogin ? "block" : "none";
    };

})();


// ======================================
// 31. PROSES BACKUP DATABASE
// ======================================

const tombolBackupDatabase =
    document.getElementById("tombolBackupDatabase");

const pesanBackupRestore =
    document.getElementById("pesanBackupRestore");

if (tombolBackupDatabase) {

    tombolBackupDatabase.addEventListener("click", async function() {

        if (!await pastikanAdmin()) {
            tampilkanPopup("Hanya admin yang boleh melakukan backup!", "error");
            await mulaiWebsite();
            return;
        }

        tombolBackupDatabase.disabled = true;
        tombolBackupDatabase.textContent = "Menyiapkan Backup...";

        try {

            let semuaData = [];
            let posisi = 0;
            const ukuranHalaman = 1000;

            while (true) {

                const { data, error } = await supabaseClient
                    .from("mahasiswa")
                    .select("id, nama, nim, kelas, status, foto_profil, created_at")
                    .order("id", { ascending: true })
                    .range(posisi, posisi + ukuranHalaman - 1);

                if (error) {
                    throw new Error(error.message);
                }

                semuaData = semuaData.concat(data || []);

                if (!data || data.length < ukuranHalaman) {
                    break;
                }

                posisi += ukuranHalaman;
            }

            const isiBackup = {
                aplikasi: "PAI A4 Student Information System",
                jenis: "backup_mahasiswa",
                versi: 1,
                waktu_backup: new Date().toISOString(),
                jumlah_data: semuaData.length,
                data_mahasiswa: semuaData
            };

            const file = new Blob(
                [JSON.stringify(isiBackup, null, 2)],
                { type: "application/json" }
            );

            const alamatFile = URL.createObjectURL(file);

            const link = document.createElement("a");
            link.href = alamatFile;

            const tanggal = new Date()
                .toISOString()
                .slice(0, 10);

            link.download = "Backup_PAI_A4_" + tanggal + ".json";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(alamatFile);

            pesanBackupRestore.textContent =
                "Backup berhasil dibuat. Total data: " +
                semuaData.length + " mahasiswa.";

            tampilkanPopup("Backup database berhasil!", "success");

        } catch (error) {

            console.error("Backup gagal:", error);

            pesanBackupRestore.textContent =
                "Backup gagal: " + error.message;

            tampilkanPopup("Backup database gagal!", "error");

        } finally {

            tombolBackupDatabase.disabled = false;
            tombolBackupDatabase.textContent = "↓ Download Backup";
        }
    });
}


// ======================================
// 32. MEMBACA FILE BACKUP JSON
// ======================================

const inputRestoreDatabase =
    document.getElementById("inputRestoreDatabase");

const tombolRestoreDatabase =
    document.getElementById("tombolRestoreDatabase");

let dataSiapRestore = [];

if (inputRestoreDatabase) {

    inputRestoreDatabase.addEventListener("change", async function() {

        dataSiapRestore = [];

        tombolRestoreDatabase.disabled = true;
        pesanBackupRestore.textContent = "";

        const file = this.files && this.files[0];

        if (!file) return;

        if (!await pastikanAdmin()) {
            tampilkanPopup("Hanya admin yang boleh melakukan restore!", "error");
            await mulaiWebsite();
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            pesanBackupRestore.textContent =
                "Ukuran file maksimal 10 MB.";
            return;
        }

        try {

            const teks = await file.text();
            const backup = JSON.parse(teks);

            if (
                backup.aplikasi !== "PAI A4 Student Information System" ||
                backup.jenis !== "backup_mahasiswa" ||
                backup.versi !== 1 ||
                !Array.isArray(backup.data_mahasiswa)
            ) {
                throw new Error("Format file backup tidak dikenali.");
            }

            if (backup.data_mahasiswa.length > 500) {
                throw new Error(
                    "Maksimal 500 data dalam satu proses restore."
                );
            }

            const nimDalamFile = new Set();

            const dataValid = backup.data_mahasiswa.map(function(item) {

                const nama = String(item.nama || "").trim();
                const nim = String(item.nim || "").trim();
                const kelas = String(item.kelas || "").trim().toUpperCase();
                const status = String(item.status || "").trim();

                if (
                    nama.length < 3 ||
                    nama.length > 100 ||
                    !/^[0-9]+$/.test(nim) ||
                    kelas !== "A4" ||
                    !["Aktif", "Tidak Aktif"].includes(status)
                ) {
                    throw new Error(
                        "Ada data yang tidak valid pada file backup."
                    );
                }

                if (nimDalamFile.has(nim)) {
                    throw new Error("File backup memiliki NIM ganda: " + nim);
                }

                nimDalamFile.add(nim);

                return {
                    nama: nama,
                    nim: nim,
                    kelas: kelas,
                    status: status,
                    foto_profil: item.foto_profil || null
                };
            });

            dataSiapRestore = dataValid;

            pesanBackupRestore.textContent =
                "File valid. Ditemukan " +
                dataSiapRestore.length +
                " data mahasiswa. Siap dipulihkan.";

            tombolRestoreDatabase.disabled = false;

            tampilkanPopup("File backup berhasil diperiksa!", "success");

        } catch (error) {

            dataSiapRestore = [];

            pesanBackupRestore.textContent =
                "File backup tidak valid: " + error.message;

            tampilkanPopup("File backup tidak dapat dibaca!", "error");
        }
    });
}


// ======================================
// 33. PROSES RESTORE DATABASE
// ======================================

if (tombolRestoreDatabase) {

    tombolRestoreDatabase.addEventListener("click", async function() {

        if (!dataSiapRestore.length) {
            tampilkanPopup("Belum ada file backup yang valid!", "error");
            return;
        }

        if (!await pastikanAdmin()) {
            tampilkanPopup("Hanya admin yang boleh melakukan restore!", "error");
            await mulaiWebsite();
            return;
        }

        const yakin = confirm(
            "Pulihkan " + dataSiapRestore.length +
            " data dari file backup?\n\n" +
            "Data dengan NIM yang sudah ada tidak akan ditimpa atau digandakan."
        );

        if (!yakin) return;

        tombolRestoreDatabase.disabled = true;
        tombolRestoreDatabase.textContent = "Memulihkan...";

        try {

            const { data: dataLama, error: cekError } =
                await supabaseClient
                    .from("mahasiswa")
                    .select("nim");

            if (cekError) {
                throw new Error(cekError.message);
            }

            const nimSudahAda = new Set(
                (dataLama || []).map(function(item) {
                    return String(item.nim);
                })
            );

            const dataBaru = dataSiapRestore.filter(function(item) {
                return !nimSudahAda.has(item.nim);
            });

            if (dataBaru.length === 0) {

                pesanBackupRestore.textContent =
                    "Tidak ada data baru. Semua NIM sudah terdaftar.";

                tampilkanPopup("Tidak ada data baru untuk dipulihkan.", "error");

                return;
            }

            const { error } = await supabaseClient
                .from("mahasiswa")
                .insert(dataBaru);

            if (error) {
                throw new Error(error.message);
            }

            const jumlahBerhasil = dataBaru.length;
            const jumlahDilewati =
                dataSiapRestore.length - jumlahBerhasil;

            dataSiapRestore = [];
            inputRestoreDatabase.value = "";

            tombolRestoreDatabase.disabled = true;

            pesanBackupRestore.textContent =
                "Restore berhasil. " + jumlahBerhasil +
                " data ditambahkan dan " + jumlahDilewati +
                " data dilewati karena NIM sudah terdaftar.";

            await ambilMahasiswa();

            tampilkanPopup(
                jumlahBerhasil + " data berhasil dipulihkan!",
                "success"
            );

        } catch (error) {

            console.error("Restore gagal:", error);

            pesanBackupRestore.textContent =
                "Restore gagal: " + error.message;

            tampilkanPopup("Restore database gagal!", "error");

        } finally {

            tombolRestoreDatabase.disabled = dataSiapRestore.length === 0;
            tombolRestoreDatabase.textContent = "↑ Pulihkan Data";
        }
    });
}



// ======================================
// 34. DASHBOARD STATISTICS
// ======================================

async function perbaruiDashboardStatistics() {

    const elemenTotal = document.getElementById("statTotalMahasiswa");
    const elemenAktif = document.getElementById("statMahasiswaAktif");
    const elemenTidakAktif = document.getElementById("statMahasiswaTidakAktif");
    const elemenPersentase = document.getElementById("statPersentaseAktif");
    const elemenWaktu = document.getElementById("statWaktuPembaruan");

    if (!elemenTotal || !elemenAktif || !elemenTidakAktif) {
        console.warn("Elemen statistik belum tersedia di HTML.");
        return;
    }

    elemenTotal.textContent = "...";
    elemenAktif.textContent = "...";
    elemenTidakAktif.textContent = "...";

    try {

        const { data, error } = await publicClient
            .from("mahasiswa")
            .select("status, created_at");

        if (error) {
            throw new Error(error.message);
        }

        const semuaData = data || [];

        const total = semuaData.length;

        const aktif = semuaData.filter(function(item) {
            return String(item.status || "").toLowerCase() === "aktif";
        }).length;

        const tidakAktif = semuaData.filter(function(item) {
            return String(item.status || "").toLowerCase() === "tidak aktif";
        }).length;

        const persentase = total > 0
            ? Math.round((aktif / total) * 100)
            : 0;

        elemenTotal.textContent = total;
        elemenAktif.textContent = aktif;
        elemenTidakAktif.textContent = tidakAktif;

        if (elemenPersentase) {
            elemenPersentase.textContent = persentase + "%";
        }

        if (elemenWaktu) {
            elemenWaktu.textContent =
                "Diperbarui: " +
                new Date().toLocaleString("id-ID");
        }

        // Memperbarui grafik batang
        const batangAktif = document.getElementById("grafikBatangAktif");
        const batangTidakAktif = document.getElementById("grafikBatangTidakAktif");

        if (batangAktif) {
            batangAktif.style.width = persentase + "%";
        }

        if (batangTidakAktif) {
            const persentaseTidakAktif = total > 0
                ? Math.round((tidakAktif / total) * 100)
                : 0;

            batangTidakAktif.style.width =
                persentaseTidakAktif + "%";
        }

        const angkaGrafikAktif = document.getElementById("grafikAngkaAktif");
        const angkaGrafikTidakAktif = document.getElementById("grafikAngkaTidakAktif");

        if (angkaGrafikAktif) {
            angkaGrafikAktif.textContent = aktif + " mahasiswa";
        }

        if (angkaGrafikTidakAktif) {
            angkaGrafikTidakAktif.textContent = tidakAktif + " mahasiswa";
        }

        console.log("Dashboard statistik diperbarui:", {
            total,
            aktif,
            tidakAktif,
            persentase
        });

    } catch (error) {

        console.error("Gagal memperbarui statistik:", error);

        elemenTotal.textContent = "!";
        elemenAktif.textContent = "!";
        elemenTidakAktif.textContent = "!";

        tampilkanPopup(
            "Statistik gagal dimuat: " + error.message,
            "error"
        );
    }
}


// ======================================
// 35. MEMPERBARUI STATISTIK OTOMATIS
// ======================================

// Memperbarui statistik setiap kali data mahasiswa dimuat
const ambilMahasiswaLamaUntukStatistik = ambilMahasiswa;

ambilMahasiswa = async function() {

    await ambilMahasiswaLamaUntukStatistik();

    await perbaruiDashboardStatistics();
};


// Memuat statistik pertama kali
perbaruiDashboardStatistics();


// Memperbarui statistik setiap 60 detik
setInterval(function() {

    perbaruiDashboardStatistics();

}, 60000);



 // ======================================
 // 36. CHAT GRUP PAI A4 - VERSI LENGKAP
 // REPLY, PIN, DAN NOTIFIKASI
 // ======================================

(function () {

    if (window.chatPaiA4SudahDibuat) return;
    window.chatPaiA4SudahDibuat = true;

    let channelChat = null;
    let penggunaChatId = null;
    let pesanDibalas = null;
    let daftarIdPesan = new Set();
    let jumlahPesanBelumDibaca = 0;
    let sedangMemuatChat = false;

    // ======================================
    // A. TAMPILAN DAN CSS
    // ======================================

    const style = document.createElement("style");

    style.textContent = `
        #panelChatGrup { display:none; }

        .chat-container {
            background:white;
            border:1px solid #e5eaf0;
            border-radius:14px;
            overflow:hidden;
        }

        .chat-header {
            padding:18px 20px;
            background:#102747;
            color:white;
        }

        .chat-header h3 { margin:0 0 5px; }
        .chat-header p {
            margin:0;
            color:#dce6f2;
            font-size:13px;
        }

        .chat-header button {
            margin-top:12px;
            padding:7px 12px;
            border:1px solid #ffffff70;
            border-radius:7px;
            background:transparent;
            color:white;
            cursor:pointer;
        }

        .chat-pinned {
            display:none;
            padding:12px 16px;
            background:#fff8e6;
            border-bottom:1px solid #f1dfad;
            color:#73520c;
            font-size:13px;
        }

        .chat-pinned button {
            float:right;
            border:0;
            background:none;
            cursor:pointer;
            color:#73520c;
        }

        .chat-messages {
            height:420px;
            overflow-y:auto;
            padding:20px;
            background:#f3f6fa;
            display:flex;
            flex-direction:column;
            gap:12px;
        }

        .chat-message {
            max-width:78%;
            padding:11px 14px;
            border-radius:12px;
            background:white;
            box-shadow:0 2px 5px rgba(0,0,0,.05);
            overflow-wrap:anywhere;
        }

        .chat-message.milik-saya {
            align-self:flex-end;
            background:#dcecff;
        }

        .chat-message.tersemat {
            border:2px solid #d5a52e;
        }

        .chat-sender {
            font-size:12px;
            font-weight:bold;
            color:#193b65;
            margin-bottom:5px;
        }

        .chat-message p {
            margin:0;
            white-space:pre-wrap;
            line-height:1.5;
        }

        .chat-time {
            display:block;
            text-align:right;
            font-size:10px;
            color:#788596;
            margin-top:7px;
        }

        .chat-reply-quote {
            padding:8px;
            margin-bottom:8px;
            border-left:3px solid #c9a45c;
            background:#f1f4f8;
            border-radius:5px;
            font-size:12px;
            color:#526174;
        }

        .chat-actions {
            display:flex;
            gap:7px;
            margin-top:9px;
            flex-wrap:wrap;
        }

        .chat-actions button {
            border:0;
            background:#eef2f7;
            color:#334155;
            border-radius:6px;
            padding:5px 9px;
            font-size:11px;
            cursor:pointer;
        }

        .chat-actions button:hover {
            background:#dce6f2;
        }

        .chat-reply-preview {
            display:none;
            padding:10px 15px;
            background:#fff8e6;
            border-top:1px solid #eee0bb;
            font-size:12px;
            color:#73520c;
        }

        .chat-reply-preview button {
            float:right;
            border:0;
            background:none;
            cursor:pointer;
        }

        .chat-form {
            display:flex;
            gap:10px;
            padding:15px;
            background:white;
            border-top:1px solid #e5eaf0;
        }

        .chat-form input {
            flex:1;
            min-width:0;
            padding:12px;
            border:1px solid #d5dce5;
            border-radius:8px;
        }

        .chat-form button {
            border:0;
            border-radius:8px;
            background:#102747;
            color:white;
            padding:0 20px;
            cursor:pointer;
        }

        .chat-form button:disabled {
            opacity:.5;
            cursor:not-allowed;
        }

        .chat-status {
            padding:8px 15px;
            font-size:12px;
            color:#64748b;
            background:white;
        }

        #menuChatGrup {
            position:relative;
        }

        #chatUnreadBadge {
    display:none;
    width:9px;
    height:9px;
    min-width:9px;
    margin-left:auto;
    background:#f5c542;
    border-radius:50%;
    padding:0;
    font-size:0;
    box-shadow:0 0 5px rgba(245,197,66,0.5);
}

        @media(max-width:600px) {
            .chat-messages { height:350px; }
            .chat-message { max-width:92%; }
            .chat-form { gap:6px; }
            .chat-form button { padding:0 12px; }
        }
    `;

    document.head.appendChild(style);


    // ======================================
    // B. MENU DAN PANEL
    // ======================================

    const sidebarMenu = document.querySelector(".sidebar-menu");
    const kontenUtama = document.querySelector(".main-content");

    if (!sidebarMenu || !kontenUtama) {
        console.error("Menu atau konten utama tidak ditemukan.");
        return;
    }

    const menuChat = document.createElement("a");
    menuChat.href = "#panelChatGrup";
    menuChat.className = "menu-item";
    menuChat.id = "menuChatGrup";
    menuChat.style.display = "none";
    menuChat.innerHTML =
        '<span>☏</span> Chat Grup <span id="chatUnreadBadge">0</span>';

    sidebarMenu.appendChild(menuChat);

    const panelChat = document.createElement("section");
    panelChat.id = "panelChatGrup";
    panelChat.className = "content-panel";

    panelChat.innerHTML = `
        <div class="panel-header">
            <div>
                <span class="eyebrow">COMMUNICATION</span>
                <h2>Chat Grup PAI A4</h2>
                <p>Ruang komunikasi bersama mahasiswa dan administrator.</p>
            </div>
        </div>

        <div class="chat-container">

            <div class="chat-header">
                <h3>💬 Grup PAI A4</h3>
                <p>Diskusi dan komunikasi kelas</p>
                <button type="button" id="tombolNotifikasiChat">
                    🔔 Aktifkan notifikasi
                </button>
            </div>

            <div id="chatPinned" class="chat-pinned"></div>

            <div id="chatMessages" class="chat-messages">
                <p>Memuat percakapan...</p>
            </div>

            <div id="chatStatus" class="chat-status">
                Menghubungkan chat...
            </div>

            <div id="chatReplyPreview"
                 class="chat-reply-preview">
                <span id="chatReplyText"></span>
                <button type="button" id="chatBatalReply">✕</button>
            </div>

            <form id="formChatGrup" class="chat-form">
                <input
                    type="text"
                    id="inputPesanChat"
                    maxlength="2000"
                    placeholder="Tulis pesan..."
                    autocomplete="off"
                    required
                >
                <button type="submit" id="tombolKirimChat">
                    Kirim
                </button>
            </form>

        </div>
    `;

    kontenUtama.appendChild(panelChat);
    // ======================================
// NAVIGASI KEMBALI KE DASHBOARD
// ======================================

const menuDashboard = document.querySelector(
    '.sidebar-menu a[href="#dashboard"]'
);

if (menuDashboard) {
    menuDashboard.addEventListener("click", function(event) {

        event.preventDefault();

        // Sembunyikan Chat Grup
        panelChat.style.display = "none";

        // Tampilkan kembali Dashboard
        const panelDashboard = document.getElementById("dashboard");

        if (panelDashboard) {
            panelDashboard.style.display = "block";
        }

        // Atur menu yang sedang aktif
        document.querySelectorAll(
            ".sidebar-menu .menu-item"
        ).forEach(function(menu) {
            menu.classList.remove("active");
        });

        menuDashboard.classList.add("active");
    });
}


    // ======================================
    // C. ELEMEN DAN IDENTITAS
    // ======================================

    const areaPesan = document.getElementById("chatMessages");
    const statusChat = document.getElementById("chatStatus");
    const inputPesan = document.getElementById("inputPesanChat");
    const formChat = document.getElementById("formChatGrup");
    const badgeUnread = document.getElementById("chatUnreadBadge");

    function penggunaSudahLogin() {
        return peranAktif === "admin" ||
               peranAktif === "mahasiswa";
    }

    function penggunaAdmin() {
        return peranAktif === "admin";
    }

    function perbaruiMenuChat() {
        if (penggunaSudahLogin()) {
            menuChat.style.display = "flex";
        } else {
            menuChat.style.display = "none";
            panelChat.style.display = "none";
        }
    }

    function perbaruiBadge() {
    badgeUnread.textContent = "";

    badgeUnread.style.display =
        jumlahPesanBelumDibaca > 0 ? "inline-block" : "none";
}


    // ======================================
    // D. NAVIGASI CHAT
    // ======================================

    function bukaPanelChat() {
        document.querySelectorAll(
            ".main-content > .page-content"
        ).forEach(function(panel) {
            panel.style.display = "none";
        });

        panelChat.style.display = "block";

        document.querySelectorAll(
            ".sidebar-menu .menu-item"
        ).forEach(function(menu) {
            menu.classList.remove("active");
        });

        menuChat.classList.add("active");

        jumlahPesanBelumDibaca = 0;
        perbaruiBadge();

        muatPesanChat();
    }

    menuChat.addEventListener("click", function(event) {
        event.preventDefault();
        bukaPanelChat();
    });


    // ======================================
    // E. BALAS PESAN
    // ======================================

    function pilihReply(pesan) {
        pesanDibalas = pesan;

        document.getElementById("chatReplyText").textContent =
            "Membalas " + pesan.nama_pengirim + ": " +
            pesan.isi_pesan.substring(0, 100);

        document.getElementById("chatReplyPreview").style.display =
            "block";

        inputPesan.focus();
    }

    function batalReply() {
        pesanDibalas = null;

        document.getElementById("chatReplyPreview").style.display =
            "none";
    }

    document.getElementById("chatBatalReply")
        .addEventListener("click", batalReply);

// ======================================
// FITUR HAPUS PESAN
// ======================================

async function hapusPesanChat(pesan) {

    if (
        pesan.pengirim_id !== penggunaChatId &&
        !penggunaAdmin()
    ) {
        alert("Kamu hanya bisa menghapus pesan sendiri.");
        return;
    }

    const konfirmasi = confirm(
        "Yakin ingin menghapus pesan ini?"
    );

    if (!konfirmasi) return;

    const { error } = await supabaseClient
        .from("chat_pai_a4")
        .delete()
        .eq("id", pesan.id);

    if (error) {
        console.error("Gagal menghapus pesan:", error);
        alert("Pesan gagal dihapus: " + error.message);
        return;
    }

    const elemen = areaPesan.querySelector(
        '[data-id="' + pesan.id + '"]'
    );

    if (elemen) elemen.remove();

    daftarIdPesan.delete(pesan.id);

    await muatPesanSematan();

    if (typeof tampilkanPopup === "function") {
        tampilkanPopup("Pesan berhasil dihapus.", "success");
    }
}
    // ======================================
    // F. MENAMPILKAN PESAN
    // ======================================

    function tampilkanPesanChat(pesan) {
        if (!pesan || !pesan.id) return;
        console.log("ID Pengirim:", pesan.pengirim_id);
console.log("ID Login:", penggunaChatId);
console.log("Status Admin:", penggunaAdmin());

        if (daftarIdPesan.has(pesan.id)) return;

        daftarIdPesan.add(pesan.id);

        const kosong = areaPesan.querySelector(".pesan-chat-kosong");
        if (kosong) kosong.remove();

        const elemen = document.createElement("div");
        elemen.className = "chat-message";
        elemen.dataset.id = pesan.id;

        if (pesan.pengirim_id === penggunaChatId) {
            elemen.classList.add("milik-saya");
        }

        if (pesan.is_pinned) {
            elemen.classList.add("tersemat");
        }

        const nama = document.createElement("div");
        nama.className = "chat-sender";
        nama.textContent = pesan.nama_pengirim || "Pengguna";

        elemen.appendChild(nama);

        if (pesan.reply_to_id) {
            const kutipan = document.createElement("div");
            kutipan.className = "chat-reply-quote";

            const namaBalasan = document.createElement("strong");
            namaBalasan.textContent =
                pesan.reply_to_nama || "Pengguna";

            const isiBalasan = document.createElement("div");
            isiBalasan.textContent =
                pesan.reply_to_isi || "Pesan sebelumnya";

            kutipan.appendChild(namaBalasan);
            kutipan.appendChild(isiBalasan);
            elemen.appendChild(kutipan);
        }

        const isi = document.createElement("p");
        isi.textContent = pesan.isi_pesan || "";

        elemen.appendChild(isi);

        const waktu = document.createElement("span");
        waktu.className = "chat-time";

        waktu.textContent = new Date(
            pesan.created_at
        ).toLocaleString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            day: "2-digit",
            month: "short"
        });

        elemen.appendChild(waktu);

        const aksi = document.createElement("div");
        aksi.className = "chat-actions";

        const tombolReply = document.createElement("button");
        tombolReply.type = "button";
        tombolReply.textContent = "↩ Balas";

        tombolReply.addEventListener("click", function() {
            pilihReply(pesan);
        });

        aksi.appendChild(tombolReply);
// Tombol hapus untuk pemilik pesan dan admin
if (
    pesan.pengirim_id === penggunaChatId ||
    penggunaAdmin()
) {
    const tombolHapus = document.createElement("button");

    tombolHapus.type = "button";
    tombolHapus.textContent = "🗑 Hapus";

    tombolHapus.addEventListener("click", function() {
        hapusPesanChat(pesan);
    });

    aksi.appendChild(tombolHapus);
}
        if (penggunaAdmin()) {
            const tombolPin = document.createElement("button");
            tombolPin.type = "button";

            tombolPin.textContent = pesan.is_pinned
                ? "📌 Lepas sematan"
                : "📌 Sematkan";

            tombolPin.addEventListener("click", function() {
                ubahPinPesan(pesan);
            });

            aksi.appendChild(tombolPin);
        }

        elemen.appendChild(aksi);
        areaPesan.appendChild(elemen);

        areaPesan.scrollTop = areaPesan.scrollHeight;
    }


    // ======================================
    // G. FITUR PIN PESAN
    // ======================================

    async function muatPesanSematan() {
        const areaPin = document.getElementById("chatPinned");

        const { data, error } = await supabaseClient
            .from("chat_pai_a4")
            .select("id,nama_pengirim,isi_pesan,pinned_at")
            .eq("is_pinned", true)
            .order("pinned_at", { ascending: false })
            .limit(1);

        if (error) {
            console.error("Gagal memuat pin:", error);
            return;
        }

        areaPin.innerHTML = "";

        if (!data || data.length === 0) {
            areaPin.style.display = "none";
            return;
        }

        const pesan = data[0];

        areaPin.style.display = "block";

        const teks = document.createElement("span");
        teks.textContent =
            "📌 Pesan disematkan oleh admin — " +
            pesan.nama_pengirim + ": " +
            pesan.isi_pesan.substring(0, 150);

        areaPin.appendChild(teks);

        const tombol = document.createElement("button");
        tombol.type = "button";
        tombol.textContent = "Lihat";

        tombol.addEventListener("click", function() {
            const target = areaPesan.querySelector(
                '[data-id="' + pesan.id + '"]'
            );

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });

        areaPin.appendChild(tombol);
    }

    async function ubahPinPesan(pesan) {
        if (!penggunaAdmin()) {
            alert("Hanya admin yang dapat menyematkan pesan.");
            return;
        }

        let error;

        if (pesan.is_pinned) {
            const hasil = await supabaseClient
                .from("chat_pai_a4")
                .update({
                    is_pinned: false,
                    pinned_by: null,
                    pinned_at: null
                })
                .eq("id", pesan.id);

            error = hasil.error;

        } else {

            // Melepas sematan pesan sebelumnya
            const hasilLepas = await supabaseClient
                .from("chat_pai_a4")
                .update({
                    is_pinned: false,
                    pinned_by: null,
                    pinned_at: null
                })
                .eq("is_pinned", true);

            if (hasilLepas.error) {
                error = hasilLepas.error;
            } else {
                const hasilPin = await supabaseClient
                    .from("chat_pai_a4")
                    .update({
                        is_pinned: true,
                        pinned_by: penggunaChatId,
                        pinned_at: new Date().toISOString()
                    })
                    .eq("id", pesan.id);

                error = hasilPin.error;
            }
        }

        if (error) {
            console.error("Gagal mengubah pin:", error);
            alert("Gagal mengubah sematan: " + error.message);
            return;
        }

        await muatPesanChat();
        await muatPesanSematan();

        if (typeof tampilkanPopup === "function") {
            tampilkanPopup("Status sematan berhasil diperbarui.", "success");
        }
    }


    // ======================================
    // H. NOTIFIKASI PESAN BARU
    // ======================================

    document.getElementById("tombolNotifikasiChat")
        .addEventListener("click", async function() {

            if (!("Notification" in window)) {
                alert("Browser ini tidak mendukung notifikasi.");
                return;
            }

            if (Notification.permission === "granted") {
                alert("Notifikasi sudah aktif.");
                return;
            }

            const izin = await Notification.requestPermission();

            if (izin === "granted") {
                alert("Notifikasi pesan baru berhasil diaktifkan.");
            } else {
                alert("Izin notifikasi belum diberikan.");
            }
        });

    function beriNotifikasi(pesan) {
        if (!pesan || pesan.pengirim_id === penggunaChatId) return;

        const chatSedangTerbuka =
            panelChat.style.display !== "none" &&
            !document.hidden;

        if (!chatSedangTerbuka) {
            jumlahPesanBelumDibaca++;
            perbaruiBadge();
        }

        if (
            "Notification" in window &&
            Notification.permission === "granted" &&
            document.hidden
        ) {
            const notifikasi = new Notification(
                "Pesan baru - PAI A4",
                {
                    body:
                        (pesan.nama_pengirim || "Anggota") +
                        ": " +
                        (pesan.isi_pesan || "").substring(0, 100),
                    tag: "chat-pai-a4"
                }
            );

            notifikasi.onclick = function() {
                window.focus();
                bukaPanelChat();
                notifikasi.close();
            };
        }
    }


    // ======================================
    // I. MEMUAT RIWAYAT PESAN
    // ======================================

    async function muatPesanChat(janganHubungkanRealtime = false) {
        if (!penggunaSudahLogin() || sedangMemuatChat) return;

        sedangMemuatChat = true;

        try {
            const { data: sesiData, error: sesiError } =
                await supabaseClient.auth.getSession();

            if (sesiError || !sesiData.session) {
                statusChat.textContent = "Silakan login kembali.";
                return;
            }

            penggunaChatId = sesiData.session.user.id;

            areaPesan.innerHTML =
                "<p>Memuat percakapan...</p>";

            const { data, error } = await supabaseClient
                .from("chat_pai_a4")
                .select(`
                    id,
                    pengirim_id,
                    nama_pengirim,
                    isi_pesan,
                    created_at,
                    reply_to_id,
                    reply_to_nama,
                    reply_to_isi,
                    is_pinned,
                    pinned_at
                `)
                .order("created_at", { ascending: true })
                .limit(100);

            if (error) {
                console.error("Gagal memuat chat:", error);
                areaPesan.innerHTML =
                    "<p>Pesan gagal dimuat.</p>";
                statusChat.textContent =
                    "Gagal terhubung ke database.";
                return;
            }

            daftarIdPesan.clear();
            areaPesan.innerHTML = "";

            if (!data || data.length === 0) {
                const kosong = document.createElement("p");
                kosong.className = "pesan-chat-kosong";
                kosong.textContent =
                    "Belum ada pesan. Mulai percakapan pertama!";
                areaPesan.appendChild(kosong);
            } else {
                data.forEach(tampilkanPesanChat);
            }

            await muatPesanSematan();

            statusChat.textContent =
                "Terhubung ke Chat Grup PAI A4.";

            if (!janganHubungkanRealtime) {
    hubungkanRealtimeChat();
}

        } finally {
            sedangMemuatChat = false;
        }
    }


    
    // ======================================
    // J. REALTIME PESAN DAN PIN
    // ======================================

    function hubungkanRealtimeChat() {
        if (channelChat) {
            supabaseClient.removeChannel(channelChat);
        }

        channelChat = supabaseClient
            .channel("chat-pai-a4-realtime-v2")

            // PESAN BARU
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "chat_pai_a4"
                },
                function(payload) {
                    tampilkanPesanChat(payload.new);
                    beriNotifikasi(payload.new);
                }
            )

            // PERUBAHAN PESAN DAN PIN
            .on(
                "postgres_changes",
                {
                    event: "UPDATE",
                    schema: "public",
                    table: "chat_pai_a4"
                },
                async function() {
                    await muatPesanSematan();
                    await muatPesanChat(true);
                }
            )

            // HAPUS PESAN REALTIME
            .on(
                "postgres_changes",
                {
                    event: "DELETE",
                    schema: "public",
                    table: "chat_pai_a4"
                },
                async function(payload) {
                    const idPesan = payload.old.id;

                    if (!idPesan) return;

                    const elemen = areaPesan.querySelector(
                        '[data-id="' + idPesan + '"]'
                    );

                    if (elemen) {
                        elemen.remove();
                    }

                    daftarIdPesan.delete(idPesan);

                    await muatPesanSematan();
                }
            )

            // STATUS KONEKSI
            .subscribe(function(status) {
                if (status === "SUBSCRIBED") {
                    statusChat.textContent =
                        "Terhubung. Pesan baru akan muncul otomatis.";
                }

                if (status === "CHANNEL_ERROR") {
                    statusChat.textContent =
                        "Koneksi realtime bermasalah.";
                }
            });
    }


    // ======================================
    // K. MENGIRIM PESAN DAN BALASAN
    // ======================================

    formChat.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (!penggunaSudahLogin()) {
            alert("Silakan login terlebih dahulu.");
            return;
        }

        const isiPesan = inputPesan.value.trim();
        const tombolKirim =
            document.getElementById("tombolKirimChat");

        if (!isiPesan) return;

        if (isiPesan.length > 2000) {
            alert("Pesan maksimal 2000 karakter.");
            return;
        }

        tombolKirim.disabled = true;

        const dataPesan = {
            isi_pesan: isiPesan
        };

        if (pesanDibalas) {
            dataPesan.reply_to_id = pesanDibalas.id;
            dataPesan.reply_to_nama =
                pesanDibalas.nama_pengirim;
            dataPesan.reply_to_isi =
                pesanDibalas.isi_pesan.substring(0, 500);
        }

        const { error } = await supabaseClient
            .from("chat_pai_a4")
            .insert(dataPesan);

        tombolKirim.disabled = false;

        if (error) {
            console.error("Gagal mengirim pesan:", error);
            alert("Pesan gagal dikirim: " + error.message);
            return;
        }

        inputPesan.value = "";
        batalReply();
        inputPesan.focus();
    });


    // ======================================
    // L. MENGIKUTI STATUS LOGIN
    // ======================================

    const aturTampilanAkunLamaUntukChat = aturTampilanAkun;

    aturTampilanAkun = function() {
        aturTampilanAkunLamaUntukChat.apply(this, arguments);

        perbaruiMenuChat();

        if (penggunaSudahLogin()) {
            if (!penggunaChatId) {
                muatPesanChat();
            }
        } else {
            if (channelChat) {
                supabaseClient.removeChannel(channelChat);
                channelChat = null;
            }

            penggunaChatId = null;
            daftarIdPesan.clear();
            jumlahPesanBelumDibaca = 0;
            perbaruiBadge();
        }
    };


    // ======================================
    // M. PEMERIKSAAN AWAL
    // ======================================

    perbaruiMenuChat();

    if (penggunaSudahLogin()) {
        muatPesanChat();
    }

    console.log(
        "Chat PAI A4: Reply, Pin, dan Notifikasi berhasil dipasang."
    );

})();


// ======================================
// 37. RESET PASSWORD AKUN FAUZI
// ======================================

async function resetPasswordFauzi() {
    if (peranAktif !== "admin") {
        alert("Hanya administrator yang dapat melakukan reset password.");
        return;
    }

    const password = prompt("Masukkan password baru Fauzi (minimal 8 karakter):");

    if (!password || password.length < 8) {
        alert("Password minimal 8 karakter.");
        return;
    }

    const konfirmasi = prompt("Masukkan ulang password baru:");

    if (password !== konfirmasi) {
        alert("Konfirmasi password tidak cocok.");
        return;
    }

    const { data, error } = await supabaseClient.functions.invoke(
        "admin-reset-password",
        {
            body: {
                userId: "c793a361-264f-4f87-9fc1-16072bb7a72e",
                newPassword: password
            }
        }
    );

    if (error) {
        console.error("Reset password gagal:", error);
        alert("Reset gagal. Periksa Console untuk melihat penyebabnya.");
        return;
    }

    if (data?.success) {
        alert("Password Fauzi berhasil diubah. Silakan coba login kembali.");
    } else {
        alert(data?.error || "Password gagal diubah.");
    }
}

// Membuat tombol reset di halaman admin
(function buatTombolResetFauzi() {
    if (document.getElementById("tombolResetFauzi")) return;

    const tombol = document.createElement("button");
    tombol.id = "tombolResetFauzi";
    tombol.textContent = "Reset Password Fauzi";
    tombol.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 9999;
        padding: 12px 18px;
        background: #102747;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        display: none;
    `;

    tombol.onclick = resetPasswordFauzi;
    document.body.appendChild(tombol);

    function perbaruiTombol() {
        tombol.style.display = peranAktif === "admin" ? "block" : "none";
    }

    perbaruiTombol();

    const fungsiLama = aturTampilanAkun;
    if (typeof fungsiLama === "function") {
        aturTampilanAkun = function (...args) {
            const hasil = fungsiLama.apply(this, args);
            perbaruiTombol();
            return hasil;
        };
    }
})();
