// 2. ADIM: Veri Yönetimi
// Ürünlerin tutulduğu ana dizi (Array)
let urunler = [
    { ad: "Kahve", stok: 10, kategori: "İçecek", gorsel_yolu: "https://raw.githubusercontent.com/hexschool/HTML5-CSS3/master/image/product_1.jpg" },
    { ad: "Tost", stok: 2, kategori: "Yiyecek", gorsel_yolu: "https://raw.githubusercontent.com/hexschool/HTML5-CSS3/master/image/product_2.jpg" },
    { ad: "Çay", stok: 15, kategori: "İçecek", gorsel_yolu: "https://raw.githubusercontent.com/hexschool/HTML5-CSS3/master/image/product_3.jpg" },
    { ad: "Limonata", stok: 3, kategori: "İçecek", gorsel_yolu: "https://raw.githubusercontent.com/hexschool/HTML5-CSS3/master/image/product_4.jpg" },
    { ad: "Pasta", stok: 5, kategori: "Tatlı", gorsel_yolu: "https://raw.githubusercontent.com/hexschool/HTML5-CSS3/master/image/product_5.jpg" }
];

// 3. ADIM: Dinamik Listeleme ve Mantık
// Bu fonksiyon, dizi içindeki verileri HTML tablosuna yansıtmak için kullanılır
function tabloyuCiz(liste) {
    const tabloGövde = document.getElementById("tabloGövde");
    tabloGövde.innerHTML = ""; // Mevcut tabloyu temizle ki üzerine ekleme yapmasın

    liste.forEach(urun => {
        const satir = document.createElement("tr");

        // Akıllı Renklendirme Mantığı: Stok 3 ve altıysa kırmızı, üstüyse yeşil sınıfı ekler
        if (urun.stok <= 3) {
            satir.classList.add("stok-dusuk"); // CSS'te kırmızı tanımlanmalı
        } else {
            satir.classList.add("stok-normal"); // CSS'te yeşil tanımlanmalı
        }

        // Satır içeriğini oluşturma (Görseller 50px olarak ayarlandı)
        satir.innerHTML = `
            <td><img src="${urun.gorsel_yolu}" width="50" height="50"></td>
            <td>${urun.ad}</td>
            <td>${urun.kategori}</td>
            <td>${urun.stok}</td>
        `;
        tabloGövde.appendChild(satir);
    });
}

// Anlık Arama Fonksiyonu: Input'a yazılan metne göre diziyi filtreler
function urunFiltrele() {
    const aramaMetni = document.getElementById("aramaInput").value.toLowerCase();
    
    const filtrelenmisListe = urunler.filter(urun => 
        urun.ad.toLowerCase().includes(aramaMetni)
    );

    tabloyuCiz(filtrelenmisListe); // Sadece filtrelenmiş ürünleri göster
}

// 4. ADIM: Yeni Veri Girişi
// Formdan gelen verileri alıp diziye ekleyen fonksiyon
function yeniUrunEkle() {
    const adInput = document.getElementById("yeniAd");
    const stokInput = document.getElementById("yeniStok");
    const kategoriInput = document.getElementById("yeniKategori");

    // Basit bir doğrulama: Ad ve stok boş değilse ekle
    if (adInput.value !== "" && stokInput.value !== "") {
        const yeniUrun = {
            ad: adInput.value,
            stok: parseInt(stokInput.value),
            kategori: kategoriInput.value || "Genel",
            gorsel_yolu: "https://via.placeholder.com/50" // Yeni eklenenlere varsayılan görsel
        };

        urunler.push(yeniUrun); // Veriyi diziye ekle
        tabloyuCiz(urunler);    // Tabloyu güncel diziyle yeniden çiz
        
        // Input alanlarını temizle
        adInput.value = "";
        stokInput.value = "";
        kategoriInput.value = "";
    } else {
        alert("Lütfen ürün adı ve stok miktarını giriniz!");
    }
}

// Sayfa yüklendiğinde listenin ilk halini ekrana basar
tabloyuCiz(urunler);