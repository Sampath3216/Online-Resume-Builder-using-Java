import { useState } from "react";
import { ResumeData } from "../ResumeBuilder";

interface SkillsFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export function SkillsForm({ data, onChange }: SkillsFormProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addSkillCategory = () => {
    const newCategory = {
      id: Date.now().toString(),
      category: "",
      items: [],
    };

    onChange({
      ...data,
      skills: [...data.skills, newCategory],
    });
    setEditingIndex(data.skills.length);
  };

  const updateSkillCategory = (index: number, field: string, value: any) => {
    const updatedSkills = [...data.skills];
    updatedSkills[index] = {
      ...updatedSkills[index],
      [field]: value,
    };

    onChange({
      ...data,
      skills: updatedSkills,
    });
  };

  const addSkillItem = (index: number) => {
    const updatedSkills = [...data.skills];
    updatedSkills[index].items.push("");
    
    onChange({
      ...data,
      skills: updatedSkills,
    });
  };

  const updateSkillItem = (categoryIndex: number, itemIndex: number, value: string) => {
    const updatedSkills = [...data.skills];
    updatedSkills[categoryIndex].items[itemIndex] = value;
    
    onChange({
      ...data,
      skills: updatedSkills,
    });
  };

  const removeSkillItem = (categoryIndex: number, itemIndex: number) => {
    const updatedSkills = [...data.skills];
    updatedSkills[categoryIndex].items.splice(itemIndex, 1);
    
    onChange({
      ...data,
      skills: updatedSkills,
    });
  };

  const removeSkillCategory = (index: number) => {
    const updatedSkills = data.skills.filter((_, i) => i !== index);
    onChange({
      ...data,
      skills: updatedSkills,
    });
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Skills</h2>
        <button
          onClick={addSkillCategory}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Skill Category
        </button>
      </div>

      {data.skills.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No skills yet. Click "Add Skill Category" to get started.</p>
          <p className="text-sm mt-2">Examples: Technical Skills, Languages, Soft Skills</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.skills.map((skillCategory, index) => (
            <div key={skillCategory.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">
                  {skillCategory.category || "New Skill Category"}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {editingIndex === index ? "Done" : "Edit"}
                  </button>
                  <button
                    onClick={() => removeSkillCategory(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {editingIndex === index ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category Name *
                    </label>
                    <input
                      type="text"
                      value={skillCategory.category}
                      onChange={(e) => updateSkillCategory(index, "category", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Programming Languages, Design Tools"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Skills
                      </label>
                      <button
                        onClick={() => addSkillItem(index)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Add Skill
                      </button>
                    </div>
                    <div className="space-y-2">
                      {skillCategory.items.map((skill, skillIndex) => (
                        <div key={skillIndex} className="flex gap-2">
                          <input
                            type="text"
                            value={skill}
                            onChange={(e) => updateSkillItem(index, skillIndex, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter a skill..."
                          />
                          <button
                            onClick={() => removeSkillItem(index, skillIndex)}
                            className="text-red-600 hover:text-red-800 px-2"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      {skillCategory.items.length === 0 && (
                        <p className="text-gray-500 text-sm">No skills added yet</p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-600">
                  {skillCategory.items.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {skillCategory.items.map((skill, i) => (
                        <span key={i} className="bg-gray-100 px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400">No skills added</p>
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
