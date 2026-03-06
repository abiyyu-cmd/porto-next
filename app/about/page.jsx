"use client";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";

// components
import Stats from "@/components/Stats";
import Info from "@/components/Info";
import Journey from "@/components/Journey";
import meImg from "@/public/my.png";
import Blob from "@/components/Blob";
import Socials from "@/components/Socials";

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="h-screen flex items-center"
    >
      <div className="container mx-auto px-0">
        <div className="flex flex-col xl:flex-row items-center gap-24 w-full h-[680px]">
          {/* img & social */}
          <div className="hidden xl:flex flex-col w-full h-[460px] pt-14 max-w-[430px] relative">
            <Image
              src={meImg}
              alt="avatar"
              width={300}
              height={300}
              className="z-20 -top-20 relative"
            />
            {/* overlay */}
            <div className="w-full h-[60px] absolute left-0 top-[350px] right-0 bg-gradient-to-t from-primary via-primary/90 z-30"></div>

            {/* blob */}
            <div className="absolute top-[70px] -left-[1px] z-10">
              <Blob containerStyles="w-[420px] h-[420px]" />
            </div>

            {/* socials */}
            <Socials
              containerStyles="flex gap-4 z-40 w-max relative -top-20 transform translate-x-[30px]"
              iconStyles="w-[48px] h-[48px] text-[22px] text-accent hover:text-accent-hover transition-all flex items-center justify-center rounded-full cursor-pointer"
            />
          </div>
          {/* text */}
          <ScrollArea className="w-full h-[460px]">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <p>About me</p>
              </div>
              <h2 className="h2 mb-6">
                <span className="text-accent">Afaf </span>Abiyyu
              </h2>
              <p className="max-w-[540px] mb-12">
                {" "}
                I specialize in frontend development while having solid
                experience in full-stack workflows, focusing on responsive UI,
                smooth user experiences, and reliable backend integration using
                modern web technologies.
              </p>
            </div>
            <div className="flex flex-col items-start gap-16">
              <Stats />
              <Info />
              <Journey />
            </div>
          </ScrollArea>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
