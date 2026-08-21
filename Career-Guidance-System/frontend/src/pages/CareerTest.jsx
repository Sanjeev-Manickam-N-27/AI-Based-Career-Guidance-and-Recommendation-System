import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ALL_SKILLS = [
  'Python', 'Java', 'C++', 'JavaScript',
  'HTML', 'CSS', 'React', 'Node.js',
  'Machine Learning', 'Deep Learning', 'Data Science', 'Pandas', 'NumPy',
  'SQL', 'MongoDB', 'Firebase',
  'Git', 'Docker',
  'AWS', 'Azure',
  'Flutter', 'Kotlin',
  'Networking', 'Ethical Hacking'
];

const getSkillIcon = (skill) => {
  const iconMap = {
    'Python': 'fa-brands fa-python',
    'Java': 'fa-brands fa-java',
    'JavaScript': 'fa-brands fa-js',
    'HTML': 'fa-brands fa-html5',
    'CSS': 'fa-brands fa-css3-alt',
    'React': 'fa-brands fa-react',
    'Node.js': 'fa-brands fa-node-js',
    'Git': 'fa-brands fa-git-alt',
    'Docker': 'fa-brands fa-docker',
    'AWS': 'fa-brands fa-aws',
    'SQL': 'fa-solid fa-database',
    'MongoDB': 'fa-solid fa-leaf',
    'Machine Learning': 'fa-solid fa-brain',
    'Deep Learning': 'fa-solid fa-network-wired',
    'Data Science': 'fa-solid fa-chart-line',
    'NumPy': 'fa-solid fa-table',
    'Pandas': 'fa-solid fa-table-list',
    'C++': 'fa-brands fa-cuttlefish',
    'Firebase': 'fa-solid fa-fire',
    'Azure': 'fa-brands fa-microsoft',
    'Flutter': 'fa-solid fa-mobile-screen',
    'Kotlin': 'fa-brands fa-android',
    'Networking': 'fa-solid fa-network-wired',
    'Ethical Hacking': 'fa-solid fa-user-secret'
  };
  return iconMap[skill] || 'fa-solid fa-code';
};

