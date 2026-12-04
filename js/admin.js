var ADMIN_KULLANICI = "admin";
var ADMIN_SIFRE = "admin123";

function girisKontrol() {
  if (sessionStorage.getItem("arena_admin_giris") === "evet") {
    document.getElementById("girisBolumu").style.display = "none";
    document.getElementById("adminIcerik").style.display = "block";
  } else {
    document.getElementById("girisBolumu").style.display = "block";
    document.getElementById("adminIcerik").style.display = "none";
  }
}

document.getElementById("girisFormu").addEventListener("submit", function (olay) {
  olay.preventDefault();
  var kullanici = document.getElementById("girisKullanici").value.trim();
  var sifre = document.getElementById("girisSifre").value;

  if (kullanici === ADMIN_KULLANICI && sifre === ADMIN_SIFRE) {
    sessionStorage.setItem("arena_admin_giris", "evet");
    girisKontrol();
  } else {
    document.getElementById("girisMesaji").innerHTML = '<div class="uyari-kutusu hata">Kullanıcı adı veya şifre hatalı.</div>';
    document.getElementById("girisSifre").value = "";
  }
});

function cikisYap() {
  sessionStorage.removeItem("arena_admin_giris");
  document.getElementById("girisFormu").reset();
  document.getElementById("girisMesaji").innerHTML = "";
  girisKontrol();
  window.scrollTo(0, 0);
}

girisKontrol();

function ozetiGuncelle() {
  document.getElementById("ozetSaha").textContent = sahalariGetir().length;
  document.getElementById("ozetRandevu").textContent = randevulariGetir().length;
  document.getElementById("ozetDuyuru").textContent = duyurulariGetir().length;
  document.getElementById("ozetMesaj").textContent = mesajlariGetir().length;
}

function mesajGoster(alanId, metin, hataMi) {
  var sinif = hataMi ? "uyari-kutusu hata" : "uyari-kutusu";
  var alan = document.getElementById(alanId);
  alan.innerHTML = '<div class="' + sinif + '">' + metin + '</div>';
  setTimeout(function () { alan.innerHTML = ""; }, 3500);
}

var yuklenenFoto = "";

function gorselOnizle() {
  if (yuklenenFoto !== "") {
    document.getElementById("gorselOnizleme").src = yuklenenFoto;
  } else {
    document.getElementById("gorselOnizleme").src = VARSAYILAN_SAHA_GORSELI;
  }
}

function fotografiIsle(dosya) {
  var bilgi = document.getElementById("fotoBilgi");

  if (!dosya) return;
  if (dosya.type.indexOf("image/") !== 0) {
    bilgi.innerHTML = '<span class="foto-hata">Lütfen sadece fotoğraf (JPG, PNG, WEBP) seçiniz.</span>';
    return;
  }
  if (dosya.size > 5 * 1024 * 1024) {
    bilgi.innerHTML = '<span class="foto-hata">Fotoğraf 5 MB\'tan büyük olamaz.</span>';
    return;
  }

  bilgi.innerHTML = "Fotoğraf hazırlanıyor...";
  var okuyucu = new FileReader();
  okuyucu.onload = function () {
    var resim = new Image();
    resim.onload = function () {

      var enFazlaGenislik = 1280;
      var genislik = resim.width;
      var yukseklik = resim.height;
      if (genislik > enFazlaGenislik) {
        yukseklik = Math.round(yukseklik * enFazlaGenislik / genislik);
        genislik = enFazlaGenislik;
      }

      var tuval = document.createElement("canvas");
      tuval.width = genislik;
      tuval.height = yukseklik;
      tuval.getContext("2d").drawImage(resim, 0, 0, genislik, yukseklik);
      yuklenenFoto = tuval.toDataURL("image/jpeg", 0.8);

      gorselOnizle();
      var boyutKb = Math.round(yuklenenFoto.length * 0.75 / 1024);
      bilgi.innerHTML = '<span class="mdi mdi-check-circle foto-tamam"></span> ' + temizle(dosya.name) + " yüklendi (" + genislik + "×" + yukseklik + ", ~" + boyutKb + " KB)";
      document.getElementById("fotoKaldirButonu").style.display = "inline-block";
    };
    resim.onerror = function () {
      bilgi.innerHTML = '<span class="foto-hata">Bu fotoğraf okunamadı, başka bir dosya deneyiniz.</span>';
    };
    resim.src = okuyucu.result;
  };
  okuyucu.readAsDataURL(dosya);
}

