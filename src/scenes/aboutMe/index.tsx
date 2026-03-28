import { SelectedPage } from "@/shared/types";
import { motion } from "framer-motion";

type Props = {
  setSelectedPage: (value: SelectedPage) => void;
}

const AboutMe = ( {setSelectedPage} : Props) => {
  return (
    <section id="omnie" className="w-full bg-primary-100 py-30">
      <motion.div className="mx-auto w-5/6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={{
          hidden: { opacity: 0, y: -100 },
          visible: { opacity: 1, y: 0 },
                }}
        onViewportEnter={() => setSelectedPage(SelectedPage.Omnie)}
      >
        <div className="md:w-3/5 items-center justify-center md:mx-auto">
          <h2 className="sm:text-3xl md:text-5xl font-bold">Twoja kondycja, 
            <span className="text-rose-700">Twój rytm.</span>
          </h2>
          <p className="my-2">
            Hej. Nazywam sie Anita. Jestem certyfikowanym trenerem personalnym, który wierzy w to, że prawdziwa forma zaczyna się w głowie.
            <br></br>
            <br></br>
            Trening to dla mnie coś więcej niż tylko ćwiczenia — to proces budowania dyscypliny, pewności siebie i kontroli nad własnym ciałem.
            Specjalizuję się w treningu siłowym oraz kalistenice, ucząc, jak świadomie pracować z własnym ciałem, krok po kroku, bez skrótów i 
            fałszywych obietnic. Doskonale rozumiem drogę od podstaw, błędy, frustrację i momenty zwątpienia — ale też satysfakcję, która przychodzi z każdym małym postępem.
         </p>
        </div>
      </motion.div>
    </section>
  )
}

export default AboutMe;