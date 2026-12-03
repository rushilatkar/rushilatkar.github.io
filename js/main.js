/**
 * NEXUS - Premium 3D Landing Page
 * Main JavaScript file
 * Handles Three.js 3D scenes, GSAP animations, and interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize everything
  initHero3D();
  initShowcase3D();
  initScrollAnimations();
  initNavbar();
  initContactForm();
  initParticleBackground();

  // Smooth scroll helper
  window.scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Mobile menu toggle
  window.toggleMobileMenu = () => {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
      menu.classList.toggle('hidden');
    }
  };
});

/* ==========================================================================
   Navbar scroll effect
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 50) {
      navbar.classList.add('bg-dark-950/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'shadow-lg');
    } else {
      navbar.classList.remove('bg-dark-950/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'shadow-lg');
    }

    lastScrollY = currentScrollY;
  });
}

/* ==========================================================================
   Hero 3D Scene - Floating abstract geometric shapes
   ========================================================================== */
function initHero3D() {
  const container = document.getElementById('hero-3d-model');
  if (!container) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0x0ea5e9, 2, 100);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);

  const pointLight2 = new THREE.PointLight(0xa855f7, 2, 100);
  pointLight2.position.set(-5, -5, 5);
  scene.add(pointLight2);

  // Create a group of floating geometric shapes
  const group = new THREE.Group();

  // Icosahedron (main shape)
  const geo1 = new THREE.IcosahedronGeometry(1.2, 0);
  const mat1 = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.1
  });
  const icosahedron = new THREE.Mesh(geo1, mat1);
  group.add(icosahedron);

  // Octahedron (orbiting)
  const geo2 = new THREE.OctahedronGeometry(0.6, 0);
  const mat2 = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    metalness: 0.9,
    roughness: 0.1
  });
  const octahedron = new THREE.Mesh(geo2, mat2);
  octahedron.position.set(2.2, 0, 0);
  group.add(octahedron);

  // Tetrahedron
  const geo3 = new THREE.TetrahedronGeometry(0.4, 0);
  const mat3 = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    metalness: 0.7,
    roughness: 0.3
  });
  const tetrahedron = new THREE.Mesh(geo3, mat3);
  tetrahedron.position.set(-1.5, 1.5, 0);
  group.add(tetrahedron);

  // Small floating particles
  const particlesGeo = new THREE.BufferGeometry();
  const particlesCount = 50;
  const posArray = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
  }

  particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  const particlesMat = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.6
  });
  const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
  group.add(particlesMesh);

  scene.add(group);

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) / windowHalfX;
    mouseY = (event.clientY - windowHalfY) / windowHalfY;
  });

  // Animation loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Rotate group
    group.rotation.y += 0.005;
    group.rotation.x += 0.002;

    // Floating movement
    group.position.y = Math.sin(elapsedTime) * 0.1;
    group.position.x = Math.cos(elapsedTime * 0.5) * 0.1;

    // Orbit smaller shapes
    octahedron.position.x = Math.sin(elapsedTime) * 2.2;
    octahedron.position.z = Math.cos(elapsedTime) * 2.2;
    octahedron.rotation.y += 0.02;

    tetrahedron.position.x = Math.cos(elapsedTime * 0.7) * 1.5;
    tetrahedron.position.y = Math.sin(elapsedTime * 0.7) * 1.5;
    tetrahedron.rotation.z += 0.01;

    // Mouse parallax
    targetX = mouseX * 0.5;
    targetY = mouseY * 0.5;
    group.rotation.y += (targetX - group.rotation.y) * 0.05;
    group.rotation.x += (targetY - group.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

/* ==========================================================================
   Showcase 3D Scene - Interactive rotating object
   ========================================================================== */
function initShowcase3D() {
  const container = document.getElementById('showcase-canvas');
  if (!container) return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 4;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
  directionalLight.position.set(5, 10, 7);
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0x0ea5e9, 2, 50);
  pointLight.position.set(-3, 3, 5);
  scene.add(pointLight);

  const pointLight2 = new THREE.PointLight(0xa855f7, 1.5, 50);
  pointLight2.position.set(3, -3, 5);
  scene.add(pointLight2);

  // Create a torus knot as the showcase object
  const geometry = new THREE.TorusKnotGeometry(0.8, 0.3, 100, 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.9,
    roughness: 0.15,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.05
  });
  const torusKnot = new THREE.Mesh(geometry, material);
  scene.add(torusKnot);

  // Orbit controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.enableZoom = true;
  controls.enablePan = false;
  controls.minDistance = 2;
  controls.maxDistance = 10;

  // Animation loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Auto rotate slowly
    torusKnot.rotation.y += 0.005;
    torusKnot.rotation.x += 0.003;

    controls.update();
    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });

  // Expose color change function globally
  window.changeModelColor = (color) => {
    material.color.set(color);
    material.emissive.set(color);
    material.emissiveIntensity = color === '#ffffff' ? 0 : 0.05;
  };
}

