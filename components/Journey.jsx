const journey = [
  {
    years: "September 2025 - Present",
    role: "Frontend Developer",
    organization: "Komerce",
  },
  {
    years: "May 2025 - August 2025",
    role: "Frontend Developer",
    organization: "PT.Qodr Bee Berinovasi",
  },
  {
    years: "August 2024 - August 2025",
    role: "Fullstack Developer",
    organization: "Qodr.Id",
  },
];

const Journey = () => {
  return (
    <div className="flex flex-col">
      <h2>
        Education & <span className="text-accent">Experience</span>
      </h2>
      {journey.map((item, index) => {
        const { years, role, organization } = item;
        return (
          <div key={index} className="flex items-center gap-12 w-full">
            <div className="flex flex-col w-max justify-center items-center">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <div className="w-[1px] h-[180px] bg-white/10"></div>
            </div>
            <div className="max-w-[500px]">
              <p className="mb-6 text-lg text-white/50">{years}</p>
              <h4 className="h4 mb-2">{role}</h4>
              <p className="text-lg text-white/50">{organization}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Journey;