function yuklenenFotoyuKaldir() {
  yuklenenFoto = "";
  document.getElementById("yeniSahaFoto").value = "";
  document.getElementById("fotoBilgi").innerHTML = "JPG, PNG veya WEBP · en fazla 5 MB (yüklemezseniz varsayılan görsel kullanılır)";
  document.getElementById("fotoKaldirButonu").style.display = "none";
  gorselOnizle();
}

document.getElementById("yeniSahaFoto").addEventListener("change", function () {
  fotografiIsle(this.files[0]);
});

var fotoAlani = document.getElementById("fotoYukleAlani");
fotoAlani.addEventListener("dragover", function (olay) {
  olay.preventDefault();
  fotoAlani.classList.add("surukleniyor");
});
fotoAlani.addEventListener("dragleave", function () {
  fotoAlani.classList.remove("surukleniyor");
});
fotoAlani.addEventListener("drop", function (olay) {
  olay.preventDefault();
  fotoAlani.classList.remove("surukleniyor");
  fotografiIsle(olay.dataTransfer.files[0]);
});

function ilSecenekleriniDoldur() {
  var html = '<option value="">Şehir seçiniz</option>';
  for (var i = 0; i < iller.length; i++) {
    html += '<option value="' + iller[i] + '">' + iller[i] + '</option>';
  }
  document.getElementById("yeniSahaIl").innerHTML = html;
}

function sahaTablosunuOlustur() {
  var sahalar = sahalariGetir();
  var html = "";
  for (var i = 0; i < sahalar.length; i++) {
    html += "<tr>";
    html += '<td><img class="tablo-gorsel" src="' + sahalar[i].gorsel + '" alt="' + temizle(sahalar[i].ad) + '"></td>';
    html += '<td><a href="saha-detay.html?saha=' + sahalar[i].id + '" target="_blank">' + temizle(sahalar[i].ad) + "</a></td>";
    html += "<td>" + temizle(konumYaz(sahalar[i])) + "</td>";
    html += "<td>" + sahalar[i].tur + "</td>";
    html += "<td>" + temizle(sahalar[i].olcu) + "</td>";
    html += "<td>" + paraYaz(sahalar[i].ucret) + "</td>";
    html += '<td><button class="kucuk-buton" type="button" onclick="sahaSil(\'' + sahalar[i].id + '\')"><span class="mdi mdi-delete"></span> Sil</button></td>';
    html += "</tr>";
  }
  document.getElementById("sahaTablosu").innerHTML = html;
}

document.getElementById("sahaFormu").addEventListener("submit", function (olay) {
  olay.preventDefault();

  var ucret = Number(document.getElementById("yeniSahaUcret").value.replace(/\D/g, ""));
  if (ucret <= 0) {
    mesajGoster("sahaMesaji", "Lütfen geçerli bir saatlik ücret giriniz.", true);
    return;
  }

  var il = document.getElementById("yeniSahaIl").value;
  if (il === "") {
    mesajGoster("sahaMesaji", "Lütfen sahanın bulunduğu şehri seçiniz.", true);
    return;
  }

  var gorselYolu = yuklenenFoto;
  if (gorselYolu === "") {
    gorselYolu = VARSAYILAN_SAHA_GORSELI;
  }

  var yeniSaha = {
    id: "saha" + Date.now(),
    ad: document.getElementById("yeniSahaAd").value.trim(),
    tur: document.getElementById("yeniSahaTur").value,
    olcu: document.getElementById("yeniSahaOlcu").value.trim(),
    il: il,
    ilce: document.getElementById("yeniSahaIlce").value.trim(),
    ucret: ucret,
    gorsel: gorselYolu,
    aciklama: document.getElementById("yeniSahaAciklama").value.trim()
  };

  var sahalar = sahalariGetir();
  sahalar.push(yeniSaha);
  try {
    veriKaydet(SAHA_ANAHTARI, sahalar);
  } catch (hata) {

    mesajGoster("sahaMesaji", "Tarayıcı hafızası doldu, saha kaydedilemedi. Daha küçük bir fotoğraf deneyin veya eski sahaları silin.", true);
    return;
  }

  this.reset();
  $("#yeniSahaIl").val("").trigger("change");
  yuklenenFotoyuKaldir();
  sahaTablosunuOlustur();
  menuSahalariniDoldur();
  ozetiGuncelle();
  mesajGoster("sahaMesaji", "<strong>" + temizle(yeniSaha.ad) + "</strong> eklendi. Ana sayfada, menüde ve randevu sisteminde artık görünüyor.", false);
});

