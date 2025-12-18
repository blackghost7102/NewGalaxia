// Configuración de la escena
let scene, camera, renderer, controls;
let saturn, rings, particles, photoRings, textRings;
let starField, nebulaClouds;
let composer, bloomPass;

function init() {
    // Escena
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.001);
    
    // Cámara
    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 8, 20);
    
    // Renderizador
    renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.body.appendChild(renderer.domElement);
    
    // Controles OrbitControls para interacción profesional
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5;
    controls.maxDistance = 50;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    controls.enablePan = true;
    controls.panSpeed = 0.8;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 1.2;
    
    // Crear elementos
    createEnhancedStarField();
    createNebulaClouds();
    createSaturnEnhanced();
    createRoseOnTop();
    createPhotoRingsEnhanced();
    createTextRingsEnhanced();
    createDenseParticles();
    createGalaxyArms();
    
    // Iluminación mejorada
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0xff69b4, 2, 50);
    pointLight1.position.set(15, 10, 15);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x9370db, 1.5, 50);
    pointLight2.position.set(-15, 5, -15);
    scene.add(pointLight2);
    
    const spotLight = new THREE.SpotLight(0xffffff, 1);
    spotLight.position.set(0, 30, 0);
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 0.3;
    scene.add(spotLight);
    
    // Eventos
    window.addEventListener('resize', onWindowResize);
    
    // Ocultar pantalla de carga
    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
    }, 1000);
    
    animate();
}

// Campo de estrellas mejorado y más denso
function createEnhancedStarField() {
    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    const starColors = [];
    const starSizes = [];
    
    for (let i = 0; i < 15000; i++) {
        const x = (Math.random() - 0.5) * 400;
        const y = (Math.random() - 0.5) * 400;
        const z = (Math.random() - 0.5) * 400;
        starVertices.push(x, y, z);
        
        // Colores variados para las estrellas
        const color = new THREE.Color();
        const hue = Math.random() * 0.3 + 0.5;
        color.setHSL(hue, 0.8, 0.9);
        starColors.push(color.r, color.g, color.b);
        
        // Tamaños variados
        starSizes.push(Math.random() * 2 + 0.5);
    }
    
    starGeometry.setAttribute('position', 
        new THREE.Float32BufferAttribute(starVertices, 3));
    starGeometry.setAttribute('color', 
        new THREE.Float32BufferAttribute(starColors, 3));
    starGeometry.setAttribute('size', 
        new THREE.Float32BufferAttribute(starSizes, 1));
    
    const starMaterial = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });
    
    starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);
}

// Nubes de nebulosa para ambiente más realista
function createNebulaClouds() {
    nebulaClouds = new THREE.Group();
    
    for (let i = 0; i < 5; i++) {
        const geometry = new THREE.SphereGeometry(30, 32, 32);
        const material = new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0xff69b4 : 0x9370db,
            transparent: true,
            opacity: 0.03,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending
        });
        
        const cloud = new THREE.Mesh(geometry, material);
        cloud.position.set(
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 50
        );
        cloud.scale.set(
            1 + Math.random(),
            1 + Math.random(),
            1 + Math.random()
        );
        
        nebulaClouds.add(cloud);
    }
    
    scene.add(nebulaClouds);
}

// Saturno mejorado con más detalles
// Saturno con textura real de la NASA
function createSaturnEnhanced() {
    const geometry = new THREE.SphereGeometry(2.5, 64, 64);
    
    // Cargar textura real de Saturno
    const textureLoader = new THREE.TextureLoader();
    const saturnTexture = textureLoader.load('saturn_texture.jpg');
    
    const material = new THREE.MeshPhongMaterial({
        map: saturnTexture,
        emissive: 0x2a1a3a,
        emissiveIntensity: 0.1,
        shininess: 30,
        specular: 0x222222,
        bumpMap: saturnTexture,
        bumpScale: 0.05
    });
    
    saturn = new THREE.Mesh(geometry, material);
    
    // Anillo plano de Saturno más realista
    const ringGeometry = new THREE.RingGeometry(3, 4.5, 128);
    
    // Textura para los anillos (también puedes descargar una real)
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = 512;
    ringCanvas.height = 512;
    const ctx = ringCanvas.getContext('2d');
    
    // Crear anillos con bandas
    for (let i = 0; i < 512; i++) {
        const gradient = ctx.createRadialGradient(256, 256, i * 0.5, 256, 256, i * 0.55);
        
        // Colores de los anillos de Saturno (dorados/marrones)
        if (i % 3 === 0) {
            gradient.addColorStop(0, 'rgba(210, 180, 140, 0.8)');
            gradient.addColorStop(1, 'rgba(160, 130, 90, 0.6)');
        } else {
            gradient.addColorStop(0, 'rgba(240, 210, 170, 0.9)');
            gradient.addColorStop(1, 'rgba(200, 170, 130, 0.7)');
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 512, 512);
    }
    
    const ringTexture = new THREE.CanvasTexture(ringCanvas);
    
    const ringMaterial = new THREE.MeshBasicMaterial({
        map: ringTexture,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending
    });
    
    const saturnRing = new THREE.Mesh(ringGeometry, ringMaterial);
    saturnRing.rotation.x = Math.PI / 2;
    saturn.add(saturnRing);
    
    scene.add(saturn);
}

