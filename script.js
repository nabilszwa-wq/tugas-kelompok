
// MENU NAVIGASI
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });
});

// DATA KECAMATAN
const districts = {
    serpong: {
        name: "Kecamatan Serpong",
        description: "Serpong merupakan salah satu kecamatan di Kota Tangerang Selatan yang berkembang sebagai kawasan perkotaan, perdagangan, pendidikan, dan permukiman.",
        character: "Memiliki kawasan perkotaan modern serta berbagai fasilitas umum dan pusat aktivitas masyarakat.",
        places: "BSD City, Taman Kota 1 BSD, dan kawasan perdagangan Serpong."
    },

    serpongutara: {
        name: "Kecamatan Serpong Utara",
        description: "Serpong Utara merupakan kecamatan yang memiliki kawasan permukiman, perdagangan, dan berbagai fasilitas perkotaan.",
        character: "Memiliki perpaduan kawasan hunian, pusat bisnis, dan fasilitas pendidikan.",
        places: "Alam Sutera, kawasan Pakulonan, dan kawasan Jelupang."
    },

    ciputat: {
        name: "Kecamatan Ciputat",
        description: "Ciputat dikenal sebagai salah satu kawasan yang ramai dengan aktivitas perdagangan, pendidikan, dan kegiatan masyarakat.",
        character: "Memiliki lingkungan perkotaan yang padat dengan banyak pasar, pertokoan, dan fasilitas pendidikan.",
        places: "Pasar Ciputat dan kawasan Jalan Dewi Sartika."
    },

    ciputattimur: {
        name: "Kecamatan Ciputat Timur",
        description: "Ciputat Timur merupakan kawasan perkotaan yang memiliki berbagai fasilitas pendidikan, perdagangan, dan permukiman.",
        character: "Dikenal dengan aktivitas pendidikan serta lokasinya yang berbatasan dengan wilayah Jakarta Selatan.",
        places: "Kawasan Cirendeu, Rempoa, dan Pondok Ranji."
    },

    pamulang: {
        name: "Kecamatan Pamulang",
        description: "Pamulang merupakan salah satu kecamatan di Tangerang Selatan yang memiliki kawasan permukiman dan pusat aktivitas masyarakat yang cukup ramai.",
        character: "Memiliki lingkungan permukiman yang luas, fasilitas pendidikan, pasar tradisional, dan pusat perdagangan.",
        places: "Universitas Pamulang, Pamulang Square, dan Pasar Modern Pamulang."
    },

    pondokaren: {
        name: "Kecamatan Pondok Aren",
        description: "Pondok Aren merupakan kecamatan yang berkembang dengan berbagai kawasan perumahan, pusat perdagangan, dan fasilitas umum.",
        character: "Memiliki kawasan hunian modern serta akses menuju Jakarta dan kawasan perkotaan lainnya.",
        places: "Bintaro Jaya, Bintaro Xchange, dan kawasan Graha Raya."
    },

    setu: {
        name: "Kecamatan Setu",
        description: "Setu merupakan salah satu kecamatan di Tangerang Selatan yang memiliki kawasan permukiman dan lingkungan yang relatif lebih hijau di beberapa wilayahnya.",
        character: "Memiliki perpaduan kawasan permukiman, ruang terbuka, serta aktivitas pendidikan dan pemerintahan.",
        places: "Kawasan Puspiptek, Taman Tekno, dan kawasan Muncul."
    }
};

// FUNGSI MEMBUKA POPUP
function showDistrict(id) {
    const data = districts[id];

    document.getElementById("districtName").innerText = data.name;
    document.getElementById("districtDescription").innerText = data.description;
    document.getElementById("districtCharacter").innerText = data.character;
    document.getElementById("districtPlaces").innerText = data.places;

    document.getElementById("districtModal").classList.add("show");
}

// FUNGSI MENUTUP POPUP
function closeDistrict() {
    document.getElementById("districtModal").classList.remove("show");
}

// TUTUP POPUP JIKA KLIK DI LUAR KOTAK
document.getElementById("districtModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeDistrict();
    }
});

// TUTUP POPUP DENGAN TOMBOL ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeDistrict();
    }
});


// DATA WISATA
const tourismData = {
    taman1: {
        name: "Taman Kota 1 BSD",
        description: "Taman Kota 1 BSD merupakan ruang terbuka hijau yang dapat dimanfaatkan masyarakat untuk bersantai, berolahraga, dan menikmati suasana alam.",
        location: "Kawasan BSD, Kecamatan Serpong, Tangerang Selatan.",
        attraction: "Pepohonan rindang, jalur jogging, area olahraga, dan suasana taman yang asri."
    },

    taman2: {
        name: "Taman Kota 2 BSD",
        description: "Taman Kota 2 BSD merupakan salah satu ruang terbuka hijau yang menjadi tempat rekreasi masyarakat.",
        location: "Kawasan BSD, Tangerang Selatan.",
        attraction: "Area hijau, pepohonan, dan tempat untuk berjalan santai."
    },

    situ: {
        name: "Situ Gintung",
        description: "Situ Gintung merupakan kawasan danau yang dikenal sebagai salah satu tempat rekreasi di Tangerang Selatan.",
        location: "Cireundeu, Kecamatan Ciputat Timur.",
        attraction: "Pemandangan danau, suasana alam, dan aktivitas rekreasi."
    },

    ocean: {
        name: "Ocean Park BSD",
        description: "Ocean Park BSD merupakan tempat rekreasi air yang menawarkan berbagai wahana untuk pengunjung.",
        location: "Kawasan BSD, Kecamatan Serpong.",
        attraction: "Kolam renang, permainan air, dan wahana rekreasi keluarga."
    },

    breeze: {
        name: "The Breeze BSD",
        description: "The Breeze BSD merupakan pusat gaya hidup dengan konsep ruang terbuka yang menggabungkan kuliner, hiburan, dan area bersantai.",
        location: "BSD Green Office Park, Serpong.",
        attraction: "Restoran, kafe, area outdoor, dan pemandangan danau."
    },

    scientia: {
        name: "Scientia Square Park",
        description: "Scientia Square Park merupakan taman rekreasi yang menawarkan berbagai aktivitas luar ruangan dan edukasi.",
        location: "Kawasan Gading Serpong, Kabupaten Tangerang.",
        attraction: "Area bermain, aktivitas alam, hewan, dan rekreasi keluarga."
    },

    kandank: {
        name: "Kandank Jurank Doank",
        description: "Kandank Jurank Doank dikenal sebagai tempat kegiatan edukasi dan kreativitas yang menggabungkan aktivitas belajar dengan alam.",
        location: "Kawasan Ciputat, Tangerang Selatan.",
        attraction: "Kegiatan edukasi, kreativitas, dan aktivitas luar ruangan."
    },

    pulau: {
        name: "Taman Wisata Pulau Situ Gintung",
        description: "Kawasan rekreasi di sekitar Situ Gintung yang dikenal sebagai salah satu pilihan wisata dan aktivitas bersama keluarga.",
        location: "Kawasan Situ Gintung, Ciputat Timur.",
        attraction: "Suasana danau dan aktivitas rekreasi."
    }
};

