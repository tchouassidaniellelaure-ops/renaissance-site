import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden flex flex-col items-center justify-center text-center px-6 py-32 bg-black">

      {/* Glow background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl top-[-100px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <p className="uppercase tracking-[0.3em] text-sm text-purple-300 mb-6">
          Motivation • Reconstruction • Espoir
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
          Renaissance
          <span className="block text-purple-400">
            Intérieure
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 leading-9 mb-12">
          Un espace chaleureux et humain pour t’aider à retrouver confiance,
          guérir intérieurement et reprendre ta vie en main après les épreuves.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-6 justify-center">

          <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-2xl">
            Commencer maintenant
          </button>

          <button className="border border-white/30 px-8 py-4 rounded-full hover:bg-white/10 transition duration-300">
            Découvrir mon histoire
          </button>

        </div>

        {/* Quote */}
        <p className="mt-16 text-gray-400 italic text-lg">
          “Même après les nuits les plus sombres,
          une nouvelle vie peut commencer.”
        </p>

      </motion.div>

    </section>
  );
}