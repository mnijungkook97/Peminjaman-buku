// Data awal (jika localStorage kosong) - dengan gambar cover dari Picsum (stabil)
const initData = {
    users: [
        { id: 1, nama: 'Admin Perpus', username: 'admin', password: 'admin123', email: 'admin@glib.com', role: 'admin' },
        { id: 2, nama: 'Budi Santoso', username: 'budi', password: 'budi123', email: 'budi@mail.com', role: 'anggota' }
    ],
    books: [
        { 
            id: 1, 
            judul: 'Laskar Pelangi', 
            pengarang: 'Andrea Hirata', 
            penerbit: 'Bentang Pustaka', 
            tahun: 2005, 
            stok: 5, 
            sinopsis: 'Novel tentang perjuangan anak-anak Belitung.', 
            cover: 'https://picsum.photos/id/1015/200/300' 
        },
        { 
            id: 2, 
            judul: 'Filosofi Kopi', 
            pengarang: 'Dewi Lestari', 
            penerbit: 'GagasMedia', 
            tahun: 2006, 
            stok: 3, 
            sinopsis: 'Kumpulan cerita tentang kopi dan kehidupan.', 
            cover: 'https://picsum.photos/id/30/200/300' 
        },
        { 
            id: 3, 
            judul: 'Bumi Manusia', 
            pengarang: 'Pramoedya Ananta Toer', 
            penerbit: 'Hasta Mitra', 
            tahun: 1980, 
            stok: 4, 
            sinopsis: 'Kisah Minke dan Annelies di masa kolonial.', 
            cover: 'https://picsum.photos/id/1043/200/300' 
        },
        { 
            id: 4, 
            judul: 'Pulang', 
            pengarang: 'Tere Liye', 
            penerbit: 'Republika', 
            tahun: 2015, 
            stok: 2, 
            sinopsis: 'Petualangan dan keluarga.', 
            cover: 'https://picsum.photos/id/1018/200/300' 
        },
        { 
            id: 5, 
            judul: 'Ronggeng Dukuh Paruk', 
            pengarang: 'Ahmad Tohari', 
            penerbit: 'Gramedia', 
            tahun: 1982, 
            stok: 3, 
            sinopsis: 'Kisah Srintil dan Rasus.', 
            cover: 'https://picsum.photos/id/1019/200/300' 
        },
        { 
            id: 6, 
            judul: 'Belajar HTML & CSS', 
            pengarang: 'John Doe', 
            penerbit: 'TechMedia', 
            tahun: 2020, 
            stok: 7, 
            sinopsis: 'Panduan lengkap untuk pemula dalam membangun website.', 
            cover: 'https://picsum.photos/id/0/200/300' 
        },
        { 
            id: 7, 
            judul: 'JavaScript Modern', 
            pengarang: 'Jane Smith', 
            penerbit: 'CodePress', 
            tahun: 2021, 
            stok: 5, 
            sinopsis: 'Menguasai JavaScript dari dasar hingga mahir.', 
            cover: 'https://picsum.photos/id/1/200/300' 
        },
        { 
            id: 8, 
            judul: 'Pemrograman Web dengan Python', 
            pengarang: 'Alex Johnson', 
            penerbit: 'Digital Books', 
            tahun: 2019, 
            stok: 3, 
            sinopsis: 'Membangun aplikasi web menggunakan Django dan Flask.', 
            cover: 'https://picsum.photos/id/2/200/300' 
        }
    ],
    transactions: [
        { id: 1, userId: 2, bukuId: 1, tglPinjam: '2026-03-01', tenggat: '2026-03-08', status: 'dipinjam' },
        { id: 2, userId: 2, bukuId: 2, tglPinjam: '2026-02-20', tenggat: '2026-02-27', status: 'kembali' },
        { id: 3, userId: 2, bukuId: 3, tglPinjam: '2026-02-25', tenggat: '2026-03-04', status: 'dipinjam' },
        { id: 4, userId: 2, bukuId: 4, tglPinjam: '2026-02-28', tenggat: '2026-03-07', status: 'dipinjam' }
    ],
    fines: []
};

// Load data dari localStorage atau gunakan initData
function loadData() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(initData.users));
    }
    if (!localStorage.getItem('books')) {
        localStorage.setItem('books', JSON.stringify(initData.books));
    }
    if (!localStorage.getItem('transactions')) {
        localStorage.setItem('transactions', JSON.stringify(initData.transactions));
    }
    if (!localStorage.getItem('fines')) {
        localStorage.setItem('fines', JSON.stringify(initData.fines));
    }
}
loadData();

// Variabel global
let currentUser = JSON.parse(sessionStorage.getItem('currentUser')) || null;
let targetRoleForLogin = 'admin';

// Elemen DOM
const landingPage = document.getElementById('landing-page');
const dashboardAdmin = document.getElementById('dashboard-admin');
const dashboardAnggota = document.getElementById('dashboard-anggota');
const authModal = document.getElementById('auth-modal');
const formModal = document.getElementById('form-modal');
const detailModal = document.getElementById('detail-buku-modal');

