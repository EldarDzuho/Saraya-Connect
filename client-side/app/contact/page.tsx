import React from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/assets/ExploreSarajevoBG.png"
            alt="Kontakt"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Kontaktirajte nas</h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Ovdje smo da vam pomognemo
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Explore Sarajevo by Saraya Solutions
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-12">
              Explore Sarajevo vas povezuje sa najboljim poslovnicama, atrakcijama
              i doživljajima u Sarajevu - na jednom mjestu, jasno organizovano i prilagođeno 
              i za turiste i za lokalce koji žele otkriti nešto novo u svom gradu.
            </p>

            {/* Contact Cards */}
            <div className="space-y-6">
              {/* Email */}
              <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <a 
                    href="mailto:info@sarayasolutions.com" 
                    className="text-gray-600 hover:text-black transition"
                  >
                    marketing@sarayasolutions.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adresa</h3>
                  <p className="text-gray-600">
                    Terezije bb<br />
                    71000 Sarajevo<br />
                    Bosna i Hercegovina
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Radno vrijeme</h3>
                  <p className="text-gray-600">
                    Ponedjeljak - Petak: 10:00 - 18:00<br />
                    Subota - Nedjelja: Zatvoreno
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-12">
              <h3 className="font-semibold text-gray-900 mb-4">Pratite nas</h3>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61583431934006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition"
                >
                  <Facebook className="w-6 h-6 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/sarayasolutions_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition"
                >
                  <Instagram className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Pošaljite nam poruku
            </h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Ime i prezime *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="Vaše ime"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email adresa *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="vas.email@primjer.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="+387 61 234 567"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Predmet *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="O čemu se radi?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Poruka *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition resize-none"
                  placeholder="Napišite vašu poruku ovdje..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition"
              >
                Pošalji poruku
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Naša lokacija
          </h2>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="w-full h-[500px] relative">
              <iframe
                src="https://www.google.com/maps?q=loc:43.8550654,18.4140267&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
