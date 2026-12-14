import { useState } from "react";
import { ResumeData } from "../ResumeBuilder";

interface CertificationsFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export function CertificationsForm({ data, onChange }: CertificationsFormProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addCertification = () => {
    const newCertification = {
      id: Date.now().toString(),
      name: "",
      issuer: "",
      date: "",
      url: "",
    };

    onChange({
      ...data,
      certifications: [...data.certifications, newCertification],
    });
    setEditingIndex(data.certifications.length);
  };

  const updateCertification = (index: number, field: string, value: string) => {
    const updatedCertifications = [...data.certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [field]: value,
    };

    onChange({
      ...data,
      certifications: updatedCertifications,
    });
  };

  const removeCertification = (index: number) => {
    const updatedCertifications = data.certifications.filter((_, i) => i !== index);
    onChange({
      ...data,
      certifications: updatedCertifications,
    });
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Certifications</h2>
        <button
          onClick={addCertification}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Certification
        </button>
      </div>

      {data.certifications.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No certifications yet. Click "Add Certification" to showcase your credentials.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.certifications.map((cert, index) => (
            <div key={cert.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">
                  {cert.name || "New Certification"}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {editingIndex === index ? "Done" : "Edit"}
                  </button>
                  <button
                    onClick={() => removeCertification(index)}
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
                      Certification Name *
                    </label>
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) => updateCertification(index, "name", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="AWS Certified Solutions Architect"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Issuing Organization *
                    </label>
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => updateCertification(index, "issuer", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Amazon Web Services"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date Obtained *
                    </label>
                    <input
                      type="month"
                      value={cert.date}
                      onChange={(e) => updateCertification(index, "date", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Credential URL
                    </label>
                    <input
                      type="url"
                      value={cert.url || ""}
                      onChange={(e) => updateCertification(index, "url", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://credly.com/badges/..."
                    />
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-600">
                  <p><strong>{cert.issuer}</strong></p>
                  <p>{cert.date}</p>
                  {cert.url && (
                    <p>
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        View Credential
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
