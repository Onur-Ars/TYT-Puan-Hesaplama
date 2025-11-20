let turkceDogru, turkceYanlis = 0;
let matematikDogru, matematikYanlis = 0;
let sosyalDogru, sosyalYanlis = 0;
let fenDogru, fenYanlis = 0;
let puan = 0;
let okulPuani = 0;

let yeniSatir = "\r\n";
let metin = "TYT Puan Hesaplama Uygulamasına Hoş Geldiniz!" + yeniSatir + "1-Puan Hesapla" + yeniSatir + "2-Çıkış yap";

let secim = prompt(metin);

switch (secim) {
    case "1":
        okulPuani = Number(prompt("Okul puanınızı giriniz"));

        turkceDogru = Number(prompt("Türkçe doğru sayısı"));
        turkceYanlis = Number(prompt("Türkçe yanlış sayısı"));

        matematikDogru = Number(prompt("Matematik doğru sayısı"));
        matematikYanlis = Number(prompt("Matematik yanlış sayısı"));

        sosyalDogru = Number(prompt("Sosyal doğru sayısı"));
        sosyalYanlis = Number(prompt("Sosyal yanlış sayısı"));

        fenDogru = Number(prompt("Fen doğru sayısı"));
        fenYanlis = Number(prompt("Fen yanlış sayısı"));

        dogruSayisi = turkceDogru + matematikDogru + sosyalDogru + fenDogru;
        yanlisSayisi = turkceYanlis + matematikYanlis + sosyalYanlis + fenYanlis;
        kalanDogruSayisi = dogruSayisi - (yanlisSayisi / 4);
        puan = kalanDogruSayisi * 4 + 100 + okulPuani;
        alert("TYT Puanınız:" + " " + puan);
        break;

    case "2":
        alert("Sistemden çıkış yapılmıştır.");
        break;

    default:
        break;
}