// Anillos de fotos mejorados con más elementos
function createPhotoRingsEnhanced() {
    photoRings = new THREE.Group();
    
    const numRings = 3;
    
    for (let ring = 0; ring < numRings; ring++) {
        const radius = 5 + ring * 1.5;
        const numPhotos = 40 + ring * 10;
        const tilt = (ring - 1) * 0.2;
        
        for (let i = 0; i < numPhotos; i++) {
            const canvas = document.createElement('canvas');
            canvas.width = 128;
            canvas.height = 128;
            const ctx = canvas.getContext('2d');
            
            // Fondo con degradado
            const gradient = ctx.createRadialGradient(64, 64, 20, 64, 64, 64);
            gradient.addColorStop(0, 'rgba(255, 105, 180, 0.6)');
            gradient.addColorStop(1, 'rgba(147, 112, 219, 0.4)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 128, 128);
            
            // Borde con resplandor
            ctx.shadowColor = '#fff';
            ctx.shadowBlur = 10;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.strokeRect(8, 8, 112, 112);
            
            // Emojis variados
            const emojis = ['❤️', '💕', '💖', '💗', '💝', '💘', '💞', '💓', 
                           '😍', '🥰', '😘', '💑', '💏', '🌹', '💐', '✨'];
            ctx.font = 'bold 50px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowBlur = 15;
            ctx.fillText(emojis[Math.floor(Math.random() * emojis.length)], 64, 64);
            
            const texture = new THREE.CanvasTexture(canvas);
            
            const geometry = new THREE.PlaneGeometry(0.9, 0.9);
            const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                opacity: 0.95,
                side: THREE.DoubleSide
            });
            
            const photo = new THREE.Mesh(geometry, material);
            
            const angle = (i / numPhotos) * Math.PI * 2;
            photo.position.x = Math.cos(angle) * radius;
            photo.position.z = Math.sin(angle) * radius;
            photo.position.y = Math.sin(angle * 3) * 0.3;
            
            photo.lookAt(0, photo.position.y, 0);
            photo.rotation.x += tilt;
            
            photoRings.add(photo);
        }
    }
    
    scene.add(photoRings);
}

// Anillos de texto mejorados
function createTextRingsEnhanced() {
    textRings = new THREE.Group();
    
    const messages = ['Te Amo', '❤️', 'I Love You', '💕', 'Te Quiero'];
    const numRings = 4;
    
    for (let ring = 0; ring < numRings; ring++) {
        const radius = 6.5 + ring * 1.2;
        const numTexts = 20 + ring * 8;
        
        for (let i = 0; i < numTexts; i++) {
            const canvas = document.createElement('canvas');
            canvas.width = 256;
            canvas.height = 128;
            const ctx = canvas.getContext('2d');
            
            const message = messages[i % messages.length];
            
            // Texto con efecto de resplandor intenso
            ctx.fillStyle = '#ff69b4';
            ctx.font = 'bold 48px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = '#fff';
            ctx.shadowBlur = 30;
            ctx.fillText(message, 128, 64);
            
            // Segundo resplandor
            ctx.shadowBlur = 50;
            ctx.shadowColor = '#ff1493';
            ctx.fillText(message, 128, 64);
            
            const texture = new THREE.CanvasTexture(canvas);
            
            const geometry = new THREE.PlaneGeometry(1.2, 0.6);
            const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                opacity: 0.85,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending
            });
            
            const text = new THREE.Mesh(geometry, material);
            
            const angle = (i / numTexts) * Math.PI * 2;
            text.position.x = Math.cos(angle) * radius;
            text.position.z = Math.sin(angle) * radius;
            text.position.y = Math.sin(angle * 2) * 0.8;
            
            text.lookAt(0, text.position.y, 0);
            
            textRings.add(text);
        }
    }
    
    scene.add(textRings);
}

