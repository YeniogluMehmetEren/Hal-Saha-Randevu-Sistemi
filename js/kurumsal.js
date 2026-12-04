var kurumsal = kurumsalGetir();

var hakkimizdaAlani = document.getElementById("hakkimizdaMetin");
if (hakkimizdaAlani) {
  var paragraflar = kurumsal.hakkimizda.split("\n");
  var html = "";
  for (var i = 0; i < paragraflar.length; i++) {
    if (paragraflar[i].trim() !== "") {
      html += "<p>" + temizle(paragraflar[i]) + "</p>";
    }
  }
  hakkimizdaAlani.innerHTML = html;
}

var misyonAlani = document.getElementById("misyonMetin");
if (misyonAlani) {
  misyonAlani.textContent = kurumsal.misyon;
}
var vizyonAlani = document.getElementById("vizyonMetin");
if (vizyonAlani) {
  vizyonAlani.textContent = kurumsal.vizyon;
}
