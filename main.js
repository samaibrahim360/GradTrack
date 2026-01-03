
// Global State Management
let currentUser = null;
let userType = 'graduate';
let applications = JSON.parse(localStorage.getItem('applications')) || [];
let jobs = JSON.parse(localStorage.getItem('jobs')) || [];
let companyJobs = JSON.parse(localStorage.getItem('companyJobs')) || [];
let uploadedCV = JSON.parse(localStorage.getItem('uploadedCV')) || null;
let currentJobId = null;
let currentApplicantId = null;

// Sample data for graduates
const sampleJobsData = [
    {
        id: 1,
        title: "Junior Frontend Developer",
        company: "TechCorp Inc.",
        skills: ["JavaScript", "React", "HTML/CSS", "Git"],
        match: 85,
        type: "Entry-Level",
        workType: "Remote",
        salary: "$50,000 - $70,000",
        description: "We're looking for a passionate junior frontend developer to join our team.",
        freshSafe: true,
        field: "tech",
        posted: "2 days ago"
    },
    {
        id: 2,
        title: "UI/UX Design Intern",
        company: "CreativeMinds",
        skills: ["Figma", "UI/UX", "Wireframing", "Prototyping"],
        match: 65,
        type: "Internship",
        workType: "Hybrid",
        salary: "$3,000/month",
        description: "Join our design team and help create amazing user experiences.",
        freshSafe: true,
        field: "design",
        posted: "1 week ago"
    },
    {
        id: 3,
        title: "Marketing Associate",
        company: "GrowthLab",
        skills: ["Marketing", "Social Media", "Analytics", "Content Creation"],
        match: 45,
        type: "Entry-Level",
        workType: "On-site",
        salary: "$45,000 - $60,000",
        description: "Help us grow our brand and reach new customers.",
        freshSafe: true,
        field: "marketing",
        posted: "3 days ago"
    },
    {
        id: 4,
        title: "Backend Developer",
        company: "CodeCrafters",
        skills: ["Node.js", "Python", "SQL", "API Development"],
        match: 75,
        type: "Entry-Level",
        workType: "Remote",
        salary: "$60,000 - $80,000",
        description: "Build scalable backend systems for our innovative products.",
        freshSafe: true,
        field: "tech",
        posted: "5 days ago"
    }
];

// Sample applications data
const sampleApplicationsData = [
    {
        id: 1,
        jobId: 1,
        title: "Junior Frontend Developer",
        company: "TechCorp Inc.",
        appliedDate: "2024-01-15",
        status: "pending",
        feedback: "Application under review"
    },
    {
        id: 2,
        jobId: 2,
        title: "UI/UX Design Intern",
        company: "CreativeMinds",
        appliedDate: "2024-01-10",
        status: "viewed",
        feedback: "Your portfolio has been reviewed"
    },
    {
        id: 3,
        jobId: 4,
        title: "Backend Developer",
        company: "CodeCrafters",
        appliedDate: "2024-01-05",
        status: "accepted",
        feedback: "Congratulations! Interview scheduled"
    }
];

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Page Navigation Functions
function showPage(pageName, type = null) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });
    if (type) userType = type;
    const pageElement = document.getElementById(pageName);
    if (pageElement) {
        pageElement.classList.add('active');
        pageElement.style.display = 'block';
    }
    if (pageName === 'register-page') setUserType(userType);

    // Close dropdown if open
    document.getElementById('userDropdown').classList.remove('active');
    document.getElementById('mobileMenu').classList.remove('active');

    // Update navigation based on login state
    updateNavigation();

    // Load data for specific pages
    if (pageName === 'graduate-jobs-page') {
        loadJobs();
    } else if (pageName === 'graduate-applications-page') {
        loadApplications();
    } else if (pageName === 'company-jobs-page') {
        loadCompanyJobsList();
    } else if (pageName === 'company-applicants-page') {
        loadApplicantsList();
    }
}

function showDashboardPage(pageName) {
    showPage(pageName);
}

function showCompanyPage(pageName) {
    showPage(pageName);
}

