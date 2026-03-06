"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { MdArrowOutward } from "react-icons/md";
import { HiOutlinePhone, HiOutlineMail } from "react-icons/hi";
// components
import Blob from "@/components/Blob";
import Image from "next/image";
import Socials from "@/components/Socials";

import meImg from "@/public/my.png";

const home = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-screen flex items-start xl:items-center pt-36 xl:pt-0"
    >
      <div className="flex flex-col xl:flex-row items-center justify-between w-full">
        <div className="w-full xl:w-[550px] flex flex-col items-center xl:items-start text-center xl:text-left">
          <h1 className="h1 flex-1 mb-[28px]">
            Hi! I'm Afaf Abiyyu <br />{" "}
            <TypeAnimation
              sequence={["Web Developer", 2000, "Frontend Developer", 2000]}
              wrapper="span"
              className="text-accent"
              speed={40}
              repeat={Infinity}
              cursor={false}
            />
          </h1>
          <p className="max-w-[500px] mb-[40px]">
            I build modern, responsive, and user-friendly websites and web
            applications, focusing on clean interfaces and seamless user
            experiences using modern web technologies.
          </p>
          <button className="btn btn-sm btn-accent mb-6">
            <div className="flex items-center gap-3">
              <span>Let's Talk</span>
              <MdArrowOutward className="text-[16px]" />
            </div>
          </button>
          {/* contact */}
          <div className="flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-8 mb-8 xl:mb-0">
            <div className="flex items-center gap-4 text-lg">
              <span className="text-accent">
                <HiOutlinePhone className="text-xl" />
              </span>
              <span>+6281224236230</span>
            </div>
            <div className="flex items-center gap-4 text-lg">
              <span className="text-accent">
                <HiOutlineMail className="text-xl" />
              </span>
              <span>afafabiyyu@gmail.com</span>
            </div>
          </div>
          {/* socials */}
          <Socials
            containerStyles="flex xl:flex-col gap-6 xl:flex xl:absolute xl:top-1/2 xl:right-8 xl:transform xl:translate-x-1/2 xl:-translate-y-1/2"
            iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[44px] h-[44px] text-[22px] flex items-center justify-center rounded-full cursor-pointer"
          />
        </div>

        {/* image */}
        <div className="hidden flex-1 xl:block relative z-20">
          <Blob containerStyles="w-[560px] h-[560px]" />

          <Image
            src={meImg}
            alt="hero"
            width={300}
            height={300}
            quality={100}
            className="absolute -top-30 left-[6px]"
          />

          {/* overlay gradient */}
          <div className="w-[300px] h-[114px] top-50 absolute bottom-0 left-0 right-0 bg-linear-to-t from-primary via-primary/90 to-primary/40"></div>
        </div>
      </div>
    </motion.section>
  );
};

export default home;
