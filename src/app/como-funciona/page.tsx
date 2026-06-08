const HowItWorksPage = () => {
  return (
    <main>
      <section className="section-container">
        <h1 className="text-center mb-16">Cómo funciona</h1>

        {/* Para Usuarios */}
        <div className="mb-20">
          <h2 className="text-center mb-12">Para usuarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: 1, title: 'Descarga', desc: 'App en tu teléfono' },
              { num: 2, title: 'Activa ubicación', desc: 'Mira comercios cercanos' },
              { num: 3, title: 'Explora ofertas', desc: 'Filtra y compara precios' },
              { num: 4, title: 'Reserva y paga', desc: 'En la app, en segundos' },
              { num: 5, title: 'Retira', desc: 'Mismo día en el local' },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-primary-600">{step.num}</span>
                </div>
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Para Comercios */}
        <div className="bg-gray-50 -mx-4 md:-mx-6 px-4 md:px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-center mb-12">Para comercios</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { num: 1, title: 'Regístrate', desc: 'Dashboard verificado' },
                { num: 2, title: 'Publica', desc: 'Packs del día' },
                { num: 3, title: 'Recibe pedidos', desc: 'En tiempo real' },
                { num: 4, title: 'Prepara', desc: 'Con tu horario' },
                { num: 5, title: 'Cobra', desc: 'Automático' },
              ].map((step) => (
                <div key={step.num} className="text-center">
                  <div className="bg-secondary-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-white">{step.num}</span>
                  </div>
                  <h4 className="font-semibold mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HowItWorksPage;
