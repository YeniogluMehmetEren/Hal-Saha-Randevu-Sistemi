var sahalar = sahalariGetir();
var randevular = randevulariGetir();

document.getElementById("sahaSayisiSayac").setAttribute("data-hedef", sahalar.length);
document.getElementById("onlineRandevuSayac").setAttribute("data-hedef", randevular.length);

function sayaclariBaslat() {
  var sayaclar = document.querySelectorAll(".sayac");
  for (var i = 0; i < sayaclar.length; i++) {
    sayacCalistir(sayaclar[i]);
  }
}

function sayacCalistir(eleman) {
  var hedef = Number(eleman.getAttribute("data-hedef"));
  var adimSayisi = 60;
  var artis = hedef / adimSayisi;
  var anlikDeger = 0;

  var zamanlayici = setInterval(function () {
    anlikDeger = anlikDeger + artis;
    if (anlikDeger >= hedef) {
      anlikDeger = hedef;
      clearInterval(zamanlayici);
    }
    eleman.textContent = Math.round(anlikDeger).toLocaleString("tr-TR");
  }, 25);
}

sayaclariBaslat();

if (typeof Chart !== "undefined") {

  Chart.defaults.font.family = "Kanit, sans-serif";
  Chart.defaults.color = "#35363c";
  var yesil = "#35ad79";
  var sari = "#fcef57";
  var koyu = "#35363c";

  new Chart(document.getElementById("aylikMacGrafigi"), {
    type: "bar",
    data: {
      labels: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
      datasets: [{
        label: "Oynanan Maç",
        data: [610, 640, 700, 760, 820, 690, 580, 560, 740, 810, 790],
        backgroundColor: yesil,
        borderRadius: 4
      }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });

  var sahaAdlari = [];
  var sahaRandevuSayilari = [];
  var ornekYillik = [3400, 3100, 2140];
  for (var i = 0; i < sahalar.length; i++) {
    var sayi = ornekYillik[i] || 0;
    for (var j = 0; j < randevular.length; j++) {
      if (randevular[j].sahaId === sahalar[i].id) sayi++;
    }
    sahaAdlari.push(sahalar[i].ad);
    sahaRandevuSayilari.push(sayi);
  }

  new Chart(document.getElementById("sahaPastaGrafigi"), {
    type: "doughnut",
    data: {
      labels: sahaAdlari,
      datasets: [{
        data: sahaRandevuSayilari,
        backgroundColor: [yesil, sari, koyu, "#9b9b9b", "#2b8f63", "#e53935"]
      }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } }
    }
  });

  new Chart(document.getElementById("takimCizgiGrafigi"), {
    type: "line",
    data: {
      labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
      datasets: [{
        label: "Kayıtlı Takım",
        data: [310, 280, 450, 620, 790, 940, 1120, 1250],
        borderColor: yesil,
        backgroundColor: "rgba(53, 173, 121, 0.15)",
        fill: true,
        tension: 0.3,
        pointBackgroundColor: koyu
      }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}
