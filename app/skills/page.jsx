"use client";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";

const skills = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vue.js",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "JWT Auth",
      "Prisma ORM",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Figma",
      "VS Code",
      "Vercel",
      "Vite",
      "npm",
    ],
  },
];

const Skills = () => {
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
        <div className="flex flex-col w-full h-[680px] pt-20">
          <ScrollArea className="w-full h-[460px]">
            {/* title */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <p className="h2">My Skills</p>
            </div>

            <h2 className="h2 mb-10">
              Technologies <span className="text-accent">I Use</span>
            </h2>

            {/* grid skills */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="border border-white/10 rounded-xl p-6 hover:border-accent transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold mb-4 text-accent">
                    {skill.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {skill.items.map((item, i) => (
                      <div
                        key={i}
                        className="text-sm bg-white/5 hover:bg-accent hover:text-black transition-all duration-300 px-3 py-2 rounded-lg text-center cursor-default"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
