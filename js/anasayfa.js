var sahalar = sahalariGetir();

function sliderOlustur() {
  var html = "";
  for (var i = 0; i < sahalar.length; i++) {
    var saha = sahalar[i];
    var detayLinki = "saha-detay.html?saha=" + saha.id;

    html += '<div class="swiper-slide text-center" data-slide-bg="' + saha.gorsel + '">';
    html += '  <div class="container"><div class="row justify-content-center"><div class="col-xl-8">';
    html += '    <div class="swiper-slide-caption">';
    html += '      <h1 data-caption-animate="fadeInUp" data-caption-delay="100"><a href="' + detayLinki + '">' + temizle(saha.ad) + '</a></h1>';
    html += '      <h4 class="slider-bilgi" data-caption-animate="fadeInUp" data-caption-delay="200"><span class="mdi mdi-map-marker"></span> ' + temizle(konumYaz(saha)) + ' · ' + saha.tur + ' Saha · ' + temizle(saha.olcu) + ' · Saatlik ' + paraYaz(saha.ucret) + '</h4>';
    html += '      <a class="button button-primary" data-caption-animate="fadeInUp" data-caption-delay="300" href="' + detayLinki + '">Detay &amp; Randevu Al</a>';
    html += '    </div>';
    html += '  </div></div></div>';
    html += '</div>';
  }
  document.getElementById("sahaSlider").innerHTML = html;
}

function sehirFiltresiniDoldur() {
  var sehirler = [];
  for (var i = 0; i < sahalar.length; i++) {
    if (sahalar[i].il && sehirler.indexOf(sahalar[i].il) === -1) {
      sehirler.push(sahalar[i].il);
    }
  }
  sehirler.sort(function (a, b) { return a.localeCompare(b, "tr"); });

  var html = '<option value="">Tüm şehirler (' + sahalar.length + ' saha)</option>';
  for (var j = 0; j < sehirler.length; j++) {
    html += '<option value="' + sehirler[j] + '">' + sehirler[j] + '</option>';
  }
  document.getElementById("sehirFiltre").innerHTML = html;
}

function sahaKartlariOlustur() {
  var secilenSehir = document.getElementById("sehirFiltre").value;
  var html = "";
  var gosterilen = 0;
  for (var i = 0; i < sahalar.length; i++) {
    var saha = sahalar[i];
    if (secilenSehir !== "" && saha.il !== secilenSehir) continue;
    gosterilen++;
    var detayLinki = "saha-detay.html?saha=" + saha.id;
    var rozet = saha.tur === "Kapalı" ? "badge-secondary" : "badge-acik";

    html += '<div class="col-md-6">';
    html += '<article class="post-future"><a class="post-future-figure" href="' + detayLinki + '"><img src="' + saha.gorsel + '" alt="' + temizle(saha.ad) + ' görünümü" width="368" height="287"/></a>';
    html += '<div class="post-future-main">';
    html += '<h4 class="post-future-title"><a href="' + detayLinki + '">' + temizle(saha.ad) + '</a></h4>';
    html += '<div class="post-future-meta"><div class="badge ' + rozet + '">' + saha.tur + '</div>';
    html += '<div class="post-future-time"><span class="icon mdi mdi-map-marker"></span> ' + temizle(konumYaz(saha)) + '</div>';
    html += '<div class="post-future-time"><span class="icon mdi mdi-ruler"></span> ' + temizle(saha.olcu) + '</div></div>';
    html += '<hr/><div class="post-future-text"><p>' + temizle(saha.aciklama.substring(0, 110)) + '...</p></div>';
    html += '<div class="post-future-footer group-flex group-flex-xs">';
    html += '<a class="button button-primary" href="' + detayLinki + '">Randevu Al</a>';
    html += '<span class="saha-fiyat">' + paraYaz(saha.ucret) + ' / saat</span>';
    html += '</div></div></article></div>';
  }
  if (gosterilen === 0) {
    html = '<div class="col-12"><div class="uyari-kutusu">Bu şehirde henüz kayıtlı halı saha bulunmuyor.</div></div>';
  }
  document.getElementById("sahaKartlari").innerHTML = html;

  if (secilenSehir === "") {
    document.getElementById("sehirFiltreSonuc").textContent = "";
  } else {
    document.getElementById("sehirFiltreSonuc").textContent = secilenSehir + " için " + gosterilen + " saha bulundu";
  }
}

function anasayfaDuyurulariOlustur() {
  var duyurular = duyurulariGetir();
  var html = "";
  for (var i = 0; i < duyurular.length && i < 5; i++) {
    html += duyuruKartiOlustur(duyurular[i], i);
  }
  document.getElementById("anasayfaDuyurular").innerHTML = html;
}

function dolulukOlustur() {
  var randevular = randevulariGetir();
  var bugun = bugununTarihi();
  var html = "";

  for (var i = 0; i < sahalar.length; i++) {

    var doluSaat = 0;
    for (var j = 0; j < randevular.length; j++) {
      if (randevular[j].sahaId === sahalar[i].id && randevular[j].tarih === bugun) {
        doluSaat++;
      }
    }
    var yuzde = Math.round((doluSaat / saatDilimleri.length) * 100);
    var renk = yuzde >= 50 ? " progress-bar-modern-red" : "";

    html += '<article class="progress-linear progress-bar-modern' + renk + '">';
    html += '<div class="progress-header"><p>' + temizle(sahalar[i].ad) + '</p></div>';
    html += '<div class="progress-bar-linear-wrap"><div class="progress-bar-linear"></div></div><span class="progress-value">' + yuzde + '</span>';
    html += '</article>';
  }
  document.getElementById("bugunDoluluk").innerHTML = html;
}

sliderOlustur();
sehirFiltresiniDoldur();
sahaKartlariOlustur();
anasayfaDuyurulariOlustur();
dolulukOlustur();