// ========== Partikel Latar Belakang (Canvas) ==========
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    function createParticles() {
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                color: `rgba(255,255,255,${Math.random() * 0.5})`
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0 || p.x > width) p.speedX *= -1;
            if (p.y < 0 || p.y > height) p.speedY *= -1;
        });
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        resize();
        particles = [];
        createParticles();
    });

    resize();
    createParticles();
    draw();
}
initParticles();

// ========== Theme Toggle ==========
function initThemeToggle() {
    const toggles = document.querySelectorAll('.theme-toggle-btn');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            if (document.body.classList.contains('light-mode')) {
                document.body.classList.remove('light-mode');
                document.body.classList.add('dark-mode');
                toggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                document.body.classList.remove('dark-mode');
                document.body.classList.add('light-mode');
                toggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    });
}
initThemeToggle();

// ========== Helper Functions ==========
function showPage(page) {
    landingPage.classList.remove('active');
    dashboardAdmin.classList.remove('active');
    dashboardAnggota.classList.remove('active');
    if (page === 'landing') landingPage.classList.add('active');
    else if (page === 'admin') dashboardAdmin.classList.add('active');
    else if (page === 'anggota') dashboardAnggota.classList.add('active');
}

function updateUIAfterLogin() {
    if (currentUser) {
        if (currentUser.role === 'admin') {
            document.getElementById('admin-name').innerText = currentUser.nama;
            showPage('admin');
            loadAdminStats();
            loadAnggotaTable();
            loadBukuTable();
            loadTransaksiTable();
            loadDendaTable();
        } else if (currentUser.role === 'anggota') {
            document.getElementById('anggota-name').innerText = currentUser.nama;
            showPage('anggota');
            loadKatalog();
            loadPopularBooks();
            loadPeminjamanSaya();
            loadRiwayat();
            loadDendaAnggota(); // Hanya ini, tanpa summary
        }
    } else {
        showPage('landing');
    }
}

// ========== Carousel ==========
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    setInterval(() => {
        slideIndex = (slideIndex + 1) % slides.length;
        carouselContainer.style.transform = `translateX(-${slideIndex * 100}%)`;
    }, 5000);
}

// ========== Modal Auth ==========
document.getElementById('btn-login-admin').addEventListener('click', () => {
    targetRoleForLogin = 'admin';
    document.getElementById('login-title').innerText = 'Login Admin';
    document.getElementById('login-form').classList.add('active');
    document.getElementById('register-form').classList.remove('active');
    authModal.style.display = 'block';
});

document.getElementById('btn-login-anggota').addEventListener('click', () => {
    targetRoleForLogin = 'anggota';
    document.getElementById('login-title').innerText = 'Login Anggota';
    document.getElementById('login-form').classList.add('active');
    document.getElementById('register-form').classList.remove('active');
    authModal.style.display = 'block';
});

document.getElementById('show-register').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.add('active');
});

document.getElementById('switch-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.add('active');
});

document.getElementById('switch-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-form').classList.add('active');
    document.getElementById('register-form').classList.remove('active');
});

document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        authModal.style.display = 'none';
        formModal.style.display = 'none';
        detailModal.style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target == authModal) authModal.style.display = 'none';
    if (e.target == formModal) formModal.style.display = 'none';
    if (e.target == detailModal) detailModal.style.display = 'none';
});

// ========== Login & Register ==========
document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.username === username && u.password === password && u.role === targetRoleForLogin);
    if (user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        authModal.style.display = 'none';
        document.getElementById('form-login').reset();
        updateUIAfterLogin();
    } else {
        alert('Username/password salah atau role tidak sesuai!');
    }
});

document.getElementById('form-register').addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('reg-nama').value.trim();
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const role = document.getElementById('reg-role').value;
    
    if (!nama || !username || !email || !password) {
        alert('Semua field harus diisi!');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users'));
    if (users.find(u => u.username === username)) {
        alert('Username sudah digunakan!');
        return;
    }
    
    const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;
    const newUser = {
        id: maxId + 1,
        nama, username, password, email, role
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registrasi berhasil! Silakan login.');
    document.getElementById('form-register').reset();
    document.getElementById('switch-to-login').click();
});

// ========== Logout ==========
document.getElementById('btn-logout-admin').addEventListener('click', () => {
    sessionStorage.removeItem('currentUser');
    currentUser = null;
    showPage('landing');
});
document.getElementById('btn-logout-anggota').addEventListener('click', () => {
    sessionStorage.removeItem('currentUser');
    currentUser = null;
    showPage('landing');
});

// ========== Admin Dashboard Navigation ==========
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
        item.classList.add('active');
        const target = item.dataset.target;
        document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
        document.getElementById(target).classList.add('active');
        document.getElementById('bc-current').innerText = item.innerText.trim();
    });
});

document.getElementById('back-admin').addEventListener('click', () => {
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    document.querySelector('[data-target="beranda-admin"]').classList.add('active');
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    document.getElementById('beranda-admin').classList.add('active');
    document.getElementById('bc-current').innerText = 'Beranda';
});