// Update Navigation based on login state
function updateNavigation() {
    const loginBtnContainer = document.getElementById('loginButtonContainer');
    const accountIconContainer = document.getElementById('accountIconContainer');
    const mobileLoginBtnContainer = document.getElementById('mobileLoginButtonContainer');
    const mobileAccountContainer = document.getElementById('mobileAccountContainer');
    const mainUserAvatar = document.getElementById('mainUserAvatar');

    if (currentUser) {
        // Show account icon, hide login button
        loginBtnContainer.classList.add('hidden');
        accountIconContainer.classList.remove('hidden');
        mobileLoginBtnContainer.classList.add('hidden');
        mobileAccountContainer.classList.remove('hidden');

        // Update avatar initials
        const initials = currentUser.name.substring(0, 2).toUpperCase();
        if (mainUserAvatar) {
            mainUserAvatar.textContent = initials;
        }

        // Update mobile account info
        // const mobileAccountAvatar = mobileAccountContainer.querySelector('.w-10');
        // const mobileAccountName = mobileAccountContainer.querySelector('.font-medium');
        // const mobileAccountRole = mobileAccountContainer.querySelector('.text-gray-500');

        // if (mobileAccountAvatar) mobileAccountAvatar.textContent = initials;
        // if (mobileAccountName) mobileAccountName.textContent = currentUser.name;
        // if (mobileAccountRole) mobileAccountRole.textContent = currentUser.type === 'graduate' ? 'Graduate' : 'Company';

        const mobileAccountAvatar = mobileAccountContainer.querySelector('.w-10');
        const mobileAccountName = mobileAccountContainer.querySelector('.font-medium');
        const mobileAccountRole = mobileAccountContainer.querySelector('.text-gray-500');

        if (mobileAccountAvatar) {
            const initials = currentUser.name.substring(0, 2).toUpperCase();
            mobileAccountAvatar.textContent = initials;
        }

        if (mobileAccountName) mobileAccountName.textContent = currentUser.name;

        if (mobileAccountRole) {
            mobileAccountRole.textContent = currentUser.type === 'graduate' ? 'Graduate' : 'Company';
        }


    } else {
        // Show login button, hide account icon
        loginBtnContainer.classList.remove('hidden');
        accountIconContainer.classList.add('hidden');
        mobileLoginBtnContainer.classList.remove('hidden');
        mobileAccountContainer.classList.add('hidden');
    }
}

// User Dropdown Functions
// function toggleUserDropdown() {
//     const dropdown = document.getElementById('userDropdown');
//     dropdown.classList.toggle('active');
//     updateUserDropdown();
// }
// Replace the existing toggleUserDropdown function with this:
function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('active');

    if (currentUser) {
        if (currentUser.type === 'graduate') {
            updateUserDropdown();
        } else if (currentUser.type === 'company') {
            updateCompanyDropdown();
        }
    }
}

function toggleCompanyDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('active');
    updateCompanyDropdown();
}

function updateUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    const firstName = currentUser?.name?.split(' ')[0] || currentUser?.name || 'User';
    const initials = currentUser?.name?.substring(0, 2).toUpperCase() || 'JD';

    dropdown.innerHTML = `
                <div class="p-4 border-b border-gray-100">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-main font-bold">${initials}</div>
                        <div>
                            <p class="font-medium text-gray-900">${currentUser?.name || 'Graduate User'}</p>
                            <p class="text-sm text-gray-500">Graduate</p>
                        </div>
                    </div>
                </div>
                <div class="py-2">
                    <div class="user-dropdown-item" onclick="showDashboardPage('graduate-profile-page')">
                        <i class="fas fa-user text-gray-400"></i>
                        <span>Profile</span>
                    </div>
                    <div class="user-dropdown-item" onclick="showDashboardPage('graduate-dashboard')">
                        <i class="fas fa-tachometer-alt text-gray-400"></i>
                        <span>Dashboard</span>
                    </div>
                    <div class="user-dropdown-item" onclick="showDashboardPage('graduate-skill-roadmap-page')">
                        <i class="fas fa-map text-gray-400"></i>
                        <span>Skill Roadmap</span>
                    </div>
                    <div class="user-dropdown-item" onclick="showDashboardPage('graduate-jobs-page')">
                        <i class="fas fa-briefcase text-gray-400"></i>
                        <span>Jobs</span>
                    </div>
                    <div class="user-dropdown-item" onclick="showDashboardPage('graduate-applications-page')">
                        <i class="fas fa-file-alt text-gray-400"></i>
                        <span>Applications</span>
                    </div>
                    <div class="user-dropdown-item" onclick="showDashboardPage('graduate-career-guidance-page')">
                        <i class="fas fa-graduation-cap text-gray-400"></i>
                        <span>Career Guidance</span>
                    </div>
                    <div class="user-dropdown-item border-t border-gray-100 mt-2 pt-2" onclick="logout()">
                        <i class="fas fa-sign-out-alt text-gray-400"></i>
                        <span>Logout</span>
                    </div>
                </div>
            `;
}

