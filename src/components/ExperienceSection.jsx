
import { Plus, Trash2 } from 'lucide-react';

export default function ExperienceSection( { formData, removeExperience, addExperience, updateExperience, addResponsibility, updateResponsibility, removeResponsibility } ) {
    return (
        <section>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Professional Experience</h2>
                <button
                    onClick={addExperience}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Add Experience
                </button>
            </div>
            {formData.experiences.map((exp, expIndex) => (
                <div key={expIndex} className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="font-semibold text-gray-700">Experience {expIndex + 1}</h3>
                        {formData.experiences.length > 1 && (
                            <button
                                onClick={() => removeExperience(expIndex)}
                                className="text-red-600 hover:text-red-700"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Job Title *"
                            value={exp.title}
                            onChange={(e) => updateExperience(expIndex, 'title', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Company Name *"
                            value={exp.company}
                            onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Start Date (e.g., Jan 2020)"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(expIndex, 'startDate', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="End Date (e.g., Dec 2022 or Present)"
                            value={exp.endDate}
                            onChange={(e) => updateExperience(expIndex, 'endDate', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-700">Responsibilities & Achievements</label>
                            <button
                                onClick={() => addResponsibility(expIndex)}
                                className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                            >
                                <Plus className="w-3 h-3" />
                                Add Point
                            </button>
                        </div>
                        {exp.responsibilities.map((resp, respIndex) => (
                            <div key={respIndex} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="• Start with an action verb (Led, Developed, Increased...)"
                                    value={resp}
                                    onChange={(e) => updateResponsibility(expIndex, respIndex, e.target.value)}
                                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                {exp.responsibilities.length > 1 && (
                                    <button
                                        onClick={() => removeResponsibility(expIndex, respIndex)}
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    )
}
