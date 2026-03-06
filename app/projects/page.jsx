"use client";
import { motion } from "framer-motion";

// swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// tabs
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    category: "frontend",
    title: "landing page",
    description: "React",
    link: "https://portofolio-abiyyu.vercel.app",
    github: "",
    tech: ["React", "Nextjs", "Tailwind", "Framer Motion"],
  },
  {
    id: 2,
    category: "fullstack",
    title: "Roadmap Fullstack",
    description:
      "Panduan ringkas dan terstruktur untuk belajar fullstack web development.",
    link: "https://roadmap-fullstack-five.vercel.app",
    github: "",
    tech: ["HTML", "JavaScript", "Tailwind", "API", "MySQL"],
  },
  {
    id: 3,
    category: "frontend",
    title: "local business",
    description: "Landing page untuk bisnis lokal dengan peta interaktif.",
    link: "https://local-business-swart.vercel.app/",
    github: "",
    tech: ["Javascript", "HTML", "CSS", "OpenStreetMap", "Leaflet"],
  },
  {
    id: 4,
    category: "frontend",
    title: "e-commerce landing page",
    description: "Landing page e-commerce dengan desain modern dan responsif.",
    link: "https://ecommerce-vue-tan.vercel.app/",
    github: "",
    tech: ["Vue", "JavaScript", "Vite", "Tailwind"],
  },
  {
    id: 5,
    category: "frontend",
    title: "Kopi Kenangan landing page",
    description: "Nextjs",
    link: "https://kopi-kenangan-theta.vercel.app/",
    github: "",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 6,
    category: "frontend",
    title: "landing",
    description: "Nextjs",
    link: "https://kopi-kenangan-theta.vercel.app/",
    github: "",
    tech: ["React", "Nextjs", "Tailwind", "Framer Motion"],
  },
  {
    id: 7,
    category: "frontend",
    title: "landing",
    description: "Nextjs",
    link: "https://kopi-kenangan-theta.vercel.app/",
    github: "",
    tech: ["React", "Nextjs", "Tailwind", "Framer Motion"],
  },
];

const categories = ["all", "frontend", "fullstack"];

const Projects = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-screen flex items-center py-24 xl:py-0"
    >
      <div className="container mx-auto w-full h-full flex flex-col justify-center">
        {/* heading */}
        <h2 className="h2 mb-6 xl:mb-12 max-w-[500px]">
          My <span className="text-accent">Projects</span>
        </h2>

        {/* tabs */}
        <Tabs
          defaultValue="all"
          className="w-full flex flex-col gap-6 xl:gap-12"
        >
          <TabsList className="flex flex-wrap gap-4 justify-center items-center h-full mb-4 xl:mb-0">
            {categories.map((category) => {
              return (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="capitalize border border-white/70 data-[state=active]:border-accent data-[state=active]:bg-accent h-[48px] px-6 rounded-full cursor-pointer"
                >
                  {category}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <div className="h-[400px] scrollbar scrollbar-thumb-accent scrollbar-track-accent/5 overflow-y-scroll xl:overflow-y-visible">
            {categories.map((category) => {
              return (
                <TabsContent key={category} value={category}>
                  <Swiper
                    modules={[Pagination]}
                    pagination={{ clickable: true, dynamicBullets: true }}
                    className="h-max xl:h-[460px]"
                  >
                    {projects
                      .filter((project) => project.category === category)
                      .map((project) => {
                        return (
                          <SwiperSlide key={project.id} className="h-full">
                            <div className="flex flex-col xl:flex-row gap-8 xl:gap-12">
                              {/* project info */}
                              <div className="w-full max-w-[380px] flex flex-col gap-6 xl:gap-8 xl:pt-6 order-2 xl:order-0">
                                <h3 className="h3">{project.title}</h3>
                                <div className="xl:mb-4 max-w-[300px] min-h-[130px]">
                                  <p className="mb-4">Technologies Used</p>
                                  <ul className="flex flex-wrap gap-4">
                                    {project.tech.map((item, index) => {
                                      return (
                                        <li
                                          key={index}
                                          className="flex items-center gap-4 bg-[#a883ff]/13 h-[28px] px-[14px] rounded-full"
                                        >
                                          {item}
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                                {/* btns */}
                                <div className="flex flex-col sm:flex-row gap-4 items-start">
                                  <Link href={project.link}>
                                    <button className="btn btn-sm btn-accent flex gap-2">
                                      <MdArrowOutward className="text-xl" />
                                      <span>Live Project</span>
                                    </button>
                                  </Link>
                                  <Link href={project.github}>
                                    <button className="btn btn-sm btn-white flex gap-2">
                                      <FaGithub className="text-xl" />
                                      <span>GitHub Repo</span>
                                    </button>
                                  </Link>
                                </div>
                              </div>
                              {/* project image */}
                              <div className="w-full h-[200px] md:h-[300px] xl:h-[320px] relative bg-pink-50/10 order-1 xl:order-0 rounded-lg overflow-hidden">
                                <Image
                                  src={`https://api.microlink.io/?url=${project.link}&screenshot=true&meta=false&embed=screenshot.url`}
                                  alt={project.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            </div>
                          </SwiperSlide>
                        );
                      })}
                  </Swiper>
                </TabsContent>
              );
            })}
          </div>
        </Tabs>
      </div>
    </motion.section>
  );
};

export default Projects;