// MEMBUKA INFORMASI WISATA
function showTourism(id) {
    const data = tourismData[id];

    document.getElementById("tourismName").innerText = data.name;
    document.getElementById("tourismDescription").innerText = data.description;
    document.getElementById("tourismLocation").innerText = data.location;
    document.getElementById("tourismAttraction").innerText = data.attraction;

    document.getElementById("tourismModal").classList.add("show");
}

// MENUTUP INFORMASI WISATA
function closeTourism() {
    document.getElementById("tourismModal").classList.remove("show");
}

// KLIK DI LUAR POPUP
document.getElementById("tourismModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeTourism();
    }
});


// DATA KULINER
const foodData = {
    laksa: {
        name: "Laksa Tangerang",
        description: "Laksa Tangerang merupakan hidangan mi berkuah dengan cita rasa rempah dan santan yang khas.",
        origin: "Tangerang, Banten.",
        unique: "Kuahnya memiliki perpaduan rempah yang gurih dan biasanya disajikan dengan mi serta berbagai pelengkap."
    },

    sayurbesan: {
        name: "Sayur Besan",
        description: "Sayur Besan merupakan hidangan tradisional masyarakat Betawi yang memiliki nilai budaya dalam acara pernikahan.",
        origin: "Budaya Betawi, termasuk kawasan Tangerang dan sekitarnya.",
        unique: "Menggunakan bahan seperti terubuk dan kuah santan dengan cita rasa gurih."
    },

    satebandeng: {
        name: "Sate Bandeng",
        description: "Sate Bandeng merupakan makanan khas Banten yang terbuat dari ikan bandeng yang diolah dengan bumbu.",
        origin: "Serang, Banten.",
        unique: "Ikan bandeng diolah dengan bumbu rempah dan dimasak hingga menghasilkan cita rasa gurih."
    },

    pecak: {
        name: "Pecak Ikan",
        description: "Pecak ikan merupakan hidangan ikan yang disajikan dengan sambal bercita rasa pedas dan segar.",
        origin: "Kuliner tradisional Betawi dan sekitarnya.",
        unique: "Memiliki perpaduan rasa pedas, asam, dan gurih dari bumbu pecak."
    },

    kerak: {
        name: "Kerak Telor",
        description: "Kerak telor merupakan makanan tradisional Betawi yang dibuat menggunakan telur dan beras ketan.",
        origin: "Betawi, Jakarta dan kawasan sekitarnya.",
        unique: "Dimasak hingga bagian bawahnya renyah dan disajikan dengan serundeng serta bawang goreng."
    },

    geprek: {
        name: "Ayam Geprek",
        description: "Ayam geprek merupakan hidangan ayam goreng tepung yang disajikan dengan sambal.",
        origin: "Kuliner populer Indonesia.",
        unique: "Ayam digeprek bersama sambal sehingga menghasilkan perpaduan rasa gurih dan pedas."
    },

    soto: {
        name: "Soto Betawi",
        description: "Soto Betawi merupakan hidangan berkuah dengan bahan utama daging sapi dan kuah santan atau susu.",
        origin: "Betawi, Jakarta dan kawasan sekitarnya.",
        unique: "Memiliki kuah gurih dengan campuran rempah dan biasanya disajikan dengan emping."
    },

    nasiuduk: {
        name: "Nasi Uduk",
        description: "Nasi uduk merupakan hidangan nasi yang dimasak menggunakan santan dan berbagai rempah.",
        origin: "Kuliner tradisional Betawi dan populer di berbagai daerah.",
        unique: "Memiliki aroma harum dan biasanya disajikan dengan ayam goreng, telur, tempe, serta sambal."
    }
};

// MEMBUKA POPUP KULINER
function showFood(id) {
    const data = foodData[id];

    document.getElementById("foodName").innerText = data.name;
    document.getElementById("foodDescription").innerText = data.description;
    document.getElementById("foodOrigin").innerText = data.origin;
    document.getElementById("foodUnique").innerText = data.unique;

    document.getElementById("foodModal").classList.add("show");
}

// MENUTUP POPUP KULINER
function closeFood() {
    document.getElementById("foodModal").classList.remove("show");
}

// KLIK DI LUAR POPUP
document.getElementById("foodModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeFood();
    }
});
