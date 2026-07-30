let state = {
    activeTool: 'move',
    zoom: 1,
    panX: 0,
    panY: 0,
    isPanning: false,
    startX: 0,
    startY: 0,
    history: [],
    historyIndex: -1,
    homeColor: '#e63946',
    awayColor: '#457b9d',
    gkColor: '#000000',
    selectedMarker: null,
    isDrawing: false,
    isDragging: false,
    currentPath: null,
    markers: [],
    links: [],
    linkStartPlayer: null,
    pathStartPlayer: null,
    highlightedPath: []
};

const pitchWrapper = document.getElementById('pitch-wrapper');
const pitch = document.getElementById('pitch');
const markerLayer = document.getElementById('marker-layer');
const drawLayer = document.getElementById('draw-layer');
const toolBtns = document.querySelectorAll('.tool-btn');
const activeToolLabel = document.getElementById('active-tool-label');
const themeBtn = document.getElementById('btn-theme');
const footerWarning = document.getElementById('footer-warning');


const formations = {
    '4-4-2': [
        { x: 50, y: 340, type: 'gk' },
        { x: 200, y: 150, type: 'def' }, { x: 180, y: 280, type: 'def' }, { x: 180, y: 400, type: 'def' }, { x: 200, y: 530, type: 'def' },
        { x: 350, y: 150, type: 'mid' }, { x: 330, y: 280, type: 'mid' }, { x: 330, y: 400, type: 'mid' }, { x: 350, y: 530, type: 'mid' },
        { x: 450, y: 280, type: 'fwd' }, { x: 450, y: 400, type: 'fwd' }
    ],
    '4-3-3': [
        { x: 50, y: 340, type: 'gk' },
        { x: 200, y: 150, type: 'def' }, { x: 180, y: 280, type: 'def' }, { x: 180, y: 400, type: 'def' }, { x: 200, y: 530, type: 'def' },
        { x: 330, y: 200, type: 'mid' }, { x: 310, y: 340, type: 'mid' }, { x: 330, y: 480, type: 'mid' },
        { x: 450, y: 200, type: 'fwd' }, { x: 480, y: 340, type: 'fwd' }, { x: 450, y: 480, type: 'fwd' }
    ],
    '3-5-2': [
        { x: 50, y: 340, type: 'gk' },
        { x: 180, y: 220, type: 'def' }, { x: 170, y: 340, type: 'def' }, { x: 180, y: 460, type: 'def' },
        { x: 300, y: 100, type: 'mid' }, { x: 280, y: 220, type: 'mid' }, { x: 260, y: 340, type: 'mid' }, { x: 280, y: 460, type: 'mid' }, { x: 300, y: 580, type: 'mid' },
        { x: 450, y: 280, type: 'fwd' }, { x: 450, y: 400, type: 'fwd' }
    ],
    '4-5-1': [
        { x: 50, y: 340, type: 'gk' },
        { x: 200, y: 150, type: 'def' }, { x: 180, y: 280, type: 'def' }, { x: 180, y: 400, type: 'def' }, { x: 200, y: 530, type: 'def' },
        { x: 350, y: 150, type: 'mid' }, { x: 330, y: 250, type: 'mid' }, { x: 310, y: 340, type: 'mid' }, { x: 330, y: 430, type: 'mid' }, { x: 350, y: 530, type: 'mid' },
        { x: 460, y: 340, type: 'fwd' }
    ],
    '3-4-3': [
        { x: 50, y: 340, type: 'gk' },
        { x: 180, y: 220, type: 'def' }, { x: 170, y: 340, type: 'def' }, { x: 180, y: 460, type: 'def' },
        { x: 300, y: 150, type: 'mid' }, { x: 280, y: 280, type: 'mid' }, { x: 280, y: 400, type: 'mid' }, { x: 300, y: 530, type: 'mid' },
        { x: 450, y: 200, type: 'fwd' }, { x: 480, y: 340, type: 'fwd' }, { x: 450, y: 480, type: 'fwd' }
    ],
    '5-3-2': [
        { x: 50, y: 340, type: 'gk' },
        { x: 180, y: 100, type: 'def' }, { x: 160, y: 220, type: 'def' }, { x: 150, y: 340, type: 'def' }, { x: 160, y: 460, type: 'def' }, { x: 180, y: 580, type: 'def' },
        { x: 300, y: 200, type: 'mid' }, { x: 280, y: 340, type: 'mid' }, { x: 300, y: 480, type: 'mid' },
        { x: 450, y: 280, type: 'fwd' }, { x: 450, y: 400, type: 'fwd' }
    ]
};

function init() {
    setupEventListeners();
    updateStats();
    saveState();
    updateUndoRedoButtons();
}

