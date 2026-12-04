var adresParametreleri = new URLSearchParams(window.location.search);
var sahaId = adresParametreleri.get("saha");
var secilenSaha = sahaBul(sahaId);

if (secilenSaha === null) {
  secilenSaha = sahalariGetir()[0];
}

var secilenSaat = null;

function sahaBilgileriniYaz() {
  document.title = secilenSaha.ad + " | Saha Bizim - Halı Saha Rezervasyon Platformu";
  document.getElementById("sahaBaslik").textContent = secilenSaha.ad;
  document.getElementById("sahaBreadcrumb").textContent = secilenSaha.ad;
  document.getElementById("sahaBaslikAlani").style.backgroundImage = "url('" + secilenSaha.gorsel + "')";

  var gorsel = document.getElementById("sahaGorsel");
  gorsel.src = secilenSaha.gorsel;
  gorsel.alt = secilenSaha.ad + " genel görünümü";

  document.getElementById("sahaAciklama").textContent = secilenSaha.aciklama;
  document.getElementById("ozKonum").textContent = konumYaz(secilenSaha);
  document.getElementById("sahaKonumBaslik").textContent = konumYaz(secilenSaha);
  document.getElementById("ozTur").textContent = secilenSaha.tur + " Saha";
  document.getElementById("ozOlcu").textContent = secilenSaha.olcu;
  document.getElementById("ozUcret").textContent = paraYaz(secilenSaha.ucret);
  document.getElementById("fiyatKutusu").textContent = paraYaz(secilenSaha.ucret);
}

function digerSahalariYaz() {
  var sahalar = sahalariGetir();
  var html = "";
  for (var i = 0; i < sahalar.length; i++) {
    if (sahalar[i].id === secilenSaha.id) continue;

    html += '<article class="post-classic">';
    html += '<div class="post-classic-aside"><a class="post-classic-figure" href="saha-detay.html?saha=' + sahalar[i].id + '"><img src="' + sahalar[i].gorsel + '" alt="' + temizle(sahalar[i].ad) + '" width="94" height="94" style="width:94px;height:94px;object-fit:cover;"/></a></div>';
    html += '<div class="post-classic-main">';
    html += '<p class="post-classic-title"><a href="saha-detay.html?saha=' + sahalar[i].id + '">' + temizle(sahalar[i].ad) + '</a></p>';
    html += '<div class="post-classic-time"><span class="mdi mdi-map-marker"></span> ' + temizle(konumYaz(sahalar[i])) + '</div>';
    html += '<div class="post-classic-time saha-fiyat">' + paraYaz(sahalar[i].ucret) + ' / saat</div>';
    html += '</div></article>';
  }
  document.getElementById("digerSahalar").innerHTML = html;
}

function saatDoluMu(tarih, saat) {
  var randevular = randevulariGetir();
  for (var i = 0; i < randevular.length; i++) {
    if (randevular[i].sahaId === secilenSaha.id && randevular[i].tarih === tarih && randevular[i].saat === saat) {
      return true;
    }
  }
  return false;
}

function saatGectiMi(tarih, saat) {
  if (tarih !== bugununTarihi()) return false;
  var baslangicSaati = Number(saat.substring(0, 2));
  return baslangicSaati <= new Date().getHours();
}

function saatKutulariniOlustur() {
  var tarih = document.getElementById("randevuTarihi").value;
  var html = "";

  for (var i = 0; i < saatDilimleri.length; i++) {
    var saat = saatDilimleri[i];

    if (saatDoluMu(tarih, saat)) {

      html += '<div class="saat-kutusu dolu" aria-disabled="true"><strong>' + saat + '</strong><small>Dolu</small></div>';
    } else if (saatGectiMi(tarih, saat)) {

      html += '<div class="saat-kutusu gecmis" aria-disabled="true"><strong>' + saat + '</strong><small>Geçti</small></div>';
    } else {

      var seciliMi = (saat === secilenSaat) ? " secili" : "";
      html += '<div class="saat-kutusu bos' + seciliMi + '" role="button" tabindex="0" onclick="saatSec(\'' + saat + '\')" onkeydown="if(event.key===\'Enter\')saatSec(\'' + saat + '\')"><strong>' + saat + '</strong><small>Boş</small></div>';
    }
  }
  document.getElementById("saatKutulari").innerHTML = html;
}

