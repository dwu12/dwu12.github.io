/* Static notes library. Topic manifests provide the navigation and search index. */
const TOPIC_ORDER = [
    'ab-testing', 'ai-agent', 'cloud', 'continual-life-long-learning',
    'data-centric-ai', 'deep-learning', 'docker-git', 'fine-tuning',
    'linux-shell', 'llm-inference', 'machine-learning', 'ml-system-design',
    'mlops', 'pypi', 'product-sense', 'python', 'reinforcement-learning',
    'sql', 'statistic', 'system-design', 'world-model'
];

const sidebar = document.getElementById('sidebar');
const sidebarNav = document.getElementById('sidebarNav');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose = document.getElementById('sidebarClose');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const topicSearch = document.getElementById('topicSearch');
const searchResults = document.getElementById('searchResults');
const welcomeState = document.getElementById('welcomeState');
const reader = document.getElementById('reader');
const markdownBody = document.getElementById('markdownBody');
const contentWrapper = document.getElementById('contentWrapper');
const breadcrumbs = document.getElementById('breadcrumbs');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const tocToggle = document.getElementById('tocToggle');
const tocPanel = document.getElementById('tocPanel');
const tocNav = document.getElementById('tocNav');
const tocClose = document.getElementById('tocClose');

const noteIndex = new Map();
let requestId = 0;
let currentFile = '';

function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label !== undefined) node.textContent = label;
    return node;
}

function noteLink(note, className) {
    const link = element('a', className, note.name);
    link.href = '#' + note.path;
    link.dataset.path = note.path;
    return link;
}

function setExpanded(button, content, expanded) {
    button.setAttribute('aria-expanded', String(expanded));
    content.hidden = !expanded;
}

function makeItems(items, basePath, topic, parents = []) {
    return items.map(item => {
        const directory = basePath + '/' + item.folder;
        const note = {
            name: item.name,
            path: directory + '/' + item.folder + '.md',
            topic,
            parents,
            children: []
        };
        noteIndex.set(note.path, note);
        note.children = makeItems(item.children || [], directory, topic, [...parents, note.name]);
        return note;
    });
}

async function loadTopics() {
    const results = await Promise.all(TOPIC_ORDER.map(async key => {
        const basePath = 'notes/' + key;
        try {
            const response = await fetch('/' + basePath + '/manifest.json');
            if (!response.ok) throw new Error(response.status);
            return { key, basePath, manifest: await response.json() };
        } catch (error) {
            console.error('Could not load topic:', key, error);
            return null;
        }
    }));
    return results.filter(Boolean).map(({ key, basePath, manifest }) => {
        const topic = { key, name: manifest.topic || key, items: [] };
        topic.items = makeItems(manifest.items || [], basePath, topic);
        return topic;
    });
}

function renderNavItems(items, container) {
    for (const note of items) {
        const folder = element('div', 'nav-folder');
        const row = element('div', 'nav-row');
        const link = noteLink(note, 'nav-link');
        row.append(link);
        if (note.children.length) {
            const childList = element('div', 'nav-children');
            const toggle = element('button', 'nav-expand');
            toggle.type = 'button';
            toggle.setAttribute('aria-label', 'Toggle sections in ' + note.name);
            toggle.append(element('span', 'chevron'));
            setExpanded(toggle, childList, false);
            toggle.addEventListener('click', () => setExpanded(toggle, childList, childList.hidden));
            row.append(toggle);
            folder.append(row, childList);
            renderNavItems(note.children, childList);
            link.addEventListener('click', () => setExpanded(toggle, childList, true));
        } else {
            folder.append(row);
        }
        container.append(folder);
    }
}

function countPages(items) {
    return items.reduce((total, item) => total + 1 + countPages(item.children), 0);
}

