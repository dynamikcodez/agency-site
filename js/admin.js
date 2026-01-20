// Admin Logic - LocalStorage CMS

document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    setupEventListeners();
    loadData();
});

// --- Auth ---
function checkLogin() {
    const isAuth = localStorage.getItem('isAdminuAuth') === 'true';
    if (isAuth) {
        showDashboard();
    } else {
        document.getElementById('login-view').classList.remove('hidden');
        document.getElementById('dashboard-view').classList.add('hidden');
    }
}

function login() {
    const pass = document.getElementById('admin-password').value;
    if (pass === 'admin123') {
        localStorage.setItem('isAdminuAuth', 'true');
        showDashboard();
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
}

function logout() {
    localStorage.removeItem('isAdminuAuth');
    location.reload();
}

function showDashboard() {
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.remove('hidden');
    loadData(); // Reload data to be sure
}

function viewSite() {
    window.location.href = 'index.html';
}

// --- Navigation ---
function switchTab(tab) {
    // Buttons
    document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');

    // Sections
    document.getElementById('section-posts').classList.add('hidden');
    document.getElementById('section-cases').classList.add('hidden');
    document.getElementById('section-services').classList.add('hidden');

    document.getElementById(`section-${tab}`).classList.remove('hidden');
}

// --- Data Management ---
let blogPosts = [];
let caseStudies = [];

function loadData() {
    // Load from LocalStorage or Default
    const savedPosts = localStorage.getItem('nehira_blog_posts');
    const savedCases = localStorage.getItem('nehira_case_studies');

    // Defaults if empty (Same as main.js)
    if (!savedPosts) {
        blogPosts = [
            {
                id: 1,
                title: 'The Rise of Agentic AI in Web Dev',
                category: 'AI & Code',
                date: '2026-01-08',
                content: `Artificial Intelligence is no longer just a tool; it is becoming a partner. Agentic workflows allow us to build complex systems faster than ever. At Nehira, we integrate these agents into our dev pipeline to automate backend logic, optimize frontend assets, and even generate dynamic UI components on the fly. 

The shift from "Copilot" to "Agent" means developers can focus on high-level architecture while the AI handles the implementation details. This isn't just about speed; it's about reliability. Agents can write tests, verify edge cases, and refactor legacy code with a precision that minimizes human error.

We believe that the future of agency work lies in this hybrid model—where human creativity directs autonomous agents to build the impossible.`
            },
            {
                id: 2,
                title: 'AR Filters: The Secret Weapon',
                category: 'Marketing',
                date: '2026-01-05',
                content: `Brands using Augmented Reality see a 40% increase in dwell time. We create filters that tell stories. 

Why interact with a static ad when you can wear the product? AR filters on platforms like Instagram, Snapchat, and TikTok transform passive viewers into active participants. For fashion brands, this means virtual try-ons. For entertainment, it means gamified experiences that users share with their friends.

At Nehira, we use Spark AR and Effect House to push the boundaries of what's possible on mobile. From subtle beauty filters that enhance user content to immersive world-tracking games, our filters trigger the "share" impulse more effectively than any banner ad ever could.`
            },
            {
                id: 3,
                title: 'Why Dark Mode is Standard Now',
                category: 'Design Needs',
                date: '2025-12-28',
                content: `User preference for dark interfaces has skyrocketed. It saves battery, reduces eye strain, and frankly, it just looks premium. 

Dark mode isn't just an aesthetic choice; it's an accessibility standard. High contrast text on dark backgrounds reduces blue light exposure, which is crucial for users browsing at night. Furthermore, on OLED screens, true blacks actually turn off pixels, significantly saving energy.

We design "Dark Default" interfaces. We believe that starting with a dark canvas allows colors to pop and creates a sense of depth and immersion that white backgrounds specifically lack. It evokes a cinematic feel that aligns perfectly with video-heavy and 3D-rich web experiences.`
            }
        ];
        localStorage.setItem('nehira_blog_posts', JSON.stringify(blogPosts));
    } else {
        blogPosts = JSON.parse(savedPosts);
    }

    if (!savedCases) {
        caseStudies = [
            { id: 101, title: 'Neon Cyberpunk Launch', subtitle: 'Web Dev & 3D', client: 'CyberCorp' },
            { id: 102, title: 'EcoScan App', subtitle: 'AR Filters', client: 'GreenWorld' },
            { id: 103, title: 'VogueAI', subtitle: 'AI Video Gen', client: 'Vogue' }
        ];
        localStorage.setItem('nehira_case_studies', JSON.stringify(caseStudies));
    } else {
        caseStudies = JSON.parse(savedCases);
    }

    renderDeepTables();
}

function renderDeepTables() {
    // Render Posts
    const postsBody = document.getElementById('posts-table-body');
    postsBody.innerHTML = blogPosts.map(post => `
        <tr>
            <td>${post.title}</td>
            <td><span style="font-size:0.8em; padding:2px 8px; background:#333; border-radius:10px;">${post.category}</span></td>
            <td>${post.date}</td>
            <td>
                <button class="action-btn btn-edit" onclick="editItem('post', ${post.id})">Edit</button>
                <button class="action-btn btn-delete" onclick="deleteItem('post', ${post.id})">Delete</button>
            </td>
        </tr>
    `).join('');

    // Render Cases
    const casesBody = document.getElementById('cases-table-body');
    casesBody.innerHTML = caseStudies.map(item => `
        <tr>
            <td>${item.title}</td>
            <td>${item.subtitle}</td>
            <td>
                <button class="action-btn btn-edit" onclick="editItem('case', ${item.id})">Edit</button>
                <button class="action-btn btn-delete" onclick="deleteItem('case', ${item.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

// --- Editor ---
function openEditor(type, id = null) {
    document.getElementById('editor-modal').classList.remove('hidden');
    document.getElementById('edit-type').value = type;

    // Clear Form
    document.getElementById('editor-form').reset();

    if (id) {
        // Edit Mode
        const list = type === 'post' ? blogPosts : caseStudies;
        const item = list.find(i => i.id === id);

        document.getElementById('editor-title').innerText = 'Edit Item';
        document.getElementById('edit-id').value = item.id;
        document.getElementById('edit-title').value = item.title;
        document.getElementById('edit-subtitle').value = type === 'post' ? item.category : item.subtitle;
        document.getElementById('edit-content').value = item.content || '';
        if (item.image) document.getElementById('edit-image').value = item.image;

    } else {
        // Create Mode
        document.getElementById('editor-title').innerText = 'New Item';
        document.getElementById('edit-id').value = '';
    }
}

function closeEditor() {
    document.getElementById('editor-modal').classList.add('hidden');
}

function saveItem(e) {
    e.preventDefault();
    const type = document.getElementById('edit-type').value;
    const id = document.getElementById('edit-id').value;

    const title = document.getElementById('edit-title').value;
    const subtitle = document.getElementById('edit-subtitle').value; // Category or Service
    const content = document.getElementById('edit-content').value;
    const image = document.getElementById('edit-image').value;

    const list = type === 'post' ? blogPosts : caseStudies;
    const storageKey = type === 'post' ? 'nehira_blog_posts' : 'nehira_case_studies';

    if (id) {
        // Update
        const index = list.findIndex(i => i.id == id);
        if (index > -1) {
            list[index].title = title;
            if (type === 'post') {
                list[index].category = subtitle;
                list[index].date = new Date().toISOString().split('T')[0]; // auto update date
            } else {
                list[index].subtitle = subtitle;
            }
            list[index].content = content;
            list[index].image = image;
        }
    } else {
        // Create
        const newItem = {
            id: Date.now(),
            title: title,
            content: content,
            image: image
        };
        if (type === 'post') {
            newItem.category = subtitle;
            newItem.date = new Date().toISOString().split('T')[0];
        } else {
            newItem.subtitle = subtitle;
        }
        list.push(newItem);
    }

    // Save
    localStorage.setItem(storageKey, JSON.stringify(list));
    renderDeepTables();
    closeEditor();
}

function deleteItem(type, id) {
    if (!confirm('Are you sure?')) return;

    if (type === 'post') {
        blogPosts = blogPosts.filter(i => i.id !== id);
        localStorage.setItem('nehira_blog_posts', JSON.stringify(blogPosts));
    } else {
        caseStudies = caseStudies.filter(i => i.id !== id);
        localStorage.setItem('nehira_case_studies', JSON.stringify(caseStudies));
    }
    renderDeepTables();
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    document.getElementById('login-btn').addEventListener('click', login);
    document.getElementById('logout-btn').addEventListener('click', logout);
    document.getElementById('editor-form').addEventListener('submit', saveItem);

    // Global scopes for inline onclicks (simple approach)
    window.switchTab = switchTab;
    window.openEditor = openEditor;
    window.closeEditor = closeEditor;
    window.deleteItem = deleteItem;
    window.editItem = openEditor; // Alias
    window.viewSite = viewSite;
}