function saatSec(saat) {
  secilenSaat = saat;
  var tarih = document.getElementById("randevuTarihi").value;

  document.getElementById("randevuFormKutusu").classList.remove("pasif");
  document.getElementById("secilenBilgi").textContent = "Seçiminiz: " + secilenSaha.ad + " — " + tarihYaz(tarih) + " — " + saat + " (" + paraYaz(secilenSaha.ucret) + ")";
  document.getElementById("randevuMesaji").innerHTML = "";

  saatKutulariniOlustur();
  document.getElementById("adSoyad").focus();
}

function tarihDegisti() {

  if (tarihKutusu.value === "" || tarihKutusu.value < bugununTarihi()) {
    tarihKutusu.value = bugununTarihi();
  }
  secilenSaat = null;
  document.getElementById("randevuFormKutusu").classList.add("pasif");
  document.getElementById("secilenBilgi").textContent = "Lütfen yukarıdan boş (yeşil) bir saat seçiniz.";
  saatKutulariniOlustur();
}

var bekleyenRandevu = null;

function ucretHesapla(saat) {
  var baslangicSaati = Number(saat.substring(0, 2));
  if (baslangicSaati >= 22) {
    return Math.round(secilenSaha.ucret * 0.8);
  }
  return secilenSaha.ucret;
}

function randevuFormuGonderildi(olay) {
  olay.preventDefault();

  var tarih = document.getElementById("randevuTarihi").value;
  var adSoyad = document.getElementById("adSoyad").value.trim();
  var telefon = document.getElementById("telefon").value.trim();
  var takimAdi = document.getElementById("takimAdi").value.trim();
  var mesajAlani = document.getElementById("randevuMesaji");

  if (secilenSaat === null) {
    mesajAlani.innerHTML = '<div class="uyari-kutusu hata">Lütfen önce bir saat seçiniz.</div>';
    return;
  }
  var sadeceRakamlar = telefon.replace(/\D/g, "");
  if (sadeceRakamlar.length < 10) {
    mesajAlani.innerHTML = '<div class="uyari-kutusu hata">Lütfen geçerli bir telefon numarası giriniz.</div>';
    return;
  }
  if (saatDoluMu(tarih, secilenSaat)) {
    mesajAlani.innerHTML = '<div class="uyari-kutusu hata">Üzgünüz, bu saat az önce doldu. Lütfen başka bir saat seçiniz.</div>';
    tarihDegisti();
    return;
  }

  bekleyenRandevu = {
    id: "r" + Date.now(),
    sahaId: secilenSaha.id,
    sahaAdi: secilenSaha.ad,
    tarih: tarih,
    saat: secilenSaat,
    adSoyad: adSoyad,
    telefon: telefon,
    takim: takimAdi,
    tutar: ucretHesapla(secilenSaat)
  };

  odemeEkraniniAc();
}

function odemeEkraniniAc() {
  var indirimNotu = "";
  if (bekleyenRandevu.tutar < secilenSaha.ucret) {
    indirimNotu = '<p class="odeme-indirim">Gece tarifesi %20 indirim uygulandı (normal fiyat: ' + paraYaz(secilenSaha.ucret) + ')</p>';
  }

  document.getElementById("odemeOzeti").innerHTML =
    '<p><strong>' + temizle(bekleyenRandevu.sahaAdi) + '</strong></p>' +
    '<p>' + tarihYaz(bekleyenRandevu.tarih) + ' · ' + bekleyenRandevu.saat + ' · Takım: ' + temizle(bekleyenRandevu.takim) + '</p>' +
    indirimNotu +
    '<p class="odeme-tutar">Ödenecek Tutar: <span>' + paraYaz(bekleyenRandevu.tutar) + '</span></p>';

  document.getElementById("odemeFormu").reset();
  document.getElementById("odemeHata").innerHTML = "";
  odemeButonunuSifirla();

  $("#odemeModal").modal("show");
}

function odemeButonunuSifirla() {
  var buton = document.getElementById("odemeButonu");
  buton.disabled = false;
  buton.innerHTML = '<span class="mdi mdi-lock"></span> ' + paraYaz(bekleyenRandevu.tutar) + ' Öde ve Randevuyu Onayla';
}

document.getElementById("kartNumara").addEventListener("input", function () {
  var rakamlar = this.value.replace(/\D/g, "").substring(0, 16);
  var gruplar = rakamlar.match(/.{1,4}/g);
  this.value = gruplar ? gruplar.join(" ") : "";
});

