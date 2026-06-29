// 1. LENIS SMOOTH SCROLLING
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// 2. MULTI-LANGUAGE ENGINE WITH FULL DICTIONARY
const dictionary = {
  uz: {
    heroTitle: "Dizayn <em>Va</em> Xavfsizlik",
    heroSub: "Fazoaviy 3D setkalar asosida qurilgan interaktiv muhit. Fragmentatsiya effektini ko'rish uchun markazdagi obyektni bosing.",
    advTitle: "Savdo mahorati — 5 yillik haqiqiy natijalar",
    contactTitle: "Bog'laning"
  },
  ru: {
    heroTitle: "Дизайн <em>И</em> Безопасность",
    heroSub: "Интерактивная среда, построенная на пространственных 3D-сетках. Нажмите на объект для фрагментации.",
    advTitle: "Мастерство продаж — 5 лет реальных результатов",
    contactTitle: "Связаться"
  },
  en: {
    heroTitle: "Design <em>Meets</em> Security",
    heroSub: "Interactive environment built with spatial 3D grids. Click directly on the core to trigger fragmentation.",
    advTitle: "Sales Mastery — 5 Years of Real Results",
    contactTitle: "Get In Touch"
  }
};

function setLang(lang) {
  document.body.className = 'lang-' + lang;
  document.querySelectorAll('.sb-lang .lb').forEach(b => {
    b.classList.remove('active');
    if(b.innerText.toLowerCase() === lang) b.classList.add('active');
  });
}

// 3. NUDOT CUSTOM CURSOR ENGINE (PARTICLE SNAKE TRAIL)
const cursorCanvas = document.getElementById('cursor-canvas');
const ctx = cursorCanvas.getContext('2d');

let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
const totalPoints = 12; // Kursorning orqasidan ergashadigan nuqtalar soni
const points = Array(totalPoints).fill(0).map(() => ({ x: pointer.x, y: pointer.y }));

window.addEventListener('resize', () => {
  cursorCanvas.width = window.innerWidth;
  cursorCanvas.height = window.innerHeight;
});
cursorCanvas.width = window.innerWidth;
cursorCanvas.height = window.innerHeight;

window.addEventListener('mousemove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

const drawCursor = () => {
  ctx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);
  
  // Birinchi nuqta sichqonchaga silliq yaqinlashadi
  points[0].x += (pointer.x - points[0].x) * 0.4;
  points[0].y += (pointer.y - points[0].y) * 0.4;
  
  // Qolgan nuqtalar bir-birining ketidan zanjir shaklida ergashadi (Snake trail)
  for (let i = 1; i < totalPoints; i++) {
    points[i].x += (points[i - 1].x - points[i].x) * 0.35;
    points[i].y += (points[i - 1].y - points[i].y) * 0.35;
  }
  
  // Nuqtalarni chizish (Borgan sari kichiklashib va xiralashib boradi)
  for (let i = 0; i < totalPoints; i++) {
    const ratio = (totalPoints - i) / totalPoints;
    ctx.beginPath();
    ctx.arc(points[i].x, points[i].y, 4 * ratio, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(191, 161, 95, ${0.8 * ratio})`;
    ctx.fill();
  }
  
  requestAnimationFrame(drawCursor);
};
drawCursor();


// 4. THREE.JS MATRIX ENGINE (IGLOO CODES)
const canvas = document.querySelector('#webgl-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 9);

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const ambient = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambient);
const dirLight = new THREE.DirectionalLight(0xbfa15f, 2);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

const structureGroup = new THREE.Group();
scene.add(structureGroup);

const blocksCount = 130;
const blockGeometry = new THREE.BoxGeometry(0.4, 0.25, 0.35);
const blockMaterial = new THREE.MeshStandardMaterial({ color: 0x16161d, roughness: 0.4, metalness: 0.6 });

const originalPositions = [];
const blockMeshes = [];

for(let i = 0; i < blocksCount; i++) {
  const mesh = new THREE.Mesh(blockGeometry, blockMaterial);
  const phi = Math.acos(Math.random());
  const theta = Math.random() * Math.PI * 2;
  const radius = 2.1;

  mesh.position.x = radius * Math.sin(phi) * Math.cos(theta);
  mesh.position.y = radius * Math.cos(phi) * 0.8;
  mesh.position.z = radius * Math.sin(phi) * Math.sin(theta);
  mesh.lookAt(0, mesh.position.y, 0);

  structureGroup.add(mesh);
  blockMeshes.push(mesh);
  originalPositions.push(mesh.position.clone());
}

const coreGeo = new THREE.SphereGeometry(0.4, 32, 32);
const coreMat = new THREE.MeshStandardMaterial({ color: 0x9e1b1b, emissive: 0x9e1b1b, emissiveIntensity: 0.6 });
const coreMesh = new THREE.Mesh(coreGeo, coreMat);
coreMesh.scale.set(0,0,0);
scene.add(coreMesh);

let isExploded = false;
const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

window.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  
  gsap.to(structureGroup.rotation, { y: mouse.x * 0.5, x: -mouse.y * 0.3, duration: 0.8 });
});

window.addEventListener('click', () => {
  raycaster.setFromCamera(mouse, camera);
  if(raycaster.intersectObjects(blockMeshes).length > 0) {
    if(!isExploded) {
      blockMeshes.forEach((mesh, idx) => {
        gsap.to(mesh.position, {
          x: originalPositions[idx].x * 3.5 + (Math.random()-0.5)*2,
          y: originalPositions[idx].y * 3.5 + (Math.random()-0.5)*2,
          z: originalPositions[idx].z * 3.5 + (Math.random()-0.5)*2,
          duration: 1.2, ease: 'expo.out'
        });
      });
      gsap.to(coreMesh.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 1, ease: 'back.out' });
      isExploded = true;
    } else {
      blockMeshes.forEach((mesh, idx) => {
        gsap.to(mesh.position, { x: originalPositions[idx].x, y: originalPositions[idx].y, z: originalPositions[idx].z, duration: 1.2, ease: 'power3.out' });
      });
      gsap.to(coreMesh.scale, { x: 0, y: 0, z: 0, duration: 0.8 });
      isExploded = false;
    }
  }
});

gsap.to(structureGroup.position, {
  scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true },
  x: -2.5, z: -1
});

const tick = () => {
  coreMesh.rotation.y += 0.02;
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};
tick();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});