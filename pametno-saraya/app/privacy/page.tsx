import React from "react";

export default function PolitikaPrivatnostiPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-violet-900 via-indigo-900 to-gray-900 text-white py-20 md:py-32">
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
            Ova Politika privatnosti objašnjava kako Pametno Odabrano prikuplja,
            koristi i štiti lične podatke korisnika platforme{" "}
            <span className="font-semibold">Pametno Odabrano</span> (web stranica
            i povezani servisi). Kada koristite našu platformu, prihvatate
            pravila opisana u ovoj Politici.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pametno Odabrano razvija i održava{" "}
            <span className="font-semibold">Saraya Solutions</span> iz Sarajeva
            (u nastavku: „mi", „nas", „naša platforma"). Trudimo se da vaše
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
            <li>sadržaj vaše poruke i eventualne dodatne informacije</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            2.2. Podaci o korištenju platforme
          </h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Kada koristite Pametno Odabrano, možemo prikupljati tehničke i
            analitičke podatke, kao što su:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>IP adresa (skraćena ili anonimizirana gdje je moguće)</li>
            <li>informacije o uređaju i pretraživaču</li>
            <li>stranice koje posjećujete i vrijeme provedeno na njima</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Ove podatke koristimo prvenstveno za statistiku, sigurnost sistema i
            unapređenje korisničkog iskustva.
          </p>
        </div>

        {/* Kako koristimo podatke */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            3. Kako koristimo vaše podatke
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Vaše podatke koristimo isključivo u svrhe koje su povezane sa
            funkcionisanjem i razvojem platforme Pametno Odabrano, uključujući:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>odgovaranje na vaše upite i zahtjeve</li>
            <li>prikaz recenzija i preporuka tehnoloških proizvoda</li>
            <li>analizu korištenja platforme i optimizaciju sadržaja</li>
            <li>razvoj novih funkcija i sadržaja</li>
            <li>sigurnost sistema i zaštitu od zloupotreba</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Ne prodajemo vaše lične podatke trećim stranama. Podatke možemo
            dijeliti samo sa pouzdanim partnerima ili pružaocima usluga koji nam
            pomažu u radu platforme (hosting, analitika i sl.), i to uz
            odgovarajuće ugovore o obradi podataka.
          </p>
        </div>

        {/* Pravni osnov */}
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
              – npr. osnovna analitika, sigurnost sistema
            </li>
            <li>
              <span className="font-semibold">zakonskih obaveza</span> – ako
              primjenjivi zakoni nalažu čuvanje određenih informacija
            </li>
          </ul>
        </div>

        {/* Vaša prava */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            5. Vaša prava
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Imate pravo da zatražite:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>pristup vašim ličnim podacima</li>
            <li>ispravku netačnih podataka</li>
            <li>brisanje vaših podataka</li>
            <li>ograničenje obrade</li>
            <li>prigovor na obradu</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Za ostvarivanje ovih prava, kontaktirajte nas na:{" "}
            <a href="mailto:info@sarayasolutions.com" className="text-violet-600 hover:underline">
              info@sarayasolutions.com
            </a>
          </p>
        </div>

        {/* Kontakt */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            6. Kontakt
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ako imate pitanja o ovoj Politici privatnosti ili o obradi vaših
            podataka, možete nas kontaktirati na:{" "}
            <a href="mailto:info@sarayasolutions.com" className="text-violet-600 hover:underline">
              info@sarayasolutions.com
            </a>
          </p>
        </div>

        {/* Posljednja izmjena */}
        <div className="text-center text-gray-500 text-sm">
          <p>Posljednja izmjena: Decembar 2025.</p>
        </div>
      </section>
    </div>
  );
}
