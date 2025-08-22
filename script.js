class TerminalPortfolio {
    constructor() {
        this.output = document.getElementById('output-content');
        this.input = document.getElementById('terminal-input');
        this.bootScreen = document.getElementById('boot-screen');
        this.terminal = document.getElementById('terminal');
        this.bootLogs = document.querySelector('.boot-logs');
        
        this.commands = {
            about: this.getAboutContent,
            skills: this.getSkillsContent,
            experience: this.getExperienceContent,
            education: this.getEducationContent,
            projects: this.getProjectsContent,
            certificates: this.getCertificatesContent,
            achievements: this.getAchievementsContent,
            help: this.getHelpContent,
            clear: this.clearOutput
        };

        this.bootSequence = [
            '[OK] Starting Ashutosh Terminal Portfolio v2.1.0',
            '[OK] Loading user profile...',
            '[OK] Initializing cybersecurity modules...',
            '[OK] Loading software development tools...',
            '[OK] Connecting to LinkedIn: https://linkedin.com/in/ashutoshpmv',
            '[OK] Connecting to GitHub: https://github.com/ashutoshpmv',
            '[OK] Loading project database...',
            '[OK] Initializing command interface...',
            '[OK] Security protocols active',
            '[OK] All systems operational',
            '',
            'Welcome to Ashutosh Kumar Singh\'s Terminal Portfolio',
            'Type "help" for available commands',
            ''
        ];

        this.init();
    }

    init() {
        this.startBootSequence();
        this.setupEventListeners();
    }

    startBootSequence() {
        let delay = 0;
        this.bootSequence.forEach((line, index) => {
            setTimeout(() => {
                const bootLine = document.createElement('div');
                bootLine.className = 'boot-line';
                bootLine.textContent = line;
                bootLine.style.animationDelay = '0s';
                this.bootLogs.appendChild(bootLine);

                if (index === this.bootSequence.length - 1) {
                    setTimeout(() => {
                        this.bootScreen.style.opacity = '0';
                        this.bootScreen.style.transition = 'opacity 0.5s ease';
                        setTimeout(() => {
                            this.bootScreen.style.display = 'none';
                            this.terminal.style.display = 'flex';
                            this.input.focus();
                        }, 500);
                    }, 1000);
                }
            }, delay);
            delay += 200;
        });
    }

    setupEventListeners() {
        // Input handling
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleCommand(e.target.value.trim().toLowerCase());
                e.target.value = '';
            }
        });

        // Button handling
        document.querySelectorAll('.cmd-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const command = btn.getAttribute('data-command');
                this.handleCommand(command);
            });
        });

        // Focus input when clicking anywhere
        document.addEventListener('click', () => {
            this.input.focus();
        });
    }

    handleCommand(command) {
        if (this.commands[command]) {
            this.commands[command].call(this);
        } else if (command) {
            this.showError(`Command not found: ${command}. Type 'help' for available commands.`);
        }
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'command-output';
        errorDiv.innerHTML = `<p class="yellow">${message}</p>`;
        this.output.appendChild(errorDiv);
        this.scrollToBottom();
    }

    typeWriter(element, text, speed = 30) {
        element.innerHTML = '';
        let i = 0;
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    displayContent(title, content) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'command-output';
        outputDiv.innerHTML = `
            <div class="command-header">${title}</div>
            <div class="command-content"></div>
        `;
        
        // Clear previous output
        this.output.innerHTML = '';
        this.output.appendChild(outputDiv);
        
        const contentDiv = outputDiv.querySelector('.command-content');
        
        // Add matrix-style reveal effect
        this.matrixReveal(contentDiv, content);
        
        this.scrollToBottom();
    }

    matrixReveal(element, content) {
        element.innerHTML = '';
        const lines = content.split('\n');
        let delay = 0;
        
        lines.forEach((line, index) => {
            setTimeout(() => {
                const lineDiv = document.createElement('div');
                lineDiv.innerHTML = line;
                lineDiv.style.opacity = '0';
                lineDiv.style.transform = 'translateX(-20px)';
                lineDiv.style.transition = 'all 0.3s ease';
                element.appendChild(lineDiv);
                
                // Trigger animation
                setTimeout(() => {
                    lineDiv.style.opacity = '1';
                    lineDiv.style.transform = 'translateX(0)';
                }, 50);
                
            }, delay);
            delay += 100; // Stagger each line by 100ms
        });
    }

    scrollToBottom() {
        this.output.scrollTop = this.output.scrollHeight;
    }

    clearOutput() {
        this.output.innerHTML = '<div class="initial-message"><p class="green">Terminal cleared. Type a command to continue.</p></div>';
    }

    getAboutContent() {
        const content = `
<h3 class="cyan">Personal Information</h3>
<p><span class="green">Name:</span> Ashutosh Kumar Singh</p>
<p><span class="green">Degree:</span> B.Tech (Hons.) in CSE with Cybersecurity</p>
<p><span class="green">Institution:</span> G.L. Bajaj Institute of Technology & Management, Delhi NCR</p>
<p><span class="green">Passion:</span> Cybersecurity, Software Development, and Problem-Solving</p>

<h3 class="cyan">Contact Information</h3>
<ul>
    <li><span class="yellow">Email:</span> <a href="mailto:ashutoshpmv@gmail.com">ashutoshpmv@gmail.com</a></li>
    <li><span class="yellow">LinkedIn:</span> <a href="https://www.linkedin.com/in/ashutoshpmv" target="_blank">linkedin.com/in/ashutoshpmv</a></li>
    <li><span class="yellow">GitHub:</span> <a href="https://www.github.com/ashutoshpmv" target="_blank">github.com/ashutoshpmv</a></li>
    <li><span class="yellow">LeetCode:</span> <a href="https://www.leetcode.com/u/ashutoshpmv" target="_blank">leetcode.com/u/ashutoshpmv</a></li>
</ul>

<p class="purple">Dedicated to securing the digital world through innovative cybersecurity solutions and robust software development.</p>
        `;
        this.displayContent('About Me', content);
    }

    getSkillsContent() {
        const content = `
<h3 class="cyan">Programming Languages</h3>
<ul>
    <li><span class="green">Core Languages:</span> C, C++, Java, Python, SQL</li>
    <li><span class="green">Web Technologies:</span> React.js, HTML, CSS, JavaScript</li>
</ul>

<h3 class="cyan">Cybersecurity</h3>
<ul>
    <li><span class="yellow">Malware Analysis:</span> Basic Static & Dynamic Analysis</li>
    <li><span class="yellow">Security Frameworks:</span> Applied in various projects</li>
</ul>

<h3 class="cyan">Frameworks & Libraries</h3>
<ul>
    <li>Pandas, NumPy, Matplotlib</li>
    <li>Tailwind CSS</li>
</ul>

<h3 class="cyan">Tools & Technologies</h3>
<ul>
    <li><span class="purple">Databases:</span> MySQL, MongoDB</li>
    <li><span class="purple">Version Control:</span> Git, GitHub</li>
    <li><span class="purple">Office Suite:</span> Microsoft Office Suite</li>
</ul>

<h3 class="cyan">Development Platforms</h3>
<ul>
    <li>Linux, VS Code, IntelliJ IDEA, Replit</li>
</ul>

<h3 class="cyan">Soft Skills</h3>
<ul>
    <li>Communication, Problem-Solving, Teamwork, Leadership</li>
</ul>
        `;
        this.displayContent('Technical Skills', content);
    }

    getExperienceContent() {
        const content = `
<h3 class="cyan">Professional Involvement</h3>
<ul>
    <li><span class="green">IEEE Membership:</span></li>
    <li class="gray">Active member contributing to the global technology community</li>
    <li><span class="green">Conference Volunteering:</span></li>
    <li class="gray">ICDT 2025 - International Conference on Digital Technologies</li>
</ul>

<h3 class="cyan">Community Engagement</h3>
<ul>
    <li><span class="yellow">Technical Club Engagement:</span></li>
    <li class="gray">Active participation in college technical communities</li>
    <li><span class="yellow">Tech Event Volunteering:</span></li>
    <li class="gray">Supporting and organizing various technical events and workshops</li>
</ul>

<p class="purple">Committed to continuous learning and community contribution in the fields of technology and cybersecurity.</p>
        `;
        this.displayContent('Experience & Involvement', content);
    }

    getEducationContent() {
        const content = `
<h3 class="cyan">Bachelor's Degree</h3>
<p><span class="green">Course:</span> B.Tech (Hons.) in Computer Science Engineering with Cybersecurity</p>
<p><span class="green">Institution:</span> G.L. Bajaj Institute of Technology & Management</p>
<p><span class="green">University:</span> AKTU (Dr. A.P.J. Abdul Kalam Technical University)</p>
<p><span class="green">CGPA:</span> 8.21 (till 5th Semester)</p>
<p><span class="green">Duration:</span> 2022 – 2026</p>

<h3 class="cyan">Senior Secondary Education</h3>
<p><span class="yellow">Institution:</span> National Institute of Open Schooling</p>
<p><span class="yellow">Percentage:</span> 70%</p>
<p><span class="yellow">Year:</span> 2022</p>

<p class="purple">Strong academic foundation in computer science with specialized focus on cybersecurity principles and practices.</p>
        `;
        this.displayContent('Educational Background', content);
    }

    getProjectsContent() {
        const content = `
<h3 class="cyan">Machine Learning & Research</h3>
<p><span class="green">Ocular Disease Detection using Deep Learning</span></p>
<ul>
    <li>Technology: Convolutional Neural Networks (CNN)</li>
    <li>Accuracy: 94%</li>
    <li>Status: Published Research Paper</li>
</ul>

<h3 class="cyan">Full-Stack Development</h3>
<p><span class="yellow">e-Health Record Management System</span></p>
<ul>
    <li>Security: Role-Based Access Control (RBAC)</li>
    <li>Encryption: AES-256 for data protection</li>
    <li>Deployment: AWS Cloud Platform</li>
</ul>

<h3 class="cyan">Hardware & IoT</h3>
<p><span class="purple">Automated Speed Breaker</span></p>
<ul>
    <li>Platform: Arduino-based system</li>
    <li>Function: Detects overspeeding vehicles</li>
    <li>Application: Traffic management solution</li>
</ul>

<h3 class="cyan">Web Development</h3>
<p><span class="green">Online Bookstore Website</span></p>
<ul>
    <li>Technologies: HTML, CSS, JavaScript</li>
    <li>Features: Responsive E-Commerce functionality</li>
</ul>

<p><span class="yellow">Electricity Bill Splitter</span></p>
<ul>
    <li>Language: C++ with Object-Oriented Programming</li>
    <li>Purpose: Fair cost distribution algorithm</li>
</ul>
        `;
        this.displayContent('Major Projects', content);
    }

    getCertificatesContent() {
        const content = `
<h3 class="cyan">Programming Certifications</h3>
<ul>
    <li><span class="green">Python Essentials – Beginner Level</span></li>
    <li class="gray">Issuer: Cisco & OpenEDG Python Institute</li>
    <li><span class="green">Python Essentials – Intermediate Level</span></li>
    <li class="gray">Issuer: Cisco & OpenEDG Python Institute</li>
</ul>

<h3 class="cyan">Cybersecurity Certifications</h3>
<ul>
    <li><span class="yellow">Introduction to Cybersecurity</span></li>
    <li class="gray">Issuer: Cisco Networking Academy</li>
    <li class="gray">Comprehensive foundation in cybersecurity principles</li>
</ul>

<h3 class="cyan">Cloud Computing Certifications</h3>
<ul>
    <li><span class="purple">AWS Academy Graduate – Cloud Foundations</span></li>
    <li class="gray">Fundamentals of cloud computing and AWS services</li>
    <li><span class="purple">AWS Academy Graduate – Cloud Architecting</span></li>
    <li class="gray">Advanced cloud architecture and design principles</li>
</ul>

<p class="green">Continuously updating skills through industry-recognized certification programs.</p>
        `;
        this.displayContent('Professional Certifications', content);
    }

    getAchievementsContent() {
        const content = `
<h3 class="cyan">Hackathons & Competitions</h3>
<ul>
    <li><span class="green">Intercollege Hackathon – Dev-on</span></li>
    <li class="gray">Participated in collaborative development challenge</li>
    <li class="gray">Showcased problem-solving and technical skills</li>
</ul>

<h3 class="cyan">Quiz Competitions</h3>
<ul>
    <li><span class="yellow">Runner-up in Quizathon by Anvitha</span></li>
    <li class="gray">Technical knowledge competition</li>
    <li class="gray">Demonstrated expertise in various technical domains</li>
</ul>

<h3 class="cyan">Research & Publication</h3>
<ul>
    <li><span class="purple">Published Research Paper</span></li>
    <li class="gray">Topic: Ocular Disease Detection using Deep Learning</li>
    <li class="gray">Contributing to academic research in healthcare technology</li>
</ul>

<p class="green">Recognition for technical excellence and innovative problem-solving approaches.</p>
        `;
        this.displayContent('Achievements & Recognition', content);
    }

    getHelpContent() {
        const content = `
<h3 class="cyan">Available Commands</h3>
<ul>
    <li><span class="green">about</span> - Personal information and contact details</li>
    <li><span class="green">skills</span> - Technical skills and competencies</li>
    <li><span class="green">experience</span> - Professional experience and involvement</li>
    <li><span class="green">education</span> - Academic background and qualifications</li>
    <li><span class="green">projects</span> - Major projects and development work</li>
    <li><span class="green">certificates</span> - Professional certifications</li>
    <li><span class="green">achievements</span> - Awards and recognitions</li>
    <li><span class="green">clear</span> - Clear the terminal output</li>
    <li><span class="green">help</span> - Show this help menu</li>
</ul>

<h3 class="cyan">Usage Tips</h3>
<ul>
    <li><span class="yellow">Type commands:</span> Enter any command in the input field</li>
    <li><span class="yellow">Click buttons:</span> Use the command buttons for quick access</li>
    <li><span class="yellow">Navigation:</span> All sections are interactive and informative</li>
</ul>

<p class="purple">Welcome to my terminal-style portfolio! Feel free to explore all sections.</p>
        `;
        this.displayContent('Help & Commands', content);
    }
}

// Initialize the terminal portfolio when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TerminalPortfolio();
});

// Prevent right-click context menu for a more authentic terminal feel
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Add some keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+C to clear (like a real terminal)
    if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        document.getElementById('terminal-input').value = '';
    }
    
    // Ctrl+L to clear output
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        document.getElementById('output-content').innerHTML = 
            '<div class="initial-message"><p class="green">Terminal cleared. Type a command to continue.</p></div>';
    }
});