export default function ProjectSidebar({
  projects,
  activeProject,
  setActiveProject,
}) {
  return (
    <div className="w-[320px] border-r border-slate-200 bg-white overflow-auto">
      <div className="p-5">
        <h2 className="text-sm uppercase tracking-wide text-slate-400">
          Projects
        </h2>

        <div className="mt-5 space-y-3">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(project)}
              className={`w-full rounded-2xl p-4 text-left border transition ${
                activeProject?.id === project.id
                  ? "bg-slate-100 border-slate-300"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <p className="font-semibold">
                {project.name}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                {project.sections} Sections
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}