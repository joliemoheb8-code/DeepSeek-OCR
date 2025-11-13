// 3D Presentation JavaScript with Three.js
let currentSlide = 1;
const totalSlides = 8;
const scenes = {};
const cameras = {};
const renderers = {};
const animationCallbacks = {};

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
    initializeAllSlides();
    setupNavigation();
    animate();
});

function initializeAllSlides() {
    // Slide 1: Rotating Earth with molecules
    initSlide1();
    // Slide 2: Air composition pie chart
    initSlide2();
    // Slide 3: HEPA filter mesh
    initSlide3();
    // Slide 4: Activated carbon structure
    initSlide4();
    // Slide 5: TiO2 photocatalysis
    initSlide5();
    // Slide 6: Electrostatic field
    initSlide6();
    // Slide 7: Microbial colony
    initSlide7();
    // Slide 8: City with purifiers
    initSlide8();
}

// Slide 1: Title - Rotating Earth with floating molecules
function initSlide1() {
    const canvas = document.getElementById('canvas-slide1');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.z = 15;
    
    // Create Earth
    const earthGeometry = new THREE.SphereGeometry(3, 32, 32);
    const earthMaterial = new THREE.MeshPhongMaterial({
        color: 0x2194ce,
        emissive: 0x112244,
        shininess: 25
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);
    
    // Add atmosphere glow
    const glowGeometry = new THREE.SphereGeometry(3.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0x88ccff,
        transparent: true,
        opacity: 0.2
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glow);
    
    // Create floating molecules
    const molecules = [];
    const moleculeColors = [0xff6b6b, 0x4ecdc4, 0xffe66d, 0x95e1d3];
    
    for (let i = 0; i < 50; i++) {
        const geometry = new THREE.SphereGeometry(0.15, 16, 16);
        const material = new THREE.MeshPhongMaterial({
            color: moleculeColors[Math.floor(Math.random() * moleculeColors.length)],
            emissive: 0x222222
        });
        const molecule = new THREE.Mesh(geometry, material);
        
        const angle = Math.random() * Math.PI * 2;
        const radius = 5 + Math.random() * 5;
        molecule.position.x = Math.cos(angle) * radius;
        molecule.position.y = (Math.random() - 0.5) * 10;
        molecule.position.z = Math.sin(angle) * radius;
        
        molecule.userData = {
            angle: angle,
            radius: radius,
            speed: 0.001 + Math.random() * 0.002
        };
        
        molecules.push(molecule);
        scene.add(molecule);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    
    scenes['slide1'] = scene;
    cameras['slide1'] = camera;
    renderers['slide1'] = renderer;
    
    animationCallbacks['slide1'] = () => {
        earth.rotation.y += 0.005;
        glow.rotation.y += 0.005;
        
        molecules.forEach(mol => {
            mol.userData.angle += mol.userData.speed;
            mol.position.x = Math.cos(mol.userData.angle) * mol.userData.radius;
            mol.position.z = Math.sin(mol.userData.angle) * mol.userData.radius;
            mol.rotation.x += 0.01;
            mol.rotation.y += 0.01;
        });
    };
}

// Slide 2: Air composition with animated molecules
function initSlide2() {
    const canvas = document.getElementById('canvas-slide2');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.z = 10;
    
    // Create gas molecules with different colors
    const gasTypes = [
        { color: 0x4a90e2, count: 39, size: 0.3 }, // N2 - blue
        { color: 0xe74c3c, count: 21, size: 0.25 }, // O2 - red
        { color: 0xf39c12, count: 5, size: 0.2 },   // Pollutants - orange
    ];
    
    const molecules = [];
    
    gasTypes.forEach(gas => {
        for (let i = 0; i < gas.count; i++) {
            const geometry = new THREE.SphereGeometry(gas.size, 16, 16);
            const material = new THREE.MeshPhongMaterial({
                color: gas.color,
                emissive: gas.color,
                emissiveIntensity: 0.2
            });
            const molecule = new THREE.Mesh(geometry, material);
            
            molecule.position.x = (Math.random() - 0.5) * 15;
            molecule.position.y = (Math.random() - 0.5) * 8;
            molecule.position.z = (Math.random() - 0.5) * 5;
            
            molecule.userData = {
                velocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02
                )
            };
            
            molecules.push(molecule);
            scene.add(molecule);
        }
    });
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    scenes['slide2'] = scene;
    cameras['slide2'] = camera;
    renderers['slide2'] = renderer;
    
    animationCallbacks['slide2'] = () => {
        molecules.forEach(mol => {
            mol.position.add(mol.userData.velocity);
            
            // Bounce off boundaries
            if (Math.abs(mol.position.x) > 7.5) mol.userData.velocity.x *= -1;
            if (Math.abs(mol.position.y) > 4) mol.userData.velocity.y *= -1;
            if (Math.abs(mol.position.z) > 2.5) mol.userData.velocity.z *= -1;
        });
    };
}

// Slide 3: HEPA filter mesh with particles
function initSlide3() {
    const canvas = document.getElementById('canvas-slide3');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.set(0, 0, 10);
    
    // Create filter mesh
    const meshGroup = new THREE.Group();
    const fiberMaterial = new THREE.MeshPhongMaterial({ color: 0xcccccc });
    
    for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
            const geometry = new THREE.CylinderGeometry(0.05, 0.05, 8, 8);
            const fiber = new THREE.Mesh(geometry, fiberMaterial);
            fiber.position.x = (i - 7) * 0.6;
            fiber.position.y = (j - 7) * 0.6;
            fiber.rotation.z = Math.PI / 2;
            meshGroup.add(fiber);
        }
    }
    
    scene.add(meshGroup);
    
    // Create particles being filtered
    const particles = [];
    for (let i = 0; i < 30; i++) {
        const size = 0.1 + Math.random() * 0.2;
        const geometry = new THREE.SphereGeometry(size, 8, 8);
        const material = new THREE.MeshPhongMaterial({
            color: size > 0.15 ? 0xff6b6b : 0x4ecdc4
        });
        const particle = new THREE.Mesh(geometry, material);
        
        particle.position.x = (Math.random() - 0.5) * 8;
        particle.position.y = (Math.random() - 0.5) * 8;
        particle.position.z = 5 + Math.random() * 3;
        
        particle.userData = {
            size: size,
            speed: 0.02 + Math.random() * 0.03,
            trapped: false
        };
        
        particles.push(particle);
        scene.add(particle);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    scenes['slide3'] = scene;
    cameras['slide3'] = camera;
    renderers['slide3'] = renderer;
    
    animationCallbacks['slide3'] = () => {
        particles.forEach(particle => {
            if (!particle.userData.trapped) {
                particle.position.z -= particle.userData.speed;
                
                // Large particles get trapped
                if (particle.position.z < 0 && particle.userData.size > 0.15) {
                    particle.userData.trapped = true;
                    particle.material.emissive = new THREE.Color(0xff0000);
                    particle.material.emissiveIntensity = 0.5;
                }
                
                // Small particles pass through
                if (particle.position.z < -5) {
                    particle.position.z = 8;
                    particle.position.x = (Math.random() - 0.5) * 8;
                    particle.position.y = (Math.random() - 0.5) * 8;
                }
            }
        });
    };
}