// function updateCompanyDropdown() {
//     const dropdown = document.getElementById('userDropdown');
//     const companyName = currentUser?.name?.includes('company') ? currentUser?.name : (currentUser?.name + ' Inc.');
//     const initials = companyName.substring(0, 2).toUpperCase();

//     dropdown.innerHTML = `
//                 <div class="p-4 border-b border-gray-100">
//                     <div class="flex items-center gap-3">
//                         <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-main font-bold">${initials}</div>
//                         <div>
//                             <p class="font-medium text-gray-900">${companyName}</p>
//                             <p class="text-sm text-gray-500">Company</p>
//                         </div>
//                     </div>
//                 </div>
//                 <div class="py-2">
//                     <div class="user-dropdown-item" onclick="showCompanyPage('company-profile-page')">
//                         <i class="fas fa-building text-gray-400"></i>
//                         <span>Company Profile</span>
//                     </div>
//                     <div class="user-dropdown-item" onclick="showCompanyPage('company-dashboard-page')">
//                         <i class="fas fa-tachometer-alt text-gray-400"></i>
//                         <span>Dashboard</span>
//                     </div>
//                     <div class="user-dropdown-item" onclick="showCompanyPage('company-post-job-page')">
//                         <i class="fas fa-plus-circle text-gray-400"></i>
//                         <span>Post Job</span>
//                     </div>
//                     <div class="user-dropdown-item" onclick="showCompanyPage('company-applicants-page')">
//                         <i class="fas fa-user-friends text-gray-400"></i>
//                         <span>Applicants</span>
//                     </div>
//                     <div class="user-dropdown-item" onclick="showCompanyPage('company-talent-pool-page')">
//                         <i class="fas fa-database text-gray-400"></i>
//                         <span>Talent Pool</span>
//                     </div>
//                     <div class="user-dropdown-item border-t border-gray-100 mt-2 pt-2" onclick="logout()">
//                         <i class="fas fa-sign-out-alt text-gray-400"></i>
//                         <span>Logout</span>
//                     </div>
//                 </div>
//             `;
// }




// Close dropdown when clicking outside

function updateCompanyDropdown() {
    const dropdown = document.getElementById('userDropdown');
    const companyName = currentUser?.name || 'Company';
    const initials = companyName.substring(0, 2).toUpperCase();

    dropdown.innerHTML = `
        <div class="p-4 border-b border-gray-100">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-main font-bold">${initials}</div>
                <div>
                    <p class="font-medium text-gray-900">${companyName}</p>
                    <p class="text-sm text-gray-500">Company Account</p>
                </div>
            </div>
        </div>
        <div class="py-2">
            <div class="user-dropdown-item" onclick="showCompanyPage('company-profile-page'); document.getElementById('userDropdown').classList.remove('active')">
                <i class="fas fa-building text-gray-400"></i>
                <span>Company Profile</span>
            </div>
            <div class="user-dropdown-item" onclick="showCompanyPage('company-dashboard-page'); document.getElementById('userDropdown').classList.remove('active')">
                <i class="fas fa-tachometer-alt text-gray-400"></i>
                <span>Dashboard</span>
            </div>
            <div class="user-dropdown-item" onclick="showCompanyPage('company-post-job-page'); document.getElementById('userDropdown').classList.remove('active')">
                <i class="fas fa-plus-circle text-gray-400"></i>
                <span>Post Job</span>
            </div>
            <div class="user-dropdown-item" onclick="showCompanyPage('company-applicants-page'); document.getElementById('userDropdown').classList.remove('active')">
                <i class="fas fa-user-friends text-gray-400"></i>
                <span>Applicants</span>
            </div>
            <div class="user-dropdown-item" onclick="showCompanyPage('company-talent-pool-page'); document.getElementById('userDropdown').classList.remove('active')">
                <i class="fas fa-database text-gray-400"></i>
                <span>Talent Pool</span>
            </div>
            <div class="user-dropdown-item border-t border-gray-100 mt-2 pt-2" onclick="logout()">
                <i class="fas fa-sign-out-alt text-gray-400"></i>
                <span>Logout</span>
            </div>
        </div>
    `;
}