// ========== CRUD Anggota ==========
function loadAnggotaTable() {
    const users = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'anggota');
    const tbody = document.querySelector('#table-anggota tbody');
    tbody.innerHTML = '';
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.nama}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>
                <button class="btn-edit" onclick="editAnggota(${user.id})">Edit</button>
                <button class="btn-delete" onclick="deleteAnggota(${user.id})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.editAnggota = (id) => {
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.id === id);
    if (!user) return;
    const formHtml = `
        <h3>Edit Anggota</h3>
        <form id="form-edit-anggota">
            <input type="hidden" id="edit-id" value="${user.id}">
            <div class="form-group"><label>Nama</label><input type="text" id="edit-nama" value="${user.nama}" required></div>
            <div class="form-group"><label>Username</label><input type="text" id="edit-username" value="${user.username}" required></div>
            <div class="form-group"><label>Email</label><input type="email" id="edit-email" value="${user.email}" required></div>
            <div class="form-group"><label>Password (biarkan kosong jika tidak diubah)</label><input type="password" id="edit-password"></div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-edit-anggota').addEventListener('submit', (e) => {
        e.preventDefault();
        const newNama = document.getElementById('edit-nama').value;
        const newUsername = document.getElementById('edit-username').value;
        const newEmail = document.getElementById('edit-email').value;
        const newPassword = document.getElementById('edit-password').value;
        if (users.some(u => u.username === newUsername && u.id !== id)) {
            alert('Username sudah digunakan!');
            return;
        }
        user.nama = newNama;
        user.username = newUsername;
        user.email = newEmail;
        if (newPassword) user.password = newPassword;
        localStorage.setItem('users', JSON.stringify(users));
        formModal.style.display = 'none';
        loadAnggotaTable();
    });
};

window.deleteAnggota = (id) => {
    if (confirm('Yakin ingin menghapus anggota ini?')) {
        let users = JSON.parse(localStorage.getItem('users'));
        users = users.filter(u => u.id !== id);
        localStorage.setItem('users', JSON.stringify(users));
        loadAnggotaTable();
    }
};

document.getElementById('tambah-anggota').addEventListener('click', () => {
    const formHtml = `
        <h3>Tambah Anggota</h3>
        <form id="form-tambah-anggota">
            <div class="form-group"><label>Nama</label><input type="text" id="tambah-nama" required></div>
            <div class="form-group"><label>Username</label><input type="text" id="tambah-username" required></div>
            <div class="form-group"><label>Email</label><input type="email" id="tambah-email" required></div>
            <div class="form-group"><label>Password</label><input type="password" id="tambah-password" required></div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-tambah-anggota').addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('tambah-nama').value;
        const username = document.getElementById('tambah-username').value;
        const email = document.getElementById('tambah-email').value;
        const password = document.getElementById('tambah-password').value;
        const users = JSON.parse(localStorage.getItem('users'));
        if (users.find(u => u.username === username)) {
            alert('Username sudah digunakan!');
            return;
        }
        const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;
        const newUser = {
            id: maxId + 1,
            nama, username, password, email, role: 'anggota'
        };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        formModal.style.display = 'none';
        loadAnggotaTable();
    });
});

