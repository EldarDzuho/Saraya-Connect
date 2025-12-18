import React from "react";
import Image from "next/image";

export default function PolitikaPrivatnostiPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/assets/ExploreSarajevoBG.png"
            alt="Politika privatnosti"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Politika privatnosti
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Zaštita vaše privatnosti nam je važna
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-10">
        {/* Uvod */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            1. Uvod
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ova Politika privatnosti objašnjava kako Explore Sarajevo prikuplja,
            koristi i štiti lične podatke korisnika platforme{" "}
            <span className="font-semibold">Explore Sarajevo</span> (web stranica
            i povezani servisi). Kada koristite našu platformu, prihvatate
            pravila opisana u ovoj Politici.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Explore Sarajevo razvija i održava{" "}
            <span className="font-semibold">Saraya Solutions</span> iz Sarajeva
            (u nastavku: „mi“, „nas“, „naša platforma“). Trudimo se da vaše
            podatke obrađujemo transparentno, sigurno i samo u svrhe koje su vam
            jasno objašnjene.
          </p>
        </div>

        {/* Koje podatke prikupljamo */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            2. Koje podatke prikupljamo
          </h2>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            2.1. Podaci koje nam sami dostavite
          </h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Kada nas kontaktirate putem kontakt forme, emaila ili drugih
            kanala, možemo prikupljati:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>ime i prezime</li>
            <li>email adresu</li>
            <li>broj telefona (ako ga ostavite)</li>
            <li>naziv poslovnice ili organizacije</li>
            <li>sadržaj vaše poruke i eventualne dodatne informacije</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            2.2. Podaci o korištenju platforme
          </h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Kada koristite Explore Sarajevo, možemo prikupljati tehničke i
            analitičke podatke, kao što su:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>IP adresa (skraćena ili anonimizirana gdje je moguće)</li>
            <li>informacije o uređaju i pretraživaču</li>
            <li>stranice koje posjećujete i vrijeme provedeno na njima</li>
            <li>približna lokacija (na nivou grada/regiona, gdje je primjenjivo)</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Ove podatke koristimo prvenstveno za statistiku, sigurnost sistema i
            unapređenje korisničkog iskustva.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-2 mt-6">
            2.3. Podaci o poslovnicama, atrakcijama i događajima
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Za <span className="font-semibold">Atrakcije, Poslovnice i Događaje</span>{" "}
            (Places) objavljujemo podatke kao što su naziv, opis, lokacija,
            kontakt, radno vrijeme i druge informacije koje su javno dostupne
            ili koje ste nam vi dostavili. Ovi podaci su dio osnovne funkcije
            platforme – preporuke mjesta za posjetu i aktivnosti za korisnike.
          </p>
        </div>

        {/* Kako koristimo podatke */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            3. Kako koristimo vaše podatke
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Vaše podatke koristimo isključivo u svrhe koje su povezane sa
            funkcionisanjem i razvojem platforme Explore Sarajevo, uključujući:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>odgovaranje na vaše upite i zahtjeve</li>
            <li>
              uređenje i prikaz informacija o Atrakcijama, Poslovnicama i
              Događajima
            </li>
            <li>analizu korištenja platforme i optimizaciju sadržaja</li>
            <li>
              razvoj novih funkcija (npr. dodatne sekcije, filteri, preporuke)
            </li>
            <li>sigurnost sistema i zaštitu od zloupotreba</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Ne prodajemo vaše lične podatke trećim stranama. Podatke možemo
            dijeliti samo sa pouzdanim partnerima ili pružaocima usluga koji nam
            pomažu u radu platforme (hosting, analitika i sl.), i to uz
            odgovarajuće ugovore o obradi podataka.
          </p>
        </div>

        {/* Pravni osnov i kolačići */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            4. Pravni osnov obrade
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Lične podatke obrađujemo na osnovu:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>
              <span className="font-semibold">vaše saglasnosti</span> – npr.
              kada nam se javite putem kontakt forme
            </li>
            <li>
              <span className="font-semibold">
                legitimnog interesa za rad platforme
              </span>{" "}
              – npr. osnovna analitika, sigurnost sistema, prikaz javnih
              podataka o mjestima
            </li>
            <li>
              <span className="font-semibold">ugovornog odnosa</span> – ako
              zaključimo poseban ugovor sa vama kao partnerom ili poslovnicom
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-2 mt-6">
            5. Kolačići i analitika
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Explore Sarajevo koristi kolačiće i slične tehnologije za
            funkcionisanje stranice i osnovnu analitiku posjeta. Detaljnije
            informacije o kolačićima možete pronaći u našoj{" "}
            <a
              href="/cookies"
              className="text-black underline hover:no-underline font-semibold"
            >
              Politici kolačića
            </a>
            .
          </p>
        </div>

        {/* Vaša prava */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            6. Vaša prava
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            U skladu sa važećim propisima o zaštiti podataka, imate pravo da:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>zatražite uvid u podatke koje imamo o vama</li>
            <li>tražite ispravku netačnih ili nepotpunih podataka</li>
            <li>
              tražite brisanje podataka kada više nisu potrebni ili kada povučete
              saglasnost
            </li>
            <li>prigovorite određenim obradama podataka</li>
            <li>
              povučete saglasnost, ako se obrada zasniva na saglasnosti (bez
              uticaja na zakonitost ranije obrade)
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Svoja prava možete ostvariti kontaktiranjem našeg tima putem email
            adrese dostupne na stranici{" "}
            <a
              href="/contact"
              className="text-black underline hover:no-underline font-semibold"
            >
              Kontakt
            </a>
            .
          </p>
        </div>

        {/* Sigurnost i izmjene */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            7. Sigurnost podataka
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Preduzimamo razumne tehničke i organizacione mjere da zaštitimo vaše
            podatke od neovlaštenog pristupa, gubitka ili zloupotrebe. Ipak, ni
            jedan sistem nije u potpunosti siguran, pa ne možemo garantovati
            apsolutnu sigurnost prenosa podataka putem interneta.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 mt-6">
            8. Izmjene Politike privatnosti
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ovu Politiku privatnosti možemo povremeno ažurirati kako bismo je
            uskladili sa promjenama u zakonodavstvu ili razvojem naše platforme.
            Najnovija verzija je uvijek dostupna na ovoj stranici, sa datumom
            posljednjeg ažuriranja.
          </p>
        </div>

        {/* Kontakt */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            9. Kontakt
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ako imate pitanja u vezi sa ovom Politikom privatnosti ili načinom na
            koji obrađujemo vaše podatke, možete nas kontaktirati putem stranice{" "}
            <a
              href="/contact"
              className="text-black underline hover:no-underline font-semibold"
            >
              Kontakt
            </a>{" "}
            ili na email adresu naznačenu na toj stranici.
          </p>
        </div>
      </section>
    </div>
  );
}