document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('userDropdown');
    const avatarElements = document.querySelectorAll('.user-avatar');
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');

    let isAvatar = false;
    avatarElements.forEach(avatar => {
        if (avatar.contains(e.target)) {
            isAvatar = true;
        }
    });

    if (!dropdown.contains(e.target) && !isAvatar) {
        dropdown.classList.remove('active');
    }

    if (mobileMenuButton && mobileMenu && !mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('active');
    }
});

// Toast Notification
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}


function setUserType(type) {
    userType = type;
    document.getElementById('graduateBtn').dataset.selected = type === 'graduate' ? 'true' : 'false';
    document.getElementById('companyBtn').dataset.selected = type === 'company' ? 'true' : 'false';
}


function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;


    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }


    let userType = 'graduate';
    if (email.includes('@company.') || email.includes('company')) {
        userType = 'company';
    }


    currentUser = {
        email: email,
        name: email.split('@')[0].replace(/\./g, ' '), // Better name formatting
        type: userType
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showToast('Login successful!', 'success');

    setTimeout(() => {
        if (currentUser.type === 'graduate') {
            showPage('graduate-dashboard');
            loadGraduateData();
        } else {
            showPage('company-dashboard-page');
            loadCompanyData();
        }

        // Update navigation after login
        updateNavigation();
    }, 1000);
}

