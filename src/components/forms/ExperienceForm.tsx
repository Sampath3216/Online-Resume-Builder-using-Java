import { useState } from "react";
import { ResumeData } from "../ResumeBuilder";

interface ExperienceFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addExperience = () => {
    const newExperience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      achievements: [],
    };

    onChange({
      ...data,
      experience: [...data.experience, newExperience],
    });
    setEditingIndex(data.experience.length);
  };

  const updateExperience = (index: number, field: string, value: any) => {
    const updatedExperience = [...data.experience];
    updatedExperience[index] = {
      ...updatedExperience[index],
      [field]: value,
    };

    onChange({
      ...data,
      experience: updatedExperience,
    });
  };

  const addAchievement = (index: number) => {
    const updatedExperience = [...data.experience];
    updatedExperience[index].achievements.push("");
    
    onChange({
      ...data,
      experience: updatedExperience,
    });
  };

  const updateAchievement = (expIndex: number, achIndex: number, value: string) => {
    const updatedExperience = [...data.experience];
    updatedExperience[expIndex].achievements[achIndex] = value;
    
    onChange({
      ...data,
      experience: updatedExperience,
    });
  };

  const removeAchievement = (expIndex: number, achIndex: number) => {
    const updatedExperience = [...data.experience];
    updatedExperience[expIndex].achievements.splice(achIndex, 1);
    
    onChange({
      ...data,
      experience: updatedExperience,
    });
  };

  const removeExperience = (index: number) => {
    const updatedExperience = data.experience.filter((_, i) => i !== index);
    onChange({
      ...data,
      experience: updatedExperience,
    });
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Work Experience</h2>
        <button
          onClick={addExperience}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Experience
        </button>
      </div>

      {data.experience.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No work experience yet. Click "Add Experience" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.experience.map((exp, index) => (
            <div key={exp.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">
                  {exp.position || "New Position"} {exp.company && `at ${exp.company}`}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {editingIndex === index ? "Done" : "Edit"}
                  </button>
                  <button
                    onClick={() => removeExperience(index)}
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
                        Company *
                      </label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperience(index, "company", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Company Name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Position *
                      </label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateExperience(index, "position", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Job Title"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date *
                      </label>
                      <input
                        type="month"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(index, "startDate", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <div className="space-y-2">
                        <input
                          type="month"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(index, "endDate", e.target.value)}
                          disabled={exp.current}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        />
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => {
                              updateExperience(index, "current", e.target.checked);
                              if (e.target.checked) {
                                updateExperience(index, "endDate", "");
                              }
                            }}
                            className="mr-2"
                          />
                          <span className="text-sm text-gray-600">Currently working here</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Job Description *
                    </label>
                    <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(index, "description", e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Describe your role and responsibilities..."
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Key Achievements
                      </label>
                      <button
                        onClick={() => addAchievement(index)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Add Achievement
                      </button>
                    </div>
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex gap-2">
                          <input
                            type="text"
                            value={achievement}
                            onChange={(e) => updateAchievement(index, achIndex, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Describe a key achievement..."
                          />
                          <button
                            onClick={() => removeAchievement(index, achIndex)}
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
                  <p>{exp.startDate} - {exp.current ? "Present" : exp.endDate}</p>
                  <p className="mt-1">{exp.description}</p>
                  {exp.achievements.length > 0 && (
                    <ul className="mt-2 list-disc list-inside">
                      {exp.achievements.slice(0, 2).map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                      {exp.achievements.length > 2 && (
                        <li>... and {exp.achievements.length - 2} more</li>
                      )}
                    </ul>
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
