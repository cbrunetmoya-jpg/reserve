const AboutPage = () => {
  return (
    <main>
      <section className="section-container">
        <div className="max-w-3xl mx-auto">
          <h1 className="mb-8">Quiénes somos</h1>
          
          <p className="text-lg text-gray-600 mb-6">
            ReServe nace de una simple observación: cada día, toneladas de comida de calidad terminan en la basura porque no se vendieron. Al mismo tiempo, millones de personas buscan formas de ahorrar dinero sin resignar calidad.
          </p>

          <p className="text-lg text-gray-600 mb-8">
            Decidimos conectar estos dos mundos. Hoy, ReServe es una plataforma que beneficia a comercios, consumidores y al planeta simultáneamente.
          </p>

          {/* Valores */}
          <div className="mt-16">
            <h2 className="mb-12">Nuestros valores</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'Honestidad', desc: 'Transparencia total. Sin sorpresas.' },
                { title: 'Impacto', desc: 'Cada acción cuenta. Medimos resultados.' },
                { title: 'Accesibilidad', desc: 'Simple. Para todos. Sin fricciones.' },
                { title: 'Comunidad', desc: 'Red de gente que quiere consumir mejor.' },
              ].map((value, i) => (
                <div key={i} className="border-l-4 border-primary-500 pl-6">
                  <h3 className="mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