// ========== CRUD Buku ==========
function loadBukuTable() {
    const books = JSON.parse(localStorage.getItem('books'));
    const tbody = document.querySelector('#table-buku tbody');
    tbody.innerHTML = '';
    books.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.id}</td>
            <td><img src="${book.cover}" alt="cover" style="width:50px; height:70px; object-fit:cover; border-radius:10px;"></td>
            <td>${book.judul}</td>
            <td>${book.pengarang}</td>
            <td>${book.penerbit}</td>
            <td>${book.tahun}</td>
            <td>${book.stok}</td>
            <td>
                <button class="btn-edit" onclick="editBuku(${book.id})">Edit</button>
                <button class="btn-delete" onclick="deleteBuku(${book.id})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.editBuku = (id) => {
    const books = JSON.parse(localStorage.getItem('books'));
    const book = books.find(b => b.id === id);
    if (!book) return;
    const formHtml = `
        <h3>Edit Buku</h3>
        <form id="form-edit-buku">
            <input type="hidden" id="edit-id" value="${book.id}">
            <div class="form-group"><label>Judul</label><input type="text" id="edit-judul" value="${book.judul}" required></div>
            <div class="form-group"><label>Pengarang</label><input type="text" id="edit-pengarang" value="${book.pengarang}" required></div>
            <div class="form-group"><label>Penerbit</label><input type="text" id="edit-penerbit" value="${book.penerbit}" required></div>
            <div class="form-group"><label>Tahun</label><input type="number" id="edit-tahun" value="${book.tahun}" required></div>
            <div class="form-group"><label>Stok</label><input type="number" id="edit-stok" value="${book.stok}" required></div>
            <div class="form-group"><label>Sinopsis</label><textarea id="edit-sinopsis" required>${book.sinopsis}</textarea></div>
            <div class="form-group"><label>Cover URL</label><input type="url" id="edit-cover" value="${book.cover}" required></div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-edit-buku').addEventListener('submit', (e) => {
        e.preventDefault();
        book.judul = document.getElementById('edit-judul').value;
        book.pengarang = document.getElementById('edit-pengarang').value;
        book.penerbit = document.getElementById('edit-penerbit').value;
        book.tahun = parseInt(document.getElementById('edit-tahun').value);
        book.stok = parseInt(document.getElementById('edit-stok').value);
        book.sinopsis = document.getElementById('edit-sinopsis').value;
        book.cover = document.getElementById('edit-cover').value;
        localStorage.setItem('books', JSON.stringify(books));
        formModal.style.display = 'none';
        loadBukuTable();
        if (currentUser && currentUser.role === 'anggota') loadKatalog();
    });
};

window.deleteBuku = (id) => {
    if (confirm('Yakin ingin menghapus buku ini?')) {
        let books = JSON.parse(localStorage.getItem('books'));
        books = books.filter(b => b.id !== id);
        localStorage.setItem('books', JSON.stringify(books));
        loadBukuTable();
        if (currentUser && currentUser.role === 'anggota') loadKatalog();
    }
};

document.getElementById('tambah-buku').addEventListener('click', () => {
    const formHtml = `
        <h3>Tambah Buku</h3>
        <form id="form-tambah-buku">
            <div class="form-group"><label>Judul</label><input type="text" id="tambah-judul" required></div>
            <div class="form-group"><label>Pengarang</label><input type="text" id="tambah-pengarang" required></div>
            <div class="form-group"><label>Penerbit</label><input type="text" id="tambah-penerbit" required></div>
            <div class="form-group"><label>Tahun</label><input type="number" id="tambah-tahun" required></div>
            <div class="form-group"><label>Stok</label><input type="number" id="tambah-stok" required></div>
            <div class="form-group"><label>Sinopsis</label><textarea id="tambah-sinopsis" required></textarea></div>
            <div class="form-group"><label>Cover URL</label><input type="url" id="tambah-cover" required></div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-tambah-buku').addEventListener('submit', (e) => {
        e.preventDefault();
        const books = JSON.parse(localStorage.getItem('books'));
        const maxId = books.length > 0 ? Math.max(...books.map(b => b.id)) : 0;
        const newBook = {
            id: maxId + 1,
            judul: document.getElementById('tambah-judul').value,
            pengarang: document.getElementById('tambah-pengarang').value,
            penerbit: document.getElementById('tambah-penerbit').value,
            tahun: parseInt(document.getElementById('tambah-tahun').value),
            stok: parseInt(document.getElementById('tambah-stok').value),
            sinopsis: document.getElementById('tambah-sinopsis').value,
            cover: document.getElementById('tambah-cover').value
        };
        books.push(newBook);
        localStorage.setItem('books', JSON.stringify(books));
        formModal.style.display = 'none';
        loadBukuTable();
    });
});

