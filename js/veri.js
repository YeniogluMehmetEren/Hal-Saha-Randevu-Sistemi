var SAHA_ANAHTARI = "arena_sahalar";
var DUYURU_ANAHTARI = "arena_duyurular";
var RANDEVU_ANAHTARI = "arena_randevular";
var KURUMSAL_ANAHTARI = "arena_kurumsal";
var MESAJ_ANAHTARI = "arena_mesajlar";

var saatDilimleri = [
  "16:00-17:00", "17:00-18:00", "18:00-19:00", "19:00-20:00",
  "20:00-21:00", "21:00-22:00", "22:00-23:00", "23:00-00:00"
];

var iller = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
  "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan",
  "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
  "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kilis", "Kırıkkale", "Kırklareli",
  "Kırşehir", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
  "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Şanlıurfa", "Siirt", "Sinop",
  "Sivas", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
];

var VARSAYILAN_SAHA_GORSELI = "images/halisaha-varsayilan.jpg";

var varsayilanSahalar = [
  {
    id: "saha1",
    ad: "Açık VIP Saha",
    tur: "Açık",
    olcu: "50 x 30 m",
    il: "İstanbul",
    ilce: "Kadıköy",
    ucret: 4500,
    gorsel: "images/halisaha-1.jpg",
    aciklama: "Açık VIP sahamız konforlu maç keyfi sunar. LED aydınlatma, maç kayıt kamerası, özel soyunma odası ve skor tabelası bulunur."
  },
  {
    id: "saha2",
    ad: "Kapalı Saha",
    tur: "Kapalı",
    olcu: "60 x 35 m",
    il: "Ankara",
    ilce: "Çankaya",
    ucret: 3200,
    gorsel: "images/halisaha-2.jpg",
    aciklama: "Büyük sahalardan biri olan bu kapalı saha, ışıkları ve geniş kale alanlarıyla turnuva maçlarına da ev sahipliği yapar."
  },
  {
    id: "saha3",
    ad: "Kapalı Saha",
    tur: "Kapalı",
    olcu: "40 x 25 m",
    il: "İzmir",
    ilce: "Bornova",
    ucret: 2000,
    gorsel: "images/halisaha-3.jpg",
    aciklama: "Gruplar, antrenmanlar ve futbol okulu çalışmaları için uygundur. Uygun fiyatıyla öne çıkar."
  }
];

var varsayilanDuyurular = [
  {
    id: "d1",
    baslik: "Gece Tarifesi İndirimi Başladı",
    kategori: "Kampanya",
    tarih: "2026-11-20",
    icerik: "22:00 - 00:00 arasındaki tüm saatlerde tüm sahalarımızda %20 indirim uygulanmaktadır. İndirim online randevularda otomatik olarak geçerlidir.",
    dosyalar: [{ ad: "gece-tarifesi.pdf", tur: "PDF" }]
  },
  {
    id: "d2",
    baslik: "Kış Halı Saha Turnuvası Kayıtları Açıldı",
    kategori: "Turnuva",
    tarih: "2026-11-15",
    icerik: "16 takımın katılacağı Saha Bizim Kış Turnuvası 10 Aralık'ta başlıyor. Takım kayıtları için ilgili sahaya başvurabilir veya iletişim formunu kullanabilirsiniz. Şampiyon takıma kupa ve madalya verilecektir.",
    dosyalar: [{ ad: "turnuva-kurallari.docx", tur: "Word" }, { ad: "turnuva-afis.jpg", tur: "Resim" }]
  },
  {
    id: "d3",
    baslik: "Ankara Kapalı Sahada Zemin Yenileme Çalışması",
    kategori: "Duyuru",
    tarih: "2026-11-08",
    icerik: "Ankara Çankaya'daki Kapalı Sahamızın çimleri yenilenmiştir. Yeni FIFA standartlarındaki zeminimizde maç keyfini yaşamaya davetlisiniz.",
    dosyalar: []
  },
  {
    id: "d4",
    baslik: "Öğrencilere Hafta İçi %15 İndirim",
    kategori: "Kampanya",
    tarih: "2026-10-28",
    icerik: "Öğrenci belgesini gösteren takımlar hafta içi 16:00 - 19:00 arasındaki saatlerde %15 indirimden yararlanabilir.",
    dosyalar: [{ ad: "ogrenci-indirimi.pdf", tur: "PDF" }]
  },
  {
    id: "d5",
    baslik: "Çocuk Futbol Okulu Kayıtları",
    kategori: "Duyuru",
    tarih: "2026-10-15",
    icerik: "7-14 yaş arası çocuklar için UEFA lisanslı antrenörlerimizle futbol okulumuz hafta sonları İzmir Bornova'daki Kapalı Sahamızda devam ediyor.",
    dosyalar: [{ ad: "futbol-okulu.jpg", tur: "Resim" }]
  },
  {
    id: "d6",
    baslik: "Kafeterya Yeni Menüsüyle Hizmetinizde",
    kategori: "Duyuru",
    tarih: "2026-09-30",
    icerik: "Seyir terasındaki kafeteryamız tost, sıcak içecek ve sporcu içecekleriyle yeni menüsünü sizlere sunuyor.",
    dosyalar: []
  }
];

