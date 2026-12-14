import { useState } from "react";
import { ResumeData } from "../ResumeBuilder";

interface LanguagesFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const proficiencyLevels = [
  "Beginner",
  "Elementary",
  "Intermediate",
  "Upper Intermediate",
  "Advanced",
  "Native"
];

export function LanguagesForm({ data, onChange }: LanguagesFormProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addLanguage = () => {
    const newLanguage = {
      id: Date.now().toString(),
      language: "",
      proficiency: "Intermediate",
    };

    onChange({
      ...data,
      languages: [...data.languages, newLanguage],
    });
    setEditingIndex(data.languages.length);
  };

  const updateLanguage = (index: number, field: string, value: string) => {
    const updatedLanguages = [...data.languages];
    updatedLanguages[index] = {
      ...updatedLanguages[index],
      [field]: value,
    };

    onChange({
      ...data,
      languages: updatedLanguages,
    });
  };

  const removeLanguage = (index: number) => {
    const updatedLanguages = data.languages.filter((_, i) => i !== index);
    onChange({
      ...data,
      languages: updatedLanguages,
    });
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Languages</h2>
        <button
          onClick={addLanguage}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Language
        </button>
      </div>

      {data.languages.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No languages yet. Click "Add Language" to showcase your language skills.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.languages.map((lang, index) => (
            <div key={lang.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">
                  {lang.language || "New Language"} {lang.language && `(${lang.proficiency})`}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {editingIndex === index ? "Done" : "Edit"}
                  </button>
                  <button
                    onClick={() => removeLanguage(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {editingIndex === index ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Language *
                    </label>
                    <input
                      type="text"
                      value={lang.language}
                      onChange={(e) => updateLanguage(index, "language", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="English, Spanish, French..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Proficiency Level *
                    </label>
                    <select
                      value={lang.proficiency}
                      onChange={(e) => updateLanguage(index, "proficiency", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {proficiencyLevels.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>{lang.proficiency}</span>
                    <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ 
                          width: `${(proficiencyLevels.indexOf(lang.proficiency) + 1) * (100 / proficiencyLevels.length)}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
