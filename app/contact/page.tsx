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

export default function Contact() {
  return (
    <>
      <section className="py-16 md:py-20 bg-accent">
        <motion.div 
          className="max-w-4xl mx-auto px-6"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-primary mb-6 text-center"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Contact
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-700 text-center"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Neem contact met ons op voor een vrijblijvend gesprek
          </motion.p>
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
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div variants={fadeInUp}>
              <h2 className="text-2xl font-bold text-primary mb-6">Contactgegevens</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Bedrijfsgegevens</h3>
                  <p className="text-gray-700">Loefie Care & Sport</p>
                  <p className="text-gray-700">Eenmanszaak</p>
                  <p className="text-gray-700 mt-3">KvK-nummer: 89463773</p>
                  <p className="text-gray-700 text-sm mt-3">Branche: Maatschappelijk werk (SBI 88992)</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-50">
                <h3 className="font-semibold text-gray-900 mb-3">Werkgebied</h3>
                <p className="text-gray-700">
                  Wij zijn actief in Amsterdam en omgeving. Neem contact op om de mogelijkheden 
                  te bespreken.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h2 className="text-2xl font-bold text-primary mb-6">Stuur een bericht</h2>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                    Naam *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-gray-900 focus:outline-none focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-gray-900 focus:outline-none focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                    Telefoonnummer
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-gray-50 text-gray-900 focus:outline-none focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Bericht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-gray-900 focus:outline-none focus:bg-white transition-colors"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-primary text-white px-6 py-4 font-semibold hover:bg-opacity-90 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Verstuur bericht
                </motion.button>

                <p className="text-sm text-gray-500 text-center">
                  * Verplichte velden
                </p>
              </form>
            </motion.div>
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
            className="text-2xl font-bold text-primary mb-6 text-center"
            variants={fadeInUp}
          >
            Veelgestelde vragen
          </motion.h2>
          
          <div className="space-y-6">
            <motion.div 
              className="bg-white p-6 hover:bg-gray-50 transition-colors"
              variants={fadeInUp}
              whileHover={{ scale: 1.01 }}
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Voor wie zijn jullie diensten bedoeld?
              </h3>
              <p className="text-gray-700">
                Onze diensten zijn geschikt voor jongeren, volwassenen en ouderen. Zowel mannen als 
                vrouwen, met of zonder zorgvraag. Wij werken laagdrempelig en persoonlijk.
              </p>
            </motion.div>

            <motion.div 
              className="bg-white p-6 hover:bg-gray-50 transition-colors"
              variants={fadeInUp}
              whileHover={{ scale: 1.01 }}
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Wat voor begeleiding bieden jullie?
              </h3>
              <p className="text-gray-700">
                Wij bieden maatschappelijk werk, sport- en recreatieonderwijs, studiebegeleiding en 
                naschoolse activiteiten. Alle diensten worden afgestemd op de persoon en situatie.
              </p>
            </motion.div>

            <motion.div 
              className="bg-white p-6 hover:bg-gray-50 transition-colors"
              variants={fadeInUp}
              whileHover={{ scale: 1.01 }}
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Hoe kan ik contact opnemen?
              </h3>
              <p className="text-gray-700">
                U kunt het contactformulier op deze pagina gebruiken of rechtstreeks contact met ons 
                opnemen via de vermelde contactgegevens.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
