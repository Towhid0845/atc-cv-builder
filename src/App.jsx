import { Download, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';
import { defaultProfiles } from './utils/cv-templates';
import { generateCVHTML } from './utils/cv-templates';
import ProfileSelector from './components/ProfileSelector';
import PersonalInfo from './components/PersonalInfo';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import SkillSection from './components/SkillSection';
import CertificationSection from './components/CertificationSection';
export default function ATSCVBuilder() {

  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem('cvProfiles');
    return saved ? JSON.parse(saved) : defaultProfiles;
  });

  const [currentProfile, setCurrentProfile] = useState('Software Engineer');
  const [formData, setFormData] = useState(profiles[currentProfile]);
  const [showPreview, setShowPreview] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  useEffect(() => {
    localStorage.setItem('cvProfiles', JSON.stringify(profiles));
  }, [profiles]);

  const switchProfile = (profileName) => {
    setCurrentProfile(profileName);
    setFormData(profiles[profileName]);
    setShowPreview(false);
  };

  const saveCurrentProfile = () => {
    const newProfiles = { ...profiles, [currentProfile]: formData };
    setProfiles(newProfiles);
    alert(`✅ Profile "${currentProfile}" saved successfully!`);
  };

  const createNewProfile = () => {
    const profileName = prompt('Enter new profile name (e.g., "Backend Developer"):');
    if (profileName && profileName.trim() && !profiles[profileName.trim()]) {
      const newProfiles = { ...profiles, [profileName.trim()]: { ...formData } };
      setProfiles(newProfiles);
      setCurrentProfile(profileName.trim());
      alert(`✅ New profile "${profileName.trim()}" created!`);
    } else if (profiles[profileName?.trim()]) {
      alert('⚠️ Profile with this name already exists!');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experiences: [...formData.experiences, { title: '', company: '', startDate: '', endDate: '', responsibilities: [''] }]
    });
  };

  const removeExperience = (index) => {
    const newExperiences = formData.experiences.filter((_, i) => i !== index);
    setFormData({ ...formData, experiences: newExperiences });
  };

  const updateExperience = (index, field, value) => {
    const newExperiences = [...formData.experiences];
    newExperiences[index][field] = value;
    setFormData({ ...formData, experiences: newExperiences });
  };

  const addResponsibility = (expIndex) => {
    const newExperiences = [...formData.experiences];
    newExperiences[expIndex].responsibilities.push('');
    setFormData({ ...formData, experiences: newExperiences });
  };

  const removeResponsibility = (expIndex, respIndex) => {
    const newExperiences = [...formData.experiences];
    newExperiences[expIndex].responsibilities = newExperiences[expIndex].responsibilities.filter((_, i) => i !== respIndex);
    setFormData({ ...formData, experiences: newExperiences });
  };

  const updateResponsibility = (expIndex, respIndex, value) => {
    const newExperiences = [...formData.experiences];
    newExperiences[expIndex].responsibilities[respIndex] = value;
    setFormData({ ...formData, experiences: newExperiences });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { degree: '', institution: '', year: '' }]
    });
  };

  const removeEducation = (index) => {
    const newEducation = formData.education.filter((_, i) => i !== index);
    setFormData({ ...formData, education: newEducation });
  };

  const updateEducation = (index, field, value) => {
    const newEducation = [...formData.education];
    newEducation[index][field] = value;
    setFormData({ ...formData, education: newEducation });
  };

  const addCertification = () => {
    setFormData({
      ...formData,
      certifications: [...formData.certifications, { title: '', institution: '', year: '' }]
    });
  };

  const removeCertification = (index) => {
    const newCertifications = formData.certifications.filter((_, i) => i !== index);
    setFormData({ ...formData, certifications: newCertifications });
  };

  const updateCertification = (index, field, value) => {
    const newCertifications = [...formData.certifications];
    newCertifications[index][field] = value;
    setFormData({ ...formData, certifications: newCertifications });
  };

  const addSkill = (category) => {
    const newSkills = { ...formData.skills };
    newSkills[category].push('');
    setFormData({ ...formData, skills: newSkills });
  };

  const removeSkill = (category, index) => {
    const newSkills = { ...formData.skills };
    newSkills[category] = newSkills[category].filter((_, i) => i !== index);
    setFormData({ ...formData, skills: newSkills });
  };

  const updateSkill = (category, index, value) => {
    const newSkills = { ...formData.skills };
    newSkills[category][index] = value;
    setFormData({ ...formData, skills: newSkills });
  };

  const handleDragStart = (e, category, index) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('dragCategory', category);
    e.dataTransfer.setData('dragIndex', index);
    setDraggedItem({ category, index });
  };

  const handleDragEnter = (e, category, dropIndex) => {
    e.preventDefault();

    if (!draggedItem || draggedItem.category !== category) return;

    const dragIndex = draggedItem.index;

    if (dragIndex !== dropIndex) {
      const newSkills = { ...formData.skills };
      const [movedSkill] = newSkills[category].splice(dragIndex, 1);
      newSkills[category].splice(dropIndex, 0, movedSkill);
      setFormData({ ...formData, skills: newSkills });
      setDraggedItem({ category, index: dropIndex });
    }
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const addSkillCategory = () => {
    const categoryName = prompt('Enter new skill category name:');
    if (categoryName && categoryName.trim()) {
      const newSkills = { ...formData.skills };
      newSkills[categoryName.trim()] = [''];
      setFormData({ ...formData, skills: newSkills });
    }
  };

  const removeSkillCategory = (category) => {
    const newSkills = { ...formData.skills };
    delete newSkills[category];
    setFormData({ ...formData, skills: newSkills });
  };

  const downloadPDF = () => {
    const html = generateCVHTML(formData);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(html);
    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.print();
    };
  };

  const downloadHTML = () => {
    const html = generateCVHTML(formData);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.fullName.replace(/\s+/g, '_')}_CV.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">

        <ProfileSelector profiles={profiles} currentProfile={currentProfile} switchProfile={switchProfile} saveCurrentProfile={saveCurrentProfile} createNewProfile={createNewProfile} />

        <div className="bg-white rounded-lg shadow-md p-6 pt-0 mb-6 mt-4">
          <div className="flex items-center justify-between mb-6 sticky top-0 z-20 py-6 bg-white backdrop-blur-sm border-b border-gray-200">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-800">ATS-Friendly CV Builder</h1>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                {showPreview ? 'Edit' : 'Preview'}
              </button>
              <button
                onClick={downloadHTML}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                <Download className="w-4 h-4" />
                HTML
              </button>
              <button
                onClick={downloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Download className="w-4 h-4" />
                PDF
              </button>
            </div>
          </div>

          {!showPreview ? (
            <div className="space-y-6">

              <PersonalInfo formData={formData} handleInputChange={handleInputChange} />
              <ExperienceSection formData={formData} removeExperience={removeExperience} addExperience={addExperience} updateExperience={updateExperience} addResponsibility={addResponsibility} updateResponsibility={updateResponsibility} removeResponsibility={removeResponsibility} />
              <EducationSection formData={formData} addEducation={addEducation} removeEducation={removeEducation} updateEducation={updateEducation} />
              <SkillSection formData={formData} addSkillCategory={addSkillCategory} removeSkillCategory={removeSkillCategory} addSkill={addSkill} removeSkill={removeSkill} updateSkill={updateSkill} handleDragStart={handleDragStart} handleDragOver={handleDragOver} handleDrop={handleDrop} handleDragEnter={handleDragEnter} handleDragEnd={handleDragEnd} draggedItem={draggedItem} />
              <CertificationSection formData={formData} addCertification={addCertification} removeCertification={removeCertification} updateCertification={updateCertification} />  
            </div>
          ) : (
            <div className="bg-white p-8 border border-gray-200 rounded-lg">
              <div dangerouslySetInnerHTML={{ __html: generateCVHTML(formData) }} />
            </div>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          <h3 className="font-semibold mb-2">💼 Multiple CV Profiles:</h3>
          <ul className="list-disc list-inside space-y-1 mb-3">
            <li>Switch between 4 pre-configured profiles for different job roles</li>
            <li>Click "Save Profile" to save your edits to the current profile</li>
            <li>Create custom profiles with "New Profile" button</li>
            <li>All profiles are saved in your browser (localStorage)</li>
          </ul>
          <h3 className="font-semibold mb-2">💡 Download Instructions:</h3>
          <ul className="list-disc list-inside space-y-1 mb-3">
            <li><strong>PDF Button:</strong> Opens print dialog → Select "Save as PDF" → <strong>IMPORTANT: Uncheck "Headers and footers"</strong> in More Settings → Save</li>
            <li><strong>HTML Button:</strong> Download HTML → Open in browser → Ctrl+P (or Cmd+P on Mac) → Save as PDF with headers/footers disabled</li>
          </ul>
          <h3 className="font-semibold mb-2">💡 ATS Tips:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use action verbs: Led, Developed, Implemented, Increased, Managed, Built</li>
            <li>Quantify achievements: "Improved performance by 25%" instead of "Improved performance"</li>
            <li>Tailor your CV for each job by switching profiles and tweaking content</li>
            <li>Include keywords from the job description you're applying to</li>
          </ul>
        </div>
      </div>
    </div>
  );
}