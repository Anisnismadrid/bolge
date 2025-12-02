export const Skills = () => {
  const skillData = [
    { name: "HTML", textColor: "text-black", bgColor: "bg-red-500", percent: "88%", icon: "html.png" },
    { name: "CSS", textColor: "text-black", bgColor: "bg-blue-500", percent: "80%", icon: "css3.svg" },
    { name: "JavaScript", textColor: "text-black", bgColor: "bg-yellow-400", percent: "70%", icon: "js.png" },
    { name: "Node.js", textColor: "text-black", bgColor: "bg-green-400", percent: "86%", icon: "node.png" },
    { name: "React", textColor: "text-black", bgColor: "bg-cyan-400", percent: "80%", icon: "react.png" },
  ];

  return (
    <section id="skills" className="text-center p-40 text-white bg-gray-700">
      <h2 className="text-3xl font-bold mb-8">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
        {skillData.map(skill => (
          <div key={skill.name} className="relative group">
            <img src={skill.icon} alt={skill.name} className="mx-auto w-20" />
            <p className="mt-2">{skill.name}</p>

            {/* Overlay avec couleur dynamique */}
            <div
              className={`absolute inset-0 flex items-center justify-center ${skill.bgColor} bg-opacity-80 opacity-0 group-hover:opacity-70 transition rounded-full`}
            >
              <span className={`text-2xl font-bold ${skill.textColor}`}>
                {skill.percent}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