// Partículas densas alrededor de Saturno
function createDenseParticles() {
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 8000;
    const positions = [];
    const colors = [];
    const sizes = [];
    
    for (let i = 0; i < particleCount; i++) {
        const radius = Math.random() * 15 + 3;
        const angle = Math.random() * Math.PI * 2;
        const height = (Math.random() - 0.5) * 8;
        
        const x = Math.cos(angle) * radius;
        const y = height;
        const z = Math.sin(angle) * radius;
        
        positions.push(x, y, z);
        
        const color = new THREE.Color();
        const hue = Math.random() * 0.15 + 0.75;
        color.setHSL(hue, 1, 0.7);
        colors.push(color.r, color.g, color.b);
        
        sizes.push(Math.random() * 3 + 1);
    }
    
    particleGeometry.setAttribute('position', 
        new THREE.Float32BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', 
        new THREE.Float32BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', 
        new THREE.Float32BufferAttribute(sizes, 1));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });
    
    particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
}

// Brazos de galaxia espiral
function createGalaxyArms() {
    const galaxyArms = new THREE.Group();
    const armCount = 4;
    
    for (let arm = 0; arm < armCount; arm++) {
        const armGeometry = new THREE.BufferGeometry();
        const armPositions = [];
        const armColors = [];
        const armSizes = [];
        
        for (let i = 0; i < 1500; i++) {
            const t = i / 1500;
            const angle = t * Math.PI * 6 + (arm * Math.PI * 2 / armCount);
            const radius = t * 35 + 5;
            
            const x = Math.cos(angle) * radius;
            const y = (Math.random() - 0.5) * 2;
            const z = Math.sin(angle) * radius;
            
            armPositions.push(x, y, z);
            
            const color = new THREE.Color();
            color.setHSL(0.75 + Math.random() * 0.15, 1, 0.6);
            armColors.push(color.r, color.g, color.b);
            
            armSizes.push(Math.random() * 2 + 0.5);
        }
        
        armGeometry.setAttribute('position', 
            new THREE.Float32BufferAttribute(armPositions, 3));
        armGeometry.setAttribute('color', 
            new THREE.Float32BufferAttribute(armColors, 3));
        armGeometry.setAttribute('size', 
            new THREE.Float32BufferAttribute(armSizes, 1));
        
        const armMaterial = new THREE.PointsMaterial({
            size: 0.15,
            vertexColors: true,
            transparent: true,
            opacity: 0.7,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });
        
        const armPoints = new THREE.Points(armGeometry, armMaterial);
        galaxyArms.add(armPoints);
    }
    
    scene.add(galaxyArms);
}

// Animación mejorada
function animate() {
    requestAnimationFrame(animate);
    
    const time = Date.now() * 0.0005;
    
    // Actualizar controles
    controls.update();
    
    // Rotar Saturno suavemente
    if (saturn) {
        saturn.rotation.y += 0.003;
        saturn.rotation.x = Math.sin(time * 0.2) * 0.05;
    }
    
    // Rotar anillos de fotos
    if (photoRings) {
        photoRings.rotation.y += 0.006;
        photoRings.rotation.x = Math.sin(time * 0.3) * 0.15;
    }
    
    // Rotar anillos de texto en dirección opuesta
    if (textRings) {
        textRings.rotation.y -= 0.008;
        textRings.rotation.x = Math.cos(time * 0.3) * 0.12;
    }
    
    // Rotar partículas
    if (particles) {
        particles.rotation.y += 0.001;
    }
    
    // Rotar estrellas muy lentamente
    if (starField) {
        starField.rotation.y += 0.0002;
        starField.rotation.x += 0.0001;
    }
    
    // Animar nubes de nebulosa
    if (nebulaClouds) {
        nebulaClouds.rotation.y += 0.0003;
        nebulaClouds.children.forEach((cloud, index) => {
            cloud.rotation.x += 0.0001 * (index + 1);
            cloud.rotation.z += 0.0002 * (index + 1);
        });
    }
   // Animar la rosa con movimiento flotante suave
if (roseSprite) {
    // Movimiento flotante vertical
    const floatY = 2.5 + 1.5 + Math.sin(time * 2) * 0.2;
    roseSprite.position.y = floatY;
    
    // Rotación suave
    roseSprite.material.rotation = Math.sin(time) * 0.1;
    
    // Efecto de pulsación en la opacidad
    roseSprite.material.opacity = 0.95 + Math.sin(time * 3) * 0.05;
}

// Animar el resplandor esférico
if (roseGlow) {
    roseGlow.position.copy(roseSprite.position);
    
    // Actualizar el tiempo en el shader para pulsación
    roseGlow.material.uniforms.time.value = time;
    
    // Rotación suave del resplandor
    roseGlow.rotation.y += 0.005;
    roseGlow.rotation.z = Math.sin(time) * 0.1;
}

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
// Variables globales (agregar al inicio del archivo con las demás)
let roseSprite;
let roseGlow;

// Función para crear la rosa con efecto de brillo
function createRoseOnTop() {
    const textureLoader = new THREE.TextureLoader();
    
    textureLoader.load('rosa.png', function(texture) {
        // Rosa principal
        const roseMaterial = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            opacity: 1,
            depthTest: true,
            depthWrite: false
        });
        
        roseSprite = new THREE.Sprite(roseMaterial);
        
        // Escala ajustada para proporción 443x900
        // Ratio: 443/900 = 0.492
        const roseHeight = 3.5;
        const roseWidth = roseHeight * (443 / 900);
        roseSprite.scale.set(roseWidth, roseHeight, 1);
        
        // Posicionar arriba de Saturno (2.5 es el radio de Saturno)
        roseSprite.position.set(0, 2.5 + 1.5, 0);
        
        scene.add(roseSprite);
        
        // Crear efecto de brillo/resplandor alrededor de la rosa
        createRoseGlow();
    });
}

