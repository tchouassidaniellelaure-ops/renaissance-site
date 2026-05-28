export default function MotivationCards() {
  const cards = [
    {
      title: "Force intérieure",
      text: "Même après les moments difficiles, tu possèdes encore une lumière intérieure.",
    },
    {
      title: "Recommencer",
      text: "Tu as le droit de recommencer autant de fois que nécessaire.",
    },
    {
      title: "Espoir",
      text: "Chaque jour peut devenir le début d’une nouvelle vie.",
    },
  ];

  return (
    <section className="px-6 py-24 bg-black text-white">

      <div className="text-center mb-16">
        <p className="uppercase tracking-[0.3em] text-purple-400 text-sm mb-4">
          Motivation
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Messages pour toi
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {cards.map((card, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/70 backdrop-blur p-8 hover:scale-105 transition duration-500"
          >

            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

            <div className="relative z-10">

              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-6">
                ✨
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {card.title}
              </h3>

              <p className="text-gray-300 leading-8">
                {card.text}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}