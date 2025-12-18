import React from "react";
import Image from "next/image";

export default function ONamaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/assets/ExploreSarajevoBG.png"
            alt="Sarajevo"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">O nama</h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Otkrijte Sarajevo na potpuno novi način
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Dobrodošli u Explore Sarajevo
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Explore Sarajevo je digitalna platforma koja vas povezuje sa najboljim 
              poslovnicama, atrakcijama i iskustvima u gradu Sarajevu. Naša misija 
              je da vam olakšamo otkrivanje svega što ovaj prekrasan grad ima da ponudi.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Bilo da tražite najbolje restorane, kafiće, kulturne događaje ili 
              skrivene dragulje grada, Explore Sarajevo je vaš pouzdani vodič kroz 
              bogatu ponudu glavnog grada Bosne i Hercegovine.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/assets/ExploreSarajevoBG.png"
              alt="Sarajevo grad"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Lokacije
            </h3>
            <p className="text-gray-600">
              Pronađite najbolje lokacije u Sarajevu sa detaljnim informacijama 
              i smjernicama kako do njih doći.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Poslovnice
            </h3>
            <p className="text-gray-600">
              Istražite širok spektar poslovnica, od restorana i kafića do trgovina 
              i uslužnih centara.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Događaji
            </h3>
            <p className="text-gray-600">
              Budite u toku sa svim kulturnim i zabavnim događajima koji se 
              dešavaju u gradu.
            </p>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            Naša vizija
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed text-center max-w-4xl mx-auto mb-6">
            Želimo da Explore Sarajevo postane nezamjenjiv alat za sve koji žele 
            istražiti i doživjeti najbolje što Sarajevo nudi. Bilo da ste stanovnik 
            ili posjetilac, naša platforma vam omogućava da brzo i lako pronađete 
            ono što tražite.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed text-center max-w-4xl mx-auto">
            Kontinuirano radimo na unapređenju naše platforme kako bismo vam pružili 
            što bolju korisničku iskustvo i pristup najaktuellijim informacijama o gradu.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Imate pitanja?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Kontaktirajte nas i rado ćemo vam pomoći
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Kontaktirajte nas
          </a>
        </div>
      </section>
    </div>
  );
}