const SkillStep = ({ step, setStep, formData, setFormData }) => {
  const toggleSkill = (skill) => {
    const currentSkills = formData.skills;
    if (currentSkills.includes(skill)) {
      setFormData({ ...formData, skills: currentSkills.filter(s => s !== skill) });
    } else {
      setFormData({ ...formData, skills: [...currentSkills, skill] });
    }
  };

  const handleNext = () => {
    if (formData.skills.length === 0) {
      alert('Please select at least one skill');
      return;
    }
    setStep(prevStep => Math.min(prevStep + 1, 4));
  };

  const handleBack = () => {
    setStep(prevStep => Math.max(prevStep - 1, 1));
  };

  return (
    <div className="form-step active animate-fade-in">
      <h2 className="text-center">Select Your Skills</h2>
      <p className="text-center">What technologies do you currently know or are learning?</p>
      
      <div className="step-content">
        <div className="skills-grid">
          {ALL_SKILLS.map(skill => (
            <label key={skill} className={`skill-card ${formData.skills.includes(skill) ? 'selected' : ''}`}>
              <input 
                type="checkbox" 
                className="hidden-checkbox" 
                checked={formData.skills.includes(skill)} 
                onChange={() => toggleSkill(skill)} 
              />
              <i className={getSkillIcon(skill)} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}></i>
              <span>{skill}</span>
            </label>
          ))}
        </div>
      </div>
      
      <div className="step-actions split center">
        <button type="button" className="btn-primary" onClick={handleNext}>
          Next <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

const QuizStep = ({ step, setStep, formData, setFormData }) => {
  const handleNext = () => setStep(prevStep => Math.min(prevStep + 1, 4));
  const handleBack = () => setStep(prevStep => Math.max(prevStep - 1, 1));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-step active animate-fade-in">
      <h2 className="text-center">Aptitude & Interest Quiz</h2>
      <p className="text-center">Help us understand your preferences.</p>
      
      <div className="step-content">
        <div className="form-group quiz-question">
          <label>1. Do you enjoy working with data and finding patterns?</label>
          <label className="radio-card">
            <input type="radio" name="q1" value="1" checked={formData.q1 === '1'} onChange={handleChange} required />
            <div className="radio-content">Yes, I love it</div>
          </label>
          <label className="radio-card">
            <input type="radio" name="q1" value="0" checked={formData.q1 === '0'} onChange={handleChange} />
            <div className="radio-content">No, not really</div>
          </label>
        </div>
        
        <div className="form-group quiz-question">
          <label>2. Are you interested in building user interfaces and designs?</label>
          <label className="radio-card">
            <input type="radio" name="q2" value="1" checked={formData.q2 === '1'} onChange={handleChange} required />
            <div className="radio-content">Yes, visual design is cool</div>
          </label>
          <label className="radio-card">
            <input type="radio" name="q2" value="0" checked={formData.q2 === '0'} onChange={handleChange} />
            <div className="radio-content">I prefer backend logic</div>
          </label>
        </div>
        
        <div className="form-group quiz-question">
          <label>3. Do you want to build mobile apps for phones?</label>
          <label className="radio-card">
            <input type="radio" name="q3" value="1" checked={formData.q3 === '1'} onChange={handleChange} required />
            <div className="radio-content">Yes</div>
          </label>
          <label className="radio-card">
            <input type="radio" name="q3" value="0" checked={formData.q3 === '0'} onChange={handleChange} />
            <div className="radio-content">No</div>
          </label>
        </div>
      </div>
      
      <div className="step-actions split">
        <button type="button" className="btn-secondary" onClick={handleBack}>
          <i className="fa-solid fa-arrow-left"></i> Previous
        </button>
        <button type="button" className="btn-primary" onClick={handleNext}>
          Next <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

const ResumeStep = ({ step, setStep, formData, setFormData, processAndSaveResult }) => {
  const handleBack = () => setStep(prevStep => Math.max(prevStep - 1, 1));
  
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  return (
    <div className="form-step active animate-fade-in">
      <h2 className="text-center">Upload Resume (Optional)</h2>
      <p className="text-center">Our AI can extract skills directly from your PDF resume.</p>
      
      <div className="step-content">
        <div className="file-upload-wrapper">
          <input 
            type="file" 
            name="resume" 
            accept=".pdf" 
            className="file-input" 
            onChange={handleFileChange} 
          />
          <div className="file-upload-ui">
            <i className="fa-solid fa-cloud-arrow-up fa-3x"></i>
            <h3>Drag & Drop your PDF here</h3>
            <p>Or click to browse files</p>
            {formData.resume && <span className="file-name"><i className="fa-solid fa-file-pdf"></i> {formData.resume.name} selected</span>}
          </div>
        </div>
      </div>
      
      <div className="step-actions split">
        <button type="button" className="btn-secondary" onClick={handleBack}>
          <i className="fa-solid fa-arrow-left"></i> Previous
        </button>
        <button type="button" className="btn-primary" onClick={processAndSaveResult}>
          Submit for Analysis <i className="fa-solid fa-wand-magic-sparkles"></i>
        </button>
      </div>
    </div>
  );
};

const CareerTest = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    skills: [],
    q1: '',
    q2: '',
    q3: '',
    resume: null
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    const checkResult = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/check-user-result', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          if (data.hasResult) {
            navigate('/dashboard_student', { replace: true });
          }
        }
      } catch (err) {
        console.error("Failed to check result", err);
      }
    };
    checkResult();
  }, [navigate]);

  const processAndSaveResult = async () => {
    setStep(4); // Loading step
    
    const data = new FormData();
    data.append('skills', formData.skills.join(','));
    data.append('q1', formData.q1);
    data.append('q2', formData.q2);
    data.append('q3', formData.q3);
    if (formData.resume) {
      data.append('resume', formData.resume);
    }
    
    try {
      const predictRes = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        body: data,
        credentials: 'include'
      });
      
      const predictData = await predictRes.json();
      
      if (!predictRes.ok) {
        alert(predictData.error || 'Failed to process test');
        setStep(3);
        return;
      }
      
      fetch('http://localhost:5000/api/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(predictData),
        credentials: 'include'
      }).catch(err => console.error("Failed to save result to DB", err));
      
      setTimeout(() => {
        navigate('/dashboard_student');
      }, 1500);
      
    } catch (err) {
      console.error(err);
      alert('An error occurred');
      setStep(3);
    }
  };

  return (
    <div className="container">
      <div className="glass-card test-container" style={{ minHeight: '60vh' }}>
        
        {step >= 1 && step < 4 && (
          <div className="progress-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>3</div>
          </div>
        )}
          
        {step === 1 && <SkillStep step={step} setStep={setStep} formData={formData} setFormData={setFormData} />}
        {step === 2 && <QuizStep step={step} setStep={setStep} formData={formData} setFormData={setFormData} />}
        {step === 3 && <ResumeStep step={step} setStep={setStep} formData={formData} setFormData={setFormData} processAndSaveResult={processAndSaveResult} />}
        
        {step === 4 && (
          <div className="form-step active animate-fade-in">
            <div className="text-center" style={{ padding: '4rem 0' }}>
              <div className="spinner" style={{ margin: '0 auto 2rem auto', width: '50px', height: '50px', border: '5px solid var(--glass-border)', borderTopColor: 'var(--primary-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
              <h2>Analyzing Your Profile</h2>
              <p>Our AI is predicting your best career path and generating your roadmap...</p>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default CareerTest;
