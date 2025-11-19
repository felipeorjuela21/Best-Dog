import React from 'react'
import heroPaw from './assets/hero-paw.svg'
import logo from './assets/logo-bestdog.png'

const products = [
  {
    name: 'Snacks de Pollo Deshidratado',
    desc: 'Altos en proteína, sin conservantes, perfectos para entrenar.',
    tag: 'Top ventas',
  },
  {
    name: 'Galletas Naturales de Zanahoria',
    desc: 'Horneadas, crujientes y suaves con su pancita.',
    tag: 'Receta casera',
  },
  {
    name: 'Snacks Antiestrés',
    desc: 'Ideal para momentos de ansiedad, viajes y visitas al vet.',
    tag: 'Mood relax',
  },
  {
    name: 'Mix Sorpresa Best Dog',
    desc: 'Caja con snacks variados para sorprender a tu peludo.',
    tag: 'Novedad',
  },
]

const instagramImages = [
  {
    src: 'https://place-puppy.com/400x400',
    alt: 'Perrito feliz disfrutando snacks Best Dog',
  },
  {
    src: 'https://place-puppy.com/401x401',
    alt: 'Snacks naturales Best Dog sobre fondo de color',
  },
  {
    src: 'https://place-puppy.com/402x402',
    alt: 'Cliente peludo posando con su bolsa Best Dog',
  },
  {
    src: 'https://place-puppy.com/403x403',
    alt: 'Snacks y juguetes combinados para perritos',
  },
]