function renderTopics(topics) {
    const grid = document.getElementById('topicGrid');
    for (const topic of topics) {
        if (!topic.items.length) continue;
        const group = element('div', 'nav-group');
        const toggle = element('button', 'nav-group-toggle', topic.name);
        toggle.type = 'button';
        toggle.append(element('span', 'chevron'));
        const items = element('div', 'nav-group-items');
        setExpanded(toggle, items, false);
        toggle.addEventListener('click', () => setExpanded(toggle, items, items.hidden));
        renderNavItems(topic.items, items);
        group.append(toggle, items);
        sidebarNav.append(group);

        const count = countPages(topic.items);
        const card = element('a', 'topic-card');
        card.href = '#' + topic.items[0].path;
        card.append(
            element('strong', '', topic.name),
            element('small', '', count + (count === 1 ? ' note' : ' notes')),
            element('span', '', '→')
        );
        grid.append(card);
    }
    document.getElementById('libraryCount').textContent =
        topics.length + ' topics · ' + noteIndex.size + ' notes';
}

function updateSearch() {
    const query = topicSearch.value.toLowerCase().trim();
    searchResults.replaceChildren();
    sidebarNav.hidden = Boolean(query);
    searchResults.hidden = !query;
    if (!query) return;

    const terms = query.split(/\s+/);
    const results = [...noteIndex.values()].filter(note => {
        const searchable = [note.name, note.topic.name, ...note.parents].join(' ').toLowerCase();
        return terms.every(term => searchable.includes(term));
    });
    for (const note of results) {
        const link = noteLink(note, 'search-result');
        link.append(element('small', '', [note.topic.name, ...note.parents].join(' / ')));
        if (note.path === currentFile) link.setAttribute('aria-current', 'page');
        searchResults.append(link);
    }
    if (!results.length) searchResults.append(element('p', 'search-empty', 'No matching notes.'));
}

function setSidebar(open) {
    sidebar.classList.toggle('open', open);
    sidebarToggle.setAttribute('aria-expanded', String(open));
    sidebarBackdrop.hidden = !open;
}

function updateActiveNote(note) {
    sidebar.querySelectorAll('[aria-current="page"]').forEach(link => link.removeAttribute('aria-current'));
    if (!note) return;
    const link = [...sidebarNav.querySelectorAll('[data-path]')].find(node => node.dataset.path === note.path);
    if (!link) return;
    link.setAttribute('aria-current', 'page');
    for (let container = link.parentElement; container && container !== sidebarNav; container = container.parentElement) {
        if (container.classList.contains('nav-children') || container.classList.contains('nav-group-items')) {
            const toggle = container.previousElementSibling;
            setExpanded(toggle.matches('button') ? toggle : toggle.querySelector('button'), container, true);
        }
    }
    updateSearch();
}

function updateBreadcrumbs(note, previous) {
    breadcrumbs.replaceChildren();
    const home = element('a', '', 'All notes');
    home.href = '/notes/notes.html';
    breadcrumbs.append(home);
    if (!note) return;
    for (const name of [note.topic.name, ...note.parents]) {
        breadcrumbs.append(element('span', '', '/'), element('span', '', name));
    }
    const title = element('span', '', note.name + (previous ? ' (previous version)' : ''));
    title.setAttribute('aria-current', 'page');
    breadcrumbs.append(element('span', '', '/'), title);
}

function setOutline(open) {
    tocPanel.classList.toggle('open', open);
    tocToggle.setAttribute('aria-expanded', String(open));
}

function buildOutline() {
    setOutline(false);
    tocNav.replaceChildren();
    const headings = [...markdownBody.querySelectorAll('h1, h2, h3, h4')];
    // Omit the article's main heading when it is the only heading.
    const sections = headings.length > 1 ? headings : [];
    sections.forEach((heading, index) => {
        if (!heading.id) heading.id = 'heading-' + index;
        const link = element('a', heading.tagName.toLowerCase(), heading.textContent.trim());
        link.href = '#' + heading.id;
        link.addEventListener('click', event => {
            event.preventDefault();
            tocNav.querySelectorAll('[aria-current]').forEach(item => item.removeAttribute('aria-current'));
            link.setAttribute('aria-current', 'location');
            heading.scrollIntoView({ behavior: 'smooth' });
            setOutline(false);
        });
        tocNav.append(link);
    });
    tocToggle.hidden = !sections.length;
    tocPanel.hidden = !sections.length;
}

