import { Plus, Trash2 } from 'lucide-react';

export default function EducationSection({ formData, addEducation, removeEducation, updateEducation }) {
    return (
        <section>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Education</h2>
                <button
                    onClick={addEducation}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Add Education
                </button>
            </div>
            {formData.education.map((edu, eduIndex) => (
                <div key={eduIndex} className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="font-semibold text-gray-700">Education {eduIndex + 1}</h3>
                        {formData.education.length > 1 && (
                            <button
                                onClick={() => removeEducation(eduIndex)}
                                className="text-red-600 hover:text-red-700"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <input
                            type="text"
                            placeholder="Degree (e.g., B.Sc. Computer Science)"
                            value={edu.degree}
                            onChange={(e) => updateEducation(eduIndex, 'degree', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Institution Name"
                            value={edu.institution}
                            onChange={(e) => updateEducation(eduIndex, 'institution', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Year & Details (e.g., 2016 - 2021 | CGPA: 3.59)"
                            value={edu.year}
                            onChange={(e) => updateEducation(eduIndex, 'year', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            ))}
        </section>
    )
}