var varsayilanKurumsal = {
  hakkimizda: "Saha Bizim, Türkiye'nin dört bir yanındaki halı sahaları tek bir çatı altında buluşturan online halı saha rezervasyon platformudur. 2015 yılında futbolseverlerin kaliteli ve güvenli sahalara kolayca ulaşabilmesi amacıyla kuruldu. Halı saha işletmeleri sahalarını sistemimize ücretsiz olarak kaydedebilir; futbolseverler ise bulundukları şehirdeki sahaları inceleyip boş saatleri görerek telefon etmeden, birkaç tıklamayla randevu alabilir.",
  misyon: "Türkiye'nin her yerindeki futbolseverleri temiz, güvenli ve uygun fiyatlı halı sahalarla buluşturmak; saha işletmelerine dijital bir randevu altyapısı sunarak zaman kaybını ortadan kaldırmak ve amatör futbolun gelişmesine katkı sağlamak.",
  vizyon: "81 ilde amatör futbolun dijital buluşma noktası olmak; Türkiye'deki tüm halı sahaların tek bir platformdan görüntülenip kiralanabildiği, en çok tercih edilen rezervasyon sistemi olmak."
};

function bugununTarihi() {
  var simdi = new Date();
  var yil = simdi.getFullYear();
  var ay = String(simdi.getMonth() + 1).padStart(2, "0");
  var gun = String(simdi.getDate()).padStart(2, "0");
  return yil + "-" + ay + "-" + gun;
}

function gunEkle(gunSayisi) {
  var tarih = new Date();
  tarih.setDate(tarih.getDate() + gunSayisi);
  var ay = String(tarih.getMonth() + 1).padStart(2, "0");
  var gun = String(tarih.getDate()).padStart(2, "0");
  return tarih.getFullYear() + "-" + ay + "-" + gun;
}

function tarihYaz(tarihMetni) {
  var aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var parcalar = tarihMetni.split("-");
  return Number(parcalar[2]) + " " + aylar[Number(parcalar[1]) - 1] + " " + parcalar[0];
}

function paraYaz(sayi) {
  return Number(sayi).toLocaleString("tr-TR") + " ₺";
}

function veriGetir(anahtar, varsayilanDeger) {
  var kayitliVeri = localStorage.getItem(anahtar);
  if (kayitliVeri === null) {
    localStorage.setItem(anahtar, JSON.stringify(varsayilanDeger));
    return varsayilanDeger;
  }
  return JSON.parse(kayitliVeri);
}

function veriKaydet(anahtar, deger) {
  localStorage.setItem(anahtar, JSON.stringify(deger));
}

function ornekKayitlariGuncelle(kayitliListe, varsayilanListe) {
  for (var i = 0; i < kayitliListe.length; i++) {
    for (var j = 0; j < varsayilanListe.length; j++) {
      if (kayitliListe[i].id === varsayilanListe[j].id) {
        kayitliListe[i] = varsayilanListe[j];
      }
    }
  }
  return kayitliListe;
}

function sahalariGetir() {
  var sahalar = veriGetir(SAHA_ANAHTARI, varsayilanSahalar);

  for (var i = 0; i < sahalar.length; i++) {
    if (sahalar[i].gorsel === "images/slider-1-slide-1-1920x671.jpg") {
      sahalar[i].gorsel = VARSAYILAN_SAHA_GORSELI;
    }
  }
  return ornekKayitlariGuncelle(sahalar, varsayilanSahalar);
}

function konumYaz(saha) {
  if (!saha.il) return "Konum belirtilmedi";
  if (saha.ilce) return saha.ilce + " / " + saha.il;
  return saha.il;
}

function kurumsalGetir() {
  return veriGetir(KURUMSAL_ANAHTARI, varsayilanKurumsal);
}

function mesajlariGetir() {
  return veriGetir(MESAJ_ANAHTARI, []);
}

function duyurulariGetir() {
  var duyurular = veriGetir(DUYURU_ANAHTARI, varsayilanDuyurular);
  duyurular = ornekKayitlariGuncelle(duyurular, varsayilanDuyurular);
  duyurular.sort(function (a, b) {
    if (a.tarih < b.tarih) return 1;
    if (a.tarih > b.tarih) return -1;
    return 0;
  });
  return duyurular;
}

function randevulariGetir() {
  var ornekRandevular = [
    { id: "r1", sahaId: "saha1", sahaAdi: "Açık VIP Saha", tarih: gunEkle(0), saat: "20:00-21:00", adSoyad: "Mehmet Kaya", telefon: "0532 111 22 33", takim: "Yıldızspor" },
    { id: "r2", sahaId: "saha1", sahaAdi: "Açık VIP Saha", tarih: gunEkle(0), saat: "21:00-22:00", adSoyad: "Ali Demir", telefon: "0535 222 33 44", takim: "Gençlerbirliği FC" },
    { id: "r3", sahaId: "saha2", sahaAdi: "Kapalı Saha", tarih: gunEkle(0), saat: "19:00-20:00", adSoyad: "Burak Şahin", telefon: "0542 333 44 55", takim: "Kartal Gücü" },
    { id: "r4", sahaId: "saha3", sahaAdi: "Kapalı Saha", tarih: gunEkle(1), saat: "18:00-19:00", adSoyad: "Emre Çelik", telefon: "0505 444 55 66", takim: "Mahalle Gücü" }
  ];
  var randevular = veriGetir(RANDEVU_ANAHTARI, ornekRandevular);

  var sahalar = sahalariGetir();
  for (var i = 0; i < randevular.length; i++) {
    for (var j = 0; j < sahalar.length; j++) {
      if (randevular[i].sahaId === sahalar[j].id) {
        randevular[i].sahaAdi = sahalar[j].ad;
      }
    }
  }
  return randevular;
}

function sahaBul(sahaId) {
  var sahalar = sahalariGetir();
  for (var i = 0; i < sahalar.length; i++) {
    if (sahalar[i].id === sahaId) {
      return sahalar[i];
    }
  }
  return null;
}