function setupEventListeners() {

    toolBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tool = btn.getAttribute('data-tool');
            if (tool) {
                if (state.activeTool === tool) {
                    setTool('move');
                } else {
                    setTool(tool);
                }
            }
        });
    });

    // Undo/Redo buttons
    document.getElementById('btn-undo').addEventListener('click', undo);
    document.getElementById('btn-redo').addEventListener('click', redo);

    // Export buttons
    document.getElementById('btn-export-svg').addEventListener('click', exportSVG);
    document.getElementById('btn-export-png').addEventListener('click', exportPNG);

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
            e.preventDefault();
            undo();
        }
        if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) {
            e.preventDefault();
            redo();
        }
    });

    themeBtn.addEventListener('click', () => {
        const body = document.body;
        if (body.classList.contains('theme-chalkboard')) {
            body.classList.replace('theme-chalkboard', 'theme-paper');
        } else {
            body.classList.replace('theme-paper', 'theme-chalkboard');
        }
        updateLinks();
    });

    document.getElementById('btn-zoom-in').addEventListener('click', () => setZoom(state.zoom + 0.1));
    document.getElementById('btn-zoom-out').addEventListener('click', () => setZoom(state.zoom - 0.1));
    document.getElementById('btn-reset-zoom').addEventListener('click', () => {
        state.zoom = 1;
        state.panX = 0;
        state.panY = 0;
        applyTransform();
    });
    document.getElementById('btn-zoom-in-tool').addEventListener('click', () => setZoom(state.zoom + 0.1));
    document.getElementById('btn-zoom-out-tool').addEventListener('click', () => setZoom(state.zoom - 0.1));


    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            pitchWrapper.style.cursor = 'grab';
        }
        if (e.code === 'Delete' || e.code === 'Backspace') {
            if (state.selectedMarker && document.activeElement.tagName !== 'INPUT') {
                deleteSelectedMarker();
            }
        }
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'Space') {
            pitchWrapper.style.cursor = 'default';
            state.isPanning = false;
        }
    });

    pitchWrapper.addEventListener('mousedown', (e) => {
        if (e.code === 'Space' || e.buttons === 4 || e.shiftKey) {
            state.isPanning = true;
            state.startX = e.clientX - state.panX;
            state.startY = e.clientY - state.panY;
            pitchWrapper.style.cursor = 'grabbing';
            e.preventDefault();
        } else if (['arrow-straight', 'arrow-run', 'arrow-pass', 'arrow-press', 'line'].includes(state.activeTool)) {
            state.isDrawing = true;
            const coords = getPitchCoords(e);
            state.startX = coords.x;
            state.startY = coords.y;
            startDrawing(coords);
            e.preventDefault();
        } else if (state.activeTool === 'cone' || state.activeTool === 'text') {
            handlePitchClick(e);
        } else if (state.activeTool === 'link' || state.activeTool === 'path-find') {
            clearHighlights();
        }
    });

    window.addEventListener('mousemove', (e) => {
        if (state.isPanning) {
            state.panX = e.clientX - state.startX;
            state.panY = e.clientY - state.startY;
            applyTransform();
        } else if (state.isDrawing && state.currentPath) {
            const coords = getPitchCoords(e);
            updateDrawing(coords);
        } else if (draggedMarker && state.activeTool === 'move') {
            const coords = getPitchCoords(e);
            draggedMarker.style.left = `${coords.x - offsetX}px`;
            draggedMarker.style.top = `${coords.y - offsetY}px`;
            updateLinks();
        } else if (state.activeTool === 'eraser' && e.buttons === 1) {
            const el = document.elementFromPoint(e.clientX, e.clientY);
            if (el) {
                if (el.classList && el.classList.contains('drawn-path')) {
                    el.remove();
                    state.links = state.links.filter(link => link.path !== el);
                    if (state.selectedMarker === el) hideSelectionPanel();
                    updateStats();
                    saveState();
                } else if (el.closest('.marker')) {
                    const marker = el.closest('.marker');
                    if (marker.classList.contains('player')) {
                        showWarning("Cannot erase players");
                    } else if (marker.id !== 'ball') {
                        marker.remove();
                        if (state.selectedMarker === marker) hideSelectionPanel();
                        updateStats();
                        saveState();
                    }
                }
            }
        }
    });

    window.addEventListener('mouseup', () => {
        if (state.isPanning) {
            state.isPanning = false;
            pitchWrapper.style.cursor = 'grab';
        }
        if (state.isDrawing) {
            state.isDrawing = false;
            finishDrawing();
        }
        if (draggedMarker) {
            draggedMarker = null;
            saveState();
        }
    });


    document.getElementById('home-formation-select').addEventListener('change', (e) => {
        applyFormation(e.target.value, 'home');
    });
    document.getElementById('away-formation-select').addEventListener('change', (e) => {
        applyFormation(e.target.value, 'away');
    });


    document.getElementById('pitch-color-picker').addEventListener('input', (e) => {
        document.getElementById('pitch-bg').setAttribute('fill', e.target.value);
        document.querySelectorAll('.pitch-color').forEach(b => b.classList.remove('active'));
    });

    setupColorPresets('.pitch-color', (color) => {
        document.getElementById('pitch-bg').setAttribute('fill', color);
        document.getElementById('pitch-color-picker').value = color;
    });

    setupColorPresets('.home-color', (color) => {
        state.homeColor = color;
        document.documentElement.style.setProperty('--home-color', color);
    });
    setupColorPresets('.away-color', (color) => {
        state.awayColor = color;
        document.documentElement.style.setProperty('--away-color', color);
    });
    setupColorPresets('.gk-color', (color) => {
        state.gkColor = color;
        document.documentElement.style.setProperty('--gk-color', color);
    });


    document.getElementById('btn-clear').addEventListener('click', clearBoard);


    document.getElementById('ball').addEventListener('mousedown', markerMouseDown);
}

