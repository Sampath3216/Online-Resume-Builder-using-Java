import { useState } from "react";
import { ResumeData } from "../ResumeBuilder";

interface ProjectsFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export function ProjectsForm({ data, onChange }: ProjectsFormProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addProject = () => {
    const newProject = {
      id: Date.now().toString(),
      name: "",
      description: "",
      technologies: [],
      url: "",
      startDate: "",
      endDate: "",
    };

    onChange({
      ...data,
      projects: [...data.projects, newProject],
    });
    setEditingIndex(data.projects.length);
  };

  const updateProject = (index: number, field: string, value: any) => {
    const updatedProjects = [...data.projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value,
    };

    onChange({
      ...data,
      projects: updatedProjects,
    });
  };

  const addTechnology = (index: number) => {
    const updatedProjects = [...data.projects];
    updatedProjects[index].technologies.push("");
    
    onChange({
      ...data,
      projects: updatedProjects,
    });
  };

  const updateTechnology = (projectIndex: number, techIndex: number, value: string) => {
    const updatedProjects = [...data.projects];
    updatedProjects[projectIndex].technologies[techIndex] = value;
    
    onChange({
      ...data,
      projects: updatedProjects,
    });
  };

  const removeTechnology = (projectIndex: number, techIndex: number) => {
    const updatedProjects = [...data.projects];
    updatedProjects[projectIndex].technologies.splice(techIndex, 1);
    
    onChange({
      ...data,
      projects: updatedProjects,
    });
  };

  const removeProject = (index: number) => {
    const updatedProjects = data.projects.filter((_, i) => i !== index);
    onChange({
      ...data,
      projects: updatedProjects,
    });
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Projects</h2>
        <button
          onClick={addProject}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Project
        </button>
      </div>

      {data.projects.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No projects yet. Click "Add Project" to showcase your work.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.projects.map((project, index) => (
            <div key={project.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">
                  {project.name || "New Project"}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {editingIndex === index ? "Done" : "Edit"}
                  </button>
                  <button
                    onClick={() => removeProject(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {editingIndex === index ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Project Name *
                      </label>
                      <input
                        type="text"
                        value={project.name}
                        onChange={(e) => updateProject(index, "name", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Project Name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Project URL
                      </label>
                      <input
                        type="url"
                        value={project.url || ""}
                        onChange={(e) => updateProject(index, "url", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://github.com/username/project"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="month"
                        value={project.startDate}
                        onChange={(e) => updateProject(index, "startDate", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        type="month"
                        value={project.endDate}
                        onChange={(e) => updateProject(index, "endDate", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea
                      value={project.description}
                      onChange={(e) => updateProject(index, "description", e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Describe the project, its purpose, and your role..."
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Technologies Used
                      </label>
                      <button
                        onClick={() => addTechnology(index)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Add Technology
                      </button>
                    </div>
                    <div className="space-y-2">
                      {project.technologies.map((tech, techIndex) => (
                        <div key={techIndex} className="flex gap-2">
                          <input
                            type="text"
                            value={tech}
                            onChange={(e) => updateTechnology(index, techIndex, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., React, Node.js, MongoDB"
                          />
                          <button
                            onClick={() => removeTechnology(index, techIndex)}
                            className="text-red-600 hover:text-red-800 px-2"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-600">
                  <p>{project.startDate} - {project.endDate}</p>
                  <p className="mt-1">{project.description}</p>
                  {project.technologies.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {project.url && (
                    <p className="mt-1">
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        View Project
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