/* ==========================================================================
   Scroll animations with GSAP
   ========================================================================== */
function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero elements fade in
  gsap.from('.animate-fade-in', {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out'
  });

  // Feature cards stagger
  gsap.from('.group > div > div, .group > div', {
    scrollTrigger: {
      trigger: '#features',
      start: 'top 80%',
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  });

  // Showcase section
  gsap.from('.showcase-item, #showcase-canvas', {
    scrollTrigger: {
      trigger: '#showcase',
      start: 'top 70%',
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out'
  });

  // Pricing cards
  gsap.from('#pricing .rounded-3xl', {
    scrollTrigger: {
      trigger: '#pricing',
      start: 'top 80%',
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  });

  // About section
  gsap.from('#about > div > div > div', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 80%',
    },
    opacity: 0,
    x: -50,
    duration: 0.8,
    ease: 'power3.out'
  });

  gsap.from('#about > div > div:last-child', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 80%',
    },
    opacity: 0,
    x: 50,
    duration: 0.8,
    ease: 'power3.out'
  });

  // Contact form
  gsap.from('#contact .rounded-3xl', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 80%',
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out'
  });
}

/* ==========================================================================
   Particle background (hero canvas background)
   ========================================================================== */
function initParticleBackground() {
  const container = document.getElementById('canvas-container');
  if (!container) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  // Star field
  const starGeometry = new THREE.BufferGeometry();
  const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.03,
    transparent: true,
    opacity: 0.6
  });

  const starVertices = [];
  for (let i = 0; i < 1000; i++) {
    const x = (Math.random() - 0.5) * 2000;
    const y = (Math.random() - 0.5) * 2000;
    const z = (Math.random() - 0.5) * 2000;
    starVertices.push(x, y, z);
  }

  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // Mouse movement effect
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) / 2;
    mouseY = (event.clientY - windowHalfY) / 2;
  });

  function animate() {
    requestAnimationFrame(animate);

    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;

    stars.rotation.y += 0.0005;
    stars.rotation.x += 0.0002;

    stars.rotation.y += (targetX - stars.rotation.y) * 0.05;
    stars.rotation.x += (targetY - stars.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ==========================================================================
   Contact form handler
   ========================================================================== */
function initContactForm() {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    // Simulate sending
    btn.innerHTML = 'Sending...';
    btn.disabled = true;
    btn.classList.add('opacity-70', 'cursor-not-allowed');

    setTimeout(() => {
      btn.innerHTML = 'Message Sent!';
      btn.classList.remove('bg-brand-600');
      btn.classList.add('bg-green-500');

      setTimeout(() => {
        form.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.classList.remove('opacity-70', 'cursor-not-allowed', 'bg-green-500');
        btn.classList.add('bg-brand-600');
      }, 2000);
    }, 1500);
  });
}

/* ==========================================================================
   Global scroll handler (for any future effects)
   ========================================================================== */
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  parallaxElements.forEach((element) => {
    const speed = element.dataset.speed || 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});