// Register Handler
function handleRegister(event) {
    event.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    if (password.length < 8) {
        showToast('Password must be at least 8 characters', 'error');
        return;
    }

    currentUser = {
        email: email,
        name: email.split('@')[0],
        type: userType
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showToast('Account created successfully!', 'success');

    setTimeout(() => {
        if (userType === 'graduate') {
            showPage('graduate-dashboard');
            loadGraduateData();
        } else {
            showPage('company-dashboard-page');
            loadCompanyData();
        }

        // Update navigation after registration
        updateNavigation();
    }, 1000);
}

// Load Graduate Data
function loadGraduateData() {
    if (!currentUser) return;

    // Update user info
    const firstName = currentUser.name.split(' ')[0] || currentUser.name;
    const greetingEl = document.getElementById('greetingName');
    if (greetingEl) greetingEl.textContent = firstName;
}

// Load Company Data
function loadCompanyData() {
    if (!currentUser) return;

    const companyName = currentUser.name.includes('company') ? currentUser.name : currentUser.name + ' Inc.';
    const greetingEl = document.getElementById('companyGreetingName');
    if (greetingEl) greetingEl.textContent = companyName;
}

// Load Jobs for Graduate
function loadJobs() {
    const container = document.getElementById('jobsContainer');
    if (!container) return;

    container.innerHTML = '';

    sampleJobsData.forEach(job => {
        const matchClass = job.match >= 70 ? 'high' : job.match >= 40 ? 'medium' : 'low';

        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.innerHTML = `
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h3 class="font-bold text-xl text-gray-900">${job.title}</h3>
                            <p class="text-gray-600">${job.company}</p>
                        </div>
                        <div class="flex flex-col items-end gap-2">
                            <span class="match-percentage ${matchClass}">${job.match}% Match</span>
                            ${job.freshSafe ? '<span class="badge fresh-safe">Fresh Safe Job</span>' : ''}
                        </div>
                    </div>
                    <div class="flex flex-wrap gap-2 mb-4">
                        ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="font-bold text-gray-900">${job.salary}</p>
                            <p class="text-sm text-gray-500">${job.type} • ${job.workType} • ${job.posted}</p>
                        </div>
                        <button onclick="openApplicationModal(${job.id})" class="bg-indigo-main text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-dark transition">
                            Apply Now
                        </button>
                    </div>
                `;
        container.appendChild(jobCard);
    });
}

// Load Applications for Graduate
function loadApplications() {
    const container = document.getElementById('applicationsContainer');
    if (!container) return;

    container.innerHTML = '';

    sampleApplicationsData.forEach(app => {
        const appCard = document.createElement('div');
        appCard.className = 'bg-white rounded-2xl p-6 shadow-sm';
        appCard.innerHTML = `
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h3 class="font-bold text-xl text-gray-900">${app.title}</h3>
                            <p class="text-gray-600">${app.company}</p>
                        </div>
                        <span class="application-status ${app.status}">${app.status}</span>
                    </div>
                    <div class="flex justify-between items-center text-sm text-gray-500 mb-3">
                        <span>Applied: ${app.appliedDate}</span>
                    </div>
                    <p class="text-sm text-gray-600">${app.feedback}</p>
                `;
        container.appendChild(appCard);
    });
}

// Application Modal Functions
function openApplicationModal(jobId) {
    currentJobId = jobId;
    const job = sampleJobsData.find(j => j.id === jobId);
    if (job) {
        document.getElementById('modalJobTitle').textContent = job.title;
        document.getElementById('applicationModal').classList.remove('hidden');
    }
}

function closeApplicationModal() {
    document.getElementById('applicationModal').classList.add('hidden');
    currentJobId = null;
}

function handleModalCVUpload(event) {
    const file = event.target.files[0];
    if (file) {
        showToast('CV ready for submission', 'success');
    }
}

function submitApplication() {
    if (!currentJobId) return;

    const job = sampleJobsData.find(j => j.id === currentJobId);
    if (job) {
        // Create application
        const newApplication = {
            id: applications.length + 1,
            jobId: currentJobId,
            title: job.title,
            company: job.company,
            appliedDate: new Date().toISOString().split('T')[0],
            status: 'pending',
            feedback: 'Application submitted'
        };

        applications.push(newApplication);
        localStorage.setItem('applications', JSON.stringify(applications));

        showToast('Application submitted successfully!', 'success');
        closeApplicationModal();
        loadApplications();
    }
}

// Profile Functions
function addNewSkill() {
    const input = document.getElementById('newSkillInput');
    const skill = input.value.trim();

    if (!skill) {
        showToast('Please enter a skill', 'error');
        return;
    }

    const container = document.getElementById('skillsContainer');
    const skillTag = document.createElement('span');
    skillTag.className = 'skill-tag';
    skillTag.innerHTML = `${skill} <button onclick="this.parentElement.remove()" class="ml-2 text-xs">×</button>`;
    container.appendChild(skillTag);

    input.value = '';
    showToast('Skill added', 'success');
}

function removeSkill(skill) {
    showToast(`Removed ${skill}`, 'info');
}

function addNewProject() {
    const title = document.getElementById('projectTitle').value;
    const description = document.getElementById('projectDescription').value;
    const link = document.getElementById('projectLink').value;

    if (!title) {
        showToast('Please enter project title', 'error');
        return;
    }

    const container = document.getElementById('projectsContainer');
    const projectDiv = document.createElement('div');
    projectDiv.className = 'p-4 border border-gray-200 rounded-lg';
    projectDiv.innerHTML = `
                <div class="flex justify-between items-start">
                    <div>
                        <h3 class="font-bold text-gray-900">${title}</h3>
                        <p class="text-sm text-gray-600 mt-1">${description}</p>
                        ${link ? `<a href="${link}" class="text-sm text-indigo-main hover:text-indigo-dark">${link}</a>` : ''}
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-red-500">×</button>
                </div>
            `;
    container.appendChild(projectDiv);

    // Clear inputs
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDescription').value = '';
    document.getElementById('projectLink').value = '';

    showToast('Project added', 'success');
}

function removeProject(index) {
    showToast('Project removed', 'info');
}

function handleCVUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        showToast('File size must be less than 5MB', 'error');
        return;
    }

    if (file.type !== 'application/pdf') {
        showToast('Only PDF files are allowed', 'error');
        return;
    }

    uploadedCV = {
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        file: file
    };

    localStorage.setItem('uploadedCV', JSON.stringify(uploadedCV));

    document.getElementById('cvPreview').classList.remove('hidden');
    document.getElementById('cvFileName').textContent = uploadedCV.name;
    document.getElementById('cvFileSize').textContent = uploadedCV.size;

    showToast('CV uploaded successfully!', 'success');
}

function downloadCV() {
    if (!uploadedCV) {
        showToast('No CV to download', 'error');
        return;
    }
    showToast('Download started...', 'info');
}

function saveProfile() {
    showToast('Profile saved successfully!', 'success');
}

