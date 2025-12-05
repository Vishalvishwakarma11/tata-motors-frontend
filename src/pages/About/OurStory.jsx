import { motion } from "framer-motion";
import About from "../../assets/images/brand-story/aboutus/About-us.avif";
import showroom from "../../assets/images/brand-story/aboutus/showroom.avif";

const OurStory = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-10 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight">
              ABOUT US
            </h1>
            <div className="w-32 h-1.5 bg-red-600 mx-auto mt-8 rounded-full"></div>
          </motion.div>
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-16 items-start mb-24"
          >
            <div className="space-y-7 text-gray-700 text-lg leading-relaxed">
              <h2 className="text-4xl font-bold text-gray-900">Who We Are.</h2>
              <p className="text-5xl font-extrabold text-red-600 underline leading-tight">
                Allied Motors
              </p>
              <p>
                Allied Motors was founded in <b>1993</b> in Port-Louis
                (Mauritius) by <strong>Mr James Ngan</strong> and{" "}
                <strong>Mr Philip Ah-Chuen</strong>. We dedicated ourselves into
                representing, promoting, selling and till now, we are proud that
                the company sold over seven thousand new vehicles with numerous
                satisfied customers.
              </p>
              <p>
                In 2008, the headquarter was moved into a bigger showroom in
                Réduit. And since 2012, Allied Motors is the sole importer and
                representative of the Audi and SEAT brands in Mauritius, and we
                do continue to commit ourselves to thrive in the automotive
                sector.
              </p>
            </div>
            <div className="bg-gray-200 border-2 border-dashed rounded-2xl w-full h-96 md:h-full min-h-96">
              <img
                src={About}
                alt="Allied Motors Showroom"
                className="w-full h-full object-contain rounded-2xl"
              />
            </div>
          </motion.section>
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-900 text-white py-20 px-12 rounded-3xl shadow-2xl my-20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-red-600 opacity-5"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Our Mission
              </h2>
              <p className="text-2xl md:text-3xl leading-relaxed max-w-4xl mx-auto font-light">
                We offer/provide/promote unique driving experience and lifestyle
                through innovative products and services
              </p>
            </div>
          </motion.div>
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-16 items-start"
          >
            <div className="order-2 md:order-1 bg-gray-200 border-2 border-dashed rounded-2xl w-full h-96 md:h-full min-h-96">
              <img
                src={showroom}
                alt="show room"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="order-1 md:order-2 space-y-7 text-gray-700 text-lg leading-relaxed">
              <h2 className="text-4xl font-bold text-gray-900 underline">
                Tata Motors
              </h2>
              <p>
                At Tata Motors, it’s never just about creating a new car; it’s
                about crafting a new experience. We’re driven to make every
                journey joyful and every drive memorable. By bringing innovation
                to every category, we continue to evolve with pride in our
                design, our technology, and our unwavering commitment to your
                safety.
              </p>
              <p>
                Because with Tata Motors, every drive is designed to feel New
                Forever.
              </p>
              <p>
                The journey with Allied Motors began on 26 th March 2025 with
                our latest range of EV SUV’s and hatchback making their
                appearance in the diverse county of Mauritius.
              </p>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default OurStory;
