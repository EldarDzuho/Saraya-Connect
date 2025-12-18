import React from "react";

export default function KolaciciPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-violet-900 via-indigo-900 to-gray-900 text-white py-20 md:py-32">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Politika kolačića
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Kako koristimo kolačiće na platformi Pametno Odabrano
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-10">
        {/* Šta su kolačići */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            1. Šta su kolačići (cookies)?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kolačići (eng. cookies) su male tekstualne datoteke koje se pohranjuju
            na vaš uređaj (računar, tablet, mobilni telefon) kada posjetite web
            stranicu. Koriste se za pamćenje vaših postavki, analizu prometa i
            poboljšanje korisničkog iskustva.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Na platformi <span className="font-semibold">Pametno Odabrano</span>{" "}
            koristimo kolačiće kako bismo vam pružili najbolje moguće iskustvo
            prilikom pregleda naših članaka i preporuka.
          </p>
        </div>

        {/* Koje kolačiće koristimo */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            2. Koje kolačiće koristimo?
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Neophodni kolačići
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ovi kolačići su neophodni za osnovno funkcionisanje platforme.
                Omogućavaju navigaciju i pristup sigurnim dijelovima stranice.
                Bez ovih kolačića, platforma ne bi mogla pravilno funkcionisati.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Kolačići za analitiku
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Koristimo analitičke kolačiće (npr. Google Analytics) kako bismo
                razumjeli kako posjetioci koriste našu platformu. Ovi podaci nam
                pomažu da poboljšamo sadržaj i korisničko iskustvo. Informacije
                koje prikupljamo su anonimne i agregirane.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Kolačići za funkcionalnost
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ovi kolačići pamte vaše postavke i preferencije (npr. jezik,
                regija, tema) kako bi vam omogućili personalizirano iskustvo
                prilikom posjete platformi.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Kolačići trećih strana
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Neki dijelovi naše platforme mogu koristiti kolačiće trećih
                strana (npr. za ugrađene video sadržaje, društvene mreže ili
                eksterne linkove). Ovi kolačići su pod kontrolom trećih strana
                i podliježu njihovim politikama privatnosti.
              </p>
            </div>
          </div>
        </div>

        {/* Kako upravljati kolačićima */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            3. Kako upravljati kolačićima?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Većina web preglednika automatski prihvata kolačiće, ali možete
            promijeniti postavke preglednika kako biste kontrolisali ili
            blokirali kolačiće. Evo kako to možete učiniti u najpopularnijim
            preglednicima:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>
              <span className="font-semibold">Google Chrome:</span> Postavke →
              Privatnost i sigurnost → Kolačići i drugi podaci web stranica
            </li>
            <li>
              <span className="font-semibold">Mozilla Firefox:</span> Postavke →
              Privatnost & Sigurnost → Kolačići i podaci web stranica
            </li>
            <li>
              <span className="font-semibold">Safari:</span> Postavke →
              Privatnost → Upravljanje podacima web stranica
            </li>
            <li>
              <span className="font-semibold">Microsoft Edge:</span> Postavke →
              Kolačići i dozvole web stranica
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Napomena: Blokiranje svih kolačića može utjecati na funkcionalnost
            nekih dijelova platforme.
          </p>
        </div>

        {/* Koliko dugo čuvamo kolačiće */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            4. Koliko dugo čuvamo kolačiće?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Trajanje kolačića zavisi od njihove vrste:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <span className="font-semibold">Sesijski kolačići:</span> Brišu se
              automatski kada zatvorite preglednik.
            </li>
            <li>
              <span className="font-semibold">Trajni kolačići:</span> Ostaju na
              vašem uređaju određeno vrijeme ili dok ih ne obrišete ručno.
              Tipično traju od nekoliko dana do 2 godine, ovisno o svrsi.
            </li>
          </ul>
        </div>

        {/* Izmjene politike */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            5. Izmjene politike kolačića
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Zadržavamo pravo da izmijenimo ovu Politiku kolačića u bilo kojem
            trenutku. Sve izmjene bit će objavljene na ovoj stranici. Datum
            posljednje izmjene možete vidjeti na dnu ove stranice.
          </p>
        </div>

        {/* Kontakt */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            6. Kontakt
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ako imate pitanja o ovoj Politici kolačića, kontaktirajte nas na:{" "}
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