document.getElementById("kartTarih").addEventListener("input", function () {
  var rakamlar = this.value.replace(/\D/g, "").substring(0, 4);
  if (rakamlar.length > 2) {
    this.value = rakamlar.substring(0, 2) + "/" + rakamlar.substring(2);
  } else {
    this.value = rakamlar;
  }
});

document.getElementById("kartCvv").addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, "");
});

function kartBilgileriniKontrolEt(isim, numara, sonKullanma, cvv) {
  if (isim.length < 3) return "Lütfen kart üzerindeki ismi yazınız.";
  if (numara.length !== 16) return "Kart numarası 16 haneli olmalıdır.";

  if (!/^\d{2}\/\d{2}$/.test(sonKullanma)) return "Son kullanma tarihini AA/YY biçiminde yazınız.";
  var ay = Number(sonKullanma.substring(0, 2));
  var yil = 2000 + Number(sonKullanma.substring(3, 5));
  if (ay < 1 || ay > 12) return "Son kullanma ayı 01 ile 12 arasında olmalıdır.";
  var simdi = new Date();
  var buYil = simdi.getFullYear();
  var buAy = simdi.getMonth() + 1;
  if (yil < buYil || (yil === buYil && ay < buAy)) return "Kartınızın son kullanma tarihi geçmiş.";

  if (cvv.length !== 3) return "CVV 3 haneli olmalıdır.";
  return "";
}

function odemeyiOnayla(olay) {
  olay.preventDefault();

  var isim = document.getElementById("kartIsim").value.trim();
  var numara = document.getElementById("kartNumara").value.replace(/\s/g, "");
  var sonKullanma = document.getElementById("kartTarih").value.trim();
  var cvv = document.getElementById("kartCvv").value;
  var hataAlani = document.getElementById("odemeHata");

  var hata = kartBilgileriniKontrolEt(isim, numara, sonKullanma, cvv);
  if (hata !== "") {
    hataAlani.innerHTML = '<div class="uyari-kutusu hata">' + hata + '</div>';
    return;
  }
  hataAlani.innerHTML = "";

  var buton = document.getElementById("odemeButonu");
  buton.disabled = true;
  buton.innerHTML = "Ödeme işleniyor...";

  setTimeout(function () {

    if (saatDoluMu(bekleyenRandevu.tarih, bekleyenRandevu.saat)) {
      $("#odemeModal").modal("hide");
      document.getElementById("randevuMesaji").innerHTML = '<div class="uyari-kutusu hata">Üzgünüz, bu saat az önce doldu. Ödeme alınmadı, lütfen başka bir saat seçiniz.</div>';
      tarihDegisti();
      return;
    }

    bekleyenRandevu.odemeNo = "ODM-" + Math.floor(100000 + Math.random() * 900000);
    bekleyenRandevu.kartSon4 = numara.substring(12);

    var randevular = randevulariGetir();
    randevular.push(bekleyenRandevu);
    veriKaydet(RANDEVU_ANAHTARI, randevular);

    $("#odemeModal").modal("hide");
    document.getElementById("randevuMesaji").innerHTML =
      '<div class="uyari-kutusu"><strong>Ödeme onaylandı, randevunuz oluşturuldu!</strong><br>' +
      temizle(bekleyenRandevu.sahaAdi) + ' — ' + tarihYaz(bekleyenRandevu.tarih) + ' — ' + bekleyenRandevu.saat + '<br>' +
      'Takım: ' + temizle(bekleyenRandevu.takim) + ' · Tutar: ' + paraYaz(bekleyenRandevu.tutar) +
      ' · Kart: **** ' + bekleyenRandevu.kartSon4 + ' · Ödeme No: ' + bekleyenRandevu.odemeNo + '<br>' +
      '<small>(Demo ödeme: kartınızdan gerçek bir ücret çekilmemiştir.) Lütfen maç saatinden 15 dakika önce tesiste olunuz.</small></div>';

    document.getElementById("randevuFormu").reset();
    document.getElementById("odemeFormu").reset();
    bekleyenRandevu = null;
    tarihDegisti();
  }, 1500);
}

sahaBilgileriniYaz();
digerSahalariYaz();

var tarihKutusu = document.getElementById("randevuTarihi");
tarihKutusu.value = bugununTarihi();
tarihKutusu.min = bugununTarihi();
tarihKutusu.max = gunEkle(30);
tarihKutusu.addEventListener("change", tarihDegisti);

document.getElementById("randevuFormu").addEventListener("submit", randevuFormuGonderildi);
document.getElementById("odemeFormu").addEventListener("submit", odemeyiOnayla);

saatKutulariniOlustur();
