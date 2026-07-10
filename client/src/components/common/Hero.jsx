import { motion } from "framer-motion";

import Button from "../ui/Button";
import Container from "../ui/Container";

import heroImage from "../../assets/images/hero/hero.jpg";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section className="bg-[#FFF8F2] py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-[#C8743B]">
              💍 India's Premium Wedding Community
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-tight text-gray-900 lg:text-7xl">
              Celebrate
              <br />
              Every
              <span className="text-[#C8743B]">
                {" "}Love Story
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
              Share unforgettable wedding memories,
              discover beautiful venues,
              connect with trusted vendors,
              and inspire thousands of couples.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Button size="lg">
                Join Community
              </Button>

              <Button
                variant="secondary"
                size="lg"
              >
                Explore
              </Button>

            </div>
            <HeroStats />
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

           <img
            src={heroImage}
            alt="Bride and groom celebrating their wedding"
            className="h-[600px] w-full rounded-3xl object-cover shadow-2xl"
            />

          </motion.div>

        </div>
      </Container>
    </section>
  );
}