// Función mejorada para crear el resplandor luminoso alrededor de la rosa
function createRoseGlow() {
    // Crear geometría esférica para el resplandor (sin los planos cuadrados)
    const glowGeometry = new THREE.SphereGeometry(2, 32, 32);
    
    // Shader personalizado para crear resplandor radial suave
    const glowMaterial = new THREE.ShaderMaterial({
        uniforms: {
            color: { value: new THREE.Color(0xff69b4) },
            time: { value: 0 }
        },
        vertexShader: `
            varying vec3 vNormal;
            varying vec3 vPosition;
            
            void main() {
                vNormal = normalize(normalMatrix * normal);
                vPosition = position;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 color;
            uniform float time;
            varying vec3 vNormal;
            varying vec3 vPosition;
            
            void main() {
                // Crear efecto de resplandor desde el centro
                float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
                
                // Añadir pulsación suave
                float pulse = sin(time * 2.0) * 0.1 + 0.9;
                
                // Gradiente radial desde el centro
                float distance = length(vPosition) / 2.0;
                float glow = 1.0 - smoothstep(0.0, 1.0, distance);
                
                // Combinar efectos
                float finalIntensity = intensity * glow * pulse;
                
                gl_FragColor = vec4(color, finalIntensity * 0.6);
            }
        `,
        side: THREE.BackSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    
    roseGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    roseGlow.position.copy(roseSprite.position);
    scene.add(roseGlow);
    
    // Agregar luz puntual rosa en la posición de la rosa
    const roseLight = new THREE.PointLight(0xff69b4, 2, 10);
    roseLight.position.copy(roseSprite.position);
    scene.add(roseLight);
    
    // Crear anillo de partículas más cercano a la rosa
    createRoseParticles();
}

// Partículas brillantes MÁS CERCANAS a la rosa
function createRoseParticles() {
    const particleCount = 80;
    const positions = [];
    const colors = [];
    const sizes = [];
    
    for (let i = 0; i < particleCount; i++) {
        // Distribución más cercana a la rosa (radio más pequeño)
        const radius = Math.random() * 0.8 + 0.3; // Mucho más cerca
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        // Posición relativa a la rosa
        const roseY = 4; // Posición Y de la rosa
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = roseY + radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        positions.push(x, y, z);
        
        // Colores rosa intenso con variación
        const color = new THREE.Color();
        const hue = 0.9 + Math.random() * 0.05; // Rosa intenso
        color.setHSL(hue, 1, 0.6 + Math.random() * 0.4);
        colors.push(color.r, color.g, color.b);
        
        sizes.push(Math.random() * 3 + 1.5); // Partículas más grandes
    }
    
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', 
        new THREE.Float32BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', 
        new THREE.Float32BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', 
        new THREE.Float32BufferAttribute(sizes, 1));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });
    
    const roseParticles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(roseParticles);
}


// Iniciar
init();
