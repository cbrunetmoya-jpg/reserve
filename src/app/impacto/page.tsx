const ImpactPage = () => {
  return (
    <main>
      <section className="section-container">
        <div className="text-center mb-16">
          <h1 className="mb-6">Nuestro impacto</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cada pack rescatado evita que comida de calidad termine en la basura
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 bg-gradient-to-br from-primary-50 to-secondary-50 p-12 rounded-lg">
          <div>
            <p className="text-4xl font-bold text-primary-600 mb-2">2,400 kg</p>
            <p className="text-gray-600">Comida rescatada</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary-600 mb-2">480 kg CO₂</p>
            <p className="text-gray-600">Evitados</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary-600 mb-2">$50,000</p>
            <p className="text-gray-600">Ahorrados en total</p>
          </div>
        </div>

        {/* The Problem */}
        <div className="mb-16">
          <h2 className="mb-8">El problema</h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded">
            <p className="text-lg text-gray-700">
              <strong>30%</strong> de la comida producida en Argentina termina en la basura.
            </p>
            <p className="text-lg text-gray-700 mt-4">
              Mientras que <strong>41.7%</strong> de la población vive por debajo de la línea de pobreza.
            </p>
          </div>
        </div>

        {/* The Solution */}
        <div>
          <h2 className="mb-8">Nuestra solución</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-green-50 p-8 rounded-lg border border-green-200">
              <div className="text-5xl mb-4">🥗</div>
              <h3>Comida rescatada</h3>
              <p className="text-gray-600 mt-4 text-sm">Cada compra salva comida de calidad que iba a desperdiciarse.</p>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg border border-blue-200">
              <div className="text-5xl mb-4">💚</div>
              <h3>Carbono reducido</h3>
              <p className="text-gray-600 mt-4 text-sm">Menos desperdicio = menor huella de carbono en la industria alimentaria.</p>
            </div>
            <div className="bg-purple-50 p-8 rounded-lg border border-purple-200">
              <div className="text-5xl mb-4">🤝</div>
              <h3>Impacto social</h3>
              <p className="text-gray-600 mt-4 text-sm">Comercios ganan, usuarios ahorran, planeta sonríe.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ImpactPage;