// Slide 4: Activated carbon honeycomb structure
function initSlide4() {
    const canvas = document.getElementById('canvas-slide4');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.set(5, 5, 10);
    camera.lookAt(0, 0, 0);
    
    // Create carbon lattice structure
    const carbonGroup = new THREE.Group();
    const carbonMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
    
    // Hexagonal honeycomb pattern
    for (let layer = 0; layer < 3; layer++) {
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                const geometry = new THREE.SphereGeometry(0.2, 16, 16);
                const carbon = new THREE.Mesh(geometry, carbonMaterial);
                
                const angle = (i / 6) * Math.PI * 2;
                const radius = 1 + j * 0.8;
                carbon.position.x = Math.cos(angle) * radius;
                carbon.position.y = Math.sin(angle) * radius;
                carbon.position.z = layer * 2 - 2;
                
                carbonGroup.add(carbon);
                
                // Add bonds
                if (j > 0) {
                    const bondGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 8);
                    const bond = new THREE.Mesh(bondGeometry, carbonMaterial);
                    bond.position.copy(carbon.position);
                    bond.position.x = (Math.cos(angle) * radius + Math.cos(angle) * (radius - 0.8)) / 2;
                    bond.position.y = (Math.sin(angle) * radius + Math.sin(angle) * (radius - 0.8)) / 2;
                    bond.rotation.z = angle;
                    carbonGroup.add(bond);
                }
            }
        }
    }
    
    scene.add(carbonGroup);
    
    // Create VOC molecules being adsorbed
    const vocMolecules = [];
    for (let i = 0; i < 20; i++) {
        const geometry = new THREE.SphereGeometry(0.15, 12, 12);
        const material = new THREE.MeshPhongMaterial({
            color: 0xff6b6b,
            emissive: 0xff0000,
            emissiveIntensity: 0.3
        });
        const voc = new THREE.Mesh(geometry, material);
        
        voc.position.x = (Math.random() - 0.5) * 10;
        voc.position.y = (Math.random() - 0.5) * 10;
        voc.position.z = 5 + Math.random() * 5;
        
        voc.userData = {
            targetX: (Math.random() - 0.5) * 4,
            targetY: (Math.random() - 0.5) * 4,
            targetZ: (Math.random() - 0.5) * 4,
            adsorbed: false
        };
        
        vocMolecules.push(voc);
        scene.add(voc);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    
    scenes['slide4'] = scene;
    cameras['slide4'] = camera;
    renderers['slide4'] = renderer;
    
    animationCallbacks['slide4'] = () => {
        carbonGroup.rotation.y += 0.005;
        
        vocMolecules.forEach(voc => {
            if (!voc.userData.adsorbed) {
                voc.position.x += (voc.userData.targetX - voc.position.x) * 0.02;
                voc.position.y += (voc.userData.targetY - voc.position.y) * 0.02;
                voc.position.z += (voc.userData.targetZ - voc.position.z) * 0.02;
                
                const distance = voc.position.distanceTo(new THREE.Vector3(
                    voc.userData.targetX,
                    voc.userData.targetY,
                    voc.userData.targetZ
                ));
                
                if (distance < 0.5) {
                    voc.userData.adsorbed = true;
                    voc.material.color.setHex(0x00ff00);
                }
            }
        });
    };
}

