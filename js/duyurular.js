function duyurulariListele(kategori, tiklananButon) {
  var duyurular = duyurulariGetir();
  var html = "";
  var sira = 0;

  for (var i = 0; i < duyurular.length; i++) {
    if (kategori === "Tümü" || duyurular[i].kategori === kategori) {
      html += duyuruKartiOlustur(duyurular[i], sira);
      sira++;
    }
  }
  if (html === "") {
    html = '<div class="col-12"><p>Bu kategoride duyuru bulunmuyor.</p></div>';
  }
  document.getElementById("tumDuyurular").innerHTML = html;

  if (tiklananButon) {
    var butonlar = document.querySelectorAll("#filtreButonlari button");
    for (var j = 0; j < butonlar.length; j++) {
      butonlar[j].className = "button button-xs button-gray-outline";
    }
    tiklananButon.className = "button button-xs button-primary";
  }
}

function kategoriSayilariniYaz() {
  var duyurular = duyurulariGetir();
  var sayilar = { "Kampanya": 0, "Turnuva": 0, "Duyuru": 0 };
  for (var i = 0; i < duyurular.length; i++) {
    sayilar[duyurular[i].kategori]++;
  }
  document.getElementById("kategoriSayilari").innerHTML =
    "<li>Kampanyalar (" + sayilar["Kampanya"] + ")</li>" +
    "<li>Turnuvalar (" + sayilar["Turnuva"] + ")</li>" +
    "<li>Duyurular (" + sayilar["Duyuru"] + ")</li>";
}

duyurulariListele("Tümü", null);
kategoriSayilariniYaz();
