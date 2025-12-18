import React from "react";

export default function UsloviKoristenjaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-violet-900 via-indigo-900 to-gray-900 text-white py-20 md:py-32">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Uslovi korištenja
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Pravila korištenja platforme Pametno Odabrano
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
            <span className="font-semibold">Pametno Odabrano</span>. Korištenjem
            naše web stranice i povezanih servisa (u nastavku: „platforma")
            prihvatate ove Uslove korištenja. Ako se ne slažete sa ovim
            uslovima, molimo vas da ne koristite platformu.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pametno Odabrano razvija i održava{" "}
            <span className="font-semibold">Saraya Solutions</span> iz Sarajeva.
            Ovi uslovi primjenjuju se na sve korisnike platforme.
          </p>
        </div>

        {/* Šta je Pametno Odabrano */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            2. Šta je Pametno Odabrano
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Pametno Odabrano je digitalna platforma koja pruža{" "}
            <span className="font-semibold">
              recenzije, preporuke i članke o tehnološkim proizvodima
            </span>
            . Platforma organizuje sadržaj kroz:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>
              <span className="font-semibold">Članke</span> – detaljne recenzije
              i preporuke tehnoloških proizvoda
            </li>
            <li>
              <span className="font-semibold">Kategorije</span> – organizacija
              proizvoda po tipu (audio, smart home, wearables itd.)
            </li>
            <li>
              <span className="font-semibold">Brendovi</span> – pregled proizvoda
              po proizvođačima
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Cilj platforme je da korisnicima ponudi kvalitetne informacije i
            preporuke koje im pomažu u donošenju informisanih odluka prilikom
            kupovine tehnoloških proizvoda.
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
            </li>
            <li>
              objavljivati ili slati sadržaje koji su uvredljivi, nezakoniti ili
              krše prava trećih lica
            </li>
          </ul>
        </div>

        {/* Sadržaj na platformi */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            4. Sadržaj na platformi
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Informacije o proizvodima koje prikazujemo prikupljamo iz više izvora:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>javno dostupni podaci i zvanične informacije proizvođača</li>
            <li>naša vlastita testiranja i evaluacije</li>
            <li>urednički kreirani opisi i preporuke</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            Trudimo se da informacije budu tačne i ažurirane, ali ne možemo
            garantovati da su sve informacije u svakom trenutku potpuno tačne
            (npr. promjena cijena, specifikacija, dostupnosti itd.).
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pametno Odabrano nije prodavač proizvoda koji su prikazani na
            platformi. Za kupovinu, garancije i usluge vezane za proizvode
            uvijek je odgovoran njihov prodavač ili proizvođač.
          </p>
        </div>

        {/* Intelektualna svojina */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            5. Intelektualna svojina
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Sav sadržaj na platformi Pametno Odabrano, uključujući tekstove,
            grafike, logotipe, ikone, slike i softver, zaštićen je autorskim
            pravima i drugim zakonima o intelektualnoj svojini.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Nije dozvoljeno kopiranje, distribucija ili modifikacija sadržaja
            bez prethodnog pisanog odobrenja Saraya Solutions.
          </p>
        </div>

        {/* Ograničenje odgovornosti */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            6. Ograničenje odgovornosti
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Platforma Pametno Odabrano pruža se „kakva jeste". Ne garantujemo
            da će platforma uvijek biti dostupna, bez grešaka ili da će
            zadovoljiti sve vaše potrebe.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Saraya Solutions neće biti odgovoran za bilo kakvu direktnu,
            indirektnu, slučajnu ili posljedičnu štetu koja proizlazi iz
            korištenja ili nemogućnosti korištenja platforme.
          </p>
        </div>

        {/* Izmjene uslova */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            7. Izmjene uslova
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Zadržavamo pravo da u bilo kojem trenutku izmijenimo ove Uslove
            korištenja. Izmjene stupaju na snagu objavljivanjem na ovoj
            stranici. Preporučujemo da povremeno provjerite ovu stranicu.
          </p>
        </div>

        {/* Kontakt */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            8. Kontakt
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ako imate pitanja o ovim Uslovima korištenja, kontaktirajte nas na:{" "}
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
