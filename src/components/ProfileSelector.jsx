import { Briefcase, Save, Plus } from 'lucide-react';

export default function ProfileSelector({ profiles, currentProfile, switchProfile, saveCurrentProfile, createNewProfile }) {
    return (
        // <div className="sticky top-0 z-20 pb-2 bg-gray-50/95 backdrop-blur-sm">
        <div className="pb-2 bg-gray-50/95 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-md p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    {/* Left Side: Label & Dropdown */}
                    <div className="flex items-center gap-3 flex-1">
                        <div className="flex items-center gap-2 shrink-0">
                            <Briefcase className="w-5 h-5 text-purple-600" />
                            <h3 className="font-semibold text-gray-700">CV Profile:</h3>
                        </div>

                        <div className="relative flex-1 max-w-xs">
                            <select
                                value={currentProfile}
                                onChange={(e) => switchProfile(e.target.value)}
                                className="w-full pl-3 pr-10 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition appearance-none cursor-pointer"
                            >
                                {Object.keys(profiles).map((profileName) => (
                                    <option key={profileName} value={profileName}>
                                        {profileName}
                                    </option>
                                ))}
                            </select>
                            {/* Custom Arrow Icon for the select */}
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Action Buttons */}
                    <div className="flex gap-2">
                        <button
                            onClick={saveCurrentProfile}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                        >
                            <Save className="w-4 h-4" />
                            Save
                        </button>
                        <button
                            onClick={createNewProfile}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                        >
                            <Plus className="w-4 h-4" />
                            New
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}