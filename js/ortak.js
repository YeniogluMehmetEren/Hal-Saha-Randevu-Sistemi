function temizle(metin) {
  var kutu = document.createElement("div");
  kutu.textContent = metin;
  return kutu.innerHTML;
}

function menuSahalariniDoldur() {
  var liste = document.getElementById("menuSahalarListesi");
  if (!liste) return;

  var sahalar = sahalariGetir();
  var html = "";
  for (var i = 0; i < sahalar.length; i++) {
    html += '<li class="rd-dropdown-item"><a class="rd-dropdown-link" href="saha-detay.html?saha=' + sahalar[i].id + '">' + temizle(sahalar[i].ad) + '</a></li>';
  }
  liste.innerHTML = html;
}

function aktifMenuyuIsaretle() {
  var sayfaAdi = window.location.pathname.split("/").pop();
  if (sayfaAdi === "") sayfaAdi = "index.html";

  var menuElemanlari = document.querySelectorAll(".rd-navbar-nav > .rd-nav-item");
  for (var i = 0; i < menuElemanlari.length; i++) {
    var link = menuElemanlari[i].querySelector("a");
    var hedef = link.getAttribute("data-sayfa");
    if (hedef && hedef.indexOf(sayfaAdi) !== -1) {
      menuElemanlari[i].classList.add("active");
    }
  }
}

function duyuruModalaYaz(duyuruId) {
  var duyurular = duyurulariGetir();
  var secilen = null;
  for (var i = 0; i < duyurular.length; i++) {
    if (duyurular[i].id === duyuruId) secilen = duyurular[i];
  }
  if (secilen === null) return;

  document.getElementById("duyuruModalBaslik").textContent = secilen.baslik;
  document.getElementById("duyuruModalTarih").textContent = tarihYaz(secilen.tarih);
  document.getElementById("duyuruModalKategori").textContent = secilen.kategori;
  document.getElementById("duyuruModalIcerik").textContent = secilen.icerik;

  var dosyaAlani = document.getElementById("duyuruModalDosyalar");
  if (secilen.dosyalar.length === 0) {
    dosyaAlani.innerHTML = '<p class="text-muted-ozel">Bu duyuruya ekli dosya yok.</p>';
  } else {
    var html = "<h6>Ekli Dosyalar</h6><ul class=\"dosya-listesi\">";
    for (var j = 0; j < secilen.dosyalar.length; j++) {
      html += '<li>' + dosyaIkonu(secilen.dosyalar[j].tur) + ' ' + temizle(secilen.dosyalar[j].ad) + ' <span class="dosya-turu">' + secilen.dosyalar[j].tur + '</span></li>';
    }
    html += "</ul>";
    dosyaAlani.innerHTML = html;
  }
}

function dosyaIkonu(tur) {
  if (tur === "PDF") return '<span class="mdi mdi-file-pdf dosya-ikon pdf"></span>';
  if (tur === "Word") return '<span class="mdi mdi-file-word dosya-ikon word"></span>';
  return '<span class="mdi mdi-file-image dosya-ikon resim"></span>';
}

function dosyaRozetleri(dosyalar) {
  var html = "";
  for (var i = 0; i < dosyalar.length; i++) {
    html += '<span class="dosya-rozet">' + dosyaIkonu(dosyalar[i].tur) + ' ' + dosyalar[i].tur + '</span>';
  }
  return html;
}

function duyuruKartiOlustur(duyuru, sira) {
  var rozetRengi = "badge-secondary";
  if (duyuru.kategori === "Kampanya") rozetRengi = "badge-red";
  if (duyuru.kategori === "Turnuva") rozetRengi = "badge-primary";

  var ozet = duyuru.icerik;
  if (ozet.length > 140) ozet = ozet.substring(0, 140) + "...";

  var html = '<div class="col-md-12">';
  html += '<article class="post-future post-future-horizontal duyuru-tiklanir duyuru-gorselsiz" tabindex="0" role="button" data-toggle="modal" data-target="#duyuruModal" onclick="duyuruModalaYaz(\'' + duyuru.id + '\')">';
  html += '<div class="post-future-main">';
  html += '<h4 class="post-future-title"><a>' + temizle(duyuru.baslik) + '</a></h4>';
  html += '<div class="post-future-meta"><div class="badge ' + rozetRengi + '">' + duyuru.kategori + '</div>';
  html += '<div class="post-future-time"><span class="icon mdi mdi-clock"></span> <time datetime="' + duyuru.tarih + '">' + tarihYaz(duyuru.tarih) + '</time></div></div>';
  html += '<hr/><div class="post-future-text"><p>' + temizle(ozet) + '</p>';
  html += '<div>' + dosyaRozetleri(duyuru.dosyalar) + '</div></div>';
  html += '</div></article></div>';
  return html;
}

document.addEventListener("keydown", function (olay) {
  if (olay.key === "Enter" && olay.target.classList && olay.target.classList.contains("duyuru-tiklanir")) {
    olay.target.click();
  }
});

menuSahalariniDoldur();
aktifMenuyuIsaretle();
