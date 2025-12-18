import React from "react";
import { Zap, Target, Users, Sparkles } from "lucide-react";

export default function ONamaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-violet-900 via-indigo-900 to-gray-900 text-white py-20 md:py-32">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">O nama</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Upoznajte tim iza Pametno Odabrano - vaše pouzdane platforme za
            recenzije i preporuke tehnoloških proizvoda
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-16">
        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Naša misija
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              <span className="font-semibold">Pametno Odabrano</span> je nastao
              iz jednostavne ideje: pomoći ljudima da donose bolje odluke
              prilikom kupovine tehnoloških proizvoda.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              U moru informacija i beskrajnih opcija, naš cilj je pružiti
              jasne, objektivne i temeljite recenzije koje vam štede vrijeme i
              novac.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Vjerujemo da svako zaslužuje pristup kvalitetnim informacijama
              koje mu pomažu da pronađe tehnologiju koja najbolje odgovara
              njegovim potrebama.
            </p>
          </div>
          <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl shadow-xl p-8 md:p-10 text-white">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4">
                <div className="text-4xl md:text-5xl font-bold mb-2">100+</div>
                <div className="text-violet-200">Recenzija</div>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
                <div className="text-violet-200">Kategorija</div>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
                <div className="text-violet-200">Brendova</div>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
                <div className="text-violet-200">Čitatelja</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Naše vrijednosti
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Objektivnost</h3>
              <p className="text-gray-600 text-sm">
                Naše recenzije su nezavisne i objektivne. Ne dozvoljavamo da
                sponzorstva utiču na naše ocjene.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Temeljitost</h3>
              <p className="text-gray-600 text-sm">
                Svaki proizvod testiramo detaljno prije nego što objavimo
                recenziju. Kvalitet iznad kvantiteta.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Zajednica</h3>
              <p className="text-gray-600 text-sm">
                Gradimo zajednicu tech entuzijasta koji dijele iskustva i pomažu
                jedni drugima.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Inovacija</h3>
              <p className="text-gray-600 text-sm">
                Pratimo najnovije trendove i stalno unapređujemo našu platformu
                kako bismo vam pružili najbolje iskustvo.
              </p>
            </div>
          </div>
        </div>

        {/* About Saraya Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              O Saraya Solutions
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold">Pametno Odabrano</span> je projekat
              koji razvija <span className="font-semibold">Saraya Solutions</span>,
              tehnološka kompanija sa sjedištem u Sarajevu, Bosna i Hercegovina.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Saraya Solutions se specijalizira za razvoj modernih web aplikacija
              i digitalnih platformi. Naš tim čine iskusni developeri, dizajneri
              i stručnjaci za digitalni marketing koji zajedno rade na stvaranju
              inovativnih rješenja.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Kroz Pametno Odabrano, želimo doprinijeti lokalnoj tech zajednici
              pružajući kvalitetan sadržaj na bosanskom jeziku o najnovijim
              tehnološkim proizvodima i trendovima.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-violet-700 hover:to-indigo-700 transition-all duration-300"
              >
                Kontaktirajte nas
              </a>
              <a
                href="mailto:info@sarayasolutions.com"
                className="px-8 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300"
              >
                info@sarayasolutions.com
              </a>
            </div>
          </div>
        </div>

        {/* What We Cover Section */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Šta pokrivamo
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: "🎧", name: "Audio" },
              { icon: "📱", name: "Telefoni" },
              { icon: "💻", name: "Laptopi" },
              { icon: "🏠", name: "Smart Home" },
              { icon: "⌚", name: "Wearables" },
              { icon: "🎮", name: "Gaming" },
              { icon: "📷", name: "Kamere" },
              { icon: "🖥️", name: "Monitori" },
              { icon: "⌨️", name: "Periferije" },
              { icon: "🔌", name: "Punjači" },
              { icon: "🎒", name: "Dodaci" },
              { icon: "🤖", name: "AI Gadgeti" },
            ].map((category) => (
              <div
                key={category.name}
                className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div className="text-sm font-medium text-gray-700">{category.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl shadow-xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Imate pitanja ili prijedloge?
          </h2>
          <p className="text-violet-100 mb-8 max-w-2xl mx-auto">
            Uvijek smo otvoreni za povratne informacije i prijedloge za nove
            recenzije. Javite nam se!
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-violet-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300"
          >
            Kontaktirajte nas
          </a>
        </div>
      </section>
    </div>
  );
}