// Slide 5: TiO2 photocatalysis with UV light
function initSlide5() {
    const canvas = document.getElementById('canvas-slide5');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.z = 12;
    
    // Create TiO2 crystal lattice
    const tio2Group = new THREE.Group();
    const tiMaterial = new THREE.MeshPhongMaterial({ color: 0xaaaaaa });
    const oMaterial = new THREE.MeshPhongMaterial({ color: 0xff4444 });
    
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            for (let k = 0; k < 3; k++) {
                // Titanium atoms
                const tiGeometry = new THREE.SphereGeometry(0.3, 16, 16);
                const ti = new THREE.Mesh(tiGeometry, tiMaterial);
                ti.position.set(i * 1.5 - 3, j * 1.5 - 3, k * 1.5 - 1.5);
                tio2Group.add(ti);
                
                // Oxygen atoms
                const oGeometry = new THREE.SphereGeometry(0.2, 12, 12);
                const o1 = new THREE.Mesh(oGeometry, oMaterial);
                o1.position.set(i * 1.5 - 3 + 0.5, j * 1.5 - 3, k * 1.5 - 1.5);
                tio2Group.add(o1);
                
                const o2 = new THREE.Mesh(oGeometry, oMaterial);
                o2.position.set(i * 1.5 - 3, j * 1.5 - 3 + 0.5, k * 1.5 - 1.5);
                tio2Group.add(o2);
            }
        }
    }
    
    scene.add(tio2Group);
    
    // UV light rays
    const uvRays = [];
    for (let i = 0; i < 10; i++) {
        const geometry = new THREE.CylinderGeometry(0.05, 0.05, 15, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0x9966ff,
            transparent: true,
            opacity: 0.6
        });
        const ray = new THREE.Mesh(geometry, material);
        ray.position.x = (Math.random() - 0.5) * 10;
        ray.position.y = 10;
        ray.position.z = (Math.random() - 0.5) * 5;
        ray.rotation.x = Math.PI / 2;
        
        ray.userData = { speed: 0.1 + Math.random() * 0.1 };
        uvRays.push(ray);
        scene.add(ray);
    }
    
    // Pollutant molecules being degraded
    const pollutants = [];
    for (let i = 0; i < 15; i++) {
        const geometry = new THREE.SphereGeometry(0.2, 12, 12);
        const material = new THREE.MeshPhongMaterial({
            color: 0xff6b6b,
            emissive: 0xff0000,
            emissiveIntensity: 0.3
        });
        const pollutant = new THREE.Mesh(geometry, material);
        
        pollutant.position.x = (Math.random() - 0.5) * 8;
        pollutant.position.y = (Math.random() - 0.5) * 8;
        pollutant.position.z = (Math.random() - 0.5) * 5;
        
        pollutant.userData = { lifetime: Math.random() * 200 };
        pollutants.push(pollutant);
        scene.add(pollutant);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const uvLight = new THREE.PointLight(0x9966ff, 1);
    uvLight.position.set(0, 5, 0);
    scene.add(uvLight);
    
    scenes['slide5'] = scene;
    cameras['slide5'] = camera;
    renderers['slide5'] = renderer;
    
    animationCallbacks['slide5'] = () => {
        tio2Group.rotation.y += 0.003;
        
        uvRays.forEach(ray => {
            ray.position.y -= ray.userData.speed;
            if (ray.position.y < -10) {
                ray.position.y = 10;
                ray.position.x = (Math.random() - 0.5) * 10;
            }
        });
        
        pollutants.forEach((pollutant, index) => {
            pollutant.userData.lifetime--;
            pollutant.rotation.x += 0.02;
            pollutant.rotation.y += 0.02;
            
            if (pollutant.userData.lifetime < 50) {
                pollutant.scale.multiplyScalar(0.98);
                pollutant.material.opacity = pollutant.userData.lifetime / 50;
            }
            
            if (pollutant.userData.lifetime <= 0) {
                pollutant.position.x = (Math.random() - 0.5) * 8;
                pollutant.position.y = (Math.random() - 0.5) * 8;
                pollutant.position.z = (Math.random() - 0.5) * 5;
                pollutant.scale.set(1, 1, 1);
                pollutant.material.opacity = 1;
                pollutant.userData.lifetime = 200;
            }
        });
    };
}

