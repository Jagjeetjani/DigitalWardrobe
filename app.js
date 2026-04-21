/* ═══════════════════════════════════════════════════════════════════════════
   DIGITAL WARDROBE v3 — ULTRA-PREMIUM Application Logic
   
   Advanced JS Techniques Demonstrated:
   ─ Interactive Particle System (Canvas API + Mouse Tracking)
   ─ Intersection Observer for scroll-triggered reveal animations
   ─ 3D Tilt Effect with perspective transforms (vanilla tilt)
   ─ Magnetic Button hover effect
   ─ Typewriter text animation
   ─ Animated Counter (counting up numbers)
   ─ Spring Physics for smooth UI interactions
   ─ Confetti Cannon (Canvas particle explosion)
   ─ Animated Donut Chart (Canvas 2D arc rendering)
   ─ RequestAnimationFrame game loop for 60fps rendering
   ─ Debounced search with input buffering
   
   C++ Concept Mapping:
     • Polymorphism → JS class inheritance with overridden isAppropriate()
     • unordered_map → wardrobe array + season/type grouping
     • File Handling → LocalStorage persistence
   ═══════════════════════════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════
// PARTICLE SYSTEM — Interactive canvas background
// ═══════════════════════════════════════════════
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: -1000, y: -1000 };
        this.maxParticles = 80;
        this.connectionDistance = 150;
        this.mouseRadius = 200;
        this.resize();
        this.init();
        this.bindEvents();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.5 + 0.1,
                hue: Math.random() > 0.5 ? 271 : 187 // purple or cyan
            });
        }
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', e => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((p, i) => {
            // Move
            p.x += p.vx;
            p.y += p.vy;

            // Wrap around
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;

            // Mouse interaction — gentle push
            const dx = p.x - this.mouse.x;
            const dy = p.y - this.mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < this.mouseRadius) {
                const force = (this.mouseRadius - dist) / this.mouseRadius * 0.5;
                p.x += (dx / dist) * force;
                p.y += (dy / dist) * force;
            }

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `hsla(${p.hue}, 70%, 65%, ${p.opacity})`;
            this.ctx.fill();

            // Connect nearby particles
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
                if (d < this.connectionDistance) {
                    const alpha = (1 - d / this.connectionDistance) * 0.08;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ═══════════════════════════════════════════════
// CONFETTI SYSTEM — Celebration particles
// ═══════════════════════════════════════════════
class ConfettiSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.colors = ['#a855f7', '#22d3ee', '#ec4899', '#f59e0b', '#34d399', '#6366f1', '#ef4444'];
        this.animating = false;
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }

    burst(x, y, count = 60) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
            const velocity = Math.random() * 8 + 4;
            this.particles.push({
                x, y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - Math.random() * 3,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                size: Math.random() * 8 + 3,
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 12,
                gravity: 0.12,
                friction: 0.99,
                opacity: 1,
                shape: Math.random() > 0.5 ? 'rect' : 'circle'
            });
        }
        if (!this.animating) this.animate();
    }

    animate() {
        this.animating = true;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(p => {
            p.vy += p.gravity;
            p.vx *= p.friction;
            p.vy *= p.friction;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotSpeed;
            p.opacity -= 0.008;

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.globalAlpha = Math.max(0, p.opacity);
            this.ctx.fillStyle = p.color;

            if (p.shape === 'rect') {
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            } else {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            }
            this.ctx.restore();
        });

        this.particles = this.particles.filter(p => p.opacity > 0 && p.y < this.canvas.height + 50);

        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.animating = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// ═══════════════════════════════════════════════
// 3D TILT EFFECT — Premium card hover
// ═══════════════════════════════════════════════
class TiltEffect {
    static apply(element, intensity = 8) {
        element.addEventListener('mousemove', e => {
            const rect = element.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotateX = (0.5 - y) * intensity;
            const rotateY = (x - 0.5) * intensity;
            element.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            
            // Update glow position
            element.style.setProperty('--mouse-x', `${x * 100}%`);
            element.style.setProperty('--mouse-y', `${y * 100}%`);
        });
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        });
    }
}

// ═══════════════════════════════════════════════
// MAGNETIC BUTTON EFFECT
// ═══════════════════════════════════════════════
class MagneticButton {
    static apply(el, strength = 0.3) {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            el.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            setTimeout(() => el.style.transition = '', 400);
        });
    }
}

// ═══════════════════════════════════════════════
// TYPEWRITER EFFECT
// ═══════════════════════════════════════════════
class Typewriter {
    constructor(elementId, texts, speed = 80, pause = 2000) {
        this.element = document.getElementById(elementId);
        this.texts = texts;
        this.speed = speed;
        this.pause = pause;
        this.textIndex = 0;
        this.charIndex = 0;
        this.deleting = false;
        this.tick();
    }

    tick() {
        const current = this.texts[this.textIndex];
        
        if (this.deleting) {
            this.charIndex--;
        } else {
            this.charIndex++;
        }

        this.element.textContent = current.substring(0, this.charIndex);

        let delta = this.speed;

        if (!this.deleting && this.charIndex === current.length) {
            delta = this.pause;
            this.deleting = true;
        } else if (this.deleting && this.charIndex === 0) {
            this.deleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            delta = 500;
        } else if (this.deleting) {
            delta = 40;
        }

        setTimeout(() => this.tick(), delta);
    }
}

// ═══════════════════════════════════════════════
// ANIMATED COUNTER
// ═══════════════════════════════════════════════
class AnimatedCounter {
    static animate(element, target, duration = 800) {
        const start = parseInt(element.textContent) || 0;
        if (start === target) return;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (target - start) * eased);
            element.textContent = current;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }
}

// ═══════════════════════════════════════════════
// INTERSECTION OBSERVER — Scroll reveal
// ═══════════════════════════════════════════════
class ScrollReveal {
    constructor() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, i * 100);
                    this.observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    }

    observe(selector) {
        document.querySelectorAll(selector).forEach(el => this.observer.observe(el));
    }
}

// ═══════════════════════════════════════════════
// ANIMATED DONUT CHART (Canvas 2D)
// ═══════════════════════════════════════════════
class DonutChart {
    static draw(canvasId, data, colors) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const size = canvas.width;
        const center = size / 2;
        const radius = size / 2 - 20;
        const lineWidth = 24;
        const total = Object.values(data).reduce((a, b) => a + b, 0);
        
        ctx.clearRect(0, 0, size, size);
        
        if (total === 0) {
            // Draw empty ring
            ctx.beginPath();
            ctx.arc(center, center, radius, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255,255,255,0.03)';
            ctx.lineWidth = lineWidth;
            ctx.stroke();
            
            ctx.font = '500 12px Outfit';
            ctx.fillStyle = '#55556e';
            ctx.textAlign = 'center';
            ctx.fillText('No data', center, center + 4);
            return;
        }

        let startAngle = -Math.PI / 2;
        const entries = Object.entries(data);
        
        entries.forEach(([label, value], i) => {
            const sliceAngle = (value / total) * Math.PI * 2;
            const endAngle = startAngle + sliceAngle;
            
            ctx.beginPath();
            ctx.arc(center, center, radius, startAngle, endAngle);
            ctx.strokeStyle = colors[i % colors.length];
            ctx.lineWidth = lineWidth;
            ctx.lineCap = 'round';
            ctx.stroke();
            
            startAngle = endAngle + 0.03; // Small gap
        });

        // Center text
        ctx.font = '800 24px "Space Grotesk"';
        ctx.fillStyle = '#f4f4fb';
        ctx.textAlign = 'center';
        ctx.fillText(total, center, center + 4);
        ctx.font = '400 10px Outfit';
        ctx.fillStyle = '#8888a8';
        ctx.fillText('items', center, center + 18);
    }
}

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

// Systems
let particleSystem, confettiSystem, scrollReveal;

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
const donutColors = ['#a855f7','#22d3ee','#ec4899','#f59e0b','#34d399','#6366f1'];

// ═══════════════════════════════════════════════
// PERSISTENCE (mirrors C++ file handling)
// ═══════════════════════════════════════════════
const SKEY = 'dw3_wardrobe';
const OKEY = 'dw3_outfits';

function save() {
    const data = wardrobe.map(i => ({
        cat: i.getCategory(), name: i.name, color: i.color, season: i.season,
        formality: i.formality, waterproof: i.waterproof, windproof: i.windproof,
        uvProtection: i.uvProtection, favorite: i.favorite || false, id: i.id, createdAt: i.createdAt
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
            item.favorite = d.favorite || false;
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
    
    // Re-observe reveal elements in the new tab
    setTimeout(() => scrollReveal?.observe('.reveal-up:not(.revealed)'), 50);
}
document.querySelectorAll('.nav-btn').forEach(b => {
    b.addEventListener('click', () => switchTab(b.dataset.tab));
    // Ripple position tracking
    b.addEventListener('mousemove', e => {
        const rect = b.getBoundingClientRect();
        b.querySelector('.nav-ripple')?.style.setProperty('--rx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        b.querySelector('.nav-ripple')?.style.setProperty('--ry', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
});

// ═══════════════════════════════════════════════
// WARDROBE RENDERING
// ═══════════════════════════════════════════════
function getFilteredItems() {
    let items = [...wardrobe];
    if (currentSearch) {
        const q = currentSearch.toLowerCase();
        items = items.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.color.toLowerCase().includes(q) ||
            i.getCategory().toLowerCase().includes(q) ||
            i.season.toLowerCase().includes(q)
        );
    }
    if (currentFilter !== 'all') {
        items = items.filter(i => i.season === currentFilter || i.type === currentFilter);
    }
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
                            <button class="card-act card-fav ${item.favorite ? 'is-fav' : ''}" onclick="event.stopPropagation();toggleFavorite('${item.id}')" title="Favorite">${item.favorite ? '❤️' : '🤍'}</button>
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
            
            // Apply 3D tilt to cards
            requestAnimationFrame(() => {
                document.querySelectorAll('.clothing-card').forEach(card => {
                    card.addEventListener('mousemove', e => {
                        const rect = card.getBoundingClientRect();
                        card.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
                        card.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
                    });
                });
            });
        }
    }
    updateChips();
    updateHeaderDashboard();
}

function updateChips() {
    const totalEl = document.querySelector('#chip-total .chip-val');
    const seasonEl = document.querySelector('#chip-seasons .chip-val');
    const outfitEl = document.querySelector('#chip-outfits .chip-val');
    
    AnimatedCounter.animate(totalEl, wardrobe.length);
    AnimatedCounter.animate(seasonEl, new Set(wardrobe.map(i => i.season)).size);
    AnimatedCounter.animate(outfitEl, outfitCount);
}

// ── Debounced Search ──
let searchTimeout;
document.getElementById('search-input').addEventListener('input', e => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        currentSearch = e.target.value;
        renderWardrobe();
    }, 200);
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

    const props = [];
    if (document.getElementById('chk-waterproof').checked) props.push('🌧️');
    if (document.getElementById('chk-windproof').checked) props.push('🌬️');
    if (document.getElementById('chk-uv').checked) props.push('☀️');
    document.getElementById('preview-props').innerHTML = props.map(p => `<span class="prop-badge">${p}</span>`).join('');

    if (Factory[selType]) {
        const tmp = Factory[selType]('','','','');
        const [lo, hi] = tmp.getTempRange();
        const total = 60;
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

    // Confetti burst for celebration!
    const btn = document.getElementById('btn-add');
    const rect = btn.getBoundingClientRect();
    confettiSystem?.burst(rect.left + rect.width / 2, rect.top, 40);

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
    
    const icon = t >= 35 ? '🔥' : t >= 28 ? '☀️' : t >= 22 ? '🌤️' : t >= 15 ? '🌥️' : t >= 5 ? '🌧️' : '❄️';
    const tempIcon = document.getElementById('temp-icon');
    tempIcon.textContent = icon;
    tempIcon.style.transform = 'scale(1.3)';
    setTimeout(() => tempIcon.style.transform = '', 200);
    
    document.getElementById('temp-desc').textContent = t >= 35 ? 'Scorching Hot' : t >= 28 ? 'Hot' : t >= 22 ? 'Warm & Pleasant' : t >= 15 ? 'Cool' : t >= 5 ? 'Cold' : 'Freezing';
});

// ── Weather conditions ──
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
        if (!item.isAppropriate(temp)) return { item, score: -1 };
        score += 30;

        const formalityMatch = {
            'casual': ['casual'],
            'smart-casual': ['casual', 'smart-casual', 'formal'],
            'formal': ['smart-casual', 'formal'],
            'sport': ['sport', 'casual']
        };
        if ((formalityMatch[occasion] || ['casual']).includes(item.formality)) score += 25;
        else score -= 15;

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

        const now = getSeason(temp);
        if (item.season === 'All Seasons') score += 5;
        else if (item.season === now) score += 15;

        return { item, score };
    }).filter(s => s.score >= 0);

    const groups = {};
    scored.forEach(s => {
        if (!groups[s.item.type]) groups[s.item.type] = [];
        groups[s.item.type].push(s);
    });
    Object.values(groups).forEach(arr => arr.sort((a, b) => b.score - a.score));

    function pickFrom(arr) {
        if (!arr || arr.length === 0) return null;
        const top = arr.slice(0, Math.min(3, arr.length));
        return top[Math.floor(Math.random() * top.length)];
    }

    const picks = {};
    const pickOrder = ['top', 'bottom', 'outerwear', 'footwear', 'accessory'];
    pickOrder.forEach(type => { picks[type] = pickFrom(groups[type]); });

    if (picks.outerwear && temp >= 22 && !isRainy && !isWindy && !isSnowy) {
        picks.outerwear = null;
    }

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
    
    // Animate the circular score ring
    document.getElementById('score-value').textContent = matchPct + '%';
    const ringFill = document.getElementById('score-ring-fill');
    ringFill.style.strokeDasharray = `0, 100`;
    requestAnimationFrame(() => {
        setTimeout(() => {
            ringFill.style.strokeDasharray = `${matchPct}, 100`;
        }, 100);
    });

    // Render
    const labels = { top: 'Top', bottom: 'Bottom', outerwear: 'Outerwear', footwear: 'Footwear', accessory: 'Accessory' };
    const stack = document.getElementById('outfit-stack');
    stack.innerHTML = pickOrder.filter(t => picks[t]).map((type, i) => {
        const item = picks[type].item;
        return `
        <div class="outfit-piece" style="animation-delay:${i * 0.12}s">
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

    // Confetti celebration!
    const suggestBtn = document.getElementById('btn-suggest');
    const rect = suggestBtn.getBoundingClientRect();
    confettiSystem?.burst(rect.left + rect.width / 2, rect.top, 50);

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

    // Animated counters
    AnimatedCounter.animate(document.getElementById('sc-tops'), byType.top);
    AnimatedCounter.animate(document.getElementById('sc-bottoms'), byType.bottom);
    AnimatedCounter.animate(document.getElementById('sc-outerwear'), byType.outerwear);
    AnimatedCounter.animate(document.getElementById('sc-footwear'), byType.footwear);
    AnimatedCounter.animate(document.getElementById('sc-accessories'), byType.accessory);
    AnimatedCounter.animate(document.getElementById('sc-outfits'), outfitCount);

    renderBarChart('chart-season', bySeason);
    renderBarChart('chart-formality', byFormality);
    renderColorDist(byColor);

    // Donut Charts
    DonutChart.draw('donut-category', byType, donutColors);
    DonutChart.draw('donut-season', bySeason, donutColors);

    // Category legend
    const catLegend = document.getElementById('donut-legend-cat');
    if (catLegend) {
        const typeLabels = { top: '👕 Tops', bottom: '👖 Bottoms', outerwear: '🧥 Outerwear', footwear: '👟 Footwear', accessory: '🎒 Accessories' };
        catLegend.innerHTML = Object.entries(byType).map(([k, v], i) => `
            <div class="donut-legend-item">
                <span class="donut-legend-color" style="background:${donutColors[i]}"></span>
                ${typeLabels[k] || k}: <strong>${v}</strong>
            </div>
        `).join('');
    }
    
    // Season legend
    const seasonLegend = document.getElementById('donut-legend-season');
    if (seasonLegend) {
        seasonLegend.innerHTML = Object.entries(bySeason).map(([k, v], i) => `
            <div class="donut-legend-item">
                <span class="donut-legend-color" style="background:${donutColors[i]}"></span>
                ${seasonEmoji[k] || ''} ${k}: <strong>${v}</strong>
            </div>
        `).join('');
    }

    // Apply tilt to stat cards
    document.querySelectorAll('.tilt-card').forEach(card => TiltEffect.apply(card, 6));
    
    // Re-observe reveal elements
    scrollReveal?.observe('.reveal-up:not(.revealed)');
}

function renderBarChart(containerId, data) {
    const el = document.getElementById(containerId);
    const max = Math.max(1, ...Object.values(data));
    el.innerHTML = Object.entries(data).map(([label, val], i) => `
        <div class="bar-row">
            <span class="bar-label">${seasonEmoji[label] || ''} ${cap(label)}</span>
            <div class="bar-track">
                <div class="bar-fill" style="width:0%;background:${barColors[i % barColors.length]};transition-delay:${i*0.12}s" data-width="${(val/max)*100}"></div>
            </div>
            <span class="bar-val">${val}</span>
        </div>
    `).join('');
    
    // Animate bars in
    requestAnimationFrame(() => {
        setTimeout(() => {
            el.querySelectorAll('.bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }, 100);
    });
}

function renderColorDist(data) {
    const el = document.getElementById('color-dist');
    const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
    el.innerHTML = sorted.map(([color, count], i) => `
        <div class="color-dist-item" style="animation: cardUp 0.4s var(--smooth) ${i * 0.05}s backwards">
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
    
    // Reset progress animation
    const progress = document.getElementById('toast-progress');
    progress.style.animation = 'none';
    progress.offsetHeight; // Trigger reflow
    progress.style.animation = '';
    
    requestAnimationFrame(() => t.classList.add('show'));
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ═══════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════
function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ') : ''; }

// ═══════════════════════════════════════════════
// CURSOR GLOW TRACKING
// ═══════════════════════════════════════════════
function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow || window.innerWidth < 900) return;
    
    let glowX = 0, glowY = 0, targetX = 0, targetY = 0;
    
    document.addEventListener('mousemove', e => {
        targetX = e.clientX;
        targetY = e.clientY;
    });
    
    function updateGlow() {
        glowX += (targetX - glowX) * 0.08;
        glowY += (targetY - glowY) * 0.08;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(updateGlow);
    }
    updateGlow();
}

// ═══════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    // Loading screen
    setTimeout(() => {
        document.getElementById('loading-screen')?.classList.add('hidden');
    }, 2000);

    // Init particle system
    particleSystem = new ParticleSystem('particle-canvas');
    
    // Init confetti system
    confettiSystem = new ConfettiSystem('confetti-canvas');
    
    // Init scroll reveal
    scrollReveal = new ScrollReveal();
    scrollReveal.observe('.reveal-up');

    // Init typewriter
    new Typewriter('tagline-typed', [
        'Smart Outfit Suggestions • Powered by Style',
        'C++ Polymorphism meets Modern UI',
        'Your Personal Fashion Assistant ✨',
        'Weather-aware Outfit Engine 🌤️'
    ], 60, 2500);

    // Init cursor glow
    initCursorGlow();

    // Init magnetic buttons
    document.querySelectorAll('.magnetic-btn').forEach(btn => MagneticButton.apply(btn, 0.2));

    // Apply tilt to stat cards that exist now
    document.querySelectorAll('.tilt-card').forEach(card => TiltEffect.apply(card, 6));

    // Load data
    load();
    if (wardrobe.length === 0) loadSamples();
    renderWardrobe();
    updatePreview();

    // Start live clock
    updateClock();
    setInterval(updateClock, 1000);

    // Start activity ticker
    startActivityTicker();

    // Update header dashboard
    updateHeaderDashboard();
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
    s.find(i => i.name === 'Olive Windbreaker').windproof = true;
    s.find(i => i.name === 'Brown Chelsea Boots').waterproof = true;
    s.find(i => i.name === 'Classic Aviators').uvProtection = true;
    s.find(i => i.name === 'Black Baseball Cap').uvProtection = true;

    wardrobe = s;
    save();
}

// ═══════════════════════════════════════════════
// LIVE CLOCK & DATE
// ═══════════════════════════════════════════════
function updateClock() {
    const now = new Date();
    const h = now.getHours();
    const pad = n => String(n).padStart(2, '0');
    
    document.getElementById('topbar-clock').textContent = 
        `${pad(h)}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    document.getElementById('topbar-date').textContent = 
        `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    
    let greeting = 'Good Morning ☀️';
    if (h >= 12 && h < 17) greeting = 'Good Afternoon 🌤️';
    else if (h >= 17 && h < 21) greeting = 'Good Evening 🌅';
    else if (h >= 21 || h < 5) greeting = 'Good Night 🌙';
    document.getElementById('topbar-greeting').textContent = greeting;
}

// ═══════════════════════════════════════════════
// ACTIVITY TICKER
// ═══════════════════════════════════════════════
const tickerMessages = [
    '📢 Welcome to Digital Wardrobe v3 — Ultra Premium Edition!',
    '💡 Tip: Use the temperature slider for weather-smart suggestions',
    '🎯 Add 3+ items per category for the best outfit matches',
    '🎲 Try the Random Outfit button for instant style inspiration',
    '📤 Export your wardrobe data to share across devices',
    '✨ New: Favorites, Health Meter, Season Readiness & more!',
    '🧠 C++ Concepts: Polymorphism, STL Maps, File Handling',
    '🌤️ Weather conditions affect which items get suggested',
];
let tickerIndex = 0;

function startActivityTicker() {
    setInterval(() => {
        tickerIndex = (tickerIndex + 1) % tickerMessages.length;
        const el = document.getElementById('ticker-text');
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        setTimeout(() => {
            el.textContent = tickerMessages[tickerIndex];
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300);
    }, 5000);
    
    const el = document.getElementById('ticker-text');
    if (el) el.style.transition = 'opacity 0.3s, transform 0.3s';
}

// ═══════════════════════════════════════════════
// HEADER DASHBOARD UPDATE
// ═══════════════════════════════════════════════
function updateHeaderDashboard() {
    // Favorites count
    const favCount = wardrobe.filter(i => i.favorite).length;
    const favEl = document.querySelector('#chip-favorites .chip-val');
    if (favEl) AnimatedCounter.animate(favEl, favCount);

    // Category mini counts
    const byType = { top: 0, bottom: 0, outerwear: 0, footwear: 0, accessory: 0 };
    const bySeason = { Summer: 0, Winter: 0, Spring: 0, Autumn: 0 };
    
    wardrobe.forEach(item => {
        byType[item.type] = (byType[item.type] || 0) + 1;
        if (bySeason[item.season] !== undefined) bySeason[item.season]++;
        if (item.season === 'All Seasons') {
            Object.keys(bySeason).forEach(s => bySeason[s] += 0.25);
        }
    });

    // Update category mini
    document.getElementById('cm-tops').textContent = byType.top;
    document.getElementById('cm-bottoms').textContent = byType.bottom;
    document.getElementById('cm-outer').textContent = byType.outerwear;
    document.getElementById('cm-foot').textContent = byType.footwear;
    document.getElementById('cm-acc').textContent = byType.accessory;

    // Wardrobe Health Score
    // Score based on: having all 5 categories covered, at least 3 per category, variety of seasons
    let health = 0;
    const catCount = Object.values(byType).filter(v => v > 0).length;
    health += (catCount / 5) * 40; // 40 points for category coverage
    
    const avgPerCat = wardrobe.length / 5;
    health += Math.min(30, avgPerCat * 10); // Up to 30 points for quantity
    
    const seasonCount = Object.values(bySeason).filter(v => v > 0).length;
    health += (seasonCount / 4) * 30; // 30 points for season coverage
    
    health = Math.min(100, Math.round(health));
    
    document.getElementById('health-fill').style.width = health + '%';
    document.getElementById('health-pct').textContent = health + '%';
    
    let status = 'Add items to improve!';
    let statusColor = '#ef4444';
    if (health >= 80) { status = 'Excellent wardrobe! 🔥'; statusColor = '#34d399'; }
    else if (health >= 60) { status = 'Looking good! 👍'; statusColor = '#22d3ee'; }
    else if (health >= 40) { status = 'Building up nicely'; statusColor = '#f59e0b'; }
    else if (health >= 20) { status = 'Keep adding items!'; statusColor = '#ec4899'; }
    
    const statusEl = document.getElementById('health-status');
    statusEl.textContent = status;
    statusEl.style.color = statusColor;
    document.getElementById('health-pct').style.color = statusColor;

    // Season Readiness Rings
    const maxPerSeason = 10; // "full" readiness at 10 items
    const circumference = 2 * Math.PI * 14; // r=14, approx 88
    
    ['summer', 'winter', 'spring', 'autumn'].forEach(season => {
        const key = season.charAt(0).toUpperCase() + season.slice(1);
        const count = Math.round(bySeason[key] || 0);
        const fillPct = Math.min(1, count / maxPerSeason);
        const dashArray = `${fillPct * circumference} ${circumference}`;
        
        const ring = document.getElementById(`sr-${season}`);
        if (ring) ring.style.strokeDasharray = dashArray;
        
        const valEl = document.getElementById(`sr-${season}-val`);
        if (valEl) valEl.textContent = count;
    });
}

// ═══════════════════════════════════════════════
// QUICK RANDOM OUTFIT
// ═══════════════════════════════════════════════
function quickRandomOutfit() {
    if (wardrobe.length === 0) {
        toast('Add some clothes first!', 'error');
        return;
    }
    
    // Quick random pick from each category
    const byType = {};
    wardrobe.forEach(i => {
        if (!byType[i.type]) byType[i.type] = [];
        byType[i.type].push(i);
    });
    
    const outfit = [];
    ['top', 'bottom', 'footwear'].forEach(type => {
        if (byType[type] && byType[type].length > 0) {
            const pick = byType[type][Math.floor(Math.random() * byType[type].length)];
            outfit.push(`${pick.getIcon()} ${pick.name}`);
        }
    });
    
    if (outfit.length > 0) {
        // Fire confetti
        confettiSystem?.burst(window.innerWidth / 2, window.innerHeight / 3, 40);
        toast(`Quick outfit: ${outfit.join(' + ')}`, 'success');
        outfitCount++;
        save();
        updateChips();
        updateHeaderDashboard();
    } else {
        toast('Need at least tops, bottoms & shoes!', 'error');
    }
}

// ═══════════════════════════════════════════════
// EXPORT / IMPORT WARDROBE
// ═══════════════════════════════════════════════
function exportWardrobe() {
    if (wardrobe.length === 0) {
        toast('Wardrobe is empty — nothing to export!', 'error');
        return;
    }
    
    const data = {
        version: '3.0',
        exportDate: new Date().toISOString(),
        outfitCount: outfitCount,
        items: wardrobe.map(i => ({
            cat: i.getCategory(), name: i.name, color: i.color, season: i.season,
            formality: i.formality, waterproof: i.waterproof, windproof: i.windproof,
            uvProtection: i.uvProtection, favorite: i.favorite || false
        }))
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wardrobe-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast(`📤 Exported ${wardrobe.length} items!`, 'success');
}

function importWardrobe(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = e => {
        try {
            const data = JSON.parse(e.target.result);
            if (!data.items || !Array.isArray(data.items)) {
                toast('Invalid wardrobe file!', 'error');
                return;
            }
            
            let imported = 0;
            data.items.forEach(d => {
                if (!Factory[d.cat]) return;
                const item = Factory[d.cat](d.name, d.color, d.season, d.formality);
                item.waterproof = d.waterproof || false;
                item.windproof = d.windproof || false;
                item.uvProtection = d.uvProtection || false;
                item.favorite = d.favorite || false;
                wardrobe.push(item);
                imported++;
            });
            
            if (data.outfitCount) outfitCount += data.outfitCount;
            
            save();
            renderWardrobe();
            updateHeaderDashboard();
            
            toast(`📥 Imported ${imported} items!`, 'success');
            confettiSystem?.burst(window.innerWidth / 2, 200, 50);
        } catch (err) {
            toast('Error reading file!', 'error');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

// ═══════════════════════════════════════════════
// NOTIFICATION PANEL
// ═══════════════════════════════════════════════
function toggleNotifPanel() {
    const panel = document.getElementById('notif-panel');
    panel.classList.toggle('hidden');
    
    // Clear badge on open
    if (!panel.classList.contains('hidden')) {
        const badge = document.getElementById('notif-badge');
        badge.style.display = 'none';
    }
}

// Close notif panel when clicking outside
document.addEventListener('click', e => {
    const panel = document.getElementById('notif-panel');
    const notif = document.getElementById('header-notif');
    if (panel && !panel.classList.contains('hidden') && 
        !panel.contains(e.target) && !notif.contains(e.target)) {
        panel.classList.add('hidden');
    }
});

// ═══════════════════════════════════════════════
// FAVORITE TOGGLE (on card)
// ═══════════════════════════════════════════════
function toggleFavorite(id) {
    const item = wardrobe.find(i => i.id === id);
    if (!item) return;
    item.favorite = !item.favorite;
    save();
    renderWardrobe();
    updateHeaderDashboard();
    toast(item.favorite ? `❤️ "${item.name}" favorited!` : `"${item.name}" unfavorited`, 'success');
}

