import React from "react";
import Image from "next/image";

export default function KolaciciPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/assets/ExploreSarajevoBG.png"
            alt="Politika kolačića"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Kolačići
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Kako i zašto koristimo kolačiće na Explore Sarajevo
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-10">
        {/* Šta su kolačići */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            1. Šta su kolačići?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kolačići su male tekstualne datoteke koje se pohranjuju na vaš
            uređaj (računar, telefon, tablet) kada posjetite web stranicu. Oni
            omogućavaju da stranica prepozna vaš uređaj, zapamti određene
            postavke i poboljša vaše korisničko iskustvo.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Na platformi <span className="font-semibold">Explore Sarajevo</span>{" "}
            koristimo kolačiće prvenstveno kako bismo osigurali pravilno
            funkcionisanje stranice i razumjeli kako korisnici koriste naš
            sadržaj.
          </p>
        </div>

        {/* Ko koristi kolačiće i koje vrste */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            2. Ko postavlja kolačiće?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kolačići na Explore Sarajevo mogu biti:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>
              <span className="font-semibold">Kolačići prve strane</span> – koje
              postavlja direktno naša platforma
            </li>
            <li>
              <span className="font-semibold">Kolačići trećih strana</span> –
              koje mogu postaviti naši provajderi usluga (npr. za ugrađene
              mape, analitiku i sl.), gdje je primjenjivo
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Pokušavamo da količinu i vrstu kolačića svedemo na minimum potreban
            za rad platforme i razumijevanje osnovne analitike posjeta.
          </p>
        </div>

        {/* Vrste kolačića */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            3. Koje vrste kolačića koristimo
          </h2>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            3.1. Neophodni kolačići
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ovi kolačići su neophodni za osnovno funkcionisanje web stranice i ne
            mogu se isključiti u našim sistemima. Obično se postavljaju samo kao
            odgovor na vaše radnje, npr. podešavanje preferenci ili navigacija
            kroz stranice.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            3.2. Funkcionalni kolačići
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Funkcionalni kolačići omogućavaju da zapamtimo određene odabire i
            postavke (npr. jezik interfejsa, preferencije prikaza) kako bismo
            poboljšali vaše iskustvo korištenja platforme.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            3.3. Analitički kolačići
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Analitički kolačići pomažu nam da razumijemo kako se platforma
            koristi – koje stranice se najviše posjećuju, koliko dugo korisnici
            ostaju na njima, i slično. Ove informacije koristimo u agregiranom
            obliku kako bismo poboljšali sadržaj, strukturu i funkcionalnost
            Explore Sarajevo.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            3.4. Marketinški i sponzorisani sadržaji
          </h3>
          <p className="text-gray-700 leading-relaxed">
            U slučaju prikaza sponzorisanog ili partnerskog sadržaja, mogu se
            koristiti dodatni kolačići ili oznake trećih strana (npr. za mjerenje
            učinka kampanja). Kada takvi kolačići budu korišteni, nastojat ćemo
            da vas o tome jasno informišemo i, gdje je potrebno, zatražimo
            dodatnu saglasnost.
          </p>
        </div>

        {/* Upravljanje kolačićima */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            4. Kako možete upravljati kolačićima
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Većina web pretraživača omogućava da sami podesite kako se kolačići
            koriste. Možete:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>blokirati kolačiće</li>
            <li>izbrisati postojeće kolačiće</li>
            <li>podesiti da vas pretraživač obavijesti prije pohrane kolačića</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            Imajte na umu da isključivanje određenih kolačića može uticati na
            funkcionisanje platforme i kvalitet korisničkog iskustva.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Za detaljna uputstva provjerite postavke vašeg pretraživača
            (Chrome, Firefox, Edge, Safari itd.).
          </p>
        </div>

        {/* Povezanost sa politikom privatnosti */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            5. Odnos sa Politikom privatnosti
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Informacije koje prikupljamo putem kolačića ponekad mogu predstavljati
            lične podatke (npr. IP adresa, identifikatori uređaja). U tom slučaju
            primjenjuju se i pravila iz naše{" "}
            <a
              href="/privacy"
              className="text-black underline hover:no-underline font-semibold"
            >
              Politike privatnosti
            </a>
            .
          </p>
          <p className="text-gray-700 leading-relaxed">
            Korištenjem platforme Explore Sarajevo prihvatate upotrebu
            kolačića u mjeri opisanoj u ovoj Politici kolačića i u Politici
            privatnosti.
          </p>
        </div>

        {/* Izmjene i kontakt */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            6. Izmjene politike kolačića i kontakt
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Politiku kolačića možemo povremeno ažurirati kako bismo je uskladili
            sa promjenama tehnologije, propisa ili funkcionalnosti platforme.
            Najnovija verzija je uvijek dostupna na ovoj stranici.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Ako imate pitanja u vezi sa kolačićima ili ovim pravilima, možete 
            nas kontaktirati putem stranice{" "}
            <a
              href="/contact"
              className="text-black underline hover:no-underline font-semibold"
            >
              Kontakt
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