// ========== CRUD Transaksi ==========
function loadTransaksiTable() {
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    const users = JSON.parse(localStorage.getItem('users'));
    const books = JSON.parse(localStorage.getItem('books'));
    const tbody = document.querySelector('#table-transaksi tbody');
    tbody.innerHTML = '';
    transactions.forEach(tr => {
        const user = users.find(u => u.id === tr.userId);
        const book = books.find(b => b.id === tr.bukuId);
        const peminjam = user ? user.nama : 'Unknown';
        const judul = book ? book.judul : 'Unknown';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${tr.id}</td>
            <td>${peminjam}</td>
            <td>${judul}</td>
            <td>${tr.tglPinjam}</td>
            <td>${tr.tenggat}</td>
            <td><span class="status ${tr.status}">${tr.status}</span></td>
            <td>
                <button class="btn-edit" onclick="editTransaksi(${tr.id})">Edit</button>
                <button class="btn-delete" onclick="deleteTransaksi(${tr.id})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.editTransaksi = (id) => {
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    const tr = transactions.find(t => t.id === id);
    if (!tr) return;
    const users = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'anggota');
    const books = JSON.parse(localStorage.getItem('books'));
    const userOptions = users.map(u => `<option value="${u.id}" ${u.id === tr.userId ? 'selected' : ''}>${u.nama}</option>`).join('');
    const bookOptions = books.map(b => `<option value="${b.id}" ${b.id === tr.bukuId ? 'selected' : ''}>${b.judul}</option>`).join('');
    const formHtml = `
        <h3>Edit Transaksi</h3>
        <form id="form-edit-transaksi">
            <input type="hidden" id="edit-id" value="${tr.id}">
            <div class="form-group"><label>Anggota</label><select id="edit-user">${userOptions}</select></div>
            <div class="form-group"><label>Buku</label><select id="edit-buku">${bookOptions}</select></div>
            <div class="form-group"><label>Tanggal Pinjam</label><input type="date" id="edit-tglPinjam" value="${tr.tglPinjam}" required></div>
            <div class="form-group"><label>Tenggat</label><input type="date" id="edit-tenggat" value="${tr.tenggat}" required></div>
            <div class="form-group"><label>Status</label>
                <select id="edit-status">
                    <option value="dipinjam" ${tr.status === 'dipinjam' ? 'selected' : ''}>Dipinjam</option>
                    <option value="kembali" ${tr.status === 'kembali' ? 'selected' : ''}>Dikembalikan</option>
                    <option value="terlambat" ${tr.status === 'terlambat' ? 'selected' : ''}>Terlambat</option>
                </select>
            </div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-edit-transaksi').addEventListener('submit', (e) => {
        e.preventDefault();
        tr.userId = parseInt(document.getElementById('edit-user').value);
        tr.bukuId = parseInt(document.getElementById('edit-buku').value);
        tr.tglPinjam = document.getElementById('edit-tglPinjam').value;
        tr.tenggat = document.getElementById('edit-tenggat').value;
        tr.status = document.getElementById('edit-status').value;
        localStorage.setItem('transactions', JSON.stringify(transactions));
        formModal.style.display = 'none';
        loadTransaksiTable();
    });
};

window.deleteTransaksi = (id) => {
    if (confirm('Yakin ingin menghapus transaksi ini?')) {
        let transactions = JSON.parse(localStorage.getItem('transactions'));
        transactions = transactions.filter(t => t.id !== id);
        localStorage.setItem('transactions', JSON.stringify(transactions));
        loadTransaksiTable();
    }
};

document.getElementById('tambah-transaksi').addEventListener('click', () => {
    const users = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'anggota');
    const books = JSON.parse(localStorage.getItem('books'));
    const userOptions = users.map(u => `<option value="${u.id}">${u.nama}</option>`).join('');
    const bookOptions = books.map(b => `<option value="${b.id}">${b.judul}</option>`).join('');
    const today = new Date().toISOString().split('T')[0];
    const nextWeek = new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0];
    const formHtml = `
        <h3>Tambah Transaksi</h3>
        <form id="form-tambah-transaksi">
            <div class="form-group"><label>Anggota</label><select id="tambah-user" required>${userOptions}</select></div>
            <div class="form-group"><label>Buku</label><select id="tambah-buku" required>${bookOptions}</select></div>
            <div class="form-group"><label>Tanggal Pinjam</label><input type="date" id="tambah-tglPinjam" value="${today}" required></div>
            <div class="form-group"><label>Tenggat</label><input type="date" id="tambah-tenggat" value="${nextWeek}" required></div>
            <div class="form-group"><label>Status</label>
                <select id="tambah-status">
                    <option value="dipinjam">Dipinjam</option>
                    <option value="kembali">Dikembalikan</option>
                </select>
            </div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-tambah-transaksi').addEventListener('submit', (e) => {
        e.preventDefault();
        const transactions = JSON.parse(localStorage.getItem('transactions'));
        const maxId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) : 0;
        const newTr = {
            id: maxId + 1,
            userId: parseInt(document.getElementById('tambah-user').value),
            bukuId: parseInt(document.getElementById('tambah-buku').value),
            tglPinjam: document.getElementById('tambah-tglPinjam').value,
            tenggat: document.getElementById('tambah-tenggat').value,
            status: document.getElementById('tambah-status').value
        };
        transactions.push(newTr);
        localStorage.setItem('transactions', JSON.stringify(transactions));
        formModal.style.display = 'none';
        loadTransaksiTable();
    });
});

