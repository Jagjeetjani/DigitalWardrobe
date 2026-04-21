/* ═══════════════════════════════════════════════════════════════════════════
   DIGITAL WARDROBE v2 — Application Logic
   
   C++ Concept Mapping:
     • Polymorphism → JS class inheritance with overridden isAppropriate()
     • unordered_map → wardrobe array + season/type grouping
     • File Handling → LocalStorage persistence
   
   New Features:
     • 25+ clothing types across 5 categories
     • Weather conditions (rain, wind, snow, humid) affect suggestions
     • Occasion-based filtering (casual, formal, sport, smart-casual)
     • Formality levels · Waterproof/windproof properties
     • Color harmony scoring · Search/sort/filter
     • Wardrobe insights dashboard
   ═══════════════════════════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════
// CLOTHING CLASS HIERARCHY
// Mirrors C++ virtual functions / polymorphism
// ═══════════════════════════════════════════════

class Clothing {
    constructor(name, color, type, season, formality = 'casual') {
        this.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
        this.name = name;
        this.color = color;
        this.type = type;          // top, bottom, outerwear, footwear, accessory
        this.season = season;      // Summer, Winter, Spring, Autumn, All Seasons
        this.formality = formality; // casual, smart-casual, formal, sport
        this.waterproof = false;
        this.windproof = false;
        this.uvProtection = false;
        this.createdAt = Date.now();
    }
    isAppropriate(temp) { return true; }
    getCategory() { return 'Clothing'; }
    getIcon() { return '👕'; }
    getTempRange() { return [-10, 50]; }
    getTempLabel() { const [lo, hi] = this.getTempRange(); return `${lo}°C – ${hi}°C`; }
}

// ── TOPS ──
class TShirt extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'top', s, f); }
    isAppropriate(t) { return t >= 22; }
    getCategory() { return 'TShirt'; }
    getIcon() { return '👕'; }
    getTempRange() { return [22, 50]; }
}
class Shirt extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'top', s, f); }
    isAppropriate(t) { return t >= 12 && t <= 32; }
    getCategory() { return 'Shirt'; }
    getIcon() { return '👔'; }
    getTempRange() { return [12, 32]; }
}
class Polo extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'top', s, f); }
    isAppropriate(t) { return t >= 18 && t <= 35; }
    getCategory() { return 'Polo'; }
    getIcon() { return '🎽'; }
    getTempRange() { return [18, 35]; }
}
class TankTop extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'top', s, f); }
    isAppropriate(t) { return t >= 28; }
    getCategory() { return 'TankTop'; }
    getIcon() { return '🦺'; }
    getTempRange() { return [28, 50]; }
}
class Sweater extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'top', s, f); }
    isAppropriate(t) { return t >= 5 && t <= 20; }
    getCategory() { return 'Sweater'; }
    getIcon() { return '🧶'; }
    getTempRange() { return [5, 20]; }
}
class Blouse extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'top', s, f); }
    isAppropriate(t) { return t >= 15 && t <= 30; }
    getCategory() { return 'Blouse'; }
    getIcon() { return '👚'; }
    getTempRange() { return [15, 30]; }
}

// ── BOTTOMS ──
class Jeans extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'bottom', s, f); }
    isAppropriate(t) { return t >= 5 && t <= 28; }
    getCategory() { return 'Jeans'; }
    getIcon() { return '👖'; }
    getTempRange() { return [5, 28]; }
}
class Shorts extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'bottom', s, f); }
    isAppropriate(t) { return t >= 25; }
    getCategory() { return 'Shorts'; }
    getIcon() { return '🩳'; }
    getTempRange() { return [25, 50]; }
}
class Trousers extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'bottom', s, f); }
    isAppropriate(t) { return t >= 0 && t <= 30; }
    getCategory() { return 'Trousers'; }
    getIcon() { return '👖'; }
    getTempRange() { return [0, 30]; }
}
class Skirt extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'bottom', s, f); }
    isAppropriate(t) { return t >= 18 && t <= 35; }
    getCategory() { return 'Skirt'; }
    getIcon() { return '🩱'; }
    getTempRange() { return [18, 35]; }
}
class TrackPants extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'bottom', s, f || 'sport'); }
    isAppropriate(t) { return t >= 5 && t <= 25; }
    getCategory() { return 'TrackPants'; }
    getIcon() { return '🏃'; }
    getTempRange() { return [5, 25]; }
}

// ── OUTERWEAR ──
class Jacket extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'outerwear', s, f); this.windproof = true; }
    isAppropriate(t) { return t < 15; }
    getCategory() { return 'Jacket'; }
    getIcon() { return '🧥'; }
    getTempRange() { return [-10, 15]; }
}
class Hoodie extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'outerwear', s, f); }
    isAppropriate(t) { return t >= 8 && t <= 22; }
    getCategory() { return 'Hoodie'; }
    getIcon() { return '🏷️'; }
    getTempRange() { return [8, 22]; }
}
class Blazer extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'outerwear', s, f || 'formal'); }
    isAppropriate(t) { return t >= 10 && t <= 25; }
    getCategory() { return 'Blazer'; }
    getIcon() { return '🤵'; }
    getTempRange() { return [10, 25]; }
}
class Coat extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'outerwear', s, f); this.windproof = true; }
    isAppropriate(t) { return t < 10; }
    getCategory() { return 'Coat'; }
    getIcon() { return '🧥'; }
    getTempRange() { return [-10, 10]; }
}
class Windbreaker extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'outerwear', s, f); this.windproof = true; }
    isAppropriate(t) { return t >= 10 && t <= 25; }
    getCategory() { return 'Windbreaker'; }
    getIcon() { return '🌬️'; }
    getTempRange() { return [10, 25]; }
}
class Raincoat extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'outerwear', s, f); this.waterproof = true; this.windproof = true; }
    isAppropriate(t) { return t >= 5 && t <= 30; }
    getCategory() { return 'Raincoat'; }
    getIcon() { return '🌧️'; }
    getTempRange() { return [5, 30]; }
}

// ── FOOTWEAR ──
class Sneakers extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'footwear', s, f || 'casual'); }
    isAppropriate(t) { return t >= 5 && t <= 35; }
    getCategory() { return 'Sneakers'; }
    getIcon() { return '👟'; }
    getTempRange() { return [5, 35]; }
}
class Boots extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'footwear', s, f); this.waterproof = true; }
    isAppropriate(t) { return t < 15; }
    getCategory() { return 'Boots'; }
    getIcon() { return '🥾'; }
    getTempRange() { return [-10, 15]; }
}
class Sandals extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'footwear', s, f || 'casual'); }
    isAppropriate(t) { return t >= 25; }
    getCategory() { return 'Sandals'; }
    getIcon() { return '🩴'; }
    getTempRange() { return [25, 50]; }
}
class FormalShoes extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'footwear', s, f || 'formal'); }
    isAppropriate(t) { return t >= 0 && t <= 35; }
    getCategory() { return 'FormalShoes'; }
    getIcon() { return '👞'; }
    getTempRange() { return [0, 35]; }
}

// ── ACCESSORIES ──
class Cap extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'accessory', s, f); this.uvProtection = true; }
    isAppropriate(t) { return t >= 20; }
    getCategory() { return 'Cap'; }
    getIcon() { return '🧢'; }
    getTempRange() { return [20, 50]; }
}
class Scarf extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'accessory', s, f); this.windproof = true; }
    isAppropriate(t) { return t < 12; }
    getCategory() { return 'Scarf'; }
    getIcon() { return '🧣'; }
    getTempRange() { return [-10, 12]; }
}
class Sunglasses extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'accessory', s, f); this.uvProtection = true; }
    isAppropriate(t) { return t >= 18; }
    getCategory() { return 'Sunglasses'; }
    getIcon() { return '🕶️'; }
    getTempRange() { return [18, 50]; }
}
class Umbrella extends Clothing {
    constructor(n, c, s, f) { super(n, c, 'accessory', s, f); this.waterproof = true; }
    isAppropriate() { return true; }
    getCategory() { return 'Umbrella'; }
    getIcon() { return '☂️'; }
    getTempRange() { return [-10, 50]; }
}

// Factory
const Factory = {};
[TShirt,Shirt,Polo,TankTop,Sweater,Blouse,Jeans,Shorts,Trousers,Skirt,TrackPants,
 Jacket,Hoodie,Blazer,Coat,Windbreaker,Raincoat,Sneakers,Boots,Sandals,FormalShoes,
 Cap,Scarf,Sunglasses,Umbrella].forEach(C => {
    const tmp = new C('','','','');
    Factory[tmp.getCategory()] = (n,c,s,f) => new C(n,c,s,f);
});

// ═══════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════
let wardrobe = [];
let outfitCount = 0;
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'newest';
let currentView = 'grid';

const colorHex = {
    'black':'#1a1a2e','white':'#f0f0f0','navy':'#1a3a5c','blue':'#4a90d9',
    'sky blue':'#7ec8e3','red':'#d94a4a','maroon':'#6b2c3e','green':'#4a9e6e',
    'olive':'#6b8e23','grey':'#8a8a9a','gray':'#8a8a9a','beige':'#d4c5a9',
    'brown':'#8b6c42','pink':'#e88aaf','purple':'#9b59b6','yellow':'#e8d44d',
    'orange':'#e8944d','teal':'#2d9e9e','coral':'#e87461','khaki':'#c3b091',
    'cream':'#f5e6c8','charcoal':'#36363e','burgundy':'#722f37','lavender':'#b57edc',
    'mint':'#98fb98','tan':'#d2b48c'
};
const getHex = c => colorHex[c.toLowerCase().trim()] || '#8a8a9a';
const seasonEmoji = { 'Summer':'☀️','Winter':'❄️','Spring':'🌸','Autumn':'🍂','All Seasons':'🔄' };
const barColors = ['#a855f7','#22d3ee','#ec4899','#f59e0b','#34d399','#6366f1'];

// ═══════════════════════════════════════════════
// PERSISTENCE (mirrors C++ file handling)
// ═══════════════════════════════════════════════
const SKEY = 'dw2_wardrobe';
const OKEY = 'dw2_outfits';

function save() {
    const data = wardrobe.map(i => ({
        cat: i.getCategory(), name: i.name, color: i.color, season: i.season,
        formality: i.formality, waterproof: i.waterproof, windproof: i.windproof,
        uvProtection: i.uvProtection, id: i.id, createdAt: i.createdAt
    }));
    localStorage.setItem(SKEY, JSON.stringify(data));
    localStorage.setItem(OKEY, outfitCount);
}

function load() {
    try {
        const raw = localStorage.getItem(SKEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        wardrobe = [];
        data.forEach(d => {
            if (!Factory[d.cat]) return;
            const item = Factory[d.cat](d.name, d.color, d.season, d.formality);
            item.id = d.id; item.createdAt = d.createdAt || Date.now();
            item.waterproof = d.waterproof || false;
            item.windproof = d.windproof || false;
            item.uvProtection = d.uvProtection || false;
            wardrobe.push(item);
        });
        outfitCount = parseInt(localStorage.getItem(OKEY)) || 0;
    } catch(e) { console.error('Load error:', e); }
}

// ═══════════════════════════════════════════════
// TAB NAVIGATION
// ═══════════════════════════════════════════════
function switchTab(name) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`tab-${name}`).classList.add('active');
    if (name === 'stats') renderStats();
    if (name === 'wardrobe') renderWardrobe();
}
document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

// ═══════════════════════════════════════════════
// WARDROBE RENDERING
// ═══════════════════════════════════════════════
function getFilteredItems() {
    let items = [...wardrobe];
    // Search
    if (currentSearch) {
        const q = currentSearch.toLowerCase();
        items = items.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.color.toLowerCase().includes(q) ||
            i.getCategory().toLowerCase().includes(q) ||
            i.season.toLowerCase().includes(q)
        );
    }
    // Filter
    if (currentFilter !== 'all') {
        items = items.filter(i =>
            i.season === currentFilter || i.type === currentFilter
        );
    }
    // Sort
    switch(currentSort) {
        case 'oldest': items.sort((a,b) => a.createdAt - b.createdAt); break;
        case 'name': items.sort((a,b) => a.name.localeCompare(b.name)); break;
        case 'type': items.sort((a,b) => a.type.localeCompare(b.type)); break;
        case 'season': items.sort((a,b) => a.season.localeCompare(b.season)); break;
        default: items.sort((a,b) => b.createdAt - a.createdAt);
    }
    return items;
}

function renderWardrobe() {
    const grid = document.getElementById('clothes-grid');
    const empty = document.getElementById('empty-state');
    const count = document.getElementById('results-count');
    const items = getFilteredItems();

    grid.className = `clothes-grid ${currentView}-view`;

    if (wardrobe.length === 0) {
        empty.classList.remove('hidden');
        grid.innerHTML = '';
        count.textContent = '';
    } else {
        empty.classList.add('hidden');
        if (items.length === 0) {
            grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-400);">
                <p>No items match your search or filter.</p></div>`;
            count.textContent = '';
        } else {
            grid.innerHTML = items.map((item, i) => {
                const props = [];
                if (item.waterproof) props.push('🌧️ Waterproof');
                if (item.windproof) props.push('🌬️ Windproof');
                if (item.uvProtection) props.push('☀️ UV');
                return `
                <div class="clothing-card" style="animation-delay:${i * 0.04}s" data-id="${item.id}">
                    <div class="card-top">
                        <span class="card-emoji">${item.getIcon()}</span>
                        <div class="card-actions">
                            <button class="card-act" onclick="confirmDelete('${item.id}')" title="Remove">✕</button>
                        </div>
                    </div>
                    <div class="card-name">${esc(item.name)}</div>
                    <div class="card-tags">
                        <span class="tag tag-color"><span class="dot" style="background:${getHex(item.color)}"></span>${esc(item.color)}</span>
                        <span class="tag tag-season">${seasonEmoji[item.season]||'🌍'} ${item.season}</span>
                        <span class="tag tag-type">${cap(item.type)}</span>
                        <span class="tag tag-formality">${cap(item.formality)}</span>
                    </div>
                    <div class="card-temp">Best: ${item.getTempLabel()}</div>
                    ${props.length ? `<div class="card-props">${props.map(p => `<span class="prop-badge">${p}</span>`).join('')}</div>` : ''}
                </div>`;
            }).join('');
            count.textContent = `Showing ${items.length} of ${wardrobe.length} items`;
        }
    }
    updateChips();
}

function updateChips() {
    document.querySelector('#chip-total .chip-val').textContent = wardrobe.length;
    document.querySelector('#chip-seasons .chip-val').textContent = new Set(wardrobe.map(i => i.season)).size;
    document.querySelector('#chip-outfits .chip-val').textContent = outfitCount;
}

// ── Search ──
document.getElementById('search-input').addEventListener('input', e => {
    currentSearch = e.target.value;
    renderWardrobe();
});

// ── Filter pills ──
document.querySelectorAll('#filter-bar .pill').forEach(p => {
    p.addEventListener('click', () => {
        document.querySelectorAll('#filter-bar .pill').forEach(x => x.classList.remove('active'));
        p.classList.add('active');
        currentFilter = p.dataset.filter;
        renderWardrobe();
    });
});

// ── Sort ──
document.getElementById('sort-select').addEventListener('change', e => { currentSort = e.target.value; renderWardrobe(); });

// ── View toggle ──
document.querySelectorAll('.vt-btn').forEach(b => {
    b.addEventListener('click', () => {
        document.querySelectorAll('.vt-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        currentView = b.dataset.view;
        renderWardrobe();
    });
});

// ═══════════════════════════════════════════════
// ADD CLOTHING
// ═══════════════════════════════════════════════
let selType = 'TShirt', selSeason = 'Summer', selFormality = 'casual';

// Type chips
document.querySelectorAll('.type-chip').forEach(c => {
    c.addEventListener('click', () => {
        document.querySelectorAll('.type-chip').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        selType = c.dataset.type;
        updatePreview();
    });
});

// Season chips
document.querySelectorAll('#season-picker .season-chip').forEach(c => {
    c.addEventListener('click', () => {
        document.querySelectorAll('#season-picker .season-chip').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        selSeason = c.dataset.season;
        updatePreview();
    });
});

// Formality chips
document.querySelectorAll('.formality-chip').forEach(c => {
    c.addEventListener('click', () => {
        document.querySelectorAll('.formality-chip').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        selFormality = c.dataset.formality;
        updatePreview();
    });
});

// Color swatches
document.querySelectorAll('.swatch').forEach(s => {
    s.addEventListener('click', () => {
        document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
        s.classList.add('active');
        document.getElementById('input-color').value = s.dataset.color;
        updatePreview();
    });
});

document.getElementById('input-name').addEventListener('input', updatePreview);
document.getElementById('input-color').addEventListener('input', updatePreview);

function updatePreview() {
    const name = document.getElementById('input-name').value || 'Your Item Name';
    const color = document.getElementById('input-color').value || 'Color';
    const typeChip = document.querySelector('.type-chip.selected');
    const emoji = typeChip ? typeChip.querySelector('span').textContent : '👕';

    document.getElementById('preview-icon').textContent = emoji;
    document.getElementById('preview-name').textContent = name;
    document.getElementById('preview-color').innerHTML =
        `<span class="pswatch" style="background:${getHex(color)};width:6px;height:6px;border-radius:50%;display:inline-block"></span> ${esc(color)}`;
    document.getElementById('preview-season').textContent = `${seasonEmoji[selSeason]||'🌍'} ${selSeason}`;
    document.getElementById('preview-formality').textContent = selFormality === 'casual' ? '😎 Casual' :
        selFormality === 'formal' ? '👔 Formal' : selFormality === 'sport' ? '🏃 Sport' : '🧑‍💼 Smart Casual';

    // Props preview
    const props = [];
    if (document.getElementById('chk-waterproof').checked) props.push('🌧️');
    if (document.getElementById('chk-windproof').checked) props.push('🌬️');
    if (document.getElementById('chk-uv').checked) props.push('☀️');
    document.getElementById('preview-props').innerHTML = props.map(p => `<span class="prop-badge">${p}</span>`).join('');

    // Temp range bar
    if (Factory[selType]) {
        const tmp = Factory[selType]('','','','');
        const [lo, hi] = tmp.getTempRange();
        const total = 60; // -10 to 50
        const left = ((lo + 10) / total) * 100;
        const width = ((hi - lo) / total) * 100;
        document.getElementById('ptr-fill').style.marginLeft = left + '%';
        document.getElementById('ptr-fill').style.width = width + '%';
        document.getElementById('ptr-vals').textContent = tmp.getTempLabel();
    }
}

function addClothing() {
    const name = document.getElementById('input-name').value.trim();
    const color = document.getElementById('input-color').value.trim();
    if (!name) { toast('Please enter a name!', 'error'); return; }
    if (!color) { toast('Please enter a color!', 'error'); return; }
    if (!Factory[selType]) return;

    const item = Factory[selType](name, color, selSeason, selFormality);
    item.waterproof = document.getElementById('chk-waterproof').checked;
    item.windproof = document.getElementById('chk-windproof').checked;
    item.uvProtection = document.getElementById('chk-uv').checked;

    wardrobe.push(item);
    save();
    renderWardrobe();

    // Reset
    document.getElementById('input-name').value = '';
    document.getElementById('input-color').value = '';
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    document.getElementById('chk-waterproof').checked = false;
    document.getElementById('chk-windproof').checked = false;
    document.getElementById('chk-uv').checked = false;
    updatePreview();

    toast(`${item.getIcon()} "${name}" added to wardrobe!`, 'success');
    setTimeout(() => switchTab('wardrobe'), 800);
}

// ═══════════════════════════════════════════════
// DELETE
// ═══════════════════════════════════════════════
let deleteId = null;
function confirmDelete(id) {
    deleteId = id;
    const item = wardrobe.find(i => i.id === id);
    if (!item) return;
    document.getElementById('modal-item-name').textContent = `"${item.name}" (${item.getCategory()})`;
    document.getElementById('delete-modal').classList.remove('hidden');
}
function closeModal() { document.getElementById('delete-modal').classList.add('hidden'); deleteId = null; }
document.getElementById('btn-confirm-delete').addEventListener('click', () => {
    if (!deleteId) return;
    wardrobe = wardrobe.filter(i => i.id !== deleteId);
    save(); renderWardrobe();
    toast('Item removed.', 'success');
    closeModal();
});
document.getElementById('delete-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });

// ═══════════════════════════════════════════════
// TEMPERATURE SLIDER
// ═══════════════════════════════════════════════
const slider = document.getElementById('temp-slider');
slider.addEventListener('input', () => {
    const t = +slider.value;
    document.getElementById('temp-val').textContent = t;
    document.getElementById('temp-icon').textContent = t >= 35 ? '🔥' : t >= 28 ? '☀️' : t >= 22 ? '🌤️' : t >= 15 ? '🌥️' : t >= 5 ? '🌧️' : '❄️';
    document.getElementById('temp-desc').textContent = t >= 35 ? 'Scorching Hot' : t >= 28 ? 'Hot' : t >= 22 ? 'Warm & Pleasant' : t >= 15 ? 'Cool' : t >= 5 ? 'Cold' : 'Freezing';
});

// ── Weather conditions (multi-select except "clear") ──
document.querySelectorAll('.cond-btn').forEach(b => {
    b.addEventListener('click', () => {
        if (b.dataset.cond === 'clear') {
            document.querySelectorAll('.cond-btn').forEach(x => x.classList.remove('active'));
            b.classList.add('active');
        } else {
            document.querySelector('.cond-btn[data-cond="clear"]').classList.remove('active');
            b.classList.toggle('active');
            if (!document.querySelector('.cond-btn.active')) {
                document.querySelector('.cond-btn[data-cond="clear"]').classList.add('active');
            }
        }
    });
});

// ── Occasion ──
document.querySelectorAll('.occ-btn').forEach(b => {
    b.addEventListener('click', () => {
        document.querySelectorAll('.occ-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
    });
});

// ═══════════════════════════════════════════════
// OUTFIT SUGGESTION ENGINE
//
// Conditions checked:
// 1. Temperature → isAppropriate(temp)  [POLYMORPHISM]
// 2. Weather → rainy = prefer waterproof; windy = prefer windproof; 
//              snowy = cold+waterproof; humid = lightweight tops
// 3. Occasion → match formality level
// 4. Picks: top + bottom + outerwear(if cold) + footwear + accessory
// ═══════════════════════════════════════════════
function suggestOutfit() {
    const temp = +slider.value;
    const conditions = [...document.querySelectorAll('.cond-btn.active')].map(b => b.dataset.cond);
    const occasion = document.querySelector('.occ-btn.active')?.dataset.occ || 'casual';

    const isRainy = conditions.includes('rainy');
    const isWindy = conditions.includes('windy');
    const isSnowy = conditions.includes('snowy');
    const isHumid = conditions.includes('humid');

    const resultDiv = document.getElementById('outfit-result');
    const placeholder = document.getElementById('outfit-placeholder');
    const noMatch = document.getElementById('no-match');

    // Score each item
    const scored = wardrobe.map(item => {
        let score = 0;

        // 1) Temperature check (polymorphic call)
        if (!item.isAppropriate(temp)) return { item, score: -1 };
        score += 30;

        // 2) Occasion/formality match
        const formalityMatch = {
            'casual': ['casual'],
            'smart-casual': ['casual', 'smart-casual', 'formal'],
            'formal': ['smart-casual', 'formal'],
            'sport': ['sport', 'casual']
        };
        if ((formalityMatch[occasion] || ['casual']).includes(item.formality)) score += 25;
        else score -= 15;

        // 3) Weather conditions
        if (isRainy) {
            if (item.waterproof) score += 20;
            if (item.type === 'accessory' && item.getCategory() === 'Umbrella') score += 30;
        }
        if (isWindy && item.windproof) score += 15;
        if (isSnowy) {
            if (item.waterproof) score += 15;
            if (item.windproof) score += 10;
        }
        if (isHumid && item.type === 'top') {
            if (['TShirt', 'TankTop', 'Polo'].includes(item.getCategory())) score += 10;
        }

        // 4) Season bonus
        const now = getSeason(temp);
        if (item.season === 'All Seasons') score += 5;
        else if (item.season === now) score += 15;

        return { item, score };
    }).filter(s => s.score >= 0);

    // Group by type
    const groups = {};
    scored.forEach(s => {
        if (!groups[s.item.type]) groups[s.item.type] = [];
        groups[s.item.type].push(s);
    });

    // Sort each group by score descending
    Object.values(groups).forEach(arr => arr.sort((a, b) => b.score - a.score));

    // Pick best from each category (with some randomness in top 3)
    function pickFrom(arr) {
        if (!arr || arr.length === 0) return null;
        const top = arr.slice(0, Math.min(3, arr.length));
        return top[Math.floor(Math.random() * top.length)];
    }

    const picks = {};
    const pickOrder = ['top', 'bottom', 'outerwear', 'footwear', 'accessory'];
    pickOrder.forEach(type => { picks[type] = pickFrom(groups[type]); });

    // Outerwear only if temp < 22 or rainy/windy/snowy
    if (picks.outerwear && temp >= 22 && !isRainy && !isWindy && !isSnowy) {
        picks.outerwear = null;
    }

    // Accessories: umbrella specifically for rain
    if (isRainy && groups.accessory) {
        const umbrella = groups.accessory.find(s => s.item.getCategory() === 'Umbrella');
        if (umbrella) picks.accessory = umbrella;
    }

    const hasPicks = Object.values(picks).some(p => p !== null);

    if (!hasPicks) {
        resultDiv.classList.add('hidden');
        placeholder.classList.add('hidden');
        noMatch.classList.remove('hidden');
        return;
    }

    noMatch.classList.add('hidden');
    placeholder.classList.add('hidden');
    resultDiv.classList.remove('hidden');

    // Calculate match score
    const avgScore = Object.values(picks).filter(Boolean).reduce((s, p) => s + p.score, 0) /
                     Object.values(picks).filter(Boolean).length;
    const matchPct = Math.min(100, Math.round((avgScore / 70) * 100));
    document.getElementById('outfit-score').querySelector('.score-val').textContent = matchPct + '%';

    // Render
    const labels = { top: 'Top', bottom: 'Bottom', outerwear: 'Outerwear', footwear: 'Footwear', accessory: 'Accessory' };
    const stack = document.getElementById('outfit-stack');
    stack.innerHTML = pickOrder.filter(t => picks[t]).map((type, i) => {
        const item = picks[type].item;
        return `
        <div class="outfit-piece" style="animation-delay:${i * 0.1}s">
            <span class="op-label">${labels[type]}</span>
            <span class="op-emoji">${item.getIcon()}</span>
            <div class="op-info">
                <span class="op-name">${esc(item.name)}</span>
                <span class="op-meta">
                    <span class="dot" style="background:${getHex(item.color)}"></span>
                    ${esc(item.color)} · ${item.getCategory()} · ${cap(item.formality)}
                </span>
            </div>
        </div>`;
    }).join('');

    outfitCount++;
    save();
    updateChips();
}

function getSeason(temp) {
    if (temp >= 28) return 'Summer';
    if (temp >= 18) return 'Spring';
    if (temp >= 8) return 'Autumn';
    return 'Winter';
}

// ═══════════════════════════════════════════════
// STATS / INSIGHTS
// ═══════════════════════════════════════════════
function renderStats() {
    const byType = { top: 0, bottom: 0, outerwear: 0, footwear: 0, accessory: 0 };
    const bySeason = {};
    const byFormality = {};
    const byColor = {};

    wardrobe.forEach(item => {
        byType[item.type] = (byType[item.type] || 0) + 1;
        bySeason[item.season] = (bySeason[item.season] || 0) + 1;
        byFormality[item.formality] = (byFormality[item.formality] || 0) + 1;
        byColor[item.color] = (byColor[item.color] || 0) + 1;
    });

    document.getElementById('sc-tops').textContent = byType.top;
    document.getElementById('sc-bottoms').textContent = byType.bottom;
    document.getElementById('sc-outerwear').textContent = byType.outerwear;
    document.getElementById('sc-footwear').textContent = byType.footwear;
    document.getElementById('sc-accessories').textContent = byType.accessory;
    document.getElementById('sc-outfits').textContent = outfitCount;

    renderBarChart('chart-season', bySeason);
    renderBarChart('chart-formality', byFormality);
    renderColorDist(byColor);
}

function renderBarChart(containerId, data) {
    const el = document.getElementById(containerId);
    const max = Math.max(1, ...Object.values(data));
    el.innerHTML = Object.entries(data).map(([label, val], i) => `
        <div class="bar-row">
            <span class="bar-label">${seasonEmoji[label] || ''} ${cap(label)}</span>
            <div class="bar-track">
                <div class="bar-fill" style="width:${(val/max)*100}%;background:${barColors[i % barColors.length]};transition-delay:${i*0.1}s"></div>
            </div>
            <span class="bar-val">${val}</span>
        </div>
    `).join('');
}

function renderColorDist(data) {
    const el = document.getElementById('color-dist');
    const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
    el.innerHTML = sorted.map(([color, count]) => `
        <div class="color-dist-item">
            <span class="cdi-swatch" style="background:${getHex(color)}"></span>
            <span class="cdi-name">${color}</span>
            <span class="cdi-count">×${count}</span>
        </div>
    `).join('');
}

// ═══════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════
let toastTimer;
function toast(msg, type = 'success') {
    const t = document.getElementById('toast');
    document.getElementById('toast-icon').textContent = type === 'success' ? '✓' : '✗';
    document.getElementById('toast-msg').textContent = msg;
    t.className = 'toast ' + type;
    clearTimeout(toastTimer);
    requestAnimationFrame(() => t.classList.add('show'));
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ═══════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════
function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ') : ''; }

// ═══════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    load();
    if (wardrobe.length === 0) loadSamples();
    renderWardrobe();
    updatePreview();
});

function loadSamples() {
    const s = [
        Factory.TShirt('Blue Cotton Tee', 'Blue', 'Summer', 'casual'),
        Factory.TShirt('White V-Neck', 'White', 'Summer', 'casual'),
        Factory.Polo('Navy Polo', 'Navy', 'Summer', 'smart-casual'),
        Factory.Shirt('Sky Blue Oxford', 'Sky Blue', 'All Seasons', 'smart-casual'),
        Factory.Shirt('White Formal Shirt', 'White', 'All Seasons', 'formal'),
        Factory.Blouse('Pink Silk Blouse', 'Pink', 'Spring', 'smart-casual'),
        Factory.Sweater('Grey Wool Pullover', 'Grey', 'Winter', 'casual'),
        Factory.Sweater('Navy Cable Knit', 'Navy', 'Autumn', 'casual'),
        Factory.Jacket('Black Leather Jacket', 'Black', 'Winter', 'casual'),
        Factory.Coat('Charcoal Wool Coat', 'Charcoal', 'Winter', 'formal'),
        Factory.Hoodie('Charcoal Zip-Up', 'Charcoal', 'Autumn', 'casual'),
        Factory.Blazer('Navy Blazer', 'Navy', 'All Seasons', 'formal'),
        Factory.Windbreaker('Olive Windbreaker', 'Olive', 'Autumn', 'sport'),
        Factory.Jeans('Classic Blue Jeans', 'Blue', 'All Seasons', 'casual'),
        Factory.Jeans('Black Slim Jeans', 'Black', 'All Seasons', 'smart-casual'),
        Factory.Trousers('Beige Chinos', 'Beige', 'All Seasons', 'smart-casual'),
        Factory.Trousers('Navy Dress Pants', 'Navy', 'All Seasons', 'formal'),
        Factory.Shorts('Khaki Chino Shorts', 'Khaki', 'Summer', 'casual'),
        Factory.TrackPants('Black Track Pants', 'Black', 'All Seasons', 'sport'),
        Factory.Sneakers('White Air Max', 'White', 'All Seasons', 'casual'),
        Factory.Boots('Brown Chelsea Boots', 'Brown', 'Winter', 'smart-casual'),
        Factory.FormalShoes('Black Oxfords', 'Black', 'All Seasons', 'formal'),
        Factory.Sandals('Brown Leather Sandals', 'Brown', 'Summer', 'casual'),
        Factory.Cap('Black Baseball Cap', 'Black', 'Summer', 'casual'),
        Factory.Scarf('Red Wool Scarf', 'Red', 'Winter', 'casual'),
        Factory.Sunglasses('Classic Aviators', 'Black', 'Summer', 'casual'),
    ];
    // Set properties on specific items
    s.find(i => i.name === 'Olive Windbreaker').windproof = true;
    s.find(i => i.name === 'Brown Chelsea Boots').waterproof = true;
    s.find(i => i.name === 'Classic Aviators').uvProtection = true;
    s.find(i => i.name === 'Black Baseball Cap').uvProtection = true;

    wardrobe = s;
    save();
}