// Career Track Functions
function selectCareerTrack(track) {
    document.querySelectorAll('.career-track-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    showToast(`Selected ${track} track`, 'success');
}

function markSkillInProgress(skill) {
    showToast(`Started learning ${skill}`, 'success');
}

// Filter Functions
function applyFilters() {
    showToast('Filters applied', 'success');
}

function resetFilters() {
    document.getElementById('fieldFilter').value = '';
    document.getElementById('skillMatchFilter').value = '';
    document.getElementById('jobTypeFilter').value = '';
    document.getElementById('sortFilter').value = 'match';
    showToast('Filters reset', 'info');
}

function filterApplications(status) {
    document.querySelectorAll('[onclick^="filterApplications"]').forEach(btn => {
        btn.dataset.active = 'false';
    });
    event.currentTarget.dataset.active = 'true';
    showToast(`Showing ${status} applications`, 'info');
}

// Company Functions
function postJob(event) {
    event.preventDefault();

    const skillsInput = document.getElementById('jobSkills').value;
    const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s);

    const newJob = {
        id: companyJobs.length + 1,
        title: document.getElementById('jobTitle').value,
        field: document.getElementById('jobField').value,
        type: document.getElementById('jobType').value,
        workType: document.getElementById('workType').value,
        skills: skills,
        description: document.getElementById('jobDescription').value,
        freshFriendly: document.getElementById('freshGraduateFriendly').checked,
        applicants: 0,
        status: 'active',
        postedDate: new Date().toISOString().split('T')[0]
    };

    companyJobs.push(newJob);
    localStorage.setItem('companyJobs', JSON.stringify(companyJobs));

    showToast('Job posted successfully!', 'success');
    showCompanyPage('company-dashboard-page');
}

function loadCompanyJobsList() {
    // In a real app, load company's jobs
    const container = document.getElementById('companyJobsList');
    if (container) {
        container.innerHTML = '<p class="text-gray-500">No jobs posted yet</p>';
    }
}

function loadApplicantsList() {
    // In a real app, load applicants
    const container = document.getElementById('applicantsList');
    if (container) {
        container.innerHTML = '<p class="text-gray-500">No applicants yet</p>';
    }
}

function filterApplicants() {
    showToast('Applicant filters applied', 'success');
}

function resetApplicantFilters() {
    document.getElementById('applicantSkillMatch').value = '';
    document.getElementById('applicantField').value = '';
    document.getElementById('applicantCompletion').value = '';
    document.getElementById('applicantStatus').value = '';
    showToast('Filters reset', 'info');
}

function viewApplicantDetails(applicantId) {
    currentApplicantId = applicantId;
    document.getElementById('applicantDetailsModal').classList.remove('hidden');
}

function closeApplicantModal() {
    document.getElementById('applicantDetailsModal').classList.add('hidden');
    currentApplicantId = null;
}

function shortlistApplicant() {
    showToast('Applicant shortlisted', 'success');
}

function acceptApplicant() {
    showToast('Applicant accepted', 'success');
}

function rejectApplicant() {
    showToast('Applicant rejected', 'info');
}

function downloadApplicantCV() {
    showToast('Downloading CV...', 'info');
}

function saveCompanyProfile() {
    showToast('Company profile saved', 'success');
}

function showTalentPoolTab(tab) {
    document.querySelectorAll('[onclick^="showTalentPoolTab"]').forEach(btn => {
        btn.dataset.active = 'false';
    });
    event.currentTarget.dataset.active = 'true';
    showToast(`Showing ${tab} candidates`, 'info');
}

// Logout
// function logout() {
//     currentUser = null;
//     localStorage.removeItem('currentUser');
//     showToast('Logged out successfully', 'info');
//     setTimeout(() => showPage('home-page'), 500);
//     updateNavigation();
// }
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    document.getElementById('userDropdown').classList.remove('active'); // Close dropdown
    showToast('Logged out successfully', 'info');
    setTimeout(() => showPage('home-page'), 500);
    updateNavigation();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved user
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        if (currentUser.type === 'graduate') {
            showPage('graduate-dashboard');
            loadGraduateData();
        } else {
            showPage('company-dashboard-page');
            loadCompanyData();
        }
    } else {
        // Show home page by default
        showPage('home-page');
    }

    // Initialize navigation
    updateNavigation();

    // Initialize mobile menu button
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
});


