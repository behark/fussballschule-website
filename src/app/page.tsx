"use client";

import { Calendar, Clock, MapPin, Users, Euro, Mail, Phone, ChevronDown, Star, Target, Dumbbell, Brain, Facebook, Instagram } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[var(--electric-blue)] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg sm:text-xl">KS</span>
              </div>
              <span className="font-bold text-base sm:text-xl text-[var(--dark-navy)]">
                Kabashi-Stöckler
              </span>
            </div>
            <a
              href="#anmeldung"
              className="bg-[var(--vibrant-orange)] hover:bg-orange-600 text-white font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-full text-sm sm:text-base transition-all transform hover:scale-105 shadow-lg"
            >
              Jetzt Anmelden
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--electric-blue)] via-[var(--electric-blue-dark)] to-[var(--dark-navy)]">
          {/* Decorative elements */}
          <div className="absolute top-20 left-10 w-64 h-64 bg-[var(--grass-green)] rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--vibrant-orange)] rounded-full opacity-15 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-2 border-white/10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full" />
        </div>

        {/* Soccer ball pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-20 text-9xl">⚽</div>
          <div className="absolute bottom-20 left-10 text-7xl">⚽</div>
          <div className="absolute top-1/3 right-1/4 text-5xl">⚽</div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="inline-block bg-[var(--grass-green)] text-white font-bold px-4 py-2 rounded-full text-sm sm:text-base mb-6 animate-pulse">
            🔥 Herbstferien Special 2024
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            Kabashi-Stöckler
            <span className="block text-[var(--vibrant-yellow)]">Performance Bootcamp</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-medium leading-relaxed">
            2 Tage voller <span className="text-[var(--vibrant-yellow)] font-bold">Technik</span>, <span className="text-[var(--grass-green)] font-bold">Koordination</span>, <span className="text-[var(--vibrant-orange)] font-bold">Power</span> und jeder Menge Fußball! – für alle die besser werden wollen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#anmeldung"
              className="bg-[var(--vibrant-orange)] hover:bg-orange-600 text-white font-bold py-4 px-8 sm:py-5 sm:px-10 rounded-full text-lg sm:text-xl transition-all transform hover:scale-105 shadow-2xl flex items-center gap-2"
            >
              Jetzt Platz sichern!
              <span className="text-2xl">⚽</span>
            </a>
            <a
              href="#info"
              className="text-white/80 hover:text-white font-semibold flex items-center gap-2 transition-colors"
            >
              Mehr erfahren
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black">2</div>
              <div className="text-sm sm:text-base opacity-80">Tage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black">6h</div>
              <div className="text-sm sm:text-base opacity-80">Training</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black">6-16</div>
              <div className="text-sm sm:text-base opacity-80">Jahre</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-[var(--vibrant-yellow)]">50€</div>
              <div className="text-sm sm:text-base opacity-80">Preis</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--dark-navy)] mb-4">
              Unsere <span className="text-[var(--electric-blue)]">Angebote</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Von Camps bis Einzeltraining – wir machen dich zum besseren Spieler!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-[var(--electric-blue)] to-[var(--electric-blue-dark)] rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fußballcamps</h3>
              <p className="text-white/80">Intensive Trainingstage in den Ferien mit Spaß und Lernerfolg.</p>
            </div>

            <div className="bg-gradient-to-br from-[var(--grass-green)] to-[var(--grass-green-dark)] rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Einzeltraining</h3>
              <p className="text-white/80">Individuelles Coaching für schnelle Fortschritte.</p>
            </div>

            <div className="bg-gradient-to-br from-[var(--vibrant-orange)] to-orange-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Dumbbell className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Techniktraining</h3>
              <p className="text-white/80">Ballkontrolle, Dribbeln und Schusstechnik perfektionieren.</p>
            </div>

            <div className="bg-gradient-to-br from-[var(--dark-navy)] to-gray-800 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Taktikschulung</h3>
              <p className="text-white/80">Spielverständnis und intelligente Entscheidungen trainieren.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Info Section */}
      <section id="info" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--dark-navy)] mb-4">
              Alle wichtigen <span className="text-[var(--electric-blue)]">Infos</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Hier findest du alles, was du wissen musst, um dabei zu sein!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* When */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-[var(--electric-blue)]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[var(--electric-blue)]/10 rounded-xl flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-[var(--electric-blue)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--dark-navy)]">Wann?</h3>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-gray-800">Montag – Dienstag</p>
              <p className="text-2xl sm:text-3xl font-black text-[var(--electric-blue)]">27. – 28. Oktober</p>
            </div>

            {/* Time */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-[var(--grass-green)]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[var(--grass-green)]/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-7 h-7 text-[var(--grass-green)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--dark-navy)]">Uhrzeit</h3>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-[var(--grass-green)]">09:00 – 12:00 Uhr</p>
              <p className="text-gray-600 mt-2">3 Stunden pro Tag</p>
            </div>

            {/* Where */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-[var(--vibrant-orange)]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[var(--vibrant-orange)]/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-[var(--vibrant-orange)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--dark-navy)]">Wo?</h3>
              </div>
              <p className="text-lg font-semibold text-gray-800">ASKÖ Kirchdorf Fußballplatz</p>
              <p className="text-gray-600">Ertlstraße 16, Austria</p>
              <a 
                href="https://maps.google.com/?q=Ertlstraße+16+Kirchdorf+Austria" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--electric-blue)] font-semibold mt-2 hover:underline"
              >
                Auf Karte anzeigen →
              </a>
            </div>

            {/* Who */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-[var(--vibrant-yellow)]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[var(--vibrant-yellow)]/10 rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-[var(--vibrant-yellow)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--dark-navy)]">Für wen?</h3>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-[var(--dark-navy)]">6 – 16 Jahre</p>
              <p className="text-gray-600 mt-2">Alle Leistungsstufen willkommen!</p>
            </div>

            {/* Price */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-[var(--electric-blue)] md:col-span-2 lg:col-span-2">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[var(--electric-blue)]/10 rounded-xl flex items-center justify-center">
                  <Euro className="w-7 h-7 text-[var(--electric-blue)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--dark-navy)]">Preis</h3>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-4xl sm:text-5xl font-black text-[var(--electric-blue)]">50 Euro</p>
                  <p className="text-gray-600 mt-2">Für beide Tage – inklusive professionellem Training!</p>
                </div>
                <div className="mt-4 sm:mt-0">
                  <span className="inline-block bg-[var(--grass-green)]/10 text-[var(--grass-green)] font-bold px-4 py-2 rounded-full text-sm">
                    ✓ Top Preis-Leistung
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galerie" className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--dark-navy)] mb-4">
              <span className="text-[var(--electric-blue)]">Eindrücke</span> vom Training
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Schau dir an, was dich bei uns erwartet!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "/gallery/509358056_122118638390854870_1907925356351849070_n.jpg",
              "/gallery/519422746_122124151508854870_3234854778459774104_n.jpg",
              "/gallery/520231660_122123661248854870_7027616480967773481_n.jpg",
              "/gallery/526483744_122126775944854870_8486261270313891340_n.jpg",
              "/gallery/555733035_122135904122854870_2726348663316865841_n.jpg",
              "/gallery/557443366_122137036874854870_5221682987480496332_n.jpg",
            ].map((src, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer">
                <img
                  src={src}
                  alt={`Training Bild ${i + 1}`}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[var(--electric-blue)]/0 group-hover:bg-[var(--electric-blue)]/20 transition-colors" />
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://www.facebook.com/profile.php?id=61575646112694"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--electric-blue)] hover:bg-[var(--electric-blue-dark)] text-white font-bold py-3 px-6 rounded-full transition-all"
            >
              <Facebook className="w-5 h-5" />
              Mehr Bilder auf Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--dark-navy)] mb-4">
              Das sagen <span className="text-[var(--vibrant-orange)]">Eltern & Kinder</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Erfahrungen von unseren Teilnehmern
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-[var(--vibrant-yellow)] text-[var(--vibrant-yellow)]" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">&quot;Mein Sohn war begeistert! Das Training war super organisiert und die Trainer sehr motivierend.&quot;</p>
              <p className="font-bold text-[var(--dark-navy)]">– Familie Müller</p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-[var(--vibrant-yellow)] text-[var(--vibrant-yellow)]" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">&quot;Tolle Atmosphäre und professionelles Training. Meine Tochter hat so viel gelernt!&quot;</p>
              <p className="font-bold text-[var(--dark-navy)]">– Familie Huber</p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-[var(--vibrant-yellow)] text-[var(--vibrant-yellow)]" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">&quot;Das beste Fußballcamp in der Region! Wir kommen nächstes Jahr wieder.&quot;</p>
              <p className="font-bold text-[var(--dark-navy)]">– Familie Wagner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration/CTA Section */}
      <section id="anmeldung" className="py-16 sm:py-24 bg-gradient-to-br from-[var(--electric-blue)] to-[var(--dark-navy)] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--grass-green)] rounded-full opacity-10 blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--vibrant-orange)] rounded-full opacity-10 blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              Bereit für das <span className="text-[var(--vibrant-yellow)]">Bootcamp</span>?
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
              Melde dich jetzt an und sichere dir deinen Platz! Die Plätze sind begrenzt.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--dark-navy)] text-center mb-8">
              So meldest du dich an:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Email Button */}
              <a
                href="mailto:jonas.stoeckler@gmx.at?subject=Anmeldung%20Performance%20Bootcamp%2027.-28.%20Oktober&body=Hallo!%0A%0AIch%20m%C3%B6chte%20mein%20Kind%20f%C3%BCr%20das%20Performance%20Bootcamp%20anmelden.%0A%0AName%20des%20Kindes%3A%0AAlter%3A%0ATelefonnummer%3A%0A%0ADanke!"
                className="flex flex-col items-center gap-4 p-6 sm:p-8 bg-[var(--electric-blue)] hover:bg-[var(--electric-blue-dark)] rounded-2xl transition-all transform hover:scale-105 shadow-lg group"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg sm:text-xl">Anmeldung per E-Mail</p>
                  <p className="text-white/80 text-sm sm:text-base mt-1">jonas.stoeckler@gmx.at</p>
                </div>
              </a>

              {/* Phone Button */}
              <a
                href="tel:+43699117984100"
                className="flex flex-col items-center gap-4 p-6 sm:p-8 bg-[var(--grass-green)] hover:bg-[var(--grass-green-dark)] rounded-2xl transition-all transform hover:scale-105 shadow-lg group"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg sm:text-xl">Oder ruf uns an</p>
                  <p className="text-white/80 text-sm sm:text-base mt-1">0699 117 98 410</p>
                </div>
              </a>
            </div>

            <p className="text-center text-gray-500 mt-8 text-sm">
              Bei der Anmeldung bitte Name, Alter des Kindes und eine Telefonnummer angeben.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--dark-navy)] py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[var(--electric-blue)] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">KS</span>
                </div>
                <div>
                  <span className="font-bold text-white block">Kabashi-Stöckler Fussballschule</span>
                  <span className="text-white/60 text-sm">Kirchdorf an der Krems, Austria</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61575646112694"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-[var(--electric-blue)] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/fussballschule_kabashi_stoeckler/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/60 text-sm">
              <div className="flex items-center gap-6">
                <a href="#" className="hover:text-white transition-colors">Impressum</a>
                <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
              </div>
              <span>© 2024 Kabashi-Stöckler. Alle Rechte vorbehalten.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
