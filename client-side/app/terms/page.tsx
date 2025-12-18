import React from "react";
import Image from "next/image";

export default function UsloviKoristenjaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/assets/ExploreSarajevoBG.png"
            alt="Uslovi korištenja"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Uslovi korištenja
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Pravila korištenja platforme Explore Sarajevo
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-10">
        {/* Uvod */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            1. Prihvaćanje uslova
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dobrodošli na platformu{" "}
            <span className="font-semibold">Explore Sarajevo</span>. Korištenjem
            naše web stranice i povezanih servisa (u nastavku: „platforma“)
            prihvatate ove Uslove korištenja. Ako se ne slažete sa ovim
            uslovima, molimo vas da ne koristite platformu.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Explore Sarajevo razvija i održava{" "}
            <span className="font-semibold">Saraya Solutions</span> iz Sarajeva.
            Ovi uslovi primjenjuju se na sve korisnike platforme – turiste,
            lokalne stanovnike, kao i vlasnike poslovnica i organizatore
            događaja.
          </p>
        </div>

        {/* Šta je Explore Sarajevo */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            2. Šta je Explore Sarajevo
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Explore Sarajevo je digitalna platforma koja preporučuje{" "}
            <span className="font-semibold">
              mjesta za posjetu i stvari koje možete raditi
            </span>{" "}
            u Sarajevu i okolini. Platforma organizuje sadržaj kroz:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>
              <span className="font-semibold">Atrakcije</span> – nekomercijalna
              mjesta od javnog interesa (historijske, kulturne, prirodne i
              druge lokacije)
            </li>
            <li>
              <span className="font-semibold">Poslovnice (Businesses)</span> –
              komercijalna mjesta (restorani, kafići, hoteli, trgovine, agencije
              itd.)
            </li>
            <li>
              <span className="font-semibold">Događaji (Events)</span> – vremenski
              ograničene aktivnosti koje se dešavaju na određenoj lokaciji
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Cilj platforme je da korisnicima ponudi jasan pregled onoga što mogu
            vidjeti, doživjeti i posjetiti, uz praktične informacije (opis,
            slike, radno vrijeme, lokacija i sl.).
          </p>
        </div>

        {/* Korištenje platforme */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            3. Korištenje platforme
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kao korisnik platforme obavezujete se da ćete je koristiti u skladu
            sa važećim zakonima, dobrim običajima i ovim Uslovima korištenja. To
            podrazumijeva da nećete:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>zloupotrebljavati platformu u nezakonite svrhe</li>
            <li>pokušavati tehnički kompromitovati sigurnost sistema</li>
            <li>
              slati spam, neželjene poruke ili neovlaštene komercijalne ponude
              putem kontakt formi, emaila ili drugih kanala
            </li>
            <li>
              objavljivati ili slati sadržaje koji su uvredljivi, nezakoniti ili
              krše prava trećih lica
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Explore Sarajevo je namijenjen odraslim korisnicima i osobama koje
            su ovlaštene da zastupaju poslovnice, organizacije ili brendove sa
            kojima komuniciraju putem platforme.
          </p>
        </div>

        {/* Sadržaj, tačnost i odgovornost */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            4. Sadržaj na platformi
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Informacije o Atrakcijama, Poslovnicama i Događajima prikupljamo iz
            više izvora:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>javno dostupni podaci i zvanične informacije</li>
            <li>podaci koje nam dostavljaju vlasnici i partneri</li>
            <li>interno uređeni opisi i uredničke preporuke</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            Trudimo se da informacije budu tačne i ažurirane, ali ne možemo
            garantovati da su sve informacije u svakom trenutku potpuno tačne
            (npr. promjena radnog vremena, cijena, ponude itd.).
          </p>
          <p className="text-gray-700 leading-relaxed">
            Explore Sarajevo u pravilu nije vlasnik atrakcija, poslovnica niti
            organizator događaja koji su prikazani na platformi. Za usluge,
            proizvode i iskustva pružena na lokacijama uvijek je odgovoran
            njihov vlasnik ili organizator.
          </p>
        </div>

        {/* Komercijalni sadržaji */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            5. Komercijalni i sponzorisani sadržaj
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Explore Sarajevo ostvaruje prihod prvenstveno kroz:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>premium i istaknute liste (bolje pozicioniranje poslovnica)</li>
            <li>sponzorisane pozicije na početnoj stranici i stranicama kategorija</li>
            <li>posebne sekcije (npr. „Visit Bjelašnica“) i pakete vidljivosti</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            Sponzorisani ili posebno istaknuti sadržaji mogu biti označeni kao
            takvi kada je to primjenjivo. Iako radimo sa partnerima, ne
            garantujemo tačnost svih informacija koje oni dostave, niti
            garantujemo rezultate (broj posjeta, rezervacija, prodaja i sl.).
          </p>
          <p className="text-gray-700 leading-relaxed">
            Uvjeti i detalji komercijalne saradnje (paketi, cijene, trajanje)
            definišu se posebnim dogovorom/ugovorom između Explore Sarajevo i
            partnera.
          </p>
        </div>

        {/* Intelektualno vlasništvo */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            6. Intelektualno vlasništvo
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dizajn platforme, struktura sistema (Places, Atrakcije, Poslovnice,
            Događaji), tekstovi, vizuelni elementi, kao i brend{" "}
            <span className="font-semibold">Explore Sarajevo</span> zaštićeni su
            pravima intelektualnog vlasništva i ne smiju se kopirati,
            distribuirati ili koristiti bez naše prethodne saglasnosti.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Logotipi, nazivi i zaštićeni znakovi trećih lica (poslovnice,
            atrakcije, partneri) su vlasništvo njihovih nosilaca i koriste se na
            osnovu dozvole ili u svrhu informisanja javnosti.
          </p>
        </div>

        {/* Ograničenje odgovornosti i izmjene uslova */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            7. Ograničenje odgovornosti
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Explore Sarajevo nije odgovoran za bilo kakvu direktnu ili
            indirektnu štetu, gubitak ili trošak koji može nastati korištenjem
            platforme ili posjetom mjesta i događaja prikazanih na platformi.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Preporučujemo da prije posjete uvijek provjerite najnovije
            informacije (radno vrijeme, cijene, specifične uslove) direktno sa
            organizatorom ili poslovnicom.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 mt-6">
            8. Izmjene uslova
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Zadržavamo pravo da povremeno izmijenimo ove Uslove korištenja. Nova
            verzija stupa na snagu objavom na ovoj stranici. Preporučujemo da
            povremeno provjerite da li su uslovi ažurirani.
          </p>
        </div>

        {/* Kontakt */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            9. Kontakt
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ako imate pitanja u vezi sa ovim Uslovima korištenja ili želite
            poslovnu saradnju, možete nas kontaktirati putem stranice{" "}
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
