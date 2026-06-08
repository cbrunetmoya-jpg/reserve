'use client';

import Link from 'next/link';

const HomePage = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h1 className="mb-6">
              Rescata comida de calidad.<br />
              Ahorra dinero.<br />
              Salva el planeta.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Un marketplace que conecta comercios gastronómicos con consumidores inteligentes. Packs a precio reducido. Mismo día. Retiro en local.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                ↓ Descargar app
              </button>
              <button className="btn-secondary">
                Soy comercio
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              Disponible en Santa Fe capital 📍
            </p>
          </div>

          {/* Hero Image Placeholder */}
          <div className="mt-16 bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <span className="text-gray-400">🍔 Imagen hero</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 md:py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">2.4K+</p>
              <p className="text-gray-600 text-sm">kg rescatados</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">1.2K+</p>
              <p className="text-gray-600 text-sm">Usuarios</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">45</p>
              <p className="text-gray-600 text-sm">Comercios</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">$50K+</p>
              <p className="text-gray-600 text-sm">Ahorrados</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works - Users */}
      <section className="section-container">
        <div className="section-title">
          <h2>Tan simple como debería ser</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">5 pasos para rescatar tu primera comida</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">{step}</span>
              </div>
              <h4 className="font-semibold mb-2">
                {step === 1 && 'Descarga'}
                {step === 2 && 'Explora'}
                {step === 3 && 'Compara'}
                {step === 4 && 'Paga'}
                {step === 5 && 'Retira'}
              </h4>
              <p className="text-sm text-gray-600">
                {step === 1 && 'Descarga la app en 30 segundos'}
                {step === 2 && 'Mira comercios cercanos'}
                {step === 3 && 'Compara precios y ofertas'}
                {step === 4 && 'Pago seguro integrado'}
                {step === 5 && 'Mismo día en local'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="section-container bg-gray-50">
        <div className="section-title">
          <h2>¿Por qué ReServe?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg border border-gray-200">
            <div className="text-4xl mb-4">💚</div>
            <h3>Para ti</h3>
            <ul className="text-gray-600 space-y-2 mt-4 text-sm">
              <li>✓ Ahorra 30-60% en comida</li>
              <li>✓ Prueba restaurantes nuevos</li>
              <li>✓ Compra consciente</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg border border-gray-200">
            <div className="text-4xl mb-4">🏪</div>
            <h3>Para comercios</h3>
            <ul className="text-gray-600 space-y-2 mt-4 text-sm">
              <li>✓ Monetiza excedentes</li>
              <li>✓ Capta clientes nuevos</li>
              <li>✓ Marca sostenible</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg border border-gray-200">
            <div className="text-4xl mb-4">🌍</div>
            <h3>Para el planeta</h3>
            <ul className="text-gray-600 space-y-2 mt-4 text-sm">
              <li>✓ Reduce desperdicios</li>
              <li>✓ Menor huella de carbono</li>
              <li>✓ Impacto real</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-container">
        <div className="bg-primary-500 text-white rounded-lg p-12 md:p-16 text-center">
          <h2 className="text-white mb-6">¿Listo para empezar?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Descargar app
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 transition">
              Registra tu comercio
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
