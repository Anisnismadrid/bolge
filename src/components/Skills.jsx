export const Skills = () => {
  const skillData = [
    { name: "HTML", textColor: "text-black", bgColor: "bg-red-500", percent: "88%", icon: "html.png" },
    { name: "CSS", textColor: "text-black", bgColor: "bg-blue-500", percent: "80%", icon: "css3.svg" },
    { name: "JavaScript", textColor: "text-black", bgColor: "bg-yellow-400", percent: "70%", icon: "js.png" },
    { name: "Node.js", textColor: "text-black", bgColor: "bg-green-400", percent: "86%", icon: "node.png" },
    { name: "React", textColor: "text-black", bgColor: "bg-cyan-400", percent: "80%", icon: "react.png" },
  ];

  return (
    <section id="skills" className="text-center bg-gray-700 text-white p-10 md:p-20 lg:p-40">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
        {skillData.map(skill => (
          <div key={skill.name} className="relative group flex flex-col items-center">
            <img
              src={skill.icon}
              alt={skill.name}
              className="w-16 sm:w-20 mb-2"
            />
            <p className="text-sm sm:text-base">{skill.name}</p>

            {/* Overlay */}
            <div
              className={`absolute top-0 w-16 sm:w-20 h-16 sm:h-20 ${skill.bgColor} 
              bg-opacity-80 rounded-full opacity-0 group-hover:opacity-80 
              transition flex items-center justify-center`}
            >
              <span className={`text-lg sm:text-2xl font-bold ${skill.textColor}`}>
                {skill.percent}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
