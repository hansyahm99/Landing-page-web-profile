class ProfileApp {
    constructor() {
        this.skillsData = [
            { name: 'HTML', icon: 'fab fa-html5', desc: 'Markup language untuk struktur web semantik dan responsif' },
            { name: 'CSS', icon: 'fab fa-css3-alt', desc: 'Styling modern dengan Flexbox, Grid, dan Animasi CSS' },
            { name: 'JavaScript', icon: 'fab fa-js-square', desc: 'ES6+ dengan Async/Await, DOM manipulation, dan API' },
            { name: 'Node.js', icon: 'fab fa-node-js', desc: 'Backend runtime dengan Express.js dan REST API' },
            { name: 'React', icon: 'fab fa-react', desc: 'Component-based UI dengan Hooks dan State Management' },
            { name: 'NestJS', icon: 'fas fa-server', desc: 'Framework Node.js progresif dengan TypeScript' },
            { name: 'Tailwind CSS', icon: 'fab fa-css3-alt', desc: 'Utility-first CSS framework untuk development cepat' },
            { name: 'Bootstrap', icon: 'fab fa-bootstrap', desc: 'Responsive CSS framework dengan components lengkap' },
            { name: 'MySQL', icon: 'fas fa-database', desc: 'Relational database dengan query optimization' },
            { name: 'MongoDB', icon: 'fab fa-database', desc: 'NoSQL database dengan schema flexible dan indexing' }
        ];
        
        this.projectsData = [
            { name: 'E-Commerce App', url: 'https://example.com/ecommerce', desc: 'Aplikasi belanja online dengan React dan Node.js' },
            { name: 'Task Manager', url: 'https://example.com/taskmanager', desc: 'Aplikasi manajemen tugas dengan real-time update' }
        ];
        
        this.profileData = {
            name: 'Nama Developer',
            bio: 'Fullstack Developer dengan pengalaman 3+ tahun dalam membangun aplikasi web modern.',
            image: 'https://via.placeholder.com/150?text=👤'
        };
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
        this.loadData();
    }

    bindEvents() {
        // Setting modal
        document.getElementById('settingBtn')?.addEventListener('click', () => this.openModal());
        document.querySelector('.close')?.addEventListener('click', () => this.closeModal());
        
        const modal = document.getElementById('settingModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === e.currentTarget) this.closeModal();
            });
        }

        // Form handling
        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => this.handleSave(e));
        }

        document.getElementById('addSkillBtn')?.addEventListener('click', () => this.addSkill());
        document.getElementById('addProjectModalBtn')?.addEventListener('click', () => this.addProjectModal());
        document.getElementById('addProjectBtn')?.addEventListener('click', () => this.openModal());

        // File upload
        document.getElementById('imgUpload')?.addEventListener('change', (e) => this.handleImageUpload(e));
        document.getElementById('modalImgUpload')?.addEventListener('change', (e) => this.handleModalImageUpload(e));
        document.getElementById('removeImg')?.addEventListener('click', () => this.removeImage());

        // Enter key support
        document.getElementById('newSkill')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addSkill();
        });
    }

    async loadData() {
        try {
            const response = await fetch('/api/data');
            if (response.ok) {
                const data = await response.json();
                this.profileData = { ...this.profileData, ...data.profile };
                this.skillsData = data.skills || this.skillsData;
                this.projectsData = data.projects || this.projectsData;
                this.render();
            }
        } catch (error) {
            console.log('Using default data (no backend)');
        }
    }

    async saveData() {
        try {
            await fetch('/api/data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    profile: this.profileData,
                    skills: this.skillsData,
                    projects: this.projectsData
                })
            });
        } catch (error) {
            console.log('Save failed, working offline');
        }
    }

    render() {
        this.renderProfile();
        this.renderSkills();
        this.renderProjects();
        this.renderModal();
    }

    renderProfile() {
        document.getElementById('profileName').textContent = this.profileData.name;
        document.getElementById('profileBio').textContent = this.profileData.bio;
        document.getElementById('profileImg').src = this.profileData.image;
        document.getElementById('previewImg').src = this.profileData.image;
    }

    renderSkills() {
        const container = document.getElementById('skillsContainer');
        container.innerHTML = this.skillsData.map(skill => `
            <div class="skill-card">
                <i class="${skill.icon} skill-icon"></i>
                <h3 class="skill-name">${skill.name}</h3>
                <p class="skill-desc">${skill.desc}</p>
            </div>
        `).join('');
    }

    renderProjects() {
        const container = document.getElementById('projectsContainer');
        container.innerHTML = this.projectsData.map(project => `
            <div class="project-card">
                <h3 class="project-title">${project.name}</h3>
                <a href="${project.url}" target="_blank" class="project-link">
                    <i class="fas fa-external-link-alt"></i> Lihat Project
                </a>
                <p class="project-desc">${project.desc}</p>
            </div>
        `).join('');
    }

    renderModal() {
        document.getElementById('modalName').value = this.profileData.name;
        document.getElementById('modalBio').value = this.profileData.bio;
        
        // Render skills list in modal
        const skillsList = document.getElementById('skillsList');
        skillsList.innerHTML = this.skillsData.map((skill, index) => `
            <div class="skill-item">
                <span>${skill.name} - ${skill.desc}</span>
                <button class="delete-btn" onclick="app.deleteSkill(${index})">Hapus</button>
            </div>
        `).join('');

        // Render projects list in modal
        const projectsList = document.getElementById('projectsList');
        projectsList.innerHTML = this.projectsData.map((project, index) => `
            <div class="project-item">
                <span>${project.name} - ${project.desc}</span>
                <button class="delete-btn" onclick="app.deleteProject(${index})">Hapus</button>
            </div>
        `).join('');
    }

    openModal() {
        this.renderModal();
        document.getElementById('settingModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        document.getElementById('settingModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    handleSave(e) {
        e.preventDefault();
        this.profileData.name = document.getElementById('modalName').value;
        this.profileData.bio = document.getElementById('modalBio').value;
        this.render();
        this.saveData();
        this.closeModal();
    }

    addSkill() {
        const name = document.getElementById('newSkill').value.trim();
        const desc = document.getElementById('newSkillDesc').value.trim();
        
        if (name && desc) {
            this.skillsData.push({ name, desc, icon: 'fas fa-code' });
            document.getElementById('newSkill').value = '';
            document.getElementById('newSkillDesc').value = '';
            this.renderSkills();
            this.renderModal();
            this.saveData();
        }
    }

    addProjectModal() {
        const name = document.getElementById('projectName').value.trim();
        const url = document.getElementById('projectUrl').value.trim();
        const desc = document.getElementById('projectDesc').value.trim();
        
        if (name && url && desc) {
            this.projectsData.push({ name, url, desc });
            document.getElementById('projectName').value = '';
            document.getElementById('projectUrl').value = '';
            document.getElementById('projectDesc').value = '';
            this.renderProjects();
            this.renderModal();
            this.saveData();
        }
    }

    deleteSkill(index) {
        this.skillsData.splice(index, 1);
        this.renderSkills();
        this.renderModal();
        this.saveData();
    }

    deleteProject(index) {
        this.projectsData.splice(index, 1);
        this.renderProjects();
        this.renderModal();
        this.saveData();
    }

    handleImageUpload(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.profileData.image = e.target.result;
                this.render();
            };
            reader.readAsDataURL(file);
        }
    }

    handleModalImageUpload(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById('previewImg').src = e.target.result;
                this.profileData.image = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    }

    removeImage() {
        this.profileData.image = 'https://via.placeholder.com/150?text=👤';
        document.getElementById('previewImg').src = this.profileData.image;
        document.getElementById('modalImgUpload').value = '';
    }
}

// Global app instance
const app = new ProfileApp();

// Make app globally accessible for inline onclick handlers
window.app = app;