// Update the showArticle function with all 6 articles
function showArticle(articleTitle) {
    // All article content
    const articles = {
        'how-to-build-a-cv': {
            title: 'How to Build a CV for Fresh Graduates',
            icon: 'fas fa-file-alt',
            color: 'blue',
            content: `Creating a compelling CV as a fresh graduate requires focusing on your potential rather than extensive work experience. Here's how to structure your CV effectively:
            
1. Contact Information: Include your name, phone, email, and LinkedIn profile
2. Professional Summary: 2-3 sentences highlighting your skills and career goals
3. Education: List your degree, university, graduation date, and relevant coursework
4. Projects: Showcase academic and personal projects with clear outcomes
5. Skills: Separate technical and soft skills
6. Extracurricular Activities: Highlight leadership roles and volunteer work`,
            readTime: '8 min read',
            tips: [
                'Start with a strong professional summary',
                'Quantify achievements (e.g., "Improved efficiency by 20%")',
                'Use action verbs: Developed, Created, Managed, Implemented',
                'Keep it to one page maximum',
                'Proofread multiple times for errors'
            ]
        },
        'interview-basics': {
            title: 'Interview Basics: What to Expect',
            icon: 'fas fa-comments',
            color: 'green',
            content: `Your first job interview can be intimidating, but preparation is key. Here's what to expect:
            
Common Interview Types:
1. Phone Screening: Brief call to assess basic qualifications
2. Technical Interview: Problem-solving and coding challenges
3. Behavioral Interview: Questions about past experiences and teamwork
4. Panel Interview: Multiple interviewers assessing different aspects
5. Case Study: Real-world problems to solve on the spot

Preparation Checklist:
- Research the company's mission, values, and recent news
- Review the job description thoroughly
- Prepare 3-5 questions to ask the interviewer
- Practice with mock interviews
- Plan your outfit and transportation in advance`,
            readTime: '12 min read',
            tips: [
                'Prepare STAR method answers (Situation, Task, Action, Result)',
                'Arrive 10-15 minutes early',
                'Bring copies of your CV and references',
                'Maintain eye contact and positive body language',
                'Send thank-you emails within 24 hours'
            ]
        },
        'first-job-tips': {
            title: 'First Job Tips: Navigating the Workplace',
            icon: 'fas fa-lightbulb',
            color: 'purple',
            content: `Starting your first professional role is exciting but can be overwhelming. Here's how to navigate successfully:

**First 30 Days:**
1. **Learn the Culture**: Observe how people communicate and collaborate
2. **Ask Questions**: Better to ask than make assumptions
3. **Build Relationships**: Introduce yourself to colleagues in different departments
4. **Understand Expectations**: Clarify your role and responsibilities
5. **Take Notes**: Document processes and important information

  Professional Development:
- Set up regular check-ins with your manager
- Identify skills to develop and seek opportunities
- Find a mentor within the organization
- Attend company events and training sessions
- Keep a "brag file" of your accomplishments`,
            readTime: '10 min read',
            tips: [
                'Arrive early and stay until your work is complete',
                'Master company tools and software quickly',
                'Seek feedback regularly and act on it',
                'Balance confidence with humility',
                'Network within and outside your department'
            ]
        },
        'networking-for-graduates': {
            title: 'Networking for New Graduates',
            icon: 'fas fa-network-wired',
            color: 'orange',
            content: `Networking is essential for career growth, especially as a new graduate. Effective strategies include:

   Where to Network:
1. University Alumni Networks: Connect with graduates in your field
2. Professional Associations: Join industry-specific organizations
3. LinkedIn: Build and maintain professional connections
4. Industry Events: Attend conferences, meetups, and workshops
5. Informational Interviews: Request brief meetings to learn about roles

Networking Best Practices:
- Prepare a 30-second personal introduction (elevator pitch)
- Focus on building genuine relationships, not just asking for jobs
- Follow up within 24-48 hours after meeting someone
- Offer value before asking for help
- Maintain connections with periodic check-ins`,
            readTime: '6 min read',
            tips: [
                'Connect on LinkedIn with a personalized message',
                'Prepare specific questions for each person',
                'Attend at least one networking event per month',
                'Follow industry leaders on social media',
                'Create a spreadsheet to track contacts'
            ]
        },
        'negotiating-first-salary': {
            title: 'Negotiating Your First Salary',
            icon: 'fas fa-handshake',
            color: 'red',
            content: `Salary negotiation can be intimidating, but it's an important skill. Here's how to approach it:

Before Negotiation:
1. Research Market Rates: Use Glassdoor, Payscale, and industry surveys
2. Know Your Value: List your skills, education, and unique qualifications
3. Determine Your Range: Set ideal, acceptable, and walk-away numbers
4. Consider Total Compensation: Include benefits, bonuses, and perks
5. Practice Your Pitch: Role-play with a friend or mentor

During Negotiation:
- Wait for the employer to make the first offer
- Express enthusiasm for the role first
- Use research to justify your request
- Be prepared to discuss non-salary benefits
- Maintain a professional, collaborative tone`,
            readTime: '9 min read',
            tips: [
                'Negotiate based on market value, not personal needs',
                'Always negotiate - most companies expect it',
                'Get the offer in writing before accepting',
                'Consider future growth opportunities',
                'Be prepared to walk away if below minimum'
            ]
        },
        'online-presence': {
            title: 'Building a Professional Online Presence',
            icon: 'fas fa-chart-line',
            color: 'indigo',
            content: `Your online presence is often the first impression employers have. Build it strategically:

Essential Platforms:
1. LinkedIn: Complete profile with professional photo, summary, and experience
2. Portfolio Website: Showcase projects, skills, and accomplishments
3. GitHub: Share code samples and contributions (for technical roles)
4. Personal Blog: Demonstrate expertise and communication skills
5. Professional Social Media: Keep Twitter/Instagram professional if public

Content Strategy:
- Share industry-relevant articles and insights
- Participate in professional discussions
- Showcase projects with detailed descriptions
- Connect with professionals in your desired field
- Regularly update all profiles with new skills and experiences`,
            readTime: '7 min read',
            tips: [
                'Google yourself regularly to see what employers see',
                'Use professional email addresses',
                'Keep personal and professional profiles separate',
                'Share your learning journey and progress',
                'Engage with company pages you want to work for'
            ]
        }
    };

    const article = articles[articleTitle];
    if (!article) return;

    // Create and show article modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-5 mt-5 article-modal';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-10 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-start mb-6">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-${article.color}-50 rounded-xl flex items-center justify-center text-${article.color}-600">
                        <i class="${article.icon}"></i>
                    </div>
                    <h2 class="text-2xl font-bold text-gray-900">${article.title}</h2>
                </div>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                        class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            
            <div class="mb-6">
                <div class="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <i class="fas fa-clock"></i>
                    <span>${article.readTime}</span>
                </div>
                
                <div class="prose max-w-none mb-6">
                    ${article.content.split('\n').map(line => {
        if (line.trim().startsWith('**') && line.trim().endsWith('**')) {
            return `<h3 class="font-bold text-lg text-gray-900 mt-4 mb-2">${line.replace(/\*\*/g, '')}</h3>`;
        }
        if (line.trim().startsWith('- ')) {
            return `<li class="ml-4 mb-2">${line.replace('- ', '')}</li>`;
        }
        if (line.trim().startsWith('1. ')) {
            return `<li class="ml-4 mb-2">${line.replace(/^\d+\.\s*/, '')}</li>`;
        }
        if (line.trim() === '') {
            return '<div class="h-2"></div>';
        }
        return `<p class="text-gray-700 mb-3">${line}</p>`;
    }).join('')}
                </div>
                
                <div class="bg-${article.color}-50 rounded-lg p-4 mb-6">
                    <h3 class="font-bold text-gray-900 mb-3">Key Takeaways:</h3>
                    <ul class="space-y-2">
                        ${article.tips.map(tip => `
                            <li class="flex items-start gap-2">
                                <i class="fas fa-check text-${article.color}-600 mt-1"></i>
                                <span class="text-gray-700">${tip}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="pt-4 border-t border-gray-200 flex justify-between">
                <button onclick="this.parentElement.parentElement.parentElement.remove()"
                        class="bg-indigo-main text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-dark transition">
                    Close Article
                </button>
                <button onclick="shareArticle('${articleTitle}')"
                        class="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
                    <i class="fas fa-share mr-2"></i>Share
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// Optional: Add share function
function shareArticle(articleTitle) {
    const url = `${window.location.origin}#article=${articleTitle}`;
    if (navigator.share) {
        navigator.share({
            title: document.title,
            text: `Check out this article: ${articleTitle}`,
            url: url
        });
    } else {
        navigator.clipboard.writeText(url);
        showToast('Link copied to clipboard!', 'success');
    }
}
// Back to Top Functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    if (!backToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initBackToTop);