function App() {
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length)
  }

  const currentProduct = products[currentIndex]

  return (
    <div className="min-h-screen gradient-bg text-bestdog-dark flex flex-col">
      {/* Navbar */}
      <header className="w-full sticky top-0 z-30 bg-bestdog-turquoise/80 backdrop-blur border-b border-white/30">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-bestdog-cream flex items-center justify-center shadow-glow overflow-hidden">
              <img src={logo} alt="Best Dog logo" className="w-full h-full object-cover" />
            </div>
            <div className="leading-tight">
              <p className="font-bold text-white text-sm">Best Dog</p>
              <p className="text-xs text-bestdog-dark/90 font-semibold">Snacks Naturales</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-semibold text-white">
            <a href="#productos" className="hover:text-bestdog-yellow transition-colors">Productos</a>
            <a href="#beneficios" className="hover:text-bestdog-yellow transition-colors">Beneficios</a>
            <a href="#ig" className="hover:text-bestdog-yellow transition-colors">Instagram</a>
          </div>
          <a
            href="https://www.instagram.com/bestdog.co/"
            target="_blank"
            rel="noreferrer"
            className="text-xs md:text-sm bg-bestdog-yellow text-bestdog-dark font-bold px-4 py-2 rounded-full shadow-glow hover:scale-105 active:scale-95 transition-transform"
          >
            Comprar por Instagram
          </a>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <span className="inline-flex items-center gap-2 bg-bestdog-cream/80 text-bestdog-dark text-xs font-semibold px-3 py-1 rounded-full border border-white/60 shadow">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
              Snacks 100% naturales &amp; hechos con amor
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-sm leading-tight">
              Premia a tu peludo
              <span className="block text-bestdog-dark bg-bestdog-yellow px-2 inline-block mt-2 rounded-lg">
                con snacks saludables
              </span>
            </h1>
            <p className="text-sm md:text-base text-bestdog-cream max-w-xl">
              En <span className="font-semibold">Best Dog</span> creemos que cada snack debe cuidar su pancita, su energía
              y su felicidad. Ingredientes reales, sin químicos raros, aprobados por perritos felices.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/573000000000?text=Hola%20Best%20Dog!%20Quiero%20comprar%20snacks%20naturales%20para%20mi%20peludo."
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-500 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-glow hover:scale-105 active:scale-95 transition transform flex items-center gap-2"
              >
                <span>Comprar por WhatsApp</span>
              </a>
              <a
                href="#productos"
                className="bg-white/90 text-bestdog-dark font-semibold px-6 py-3 rounded-full border border-bestdog-yellow/60 hover:bg-bestdog-yellow hover:text-bestdog-dark shadow-sm transition"
              >
                Ver snacks
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-xs md:text-sm text-bestdog-cream/95">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bestdog-yellow flex items-center justify-center text-xs font-bold">
                  ✔
                </span>
                <span>Sin colorantes ni saborizantes artificiales</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bestdog-yellow flex items-center justify-center text-xs font-bold">
                  ✔
                </span>
                <span>Perfecto para entrenamiento y consentir</span>
              </div>
            </div>
          </div>

          <div className="flex-1 flex justify-center relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[40px] bg-bestdog-cream/95 shadow-2xl border-4 border-white/80 flex items-center justify-center animate-float relative overflow-hidden">
              <div className="absolute -left-10 -top-10 w-24 h-24 bg-bestdog-yellow/60 rounded-full blur-2xl" />
              <div className="absolute -right-8 -bottom-8 w-20 h-20 bg-cyan-300/60 rounded-full blur-2xl" />
              <div className="relative z-10 flex flex-col items-center gap-4">
                <img src={heroPaw} alt="Pata Best Dog" className="w-24 h-24 animate-wiggle drop-shadow" />
                <p className="font-bold text-center text-bestdog-dark">
                  Perritos felices <span className="text-rose-500">+200</span> colitas moviéndose
                </p>
                <p className="text-xs text-center text-slate-700 max-w-xs px-4">
                  Crea tu combo de snacks según el tamaño y energía de tu peludo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section
          id="beneficios"
          className="bg-bestdog-cream/90 border-y border-white/70"
        >
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-bestdog-dark">
                Beneficios para tu perrito
              </h2>
              <p className="text-sm text-slate-700">
                Cada snack está pensado para ser más que un premio: es una forma de cuidar su salud, reforzar el vínculo
                contigo y hacerlo sentir el perro más amado del mundo.
              </p>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-3 gap-4">
              {[
                { title: 'Ingredientes reales', text: 'Usamos carnes, frutas y vegetales de verdad. Nada raro, nada impronunciable.' },
                { title: 'Para todas las edades', text: 'Snacks suaves para cachorros y adultos, perfectos para sus dientes.' },
                { title: 'Entrenamiento divertido', text: 'Tamaños ideales para refuerzo positivo sin exceder calorías.' },
              ].map((b) => (
                <div
                  key={b.title}
                  className="bg-white/90 rounded-2xl p-4 shadow hover:shadow-lg transition hover:-translate-y-1"
                >
                  <p className="text-2xl mb-2">🐾</p>
                  <h3 className="font-bold text-bestdog-dark mb-1">{b.title}</h3>
                  <p className="text-xs text-slate-700">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Carrusel de productos */}
        <section id="productos" className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white drop-shadow-sm">
                Nuestros snacks estrella
              </h2>
              <p className="text-sm text-bestdog-cream max-w-md">
                Cambia de producto deslizando el carrusel y descubre cuál sería el favorito de tu peludo.
              </p>
              <div className="bg-bestdog-cream/95 rounded-3xl shadow-2xl border border-white/80 p-6 relative overflow-hidden">
                <span className="absolute -right-6 -top-6 bg-bestdog-yellow text-xs font-bold px-4 py-2 rounded-full shadow rotate-12">
                  {currentProduct.tag}
                </span>
                <h3 className="font-bold text-lg text-bestdog-dark mb-2">
                  {currentProduct.name}
                </h3>
                <p className="text-sm text-slate-700 mb-4">
                  {currentProduct.desc}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>⏱ Deshidratado lentamente</span>
                  <span>💚 Sin sal ni azúcar añadida</span>
                </div>
              </div>
              <div className="flex gap-3 items-center pt-4">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full bg-white/90 border border-bestdog-yellow/70 flex items-center justify-center font-bold shadow hover:bg-bestdog-yellow hover:text-bestdog-dark transition"
                  aria-label="Producto anterior"
                >
                  ‹
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full bg-white/90 border border-bestdog-yellow/70 flex items-center justify-center font-bold shadow hover:bg-bestdog-yellow hover:text-bestdog-dark transition"
                  aria-label="Siguiente producto"
                >
                  ›
                </button>
                <div className="flex gap-2 ml-2">
                  {products.map((_, i) => (
                    <span
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full border border-white/80 ${
                        i === currentIndex ? 'bg-bestdog-yellow shadow-glow' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-3">
              {instagramImages.slice(0, 4).map((img) => (
                <div
                  key={img.src}
                  className="rounded-3xl overflow-hidden shadow-lg border border-white/80 bg-white/40 hover:-translate-y-1 hover:shadow-2xl transition transform"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover aspect-square"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Grid estilo Instagram */}
        <section id="ig" className="bg-bestdog-cream/95 border-t border-white/70">
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-bestdog-dark">
                  Directo desde Instagram
                </h2>
                <p className="text-sm text-slate-700">
                  El contenido de Best Dog vive en Instagram. Aquí puedes ver una muestra y luego ir al perfil para ver más.
                </p>
              </div>
              <a
                href="https://www.instagram.com/bestdog.co/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-bestdog-yellow text-bestdog-dark font-semibold text-xs px-4 py-2 rounded-full shadow hover:scale-105 active:scale-95 transition"
              >
                Ver todo en Instagram
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {instagramImages.concat(instagramImages).map((img, idx) => (
                <article
                  key={idx}
                  className="relative group rounded-3xl overflow-hidden shadow-md border border-white/80 bg-white/60"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-bestdog-turquoise/0 group-hover:bg-bestdog-turquoise/40 transition flex items-center justify-center text-center">
                    <p className="opacity-0 group-hover:opacity-100 text-[11px] font-semibold text-white px-3 leading-snug">
                      {img.alt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-[11px] text-slate-600 mt-3">
              * En producción, reemplaza estas imágenes por las publicaciones reales usando la API de Instagram o URLs directas.
            </p>
          </div>
        </section>

        {/* CTA final */}
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="bg-bestdog-yellow rounded-3xl shadow-2xl border border-white/90 px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 space-y-2">
              <h2 className="text-xl md:text-2xl font-extrabold text-bestdog-dark">
                ¿Listo para ver su colita mover de felicidad?
              </h2>
              <p className="text-sm text-bestdog-dark/90 max-w-lg">
                Escríbenos por WhatsApp o por Instagram y armemos juntos el combo perfecto de snacks naturales para tu mejor amigo.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/573000000000?text=Hola%20Best%20Dog!%20Quiero%20saber%20m%C3%A1s%20sobre%20los%20snacks%20naturales."
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-500 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-glow hover:scale-105 active:scale-95 transition text-center text-sm"
              >
                Escribir por WhatsApp
              </a>
              <a
                href="https://www.instagram.com/bestdog.co/"
                target="_blank"
                rel="noreferrer"
                className="bg-bestdog-dark text-white font-semibold px-6 py-3 rounded-full shadow-md hover:bg-black/90 transition text-center text-sm"
              >
                Ir al Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/40 bg-bestdog-turquoise/90">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bestdog-cream">
          <p>© {new Date().getFullYear()} Best Dog · Snacks Naturales para Perros.</p>
          <p className="opacity-80">
            Hecho con 💛 para perritos felices.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App