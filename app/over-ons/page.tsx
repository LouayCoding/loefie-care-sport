"use client";

import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function OverOns() {
  return (
    <>
      <section className="py-16 md:py-20 bg-accent">
        <motion.div 
          className="max-w-4xl mx-auto px-6"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-center">
            Over Loefie Care & Sport
          </h1>
        </motion.div>
      </section>

      <section className="py-16 md:py-20">
        <motion.div 
          className="max-w-4xl mx-auto px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="prose prose-lg max-w-none">
            <motion.p 
              className="text-lg text-gray-700 leading-relaxed mb-6"
              variants={fadeInUp}
            >
              <strong>Loefie Care & Sport</strong> is een eenmanszaak gevestigd in Amsterdam en actief 
              binnen de sector maatschappelijk werk, gecombineerd met sport en educatie. Wij bieden 
              begeleiding, ondersteuning en sportieve activiteiten voor jongeren en volwassenen.
            </motion.p>

            <motion.p 
              className="text-lg text-gray-700 leading-relaxed mb-6"
              variants={fadeInUp}
            >
              Onze dienstverlening richt zich op het versterken van welzijn, ontwikkeling en participatie. 
              Dit doen wij door zorg en beweging op een toegankelijke en persoonlijke manier te combineren.
            </motion.p>

            <motion.h2 
              className="text-3xl font-bold text-primary mt-12 mb-6"
              variants={fadeInUp}
            >
              Wat wij doen
            </motion.h2>
            
            <motion.div className="space-y-6" variants={staggerContainer}>
              <motion.div variants={fadeInUp}>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Maatschappelijk werk</h3>
                <p className="text-gray-700 leading-relaxed">
                  Begeleiding voor jongeren en volwassenen met een hulpvraag, gericht op structuur, 
                  ontwikkeling en welzijn.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Sport- en recreatieonderwijs</h3>
                <p className="text-gray-700 leading-relaxed">
                  Beweegactiviteiten en sportlessen die bijdragen aan fysieke en mentale gezondheid.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Studiebegeleiding & vorming</h3>
                <p className="text-gray-700 leading-relaxed">
                  Ondersteuning bij leren, persoonlijke ontwikkeling en sociale vaardigheden.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Naschoolse activiteiten</h3>
                <p className="text-gray-700 leading-relaxed">
                  Actieve en begeleide activiteiten in een veilige en stimulerende omgeving.
                </p>
              </motion.div>
            </motion.div>

            <p className="text-gray-600 mt-6 italic">
              Alle diensten worden afgestemd op de persoon en situatie.
            </p>

            <h2 className="text-3xl font-bold text-primary mt-12 mb-6">Voor wie</h2>
            
            <p className="text-lg text-gray-700 mb-4">Onze diensten zijn geschikt voor:</p>
            
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Jongeren</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Volwassenen en ouderen</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Mannen en vrouwen</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Mensen met of zonder zorgvraag</span>
              </li>
            </ul>

            <p className="text-gray-600 mt-6">Wij werken laagdrempelig en persoonlijk.</p>

            <h2 className="text-3xl font-bold text-primary mt-12 mb-6">Onze aanpak</h2>
            
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Persoonlijke begeleiding</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Duidelijke structuur</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Betrouwbare en professionele werkwijze</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 text-xl">•</span>
                <span>Focus op ontwikkeling en zelfredzaamheid</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <motion.div 
          className="max-w-4xl mx-auto px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl font-bold text-primary mb-8"
            variants={fadeInUp}
          >
            Bedrijfsgegevens
          </motion.h2>
          
          <motion.div 
            className="bg-white p-8 hover:bg-gray-50 transition-colors"
            variants={fadeInUp}
            whileHover={{ scale: 1.01 }}
          >
            <div className="space-y-3 text-gray-700">
              <p><strong>Loefie Care & Sport</strong></p>
              <p>Eenmanszaak</p>
              
              <div className="pt-4">
                <p className="font-semibold text-gray-900 mb-2">Registratie</p>
                <p>KvK-nummer: 89463773</p>
              </div>

              <div className="pt-4">
                <p className="font-semibold text-gray-900 mb-2">Branche</p>
                <p>Maatschappelijk werk (SBI 88992)</p>
              </div>

              <div className="pt-6 text-sm text-gray-500 italic">
                <p>Laatst bijgewerkt: 13 januari 2026</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