function setTool(toolName) {
    state.activeTool = toolName;
    toolBtns.forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.tool-btn[data-tool="${toolName}"]`);
    if (btn) btn.classList.add('active');

    let displayName = toolName.charAt(0).toUpperCase() + toolName.slice(1);
    if (toolName.startsWith('arrow-')) displayName = toolName.replace('arrow-', '') + ' Arrow';
    activeToolLabel.textContent = `Active Tool: ${displayName}`;

    clearHighlights();
}

function setZoom(level) {
    state.zoom = Math.max(0.5, Math.min(level, 3));
    applyTransform();
}

function applyTransform() {
    pitch.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
    document.getElementById('btn-reset-zoom').textContent = `${Math.round(state.zoom * 100)}%`;
}

function applyFormation(formationKey, team) {
    if (!formationKey) return;

    const existingPlayers = document.querySelectorAll(`.player.${team}`);
    existingPlayers.forEach(p => removePlayer(p));

    const layout = formations[formationKey];
    const rosterList = document.getElementById(`${team}-roster-list`);
    rosterList.innerHTML = '';

    layout.forEach((pos, index) => {
        const player = document.createElement('div');
        player.className = `marker player ${team} ${pos.type === 'gk' ? 'gk' : ''}`;

        let x = pos.x;
        let y = pos.y;
        if (team === 'away') {
            x = 1050 - pos.x;
            y = 680 - pos.y;
        }

        player.style.left = `${x}px`;
        player.style.top = `${y}px`;

        const num = index + 1;
        const defaultName = `Player ${num}`;

        player.dataset.num = num;
        player.dataset.team = team;
        player.dataset.id = `${team}-${Date.now()}-${num}`;

        player.innerHTML = `
            <div class="player-circle">${num}</div>
            <div class="player-name-label">${defaultName}</div>
        `;

        player.addEventListener('mousedown', markerMouseDown);
        markerLayer.appendChild(player);


        const rosterItem = document.createElement('div');
        rosterItem.className = 'roster-item';
        rosterItem.innerHTML = `
            <input type="text" class="roster-num" value="${num}">
            <input type="text" class="roster-name" placeholder="Player Name" value="${defaultName}">
        `;


        const nameInput = rosterItem.querySelector('.roster-name');
        nameInput.addEventListener('input', (e) => {
            player.querySelector('.player-name-label').textContent = e.target.value || `Player ${num}`;
            saveState();
        });

        const numInput = rosterItem.querySelector('.roster-num');
        numInput.addEventListener('input', (e) => {
            player.querySelector('.player-circle').textContent = e.target.value;
            player.dataset.num = e.target.value;
            saveState();
        });

        rosterList.appendChild(rosterItem);
    });

    updateStats();
    saveState();
}

function removePlayer(p) {

    state.links = state.links.filter(link => {
        if (link.p1 === p || link.p2 === p) {
            link.path.remove();
            return false;
        }
        return true;
    });
    p.remove();
}

function setupColorPresets(selector, callback) {
    const btns = document.querySelectorAll(selector);
    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            callback(btn.getAttribute('data-color'));
        });
    });
}

function clearBoard() {
    markerLayer.innerHTML = '<div class="marker ball" id="ball" style="left: 525px; top: 340px;"></div>';
    document.getElementById('ball').addEventListener('mousedown', markerMouseDown);
    drawLayer.innerHTML = '';
    document.getElementById('home-formation-select').value = '';
    document.getElementById('away-formation-select').value = '';
    document.getElementById('home-roster-list').innerHTML = '<div class="empty-roster">Select a formation to add players</div>';
    document.getElementById('away-roster-list').innerHTML = '<div class="empty-roster">Select a formation to add players</div>';
    state.links = [];
    clearHighlights();
    updateStats();
    saveState();
}

function handlePitchClick(e) {
    if (state.activeTool === 'cone') {
        const coords = getPitchCoords(e);
        const cone = document.createElement('div');
        cone.className = 'marker cone';
        cone.style.left = `${coords.x}px`;
        cone.style.top = `${coords.y}px`;
        cone.addEventListener('mousedown', markerMouseDown);
        markerLayer.appendChild(cone);
        updateStats();
        saveState();
        setTool('move');
    } else if (state.activeTool === 'text') {
        const coords = getPitchCoords(e);
        const text = document.createElement('div');
        text.className = 'marker text-note';
        text.style.left = `${coords.x}px`;
        text.style.top = `${coords.y}px`;
        text.textContent = 'Note';
        text.contentEditable = true;
        text.addEventListener('mousedown', markerMouseDown);
        text.addEventListener('blur', () => { text.contentEditable = false; });
        text.addEventListener('dblclick', () => { text.contentEditable = true; text.focus(); });
        markerLayer.appendChild(text);
        saveState();
        setTool('move');
    }
}

function getPitchCoords(e) {
    const rect = pitch.getBoundingClientRect();
    const x = (e.clientX - rect.left) / state.zoom;
    const y = (e.clientY - rect.top) / state.zoom;
    return { x, y };
}

let draggedMarker = null;
let offsetX = 0, offsetY = 0;

function markerMouseDown(e) {
    if (state.activeTool === 'move') {
        draggedMarker = e.currentTarget;
        if (state.selectedMarker) state.selectedMarker.classList.remove('selected');
        state.selectedMarker = draggedMarker;
        draggedMarker.classList.add('selected');
        showSelectionPanel(draggedMarker);

        const coords = getPitchCoords(e);
        offsetX = coords.x - parseFloat(draggedMarker.style.left);
        offsetY = coords.y - parseFloat(draggedMarker.style.top);

        if (isNaN(offsetX)) offsetX = 0;
        if (isNaN(offsetY)) offsetY = 0;

        e.stopPropagation();
    } else if (state.activeTool === 'eraser') {
        if (e.currentTarget.classList.contains('player')) {
            showWarning("Cannot erase players");
        } else if (e.currentTarget.id !== 'ball') {
            e.currentTarget.remove();
            state.links = state.links.filter(link => link.path !== e.currentTarget);
            if (state.selectedMarker === e.currentTarget) hideSelectionPanel();
            updateStats();
            saveState();
        }
        e.stopPropagation();
    } else if (state.activeTool === 'link') {
        if (e.currentTarget.classList.contains('player')) {
            if (!state.linkStartPlayer) {
                state.linkStartPlayer = e.currentTarget;
                state.linkStartPlayer.classList.add('selected');
            } else {
                const p1 = state.linkStartPlayer;
                const p2 = e.currentTarget;
                if (p1 !== p2 && p1.dataset.team === p2.dataset.team) {
                    createLink(p1, p2);
                }
                clearHighlights();
            }
        }
        e.stopPropagation();
    } else if (state.activeTool === 'path-find') {
        if (e.currentTarget.classList.contains('player')) {
            if (!state.pathStartPlayer) {
                state.pathStartPlayer = e.currentTarget;
                state.pathStartPlayer.classList.add('selected');
            } else {
                const p1 = state.pathStartPlayer;
                const p2 = e.currentTarget;
                if (p1 !== p2 && p1.dataset.team === p2.dataset.team) {
                    findShortestPath(p1, p2);
                }
                state.pathStartPlayer.classList.remove('selected');
                state.pathStartPlayer = null;
            }
        }
        e.stopPropagation();
    }
}

function clearHighlights() {
    if (state.linkStartPlayer) {
        state.linkStartPlayer.classList.remove('selected');
        state.linkStartPlayer = null;
    }
    if (state.pathStartPlayer) {
        state.pathStartPlayer.classList.remove('selected');
        state.pathStartPlayer = null;
    }
}


function createLink(p1, p2) {

    if (state.links.find(l => (l.p1 === p1 && l.p2 === p2) || (l.p1 === p2 && l.p2 === p1))) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const path = document.createElementNS(svgNS, 'path');

    const isDark = document.body.classList.contains('theme-chalkboard');
    const color = isDark ? '#ffffff' : '#000000';

    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-dasharray', '8,8');

    drawLayer.appendChild(path);


    path.style.pointerEvents = 'stroke';
    path.classList.add('drawn-path');
    path.classList.add('link-path');
    path.addEventListener('mousedown', markerMouseDown);

    state.links.push({ p1, p2, path });
    updateLinks();
}

function updateLinks() {
    const isDark = document.body.classList.contains('theme-chalkboard');
    const color = isDark ? '#ffffff' : '#000000';

    state.links.forEach(link => {
        const x1 = parseFloat(link.p1.style.left);
        const y1 = parseFloat(link.p1.style.top);
        const x2 = parseFloat(link.p2.style.left);
        const y2 = parseFloat(link.p2.style.top);

        if (state.highlightedPath.includes(link)) {
            link.path.setAttribute('stroke', '#ffcc00');
            link.path.setAttribute('stroke-width', '4');
        } else {
            link.path.setAttribute('stroke', color);
            link.path.setAttribute('stroke-width', '2');
        }

        link.path.setAttribute('d', `M ${x1} ${y1} L ${x2} ${y2}`);
    });
}

function findShortestPath(start, target) {

    state.highlightedPath = [];


    const adj = new Map();
    state.links.forEach(link => {
        if (!adj.has(link.p1)) adj.set(link.p1, []);
        if (!adj.has(link.p2)) adj.set(link.p2, []);
        adj.get(link.p1).push({ node: link.p2, link: link });
        adj.get(link.p2).push({ node: link.p1, link: link });
    });

    if (!adj.has(start) || !adj.has(target)) {
        showWarning("No pass path found");
        updateLinks();
        return;
    }


    let queue = [[start]];
    let visited = new Set();
    visited.add(start);
    let pathFound = null;

    while (queue.length > 0) {
        let path = queue.shift();
        let curr = path[path.length - 1];

        if (curr === target) {
            pathFound = path;
            break;
        }

        let neighbors = adj.get(curr) || [];
        for (let i = 0; i < neighbors.length; i++) {
            let neighbor = neighbors[i].node;
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push([...path, neighbor]);
            }
        }
    }

    if (pathFound) {
        for (let i = 0; i < pathFound.length - 1; i++) {
            let pA = pathFound[i];
            let pB = pathFound[i + 1];
            let link = state.links.find(l => (l.p1 === pA && l.p2 === pB) || (l.p1 === pB && l.p2 === pA));
            if (link) state.highlightedPath.push(link);
        }
        activeToolLabel.textContent = `Shortest path: ${pathFound.length - 1} passes (BFS)`;
    } else {
        showWarning("No path connected");
    }
    updateLinks();
}


function showWarning(msg) {
    footerWarning.textContent = msg;
    footerWarning.classList.remove('hidden');
    setTimeout(() => footerWarning.classList.add('hidden'), 3000);
}

function showSelectionPanel(marker) {
    const panel = document.getElementById('selection-panel');
    const details = document.getElementById('selection-details');
    panel.classList.remove('hidden');

    let html = '';
    if (marker.classList.contains('player')) {
        const name = marker.querySelector('.player-name-label').textContent;
        html = `<div>Player ${marker.dataset.num} - ${name}</div>`;
    } else if (marker.classList.contains('text-note')) {
        html = `<div>Text Note</div><input type="text" id="note-edit" value="${marker.textContent}" style="width:100%; margin-top:8px;">`;
    } else if (marker.classList.contains('cone')) {
        html = `<div>Cone</div>`;
    } else if (marker.id === 'ball') {
        html = `<div>Ball</div>`;
    } else if (marker.tagName === 'path' || marker.tagName === 'line') {
        html = `<div>Arrow / Line</div>`;
    }
    details.innerHTML = html;

    const noteEdit = document.getElementById('note-edit');
    if (noteEdit) {
        noteEdit.addEventListener('input', (e) => {
            marker.textContent = e.target.value;
        });
    }

    document.getElementById('btn-remove-selected').onclick = deleteSelectedMarker;
}

function hideSelectionPanel() {
    document.getElementById('selection-panel').classList.add('hidden');
    if (state.selectedMarker) state.selectedMarker.classList.remove('selected');
    state.selectedMarker = null;
}

function deleteSelectedMarker() {
    if (state.selectedMarker) {
        if (state.selectedMarker.classList.contains('player')) {
            showWarning("Cannot erase players");
        } else if (state.selectedMarker.id !== 'ball') {
            state.selectedMarker.remove();
            state.links = state.links.filter(link => link.path !== state.selectedMarker);
            hideSelectionPanel();
            updateStats();
            saveState();
        }
    }
}

function updateStats() {
    document.getElementById('stat-home').textContent = document.querySelectorAll('.player.home').length;
    document.getElementById('stat-away').textContent = document.querySelectorAll('.player.away').length;
    document.getElementById('stat-cones').textContent = document.querySelectorAll('.cone').length;
    document.getElementById('stat-arrows').textContent = document.querySelectorAll('#draw-layer path').length;
}

function getCanvasSnapshot() {
    const snapshot = {
        markerLayerHTML: markerLayer.innerHTML,
        drawLayerHTML: drawLayer.innerHTML,
        homeFormation: document.getElementById('home-formation-select').value,
        awayFormation: document.getElementById('away-formation-select').value,
        homeRosterHTML: document.getElementById('home-roster-list').innerHTML,
        awayRosterHTML: document.getElementById('away-roster-list').innerHTML,
        homeColor: state.homeColor,
        awayColor: state.awayColor,
        gkColor: state.gkColor,
        pitchBgColor: document.getElementById('pitch-bg').getAttribute('fill'),
        theme: document.body.className,
        zoom: state.zoom,
        panX: state.panX,
        panY: state.panY
    };
    return snapshot;
}

function restoreCanvasSnapshot(snapshot) {
    markerLayer.innerHTML = snapshot.markerLayerHTML;
    drawLayer.innerHTML = snapshot.drawLayerHTML;
    document.getElementById('home-roster-list').innerHTML = snapshot.homeRosterHTML;
    document.getElementById('away-roster-list').innerHTML = snapshot.awayRosterHTML;
    state.homeColor = snapshot.homeColor;
    state.awayColor = snapshot.awayColor;
    state.gkColor = snapshot.gkColor;
    document.documentElement.style.setProperty('--home-color', snapshot.homeColor);
    document.documentElement.style.setProperty('--away-color', snapshot.awayColor);
    document.documentElement.style.setProperty('--gk-color', snapshot.gkColor);
    document.getElementById('pitch-bg').setAttribute('fill', snapshot.pitchBgColor);
    document.getElementById('pitch-color-picker').value = snapshot.pitchBgColor;
    document.body.className = snapshot.theme;
    state.zoom = snapshot.zoom;
    state.panX = snapshot.panX;
    state.panY = snapshot.panY;
    applyTransform();

    document.getElementById('ball').addEventListener('mousedown', markerMouseDown);
    document.querySelectorAll('.marker').forEach(marker => {
        marker.addEventListener('mousedown', markerMouseDown);
    });
    document.querySelectorAll('.drawn-path').forEach(path => {
        path.addEventListener('mousedown', (e) => {
            if (state.activeTool === 'move') {
                if (state.selectedMarker) state.selectedMarker.classList.remove('selected');
                state.selectedMarker = e.currentTarget;
                e.currentTarget.classList.add('selected');
                showSelectionPanel(e.currentTarget);
                e.stopPropagation();
            } else if (state.activeTool === 'eraser') {
                e.currentTarget.remove();
                if (state.selectedMarker === e.currentTarget) hideSelectionPanel();
                updateStats();
                e.stopPropagation();
            }
        });
    });
    state.links = [];
    const players = Array.from(markerLayer.querySelectorAll('.player'));
    const paths = Array.from(drawLayer.querySelectorAll('path.link-path') || []);

    paths.forEach(path => {
        const pathData = path.getAttribute('d');
        if (pathData && pathData.includes('M') && pathData.includes('L')) {
            path.classList.add('drawn-path');
        }
    });
    restoreRosterListeners();
    updateStats();
    hideSelectionPanel();
}

function restoreRosterListeners() {
    document.querySelectorAll('.roster-name').forEach(input => {
        input.removeEventListener('input', rosterNameInputHandler);
        input.addEventListener('input', rosterNameInputHandler);
    });

    document.querySelectorAll('.roster-num').forEach(input => {
        input.removeEventListener('input', rosterNumInputHandler);
        input.addEventListener('input', rosterNumInputHandler);
    });
}

function rosterNameInputHandler(e) {
    const playerNum = e.target.parentElement.querySelector('.roster-num').value;
    const playerName = e.target.value;
    const players = document.querySelectorAll('.player');
    players.forEach(p => {
        if (p.dataset.num == playerNum) {
            p.querySelector('.player-name-label').textContent = playerName;
        }
    });
    saveState();
}

function rosterNumInputHandler(e) {
    const currentNum = e.target.value;
    const playerName = e.target.parentElement.querySelector('.roster-name').value;
    const players = document.querySelectorAll('.player');
    players.forEach(p => {
        if (p.querySelector('.player-circle').textContent == e.target.dataset.oldNum) {
            p.dataset.num = currentNum;
            p.querySelector('.player-circle').textContent = currentNum;
        }
    });
    if (!e.target.dataset.oldNum) e.target.dataset.oldNum = currentNum;
    saveState();
}

function saveState() {
    if (state.historyIndex < state.history.length - 1) {
        state.history = state.history.slice(0, state.historyIndex + 1);
    }
    const snapshot = getCanvasSnapshot();
    state.history.push(snapshot);
    state.historyIndex = state.history.length - 1;
    if (state.history.length > 50) {
        state.history.shift();
        state.historyIndex--;
    }
    updateUndoRedoButtons();
}

function undo() {
    if (state.historyIndex > 0) {
        state.historyIndex--;
        restoreCanvasSnapshot(state.history[state.historyIndex]);
        updateUndoRedoButtons();
    }
}

function redo() {
    if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++;
        restoreCanvasSnapshot(state.history[state.historyIndex]);
        updateUndoRedoButtons();
    }
}

function updateUndoRedoButtons() {
    const undoBtn = document.getElementById('btn-undo');
    const redoBtn = document.getElementById('btn-redo');

    undoBtn.disabled = state.historyIndex <= 0;
    redoBtn.disabled = state.historyIndex >= state.history.length - 1;

    undoBtn.style.opacity = undoBtn.disabled ? '0.5' : '1';
    redoBtn.style.opacity = redoBtn.disabled ? '0.5' : '1';
}

function exportSVG() {
    const svgString = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1050" height="680" viewBox="0 0 1050 680" xmlns="http://www.w3.org/2000/svg">
    <!-- Pitch Background -->
    <rect x="0" y="0" width="1050" height="680" fill="${document.getElementById('pitch-bg').getAttribute('fill')}"/>
    
    <!-- Pitch Lines -->
    ${document.querySelector('.pitch-lines').innerHTML}
    
    <!-- Draw Layer (Arrows, Lines, etc.) -->
    <g class="draw-layer">
        ${drawLayer.innerHTML}
    </g>
    
    <!-- Markers (Players, Cones, Ball, Notes) -->
    <g class="marker-layer">
        ${Array.from(markerLayer.children).map(marker => {
        const x = parseFloat(marker.style.left) || 0;
        const y = parseFloat(marker.style.top) || 0;

        if (marker.classList.contains('ball')) {
            return `<circle cx="${x}" cy="${y}" r="10" fill="white" stroke="none"/>`;
        } else if (marker.classList.contains('player')) {
            const num = marker.dataset.num || '';
            const bgColor = marker.classList.contains('home') ? state.homeColor :
                marker.classList.contains('away') ? state.awayColor : state.gkColor;
            return `<circle cx="${x}" cy="${y}" r="15" fill="${bgColor}" stroke="white" stroke-width="2"/>
                        <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-weight="bold" font-size="14" fill="white">${num}</text>`;
        } else if (marker.classList.contains('cone')) {
            return `<polygon points="${x},${y - 24} ${x - 12},${y + 12} ${x + 12},${y + 12}" fill="#ff7b00"/>`;
        } else if (marker.classList.contains('text-note')) {
            const text = marker.textContent;
            return `<rect x="${x - 40}" y="${y - 10}" width="80" height="20" fill="white" stroke="gray" rx="4"/>
                        <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="14" fill="black">${text}</text>`;
        }
        return '';
    }).join('\n')}
    </g>
</svg>`;

    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `matchboard-${new Date().toISOString().slice(0, 10)}.svg`;
    link.click();
    URL.revokeObjectURL(url);
}

