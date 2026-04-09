import { Plus, Trash2, GripVertical } from 'lucide-react';

export default function SkillSection({ formData, addSkillCategory, removeSkillCategory, addSkill, removeSkill, updateSkill, handleDragStart, handleDragOver, handleDrop, handleDragEnter, handleDragEnd, draggedItem }) {
    return (
        <section>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Technical Skills</h2>
                <button
                    onClick={addSkillCategory}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Add Category
                </button>
            </div>

            {Object.entries(formData.skills).map(([category, skillList], catIndex) => (
                <div key={catIndex} className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-gray-700">{category}</h3>
                        <div className="flex gap-2">
                            <button
                                onClick={() => addSkill(category)}
                                className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                            >
                                <Plus className="w-3 h-3" />
                                Add Skill
                            </button>
                            {Object.keys(formData.skills).length > 1 && (
                                <button
                                    onClick={() => removeSkillCategory(category)}
                                    className="text-red-600 hover:text-red-700"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {skillList.map((skill, skillIndex) => (
                            <div
                                key={skillIndex}
                                onDragEnter={(e) => handleDragEnter(e, category, skillIndex)}
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                className={`flex gap-2 items-center p-2 rounded-lg transition-all duration-300 ease-in-out ${draggedItem?.category === category && draggedItem?.index === skillIndex
                                    ? 'bg-blue-100 border-2 border-blue-400 opacity-50'
                                    : 'hover:bg-blue-50 border-2 border-transparent opacity-100'
                                    }`}
                            >
                                <div
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, category, skillIndex)}
                                    onDragEnd={handleDragEnd}
                                    className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 flex-shrink-0"
                                    title="Drag to reorder"
                                >
                                    <GripVertical className="w-5 h-5" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Skill (e.g., React.js)"
                                    value={skill}
                                    onChange={(e) => updateSkill(category, skillIndex, e.target.value)}
                                    className="flex-1 min-w-0 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                {skillList.length > 1 && (
                                    <button
                                        onClick={() => removeSkill(category, skillIndex)}
                                        className="text-red-600 hover:text-red-700 flex-shrink-0"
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