// Slide 6: Electrostatic field with charged particles
function initSlide6() {
    const canvas = document.getElementById('canvas-slide6');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.z = 15;
    
    // Create electrostatic plates
    const plateGeometry = new THREE.BoxGeometry(8, 0.2, 6);
    const positivePlateMaterial = new THREE.MeshPhongMaterial({
        color: 0xff4444,
        emissive: 0xff0000,
        emissiveIntensity: 0.3
    });
    const negativePlateMaterial = new THREE.MeshPhongMaterial({
        color: 0x4444ff,
        emissive: 0x0000ff,
        emissiveIntensity: 0.3
    });
    
    const positivePlate = new THREE.Mesh(plateGeometry, positivePlateMaterial);
    positivePlate.position.y = 4;
    scene.add(positivePlate);
    
    const negativePlate = new THREE.Mesh(plateGeometry, negativePlateMaterial);
    negativePlate.position.y = -4;
    scene.add(negativePlate);
    
    // Create charged particles
    const particles = [];
    for (let i = 0; i < 40; i++) {
        const charge = Math.random() > 0.5 ? 1 : -1;
        const geometry = new THREE.SphereGeometry(0.15, 12, 12);
        const material = new THREE.MeshPhongMaterial({
            color: charge > 0 ? 0xff6b6b : 0x6b6bff,
            emissive: charge > 0 ? 0xff0000 : 0x0000ff,
            emissiveIntensity: 0.5
        });
        const particle = new THREE.Mesh(geometry, material);
        
        particle.position.x = (Math.random() - 0.5) * 6;
        particle.position.y = (Math.random() - 0.5) * 6;
        particle.position.z = (Math.random() - 0.5) * 4;
        
        particle.userData = { charge: charge };
        particles.push(particle);
        scene.add(particle);
    }
    
    // Electric field lines
    const fieldLines = [];
    for (let i = 0; i < 20; i++) {
        const points = [];
        const x = (i - 10) * 0.4;
        for (let y = 4; y >= -4; y -= 0.5) {
            points.push(new THREE.Vector3(x, y, 0));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
            color: 0xffff00,
            transparent: true,
            opacity: 0.3
        });
        const line = new THREE.Line(geometry, material);
        fieldLines.push(line);
        scene.add(line);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    scenes['slide6'] = scene;
    cameras['slide6'] = camera;
    renderers['slide6'] = renderer;
    
    animationCallbacks['slide6'] = () => {
        particles.forEach(particle => {
            const force = particle.userData.charge * 0.02;
            particle.position.y += force;
            
            // Reset if reached plate
            if (Math.abs(particle.position.y) > 3.8) {
                particle.position.x = (Math.random() - 0.5) * 6;
                particle.position.y = 0;
                particle.position.z = (Math.random() - 0.5) * 4;
            }
        });
    };
}