// ========== Denda ==========
function loadDendaTable() {
    const fines = JSON.parse(localStorage.getItem('fines')) || [];
    const users = JSON.parse(localStorage.getItem('users'));
    const books = JSON.parse(localStorage.getItem('books'));
    const tbody = document.querySelector('#table-denda tbody');
    tbody.innerHTML = '';
    fines.forEach(fine => {
        const user = users.find(u => u.id === fine.userId);
        const transaction = JSON.parse(localStorage.getItem('transactions')).find(t => t.id === fine.transactionId);
        const book = transaction ? books.find(b => b.id === transaction.bukuId) : null;
        const nama = user ? user.nama : 'Unknown';
        const judul = book ? book.judul : 'Unknown';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${fine.id}</td>
            <td>${nama}</td>
            <td>${judul}</td>
            <td>Rp ${fine.amount.toLocaleString()}</td>
            <td><span class="status ${fine.status}">${fine.status === 'pending' ? 'Belum Dibayar' : 'Lunas'}</span></td>
            <td>
                <button class="btn-edit" onclick="editDenda(${fine.id})">Edit</button>
                <button class="btn-delete" onclick="deleteDenda(${fine.id})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.editDenda = (id) => {
    const fines = JSON.parse(localStorage.getItem('fines'));
    const fine = fines.find(f => f.id === id);
    if (!fine) return;
    const formHtml = `
        <h3>Edit Denda</h3>
        <form id="form-edit-denda">
            <input type="hidden" id="edit-id" value="${fine.id}">
            <div class="form-group"><label>Jumlah Denda (Rp)</label><input type="number" id="edit-amount" value="${fine.amount}" required></div>
            <div class="form-group"><label>Status</label>
                <select id="edit-status">
                    <option value="pending" ${fine.status === 'pending' ? 'selected' : ''}>Belum Dibayar</option>
                    <option value="paid" ${fine.status === 'paid' ? 'selected' : ''}>Lunas</option>
                </select>
            </div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-edit-denda').addEventListener('submit', (e) => {
        e.preventDefault();
        fine.amount = parseInt(document.getElementById('edit-amount').value);
        fine.status = document.getElementById('edit-status').value;
        localStorage.setItem('fines', JSON.stringify(fines));
        formModal.style.display = 'none';
        loadDendaTable();
        loadAdminStats();
        if (currentUser && currentUser.role === 'anggota') loadDendaAnggota();
    });
};

window.deleteDenda = (id) => {
    if (confirm('Yakin ingin menghapus denda ini?')) {
        let fines = JSON.parse(localStorage.getItem('fines'));
        fines = fines.filter(f => f.id !== id);
        localStorage.setItem('fines', JSON.stringify(fines));
        loadDendaTable();
        loadAdminStats();
        if (currentUser && currentUser.role === 'anggota') loadDendaAnggota();
    }
};

// Hitung denda otomatis
document.getElementById('hitung-denda').addEventListener('click', () => {
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    const fines = JSON.parse(localStorage.getItem('fines')) || [];
    const today = new Date();
    let updated = false;
    
    transactions.forEach(tr => {
        if (tr.status === 'dipinjam' || tr.status === 'terlambat') {
            const tenggat = new Date(tr.tenggat);
            if (tenggat < today) {
                const diffTime = today - tenggat;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                const dendaAmount = diffDays * 1000;
                
                const existing = fines.find(f => f.transactionId === tr.id);
                if (existing) {
                    if (existing.amount !== dendaAmount) {
                        existing.amount = dendaAmount;
                        updated = true;
                    }
                } else {
                    const maxId = fines.length > 0 ? Math.max(...fines.map(f => f.id)) : 0;
                    fines.push({
                        id: maxId + 1,
                        transactionId: tr.id,
                        userId: tr.userId,
                        amount: dendaAmount,
                        status: 'pending',
                        createdAt: new Date().toISOString()
                    });
                    updated = true;
                }
            }
        }
    });
    
    if (updated) {
        localStorage.setItem('fines', JSON.stringify(fines));
        alert('Denda berhasil diperbarui!');
        loadDendaTable();
        loadAdminStats();
        if (currentUser && currentUser.role === 'anggota') loadDendaAnggota();
    } else {
        alert('Tidak ada denda baru.');
    }
});

// Tambah denda manual
document.getElementById('tambah-denda').addEventListener('click', () => {
    const users = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'anggota');
    const transactions = JSON.parse(localStorage.getItem('transactions')).filter(t => t.status === 'dipinjam' || t.status === 'terlambat');
    const userOptions = users.map(u => `<option value="${u.id}">${u.nama}</option>`).join('');
    const transactionOptions = transactions.map(t => {
        const user = users.find(u => u.id === t.userId);
        const book = JSON.parse(localStorage.getItem('books')).find(b => b.id === t.bukuId);
        return `<option value="${t.id}">${user ? user.nama : 'Unknown'} - ${book ? book.judul : 'Unknown'}</option>`;
    }).join('');
    
    const formHtml = `
        <h3>Tambah Denda Manual</h3>
        <form id="form-tambah-denda">
            <div class="form-group"><label>Anggota</label><select id="tambah-user" required>${userOptions}</select></div>
            <div class="form-group"><label>Transaksi</label><select id="tambah-transaksi" required>${transactionOptions}</select></div>
            <div class="form-group"><label>Jumlah Denda (Rp)</label><input type="number" id="tambah-amount" required></div>
            <div class="form-group"><label>Status</label>
                <select id="tambah-status">
                    <option value="pending">Belum Dibayar</option>
                    <option value="paid">Lunas</option>
                </select>
            </div>
            <button type="submit" class="btn-submit">Simpan</button>
        </form>
    `;
    document.getElementById('form-content').innerHTML = formHtml;
    formModal.style.display = 'block';
    document.getElementById('form-tambah-denda').addEventListener('submit', (e) => {
        e.preventDefault();
        const userId = parseInt(document.getElementById('tambah-user').value);
        const transactionId = parseInt(document.getElementById('tambah-transaksi').value);
        const amount = parseInt(document.getElementById('tambah-amount').value);
        const status = document.getElementById('tambah-status').value;
        
        const fines = JSON.parse(localStorage.getItem('fines')) || [];
        const maxId = fines.length > 0 ? Math.max(...fines.map(f => f.id)) : 0;
        const newFine = {
            id: maxId + 1,
            transactionId: transactionId,
            userId: userId,
            amount: amount,
            status: status,
            createdAt: new Date().toISOString()
        };
        fines.push(newFine);
        localStorage.setItem('fines', JSON.stringify(fines));
        formModal.style.display = 'none';
        loadDendaTable();
        loadAdminStats();
        if (currentUser && currentUser.role === 'anggota') loadDendaAnggota();
    });
});

// ========== Admin Stats ==========
function loadAdminStats() {
    const books = JSON.parse(localStorage.getItem('books')).length;
    const anggota = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'anggota').length;
    const transAktif = JSON.parse(localStorage.getItem('transactions')).filter(t => t.status === 'dipinjam' || t.status === 'terlambat').length;
    const totalDenda = JSON.parse(localStorage.getItem('fines')).reduce((sum, f) => sum + f.amount, 0);
    document.getElementById('total-buku').innerText = books;
    document.getElementById('total-anggota').innerText = anggota;
    document.getElementById('transaksi-aktif').innerText = transAktif;
    document.getElementById('total-denda').innerText = `Rp ${totalDenda.toLocaleString()}`;
}

// ========== Anggota Dashboard ==========
document.querySelectorAll('.nav-anggota').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-anggota').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.target;
        document.querySelectorAll('.anggota-section').forEach(s => s.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

document.getElementById('back-anggota').addEventListener('click', () => {
    document.querySelectorAll('.nav-anggota').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-target="katalog"]').classList.add('active');
    document.querySelectorAll('.anggota-section').forEach(s => s.classList.remove('active'));
    document.getElementById('katalog').classList.add('active');
});

// Pencarian Buku
let searchTimeout;
const searchInput = document.getElementById('search-buku');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const keyword = e.target.value.toLowerCase();
            loadKatalog(keyword);
        }, 300);
    });
}

function loadKatalog(keyword = '') {
    const books = JSON.parse(localStorage.getItem('books'));
    const filtered = books.filter(book => 
        book.judul.toLowerCase().includes(keyword) || 
        book.pengarang.toLowerCase().includes(keyword)
    );
    const grid = document.getElementById('grid-buku');
    grid.innerHTML = '';
    filtered.forEach(book => {
        const card = document.createElement('div');
        card.className = 'card-buku';
        card.innerHTML = `
            <img src="${book.cover}" alt="${book.judul}">
            <div class="info">
                <div class="judul">${book.judul}</div>
                <div class="pengarang">${book.pengarang}</div>
                <div class="stok">Stok: ${book.stok}</div>
            </div>
        `;
        card.addEventListener('click', () => showDetailBuku(book.id));
        grid.appendChild(card);
    });
}

// Buku Populer berdasarkan frekuensi peminjaman
function loadPopularBooks() {
    const books = JSON.parse(localStorage.getItem('books'));
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    
    // Hitung jumlah peminjaman per buku
    const borrowCount = {};
    transactions.forEach(tr => {
        if (!borrowCount[tr.bukuId]) borrowCount[tr.bukuId] = 0;
        borrowCount[tr.bukuId]++;
    });
    
    // Urutkan buku berdasarkan jumlah peminjaman
    const sortedBooks = [...books].sort((a, b) => {
        const countA = borrowCount[a.id] || 0;
        const countB = borrowCount[b.id] || 0;
        return countB - countA;
    }).slice(0, 5); // Ambil 5 teratas
    
    const container = document.getElementById('popular-books');
    if (!container) return;
    container.innerHTML = '';
    
    sortedBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'card-buku';
        card.innerHTML = `
            <img src="${book.cover}" alt="${book.judul}">
            <div class="info">
                <div class="judul">${book.judul}</div>
                <div class="pengarang">${book.pengarang}</div>
                <div class="stok">🔥 ${borrowCount[book.id] || 0} x dipinjam</div>
            </div>
        `;
        card.addEventListener('click', () => showDetailBuku(book.id));
        container.appendChild(card);
    });
}

function showDetailBuku(id) {
    const book = JSON.parse(localStorage.getItem('books')).find(b => b.id === id);
    if (!book) return;
    const content = document.getElementById('detail-buku-content');
    content.innerHTML = `
        <div style="display:flex; gap:20px; flex-wrap:wrap;">
            <img src="${book.cover}" alt="${book.judul}" style="width:200px; height:300px; object-fit:cover; border-radius:15px; border:4px solid var(--accent);">
            <div style="flex:1;">
                <h2>${book.judul}</h2>
                <p><strong>Pengarang:</strong> ${book.pengarang}</p>
                <p><strong>Penerbit:</strong> ${book.penerbit} (${book.tahun})</p>
                <p><strong>Stok:</strong> ${book.stok}</p>
                <p><strong>Sinopsis:</strong> ${book.sinopsis}</p>
                <button class="btn-submit" id="pinjam-buku" data-id="${book.id}">Pinjam Buku</button>
            </div>
        </div>
    `;
    detailModal.style.display = 'block';
    document.getElementById('pinjam-buku')?.addEventListener('click', () => {
        pinjamBuku(book.id);
    });
}

function pinjamBuku(bukuId) {
    if (!currentUser) return;
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    const books = JSON.parse(localStorage.getItem('books'));
    const book = books.find(b => b.id === bukuId);
    if (book.stok <= 0) {
        alert('Stok buku habis!');
        return;
    }
    const existing = transactions.find(t => t.userId === currentUser.id && t.bukuId === bukuId && (t.status === 'dipinjam' || t.status === 'terlambat'));
    if (existing) {
        alert('Anda masih meminjam buku ini!');
        return;
    }
    const today = new Date().toISOString().split('T')[0];
    const tenggat = new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0];
    const maxId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) : 0;
    const newTr = {
        id: maxId + 1,
        userId: currentUser.id,
        bukuId: bukuId,
        tglPinjam: today,
        tenggat: tenggat,
        status: 'dipinjam'
    };
    transactions.push(newTr);
    book.stok -= 1;
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('books', JSON.stringify(books));
    detailModal.style.display = 'none';
    alert('Buku berhasil dipinjam!');
    loadKatalog(document.getElementById('search-buku')?.value.toLowerCase() || '');
    loadPopularBooks();
    loadPeminjamanSaya();
    loadDendaAnggota(); // tetap perbarui denda jika ada
}

function loadPeminjamanSaya() {
    if (!currentUser) return;
    const transactions = JSON.parse(localStorage.getItem('transactions')).filter(t => t.userId === currentUser.id && (t.status === 'dipinjam' || t.status === 'terlambat'));
    const books = JSON.parse(localStorage.getItem('books'));
    const fines = JSON.parse(localStorage.getItem('fines')) || [];
    const container = document.getElementById('list-peminjaman');
    if (!container) return;
    container.innerHTML = '';
    if (transactions.length === 0) {
        container.innerHTML = '<p class="empty-message">📚 Tidak ada buku dipinjam.</p>';
        return;
    }
    const today = new Date();
    transactions.forEach(tr => {
        const book = books.find(b => b.id === tr.bukuId);
        if (!book) return;
        const tenggat = new Date(tr.tenggat);
        const diffTime = tenggat - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        const fine = fines.find(f => f.transactionId === tr.id);
        const denda = fine ? fine.amount : 0;
        
        // Tandai jika jatuh tempo dalam 2 hari
        const dueSoon = diffDays <= 2 && diffDays >= 0;
        
        const item = document.createElement('div');
        item.className = `item-peminjaman ${dueSoon ? 'due-soon' : ''}`;
        item.innerHTML = `
            <img src="${book.cover}" alt="${book.judul}">
            <div class="info">
                <h4>${book.judul}</h4>
                <p>Pinjam: ${tr.tglPinjam} | Tenggat: ${tr.tenggat}</p>
                <p class="countdown">${diffDays >= 0 ? diffDays + ' hari lagi' : '❌ Terlambat ' + Math.abs(diffDays) + ' hari'}</p>
                ${denda > 0 ? `<p class="denda"><i class="fas fa-exclamation-triangle"></i> Denda: Rp ${denda.toLocaleString()}</p>` : ''}
                ${dueSoon ? '<p class="denda"><i class="fas fa-clock"></i> ⚠️ Segera kembalikan!</p>' : ''}
            </div>
            <button class="btn-kembalikan" data-id="${tr.id}">Kembalikan</button>
        `;
        container.appendChild(item);
    });
    document.querySelectorAll('.btn-kembalikan').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const trId = parseInt(e.target.dataset.id);
            kembalikanBuku(trId);
        });
    });
}

function kembalikanBuku(trId) {
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    const tr = transactions.find(t => t.id === trId);
    if (!tr) return;
    tr.status = 'kembali';
    const books = JSON.parse(localStorage.getItem('books'));
    const book = books.find(b => b.id === tr.bukuId);
    if (book) book.stok += 1;
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('books', JSON.stringify(books));
    
    loadPeminjamanSaya();
    loadRiwayat();
    loadKatalog(document.getElementById('search-buku')?.value.toLowerCase() || '');
    loadPopularBooks();
    loadDendaAnggota(); // perbarui denda
}

function loadRiwayat() {
    if (!currentUser) return;
    const transactions = JSON.parse(localStorage.getItem('transactions')).filter(t => t.userId === currentUser.id && t.status === 'kembali');
    const books = JSON.parse(localStorage.getItem('books'));
    const container = document.getElementById('list-riwayat');
    if (!container) return;
    container.innerHTML = '';
    if (transactions.length === 0) {
        container.innerHTML = '<p class="empty-message">📖 Belum ada riwayat peminjaman.</p>';
        return;
    }
    transactions.forEach(tr => {
        const book = books.find(b => b.id === tr.bukuId);
        if (!book) return;
        const item = document.createElement('div');
        item.className = 'item-peminjaman';
        item.innerHTML = `
            <img src="${book.cover}" alt="${book.judul}">
            <div class="info">
                <h4>${book.judul}</h4>
                <p>Pinjam: ${tr.tglPinjam} | Kembali: ✅ Sudah dikembalikan</p>
            </div>
        `;
        container.appendChild(item);
    });
}

// Fungsi untuk menampilkan daftar denda anggota di menu Denda Saya
function loadDendaAnggota() {
    if (!currentUser) return;
    const fines = JSON.parse(localStorage.getItem('fines')) || [];
    const transactions = JSON.parse(localStorage.getItem('transactions'));
    const books = JSON.parse(localStorage.getItem('books'));
    const tbody = document.querySelector('#table-denda-anggota tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const userFines = fines.filter(f => f.userId === currentUser.id);
    if (userFines.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-message">Tidak ada denda.</td></tr>';
        return;
    }
    userFines.forEach(fine => {
        const transaction = transactions.find(t => t.id === fine.transactionId);
        const book = transaction ? books.find(b => b.id === transaction.bukuId) : null;
        const judul = book ? book.judul : 'Unknown';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${fine.id}</td>
            <td>${judul}</td>
            <td>Rp ${fine.amount.toLocaleString()}</td>
            <td><span class="status ${fine.status}">${fine.status === 'pending' ? 'Belum Dibayar' : 'Lunas'}</span></td>
            <td>${fine.createdAt ? new Date(fine.createdAt).toLocaleDateString('id-ID') : '-'}</td>
        `;
        tbody.appendChild(row);
    });
}

// ========== Inisialisasi ==========
updateUIAfterLogin();