function sahaSil(sahaId) {
  var sahalar = sahalariGetir();
  if (sahalar.length <= 1) {
    alert("En az bir saha kalmalıdır.");
    return;
  }
  if (!confirm("Bu sahayı ve sahaya ait tüm randevuları silmek istediğinize emin misiniz?")) return;

  var yeniListe = [];
  for (var i = 0; i < sahalar.length; i++) {
    if (sahalar[i].id !== sahaId) yeniListe.push(sahalar[i]);
  }
  veriKaydet(SAHA_ANAHTARI, yeniListe);

  var randevular = randevulariGetir();
  var kalanRandevular = [];
  for (var j = 0; j < randevular.length; j++) {
    if (randevular[j].sahaId !== sahaId) kalanRandevular.push(randevular[j]);
  }
  veriKaydet(RANDEVU_ANAHTARI, kalanRandevular);

  sahaTablosunuOlustur();
  randevuTablosunuOlustur();
  menuSahalariniDoldur();
  ozetiGuncelle();
}

function randevuTablosunuOlustur() {
  var randevular = randevulariGetir();

  randevular.sort(function (a, b) {
    var birinci = a.tarih + a.saat;
    var ikinci = b.tarih + b.saat;
    if (birinci < ikinci) return -1;
    if (birinci > ikinci) return 1;
    return 0;
  });

  var html = "";
  for (var i = 0; i < randevular.length; i++) {
    var r = randevular[i];
    html += "<tr>";
    html += "<td>" + temizle(r.sahaAdi) + "</td>";
    html += "<td>" + tarihYaz(r.tarih) + "</td>";
    html += "<td>" + r.saat + "</td>";
    html += "<td>" + temizle(r.adSoyad) + "</td>";
    html += "<td>" + temizle(r.telefon) + "</td>";
    html += "<td>" + temizle(r.takim) + "</td>";

    if (r.odemeNo) {
      html += '<td><span class="odendi-rozet">Ödendi</span><br>' + paraYaz(r.tutar) + '<br><small>**** ' + r.kartSon4 + ' · ' + r.odemeNo + '</small></td>';
    } else {
      html += '<td><small>Tesiste ödenecek</small></td>';
    }
    html += '<td><button class="kucuk-buton" type="button" onclick="randevuIptal(\'' + r.id + '\')"><span class="mdi mdi-close-circle"></span> İptal Et</button></td>';
    html += "</tr>";
  }
  if (html === "") html = '<tr><td colspan="8">Henüz randevu yok.</td></tr>';
  document.getElementById("randevuTablosu").innerHTML = html;
}

function randevuIptal(randevuId) {
  if (!confirm("Bu randevuyu iptal etmek istediğinize emin misiniz? Saat tekrar boşa çıkacak.")) return;

  var randevular = randevulariGetir();
  var yeniListe = [];
  for (var i = 0; i < randevular.length; i++) {
    if (randevular[i].id !== randevuId) yeniListe.push(randevular[i]);
  }
  veriKaydet(RANDEVU_ANAHTARI, yeniListe);
  randevuTablosunuOlustur();
  ozetiGuncelle();
}

function dosyaTuruBul(dosyaAdi) {
  var uzanti = dosyaAdi.split(".").pop().toLowerCase();
  if (uzanti === "pdf") return "PDF";
  if (uzanti === "doc" || uzanti === "docx") return "Word";
  if (uzanti === "jpg" || uzanti === "jpeg" || uzanti === "png" || uzanti === "gif" || uzanti === "webp") return "Resim";
  return null;
}

function duyuruTablosunuOlustur() {
  var duyurular = duyurulariGetir();
  var html = "";
  for (var i = 0; i < duyurular.length; i++) {
    var d = duyurular[i];
    html += "<tr>";
    html += "<td>" + tarihYaz(d.tarih) + "</td>";
    html += "<td>" + temizle(d.baslik) + "</td>";
    html += "<td>" + d.kategori + "</td>";
    html += "<td>" + (d.dosyalar.length ? dosyaRozetleri(d.dosyalar) : "-") + "</td>";
    html += '<td><button class="kucuk-buton" type="button" onclick="duyuruSil(\'' + d.id + '\')"><span class="mdi mdi-delete"></span> Sil</button></td>';
    html += "</tr>";
  }
  document.getElementById("duyuruTablosu").innerHTML = html;
}