function exportPNG() {
    const canvas = document.createElement('canvas');
    const width = 1050;
    const height = 680;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    const bgColor = document.getElementById('pitch-bg').getAttribute('fill');
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(25, 25, 1000, 630);
    ctx.beginPath();
    ctx.moveTo(525, 25);
    ctx.lineTo(525, 655);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(525, 340, 91.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(523, 338, 4, 4);
    ctx.strokeRect(25, 138.5, 165, 403);
    ctx.strokeRect(25, 248.5, 55, 183);
    ctx.fillRect(133, 338, 4, 4);
    ctx.beginPath();
    ctx.arc(190, 340, 91.5, Math.PI / 2 + 1.5, -Math.PI / 2 + 1.5, true);
    ctx.stroke();
    ctx.strokeRect(860, 138.5, 165, 403);
    ctx.strokeRect(970, 248.5, 55, 183);
    ctx.fillRect(913, 338, 4, 4);
    ctx.beginPath();
    ctx.arc(860, 340, 91.5, -Math.PI / 2 - 1.5, Math.PI / 2 - 1.5, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(35, 35, 10, 0, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(35, 645, 10, -Math.PI / 2, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(1015, 35, 10, Math.PI / 2, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(1015, 645, 10, Math.PI, Math.PI + Math.PI / 2);
    ctx.stroke();
    ctx.strokeRect(15, 303.4, 10, 73.2);
    ctx.strokeRect(1025, 303.4, 10, 73.2);
    drawMarkersOnCanvas(ctx);
    canvas.toBlob(function (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `matchboard-${new Date().toISOString().slice(0, 10)}.png`;
        link.click();
        URL.revokeObjectURL(url);
    });
}

function drawMarkersOnCanvas(ctx) {
    document.querySelectorAll('.marker').forEach(marker => {
        const x = parseFloat(marker.style.left);
        const y = parseFloat(marker.style.top);
        if (marker.classList.contains('ball')) {
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#999';
            ctx.lineWidth = 1;
            ctx.stroke();
        } else if (marker.classList.contains('player')) {
            const num = marker.dataset.num || '';
            const bgColor = marker.classList.contains('home') ? state.homeColor :
                marker.classList.contains('away') ? state.awayColor : state.gkColor;

            ctx.fillStyle = bgColor;
            ctx.beginPath();
            ctx.arc(x, y, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = 'white';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(num, x, y);
        } else if (marker.classList.contains('cone')) {
            drawConeOnCanvas(ctx, x, y);
        }
    });
    document.querySelectorAll('#draw-layer path').forEach(path => {
        const strokeColor = path.getAttribute('stroke') || '#ffffff';
        const strokeWidth = path.getAttribute('stroke-width') || '3';
        const strokeDasharray = path.getAttribute('stroke-dasharray');
        const markerEnd = path.getAttribute('marker-end');

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth;

        if (strokeDasharray) {
            ctx.setLineDash(strokeDasharray.split(',').map(Number));
        }
        const pathData = path.getAttribute('d');
        drawPathOnCanvas(ctx, pathData);
        ctx.stroke();
        ctx.setLineDash([]);
        if (markerEnd) {
            drawArrowheadOnCanvas(ctx, pathData, strokeColor);
        }
    });
}

function drawConeOnCanvas(ctx, x, y) {
    ctx.fillStyle = '#ff7b00';
    ctx.beginPath();
    ctx.moveTo(x, y - 24);
    ctx.lineTo(x - 12, y + 12);
    ctx.lineTo(x + 12, y + 12);
    ctx.closePath();
    ctx.fill();
}

function drawPathOnCanvas(ctx, pathData) {
    const commands = pathData.match(/[a-zA-Z][^a-zA-Z]*/g) || [];
    ctx.beginPath();

    let currentX = 0, currentY = 0;

    commands.forEach(cmd => {
        const type = cmd[0];
        const args = cmd.slice(1).trim().split(/[\s,]+/).map(Number);

        switch (type) {
            case 'M':
            case 'm':
                currentX = type === 'M' ? args[0] : currentX + args[0];
                currentY = type === 'M' ? args[1] : currentY + args[1];
                ctx.moveTo(currentX, currentY);
                break;
            case 'L':
            case 'l':
                currentX = type === 'L' ? args[0] : currentX + args[0];
                currentY = type === 'L' ? args[1] : currentY + args[1];
                ctx.lineTo(currentX, currentY);
                break;
            case 'Q':
            case 'q':
                const cpx = type === 'Q' ? args[0] : currentX + args[0];
                const cpy = type === 'Q' ? args[1] : currentY + args[1];
                currentX = type === 'Q' ? args[2] : currentX + args[2];
                currentY = type === 'Q' ? args[3] : currentY + args[3];
                ctx.quadraticCurveTo(cpx, cpy, currentX, currentY);
                break;
        }
    });
}

function drawArrowheadOnCanvas(ctx, pathData, color) {
    const commands = pathData.match(/[a-zA-Z][^a-zA-Z]*/g) || [];
    let endX = 0, endY = 0;
    let prevX = 0, prevY = 0;

    commands.forEach(cmd => {
        const type = cmd[0];
        const args = cmd.slice(1).trim().split(/[\s,]+/).map(Number);

        if (type === 'M') { prevX = args[0]; prevY = args[1]; }
        else if (type === 'L') { prevX = endX; prevY = endY; endX = args[0]; endY = args[1]; }
        else if (type === 'Q') { prevX = endX; prevY = endY; endX = args[2]; endY = args[3]; }
    });

    const angle = Math.atan2(endY - prevY, endX - prevX);
    const size = 10;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - size * Math.cos(angle - Math.PI / 6), endY - size * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(endX - size * Math.cos(angle + Math.PI / 6), endY - size * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
}


function startDrawing(coords) {
    const svgNS = "http://www.w3.org/2000/svg";
    state.currentPath = document.createElementNS(svgNS, 'path');
    state.currentPath.setAttribute('fill', 'none');

    const isDark = document.body.classList.contains('theme-chalkboard');
    const color = isDark ? '#ffffff' : '#000000';
    const arrowheadId = isDark ? 'url(#arrowhead)' : 'url(#arrowhead-dark)';

    state.currentPath.setAttribute('stroke', color);
    state.currentPath.setAttribute('stroke-width', '3');

    if (state.activeTool === 'arrow-straight') {
        state.currentPath.setAttribute('marker-end', arrowheadId);
    } else if (state.activeTool === 'arrow-pass') {
        state.currentPath.setAttribute('stroke-dasharray', '8,8');
        state.currentPath.setAttribute('marker-end', arrowheadId);
    } else if (state.activeTool === 'arrow-run') {
        state.currentPath.setAttribute('stroke', '#ffcc00');
        state.currentPath.setAttribute('marker-end', 'url(#arrowhead-amber)');
    } else if (state.activeTool === 'arrow-press') {
        state.currentPath.setAttribute('marker-end', arrowheadId);
    }


    state.currentPath.setAttribute('d', `M ${coords.x} ${coords.y} L ${coords.x + 1} ${coords.y + 1}`);

    drawLayer.appendChild(state.currentPath);
}

function updateDrawing(coords) {
    if (!state.currentPath) return;
    const dx = coords.x - state.startX;
    const dy = coords.y - state.startY;

    if (state.activeTool === 'arrow-run') {
        const mx = state.startX + dx / 2 - dy * 0.2;
        const my = state.startY + dy / 2 + dx * 0.2;
        state.currentPath.setAttribute('d', `M ${state.startX} ${state.startY} Q ${mx} ${my} ${coords.x} ${coords.y}`);
    } else if (state.activeTool === 'arrow-press') {
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.floor(dist / 15));
        let d = `M ${state.startX} ${state.startY}`;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const px = state.startX + dx * t;
            const py = state.startY + dy * t;
            const perpX = (i % 2 !== 0 ? -dy : dy) * (8 / dist);
            const perpY = (i % 2 !== 0 ? dx : -dx) * (8 / dist);
            if (i === steps) d += ` L ${px} ${py}`;
            else d += ` L ${px + perpX} ${py + perpY}`;
        }
        state.currentPath.setAttribute('d', d);
    } else {
        state.currentPath.setAttribute('d', `M ${state.startX} ${state.startY} L ${coords.x} ${coords.y}`);
    }
}

function finishDrawing() {
    if (state.currentPath) {
        state.currentPath.style.pointerEvents = 'stroke';
        state.currentPath.classList.add('drawn-path');
        state.currentPath.addEventListener('mousedown', (e) => {
            if (state.activeTool === 'move') {
                if (state.selectedMarker) state.selectedMarker.classList.remove('selected');
                state.selectedMarker = e.currentTarget;
                e.currentTarget.classList.add('selected');
                showSelectionPanel(e.currentTarget);
                e.stopPropagation();
            } else if (state.activeTool === 'eraser') {
                e.currentTarget.remove();
                if (state.selectedMarker === e.currentTarget) hideSelectionPanel();
                updateStats();
                saveState();
                e.stopPropagation();
            }
        });
        updateStats();
        saveState();
    }
    state.currentPath = null;
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.getAttribute('data-tab')).classList.add('active');
    });
});

init();
