export default function Projects() {
  const projects = [
    {
      title: "Finance Tracker",
      description:
        "A full-stack app built with React, Node.js, and MongoDB to help users track income and expenses visually.",
      tech: "React, Node.js, MongoDB, Tailwind CSS",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern personal portfolio showcasing my skills, projects, and contact details.",
      tech: "React, Tailwind CSS",
    },
    {
      title: "Task Manager App",
      description:
        "A full-stack productivity app built using the MERN (MongoDB, Express.js, React.js, Node.js) stack. It helps users add, edit, delete, and mark tasks as complete while storing data securely in MongoDB Atlas. Features include due dates, reminders, smooth navigation via React Router, and a responsive UI using Tailwind CSS.",
      tech: "React.js, Node.js, Express.js, MongoDB Atlas, Tailwind CSS, Axios",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-10">Projects</h2>
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto px-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-100 rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <h3 className="text-2xl font-semibold text-blue-600 mb-2">
              {project.title}
            </h3>
            <p className="text-gray-600 mb-3">{project.description}</p>
            <p className="text-sm text-gray-500 italic">{project.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
