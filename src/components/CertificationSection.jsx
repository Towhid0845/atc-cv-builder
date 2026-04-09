import { Plus, Trash2 } from 'lucide-react';
export default function CertificationSection({ formData, addCertification, removeCertification, updateCertification }) {
    return (
        <section>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Certifications & Training</h2>
                <button
                    onClick={addCertification}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Add Certification
                </button>
            </div>
            {formData.certifications.map((cert, certIndex) => (
                <div key={certIndex} className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="font-semibold text-gray-700">Certification {certIndex + 1}</h3>
                        {formData.certifications.length > 1 && (
                            <button
                                onClick={() => removeCertification(certIndex)}
                                className="text-red-600 hover:text-red-700"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <input
                            type="text"
                            placeholder="Certification Title"
                            value={cert.title}
                            onChange={(e) => updateCertification(certIndex, 'title', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Institution/Platform"
                            value={cert.institution}
                            onChange={(e) => updateCertification(certIndex, 'institution', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Year or Duration"
                            value={cert.year}
                            onChange={(e) => updateCertification(certIndex, 'year', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            ))}
        </section>
    )
}