document.getElementById("duyuruFormu").addEventListener("submit", function (olay) {
  olay.preventDefault();

  var secilenDosyalar = document.getElementById("duyuruDosyalar").files;
  var dosyaListesi = [];
  for (var i = 0; i < secilenDosyalar.length; i++) {
    var tur = dosyaTuruBul(secilenDosyalar[i].name);
    if (tur === null) {
      mesajGoster("duyuruMesaji", secilenDosyalar[i].name + " dosyasının türü desteklenmiyor. Sadece PDF, Word ve resim ekleyebilirsiniz.", true);
      return;
    }
    dosyaListesi.push({ ad: secilenDosyalar[i].name, tur: tur });
  }

  var yeniDuyuru = {
    id: "d" + Date.now(),
    baslik: document.getElementById("duyuruBaslik").value.trim(),
    kategori: document.getElementById("duyuruKategori").value,
    tarih: document.getElementById("duyuruTarih").value,
    icerik: document.getElementById("duyuruIcerik").value.trim(),
    dosyalar: dosyaListesi
  };

  var duyurular = duyurulariGetir();
  duyurular.push(yeniDuyuru);
  veriKaydet(DUYURU_ANAHTARI, duyurular);

  this.reset();
  document.getElementById("duyuruTarih").value = bugununTarihi();
  duyuruTablosunuOlustur();
  ozetiGuncelle();
  mesajGoster("duyuruMesaji", "Duyuru yayınlandı. Ana sayfada ve duyurular sayfasında görünüyor.", false);
});

function duyuruSil(duyuruId) {
  if (!confirm("Bu duyuruyu silmek istediğinize emin misiniz?")) return;
  var duyurular = duyurulariGetir();
  var yeniListe = [];
  for (var i = 0; i < duyurular.length; i++) {
    if (duyurular[i].id !== duyuruId) yeniListe.push(duyurular[i]);
  }
  veriKaydet(DUYURU_ANAHTARI, yeniListe);
  duyuruTablosunuOlustur();
  ozetiGuncelle();
}

function kurumsalFormunuDoldur() {
  var kurumsal = kurumsalGetir();
  document.getElementById("kurumsalHakkimizda").value = kurumsal.hakkimizda;
  document.getElementById("kurumsalMisyon").value = kurumsal.misyon;
  document.getElementById("kurumsalVizyon").value = kurumsal.vizyon;
}

document.getElementById("kurumsalFormu").addEventListener("submit", function (olay) {
  olay.preventDefault();
  var kurumsal = {
    hakkimizda: document.getElementById("kurumsalHakkimizda").value.trim(),
    misyon: document.getElementById("kurumsalMisyon").value.trim(),
    vizyon: document.getElementById("kurumsalVizyon").value.trim()
  };
  veriKaydet(KURUMSAL_ANAHTARI, kurumsal);
  mesajGoster("kurumsalMesaji", "Kurumsal metinler güncellendi.", false);
});

function mesajTablosunuOlustur() {
  var mesajlar = mesajlariGetir();
  var html = "";

  for (var i = mesajlar.length - 1; i >= 0; i--) {
    var m = mesajlar[i];
    html += "<tr>";
    html += "<td>" + m.takipNo + "</td>";
    html += "<td>" + tarihYaz(m.tarih) + "</td>";
    html += "<td>" + temizle(m.ad) + "<br><small>" + temizle(m.eposta) + "</small></td>";
    html += "<td>" + temizle(m.tur) + "</td>";
    html += "<td>" + temizle(m.baslik) + "</td>";
    html += "<td>" + temizle(m.icerik) + "</td>";
    html += "</tr>";
  }
  if (html === "") html = '<tr><td colspan="6">Henüz mesaj yok. İletişim sayfasındaki formdan gönderilen mesajlar burada listelenir.</td></tr>';
  document.getElementById("mesajTablosu").innerHTML = html;
}

document.getElementById("duyuruTarih").value = bugununTarihi();
ilSecenekleriniDoldur();
sahaTablosunuOlustur();
randevuTablosunuOlustur();
duyuruTablosunuOlustur();
kurumsalFormunuDoldur();
mesajTablosunuOlustur();
ozetiGuncelle();
