"use client";

import Link from "next/link";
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
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <>
      <section className="bg-accent py-20 md:py-32">
        <motion.div 
          className="max-w-7xl mx-auto px-6 text-center"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-primary mb-6"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Begeleiding, ondersteuning en sport in Amsterdam
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Loefie Care & Sport combineert maatschappelijk werk met beweging en educatie. 
            Persoonlijke begeleiding voor jongeren en volwassenen.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link 
              href="/contact" 
              className="inline-block bg-primary text-white px-8 py-4 text-lg hover:bg-opacity-90 hover:scale-105 transition-all"
            >
              Neem contact op
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="py-16 md:py-20">
        <motion.div 
          className="max-w-6xl mx-auto px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center text-primary mb-6"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Over Loefie Care & Sport
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-700 max-w-3xl mx-auto text-center leading-relaxed"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Loefie Care & Sport is een eenmanszaak gevestigd in Amsterdam en actief binnen de sector 
            maatschappelijk werk, gecombineerd met sport en educatie. Wij bieden begeleiding, ondersteuning 
            en sportieve activiteiten voor jongeren en volwassenen.
          </motion.p>
          <motion.p 
            className="text-lg text-gray-700 max-w-3xl mx-auto text-center leading-relaxed mt-4"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Onze dienstverlening richt zich op het versterken van welzijn, ontwikkeling en participatie. 
            Dit doen wij door zorg en beweging op een toegankelijke en persoonlijke manier te combineren.
          </motion.p>
        </motion.div>
      </section>

      <section id="diensten" className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center text-primary mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Onze dienstverlening
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div 
              className="bg-white p-8 hover:bg-gray-50 transition-colors cursor-pointer"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Maatschappelijk werk</h3>
              <p className="text-gray-700 leading-relaxed">
                Begeleiding voor jongeren en volwassenen met een hulpvraag, gericht op structuur, 
                ontwikkeling en welzijn.
              </p>
            </motion.div>

            <motion.div 
              className="bg-white p-8 hover:bg-gray-50 transition-colors cursor-pointer"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Sport- en recreatieonderwijs</h3>
              <p className="text-gray-700 leading-relaxed">
                Beweegactiviteiten en sportlessen die bijdragen aan fysieke en mentale gezondheid.
              </p>
            </motion.div>

            <motion.div 
              className="bg-white p-8 hover:bg-gray-50 transition-colors cursor-pointer"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Studiebegeleiding & vorming</h3>
              <p className="text-gray-700 leading-relaxed">
                Ondersteuning bij leren, persoonlijke ontwikkeling en sociale vaardigheden.
              </p>
            </motion.div>

            <motion.div 
              className="bg-white p-8 hover:bg-gray-50 transition-colors cursor-pointer"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Naschoolse activiteiten</h3>
              <p className="text-gray-700 leading-relaxed">
                Actieve en begeleide activiteiten in een veilige en stimulerende omgeving.
              </p>
            </motion.div>
          </motion.div>

          <p className="text-center text-gray-600 mt-8 text-lg">
            Alle diensten worden afgestemd op de persoon en situatie.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <motion.div 
          className="max-w-6xl mx-auto px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center text-primary mb-12"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Voor wie
          </motion.h2>
          
          <div className="max-w-2xl mx-auto">
            <motion.p 
              className="text-lg text-gray-700 mb-6 text-center"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Onze diensten zijn geschikt voor:
            </motion.p>
            
            <motion.ul 
              className="space-y-4 text-lg text-gray-700"
              variants={staggerContainer}
            >
              <motion.li className="flex items-start" variants={fadeInUp}>
                <span className="text-primary mr-3 text-2xl">•</span>
                <span>Jongeren</span>
              </motion.li>
              <motion.li className="flex items-start" variants={fadeInUp}>
                <span className="text-primary mr-3 text-2xl">•</span>
                <span>Volwassenen en ouderen</span>
              </motion.li>
              <motion.li className="flex items-start" variants={fadeInUp}>
                <span className="text-primary mr-3 text-2xl">•</span>
                <span>Mannen en vrouwen</span>
              </motion.li>
              <motion.li className="flex items-start" variants={fadeInUp}>
                <span className="text-primary mr-3 text-2xl">•</span>
                <span>Mensen met of zonder zorgvraag</span>
              </motion.li>
            </motion.ul>

            <motion.p 
              className="text-center text-gray-600 mt-8 text-lg"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Wij werken laagdrempelig en persoonlijk.
            </motion.p>
          </div>
        </motion.div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center text-primary mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Onze aanpak
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div className="text-center" variants={fadeInUp}>
              <motion.div 
                className="bg-primary text-white w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                1
              </motion.div>
              <h3 className="font-semibold text-gray-900 mb-2">Persoonlijke begeleiding</h3>
            </motion.div>

            <motion.div className="text-center" variants={fadeInUp}>
              <motion.div 
                className="bg-primary text-white w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                2
              </motion.div>
              <h3 className="font-semibold text-gray-900 mb-2">Duidelijke structuur</h3>
            </motion.div>

            <motion.div className="text-center" variants={fadeInUp}>
              <motion.div 
                className="bg-primary text-white w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                3
              </motion.div>
              <h3 className="font-semibold text-gray-900 mb-2">Betrouwbare werkwijze</h3>
            </motion.div>

            <motion.div className="text-center" variants={fadeInUp}>
              <motion.div 
                className="bg-primary text-white w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                4
              </motion.div>
              <h3 className="font-semibold text-gray-900 mb-2">Focus op ontwikkeling</h3>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-white">
        <motion.div 
          className="max-w-4xl mx-auto px-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Klaar om te starten?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Neem contact met ons op voor een vrijblijvend gesprek over de mogelijkheden.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link 
              href="/contact" 
              className="inline-block bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-opacity-90 hover:scale-105 transition-all"
            >
              Contact opnemen
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