// Slide 7: Microbial colony
function initSlide7() {
    const canvas = document.getElementById('canvas-slide7');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.set(0, 5, 10);
    camera.lookAt(0, 0, 0);
    
    // Create biofilter substrate
    const substrateGeometry = new THREE.BoxGeometry(8, 0.5, 8);
    const substrateMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
    const substrate = new THREE.Mesh(substrateGeometry, substrateMaterial);
    substrate.position.y = -2;
    scene.add(substrate);
    
    // Create bacterial colonies
    const bacteria = [];
    for (let i = 0; i < 30; i++) {
        const geometry = new THREE.SphereGeometry(0.2 + Math.random() * 0.3, 12, 12);
        const material = new THREE.MeshPhongMaterial({
            color: 0x00ff00,
            emissive: 0x00aa00,
            emissiveIntensity: 0.3
        });
        const bacterium = new THREE.Mesh(geometry, material);
        
        bacterium.position.x = (Math.random() - 0.5) * 7;
        bacterium.position.y = -1.5 + Math.random() * 2;
        bacterium.position.z = (Math.random() - 0.5) * 7;
        
        bacterium.userData = {
            growthRate: 0.001 + Math.random() * 0.002,
            maxScale: 1 + Math.random() * 0.5
        };
        
        bacteria.push(bacterium);
        scene.add(bacterium);
    }
    
    // Pollutant molecules being metabolized
    const pollutants = [];
    for (let i = 0; i < 20; i++) {
        const geometry = new THREE.SphereGeometry(0.15, 10, 10);
        const material = new THREE.MeshPhongMaterial({
            color: 0xff6b6b,
            transparent: true,
            opacity: 1
        });
        const pollutant = new THREE.Mesh(geometry, material);
        
        pollutant.position.x = (Math.random() - 0.5) * 8;
        pollutant.position.y = 3 + Math.random() * 2;
        pollutant.position.z = (Math.random() - 0.5) * 8;
        
        pollutant.userData = { speed: 0.02 + Math.random() * 0.02 };
        pollutants.push(pollutant);
        scene.add(pollutant);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    scenes['slide7'] = scene;
    cameras['slide7'] = camera;
    renderers['slide7'] = renderer;
    
    animationCallbacks['slide7'] = () => {
        bacteria.forEach(bact => {
            if (bact.scale.x < bact.userData.maxScale) {
                bact.scale.addScalar(bact.userData.growthRate);
            }
            bact.rotation.y += 0.01;
        });
        
        pollutants.forEach(pollutant => {
            pollutant.position.y -= pollutant.userData.speed;
            
            // Check if near bacteria
            bacteria.forEach(bact => {
                const distance = pollutant.position.distanceTo(bact.position);
                if (distance < 1) {
                    pollutant.material.opacity -= 0.02;
                    if (pollutant.material.opacity <= 0) {
                        pollutant.position.y = 5;
                        pollutant.material.opacity = 1;
                    }
                }
            });
            
            if (pollutant.position.y < -2) {
                pollutant.position.y = 5;
                pollutant.position.x = (Math.random() - 0.5) * 8;
                pollutant.position.z = (Math.random() - 0.5) * 8;
            }
        });
    };
}

// Slide 8: City with air purifiers
function initSlide8() {
    const canvas = document.getElementById('canvas-slide8');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.position.set(10, 8, 15);
    camera.lookAt(0, 0, 0);
    
    // Create city buildings
    const buildings = [];
    for (let i = 0; i < 10; i++) {
        const height = 2 + Math.random() * 4;
        const geometry = new THREE.BoxGeometry(1.5, height, 1.5);
        const material = new THREE.MeshPhongMaterial({
            color: 0x666666,
            emissive: 0x333333,
            emissiveIntensity: 0.2
        });
        const building = new THREE.Mesh(geometry, material);
        
        building.position.x = (Math.random() - 0.5) * 15;
        building.position.y = height / 2;
        building.position.z = (Math.random() - 0.5) * 15;
        
        buildings.push(building);
        scene.add(building);
    }
    
    // Create air purifier units (green cylinders)
    const purifiers = [];
    for (let i = 0; i < 5; i++) {
        const geometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 16);
        const material = new THREE.MeshPhongMaterial({
            color: 0x00ff00,
            emissive: 0x00aa00,
            emissiveIntensity: 0.5
        });
        const purifier = new THREE.Mesh(geometry, material);
        
        purifier.position.x = (Math.random() - 0.5) * 12;
        purifier.position.y = 1;
        purifier.position.z = (Math.random() - 0.5) * 12;
        
        purifiers.push(purifier);
        scene.add(purifier);
        
        // Add clean air effect (green particles rising)
        const particleCount = 20;
        const particles = [];
        for (let j = 0; j < particleCount; j++) {
            const particleGeometry = new THREE.SphereGeometry(0.1, 8, 8);
            const particleMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ff00,
                transparent: true,
                opacity: 0.6
            });
            const particle = new THREE.Mesh(particleGeometry, particleMaterial);
            
            particle.position.copy(purifier.position);
            particle.position.y += Math.random() * 3;
            
            particle.userData = {
                purifierPos: purifier.position.clone(),
                offset: Math.random() * Math.PI * 2,
                speed: 0.02 + Math.random() * 0.02
            };
            
            particles.push(particle);
            scene.add(particle);
        }
        
        purifier.userData = { particles: particles };
    }
    
    // Polluted air (red particles)
    const pollutedParticles = [];
    for (let i = 0; i < 30; i++) {
        const geometry = new THREE.SphereGeometry(0.08, 8, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0xff0000,
            transparent: true,
            opacity: 0.4
        });
        const particle = new THREE.Mesh(geometry, material);
        
        particle.position.x = (Math.random() - 0.5) * 20;
        particle.position.y = Math.random() * 5;
        particle.position.z = (Math.random() - 0.5) * 20;
        
        particle.userData = {
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.01,
                (Math.random() - 0.5) * 0.02
            )
        };
        
        pollutedParticles.push(particle);
        scene.add(particle);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const sunLight = new THREE.DirectionalLight(0xffffff, 0.8);
    sunLight.position.set(10, 10, 5);
    scene.add(sunLight);
    
    scenes['slide8'] = scene;
    cameras['slide8'] = camera;
    renderers['slide8'] = renderer;
    
    animationCallbacks['slide8'] = () => {
        purifiers.forEach(purifier => {
            purifier.rotation.y += 0.02;
            
            purifier.userData.particles.forEach((particle, index) => {
                particle.position.y += particle.userData.speed;
                particle.userData.offset += 0.05;
                
                const radius = 0.5;
                particle.position.x = particle.userData.purifierPos.x + 
                    Math.cos(particle.userData.offset) * radius;
                particle.position.z = particle.userData.purifierPos.z + 
                    Math.sin(particle.userData.offset) * radius;
                
                if (particle.position.y > particle.userData.purifierPos.y + 5) {
                    particle.position.y = particle.userData.purifierPos.y;
                }
            });
        });
        
        pollutedParticles.forEach(particle => {
            particle.position.add(particle.userData.velocity);
            
            if (Math.abs(particle.position.x) > 10) particle.userData.velocity.x *= -1;
            if (Math.abs(particle.position.z) > 10) particle.userData.velocity.z *= -1;
            if (particle.position.y < 0 || particle.position.y > 5) particle.userData.velocity.y *= -1;
        });
    };
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const slideKey = `slide${currentSlide}`;
    if (animationCallbacks[slideKey]) {
        animationCallbacks[slideKey]();
    }
    
    if (renderers[slideKey] && scenes[slideKey] && cameras[slideKey]) {
        renderers[slideKey].render(scenes[slideKey], cameras[slideKey]);
    }
}

// Navigation setup
function setupNavigation() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    prevBtn.addEventListener('click', () => navigateSlide(-1));
    nextBtn.addEventListener('click', () => navigateSlide(1));
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            navigateSlide(-1);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
            e.preventDefault();
            navigateSlide(1);
        }
    });
}

function navigateSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    slides[currentSlide - 1].classList.remove('active');
    
    currentSlide += direction;
    if (currentSlide < 1) currentSlide = totalSlides;
    if (currentSlide > totalSlides) currentSlide = 1;
    
    slides[currentSlide - 1].classList.add('active');
    document.getElementById('current-slide').textContent = currentSlide;
}

// Handle window resize
window.addEventListener('resize', () => {
    Object.keys(renderers).forEach(key => {
        const canvas = renderers[key].domElement;
        const camera = cameras[key];
        
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderers[key].setSize(canvas.clientWidth, canvas.clientHeight);
    });
});