function showState(state) {
    welcomeState.hidden = state !== 'welcome';
    reader.hidden = state !== 'reader';
    errorState.hidden = state !== 'error';
    loadingState.hidden = state !== 'loading';
    contentWrapper.classList.toggle('reading', state === 'reader');
    if (state !== 'reader') {
        tocPanel.hidden = true;
        tocToggle.hidden = true;
        setOutline(false);
    }
}

function renderNote(markdown) {
    const imported = markdown.startsWith('<section class="study-note">');
    markdownBody.innerHTML = imported ? markdown : marked.parse(markdown);
    if (window.Prism) Prism.highlightAllUnder(markdownBody);
    if (!imported && typeof renderMathInElement === 'function') {
        renderMathInElement(markdownBody, {
            delimiters: [
                {left: '$$', right: '$$', display: true},
                {left: '$', right: '$', display: false},
                {left: '\\[', right: '\\]', display: true},
                {left: '\\(', right: '\\)', display: false}
            ],
            throwOnError: false,
            strict: false,
            trust: true,
            macros: {"\\RAS": "\\mathcal{RAS}", "\\given": "\\middle|"}
        });
    }
    markdownBody.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(link => {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    });
    buildOutline();
}

async function navigate() {
    const id = ++requestId;
    let filePath;
    try {
        filePath = decodeURIComponent(window.location.hash.slice(1));
    } catch {
        showState('error');
        return;
    }
    setSidebar(false);
    if (!filePath) {
        currentFile = '';
        updateActiveNote(null);
        document.title = 'Learning Notes | Di Wu';
        showState('welcome');
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
    }

    const previous = filePath.endsWith('-previous.md');
    const note = noteIndex.get(filePath.replace(/-previous\.md$/, '.md'));
    if (!note) {
        currentFile = '';
        showState('error');
        return;
    }

    showState('loading');
    try {
        const response = await fetch('/' + filePath);
        if (!response.ok) throw new Error(response.status);
        const markdown = await response.text();
        if (id !== requestId) return;
        currentFile = filePath;
        updateBreadcrumbs(note, previous);
        renderNote(markdown);
        updateActiveNote(note);
        showState('reader');
        document.title = note.name + ' | Di Wu';
        window.scrollTo({ top: 0, behavior: 'instant' });
        const activeLink = sidebarNav.querySelector('[aria-current="page"]');
        if (activeLink && window.innerWidth > 850) activeLink.scrollIntoView({ block: 'nearest' });
    } catch (error) {
        if (id !== requestId) return;
        console.error('Failed to load note:', error);
        currentFile = '';
        showState('error');
    }
}

async function init() {
    showState('loading');
    const topics = await loadTopics();
    renderTopics(topics);
    topicSearch.addEventListener('input', updateSearch);
    sidebarToggle.addEventListener('click', () => setSidebar(!sidebar.classList.contains('open')));
    sidebarClose.addEventListener('click', () => setSidebar(false));
    sidebarBackdrop.addEventListener('click', () => setSidebar(false));
    sidebar.addEventListener('click', event => {
        if (event.target.closest('a[data-path]')) setSidebar(false);
    });
    tocToggle.addEventListener('click', () => setOutline(!tocPanel.classList.contains('open')));
    tocClose.addEventListener('click', () => setOutline(false));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            setSidebar(false);
            setOutline(false);
        }
    });
    window.addEventListener('hashchange', navigate);
    await navigate();
}

document.addEventListener('DOMContentLoaded', init);
