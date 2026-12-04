var temsilciEposta = "musteri@sahabizim.com.tr";

document.getElementById("iletisimFormu").addEventListener("submit", function (olay) {
  olay.preventDefault();

  var ad = document.getElementById("gonderenAd").value.trim();
  var eposta = document.getElementById("gonderenEposta").value.trim();
  var telefon = document.getElementById("gonderenTelefon").value.trim();
  var tur = document.getElementById("mesajTuru").value;
  var baslik = document.getElementById("mesajBaslik").value.trim();
  var icerik = document.getElementById("mesajIcerik").value.trim();
  var mesajAlani = document.getElementById("iletisimMesaji");
  var buton = document.getElementById("gonderButonu");

  if (icerik.length < 10) {
    mesajAlani.innerHTML = '<div class="uyari-kutusu hata">Lütfen mesajınızı en az 10 karakter olacak şekilde yazınız.</div>';
    return;
  }

  buton.disabled = true;
  buton.innerHTML = "Gönderiliyor...";
  mesajAlani.innerHTML = "";

  setTimeout(function () {

    var takipNo = "SB-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);

    var mesajlar = mesajlariGetir();
    mesajlar.push({
      takipNo: takipNo,
      ad: ad,
      eposta: eposta,
      telefon: telefon,
      tur: tur,
      baslik: baslik,
      icerik: icerik,
      tarih: bugununTarihi()
    });
    veriKaydet(MESAJ_ANAHTARI, mesajlar);

    mesajAlani.innerHTML =
      '<div class="uyari-kutusu">' +
      '<strong><span class="mdi mdi-checkbox-marked-circle"></span> Mesajınız başarıyla gönderildi!</strong><br>' +
      'Kime: Müşteri İlişkileri Temsilcisi &lt;' + temsilciEposta + '&gt;<br>' +
      'Konu: [' + temizle(tur) + '] ' + temizle(baslik) + '<br>' +
      'Takip No: <strong>' + takipNo + '</strong><br>' +
      'Sayın ' + temizle(ad) + ', mesajınızın bir kopyası ' + temizle(eposta) + ' adresine gönderildi. En geç 24 saat içinde size dönüş yapılacaktır.' +
      '</div>';

    document.getElementById("iletisimFormu").reset();
    buton.disabled = false;
    buton.innerHTML = '<span class="mdi mdi-send"></span> Gönder';
  }, 1200);
});
