const sela = [
    "Белоиње", "Бурдимо", "Бучум", "Варош", "Влахово", "Галибабинац",
    "Гојмановац", "Грбавче", "Гулијан", "Гушевац", "Давидовац", "Драјинац",
    "Ђуринац", "Жељево", "Извор", "Копајкошара", "Лабуково", "Лалинац",
    "Лозан", "Луково", "Манојлица", "Мерџелат", "Мечји До", "Нишевац",
    "Околиште", "Округлица", "Палилула", "Периш", "Пирковац", "Плужина",
    "Попшица", "Преконога", "Радмировац", "Рибаре", "Сврљиг", "Сливје",
    "Тијовац", "Црнољевица", "Шљивовик"
];

const mahalePoSelu = {
    "Гулијан": {
        sveMahale: ["Горњи крај", "Мала", "Цветковци", "Центар села", "Куси дел"],
        tacnaMahala: "Куси дел"
    },
    "Лозан": {
        sveMahale: ["Редак", "Центар"],
        tacnaMahala: "Редак"
    }
};

function prikaziEkran(idEkrana) {
    const sviIds = [
        "ekran-dobrodoslica",
        "ekran-sela",
        "ekran-greska",
        "ekran-slivje",
        "ekran-izvor",
        "ekran-bucum",
        "ekran-mahale",
        "ekran-kraj"
    ];

    sviIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = (id === idEkrana) ? "block" : "none";
        }
    });
}

function ucitajSela() {
    const listaSelaDiv = document.getElementById("lista-sela");
    if (!listaSelaDiv) return;

    listaSelaDiv.innerHTML = "";

    sela.forEach(selo => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-izbor";
        btn.textContent = selo;
        btn.addEventListener("click", () => proveriSelo(selo));
        listaSelaDiv.appendChild(btn);
    });
}

function proveriSelo(selo) {
    if (selo === "Сливје") {
        const slikaSlivje = document.getElementById("slivje-slika");
        if (slikaSlivje) {
            slikaSlivje.src = "peca12.jpg";
        }
        prikaziEkran("ekran-slivje");
    } else if (selo === "Извор") {
        const slikaIzvor = document.getElementById("izvor-slika");
        if (slikaIzvor) {
            slikaIzvor.src = "izvorac.jpg";
        }
        prikaziEkran("ekran-izvor");
    } else if (selo === "Бучум") {
        const slikaBucum = document.getElementById("bucum-slika");
        if (slikaBucum) {
            slikaBucum.src = "acke.jpg";
        }
        prikaziEkran("ekran-bucum");
    } else if (selo === "Гулијан" || selo === "Лозан") {
        prikaziMahale(selo);
    } else {
        const porukaGreske = document.getElementById("poruka-greske");
        if (porukaGreske) {
            porukaGreske.textContent =
                `Изабрао си ${selo}, али то није прави избор за наставак живота!`;
        }
        prikaziEkran("ekran-greska");
    }
}

function prikaziMahale(selo) {
    const listaMahalaDiv = document.getElementById("lista-mahala");
    if (!listaMahalaDiv) return;

    listaMahalaDiv.innerHTML = "";
    const podaci = mahalePoSelu[selo];

    podaci.sveMahale.forEach(mahala => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-izbor";
        btn.textContent = mahala;
        btn.addEventListener("click", () => proveriMahalu(selo, mahala));
        listaMahalaDiv.appendChild(btn);
    });

    prikaziEkran("ekran-mahale");
}

function proveriMahalu(selo, izabranaMahala) {
    const tacna = mahalePoSelu[selo].tacnaMahala;
    const naslov = document.getElementById("kraj-naslov");
    const slika = document.getElementById("kraj-slika");
    const poruka = document.getElementById("kraj-poruka");

    if (izabranaMahala === tacna) {
        naslov.textContent = "САЛЕ ЈЕ ПРЕСРЕЋАН! 🥳❤️";
        naslov.className = "success-title";
        slika.src = "presrecan.jpg";
        poruka.textContent = `Пун погодак! ${selo} (${izabranaMahala}) је право место за живот!`;
    } else {
        naslov.textContent = "Може то и боље...";
        naslov.className = "warn-title";
        slika.src = "nelose.jpg";
        poruka.textContent = "Лепо изабра ал си мого боље саћу ти покажем ја там мало.";
    }

    prikaziEkran("ekran-kraj");
}

function poveziDugmice() {
    const heroBtn = document.querySelector(".btn-primary-hero");
    if (heroBtn) {
        heroBtn.onclick = function () {
            prikaziEkran("ekran-sela");
        };
    }

    document.querySelectorAll(".btn-nazad").forEach(btn => {
        const tekst = btn.textContent.trim();
        btn.onclick = function () {
            if (tekst.includes("почетну")) {
                prikaziEkran("ekran-dobrodoslica");
            } else if (tekst.includes("другу махалу")) {
                prikaziEkran("ekran-mahale");
            } else {
                prikaziEkran("ekran-sela");
            }
        };
    });
}

prikaziEkran("ekran-dobrodoslica");
ucitajSela();
poveziDugmice();

document.addEventListener("DOMContentLoaded", () => {
    prikaziEkran("ekran-dobrodoslica");
    ucitajSela();
    poveziDugmice();
});