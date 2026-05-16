const culturesData = {
    chavin: {
        name: "Chavín",
        description: "La cultura Chavín fue una de las primeras grandes civilizaciones del Perú antiguo. Se desarrolló en los Andes y destacó por su religión y arquitectura ceremonial.",
        objects: [
            "Cabezas clavas",
            "Lanzón monolítico",
            "Cerámica ceremonial",
            "Pututos de concha"
        ],
        context: "Su principal centro fue Chavín de Huántar. Influyó en muchas culturas posteriores del Perú.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Chavin-de-huantar.jpg",
        images: [
            "https://commons.wikimedia.org/wiki/Special:FilePath/Cabezas%20clavas%20chavin.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/5/56/Lanzon_Monolitico_Chavin.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/3/34/Chavin_pottery.jpg"
        ]
    },
    paracas: {
        name: "Paracas",
        description: "La cultura Paracas destacó por sus avanzados textiles y conocimientos médicos.",
        objects: [
            "Mantos Paracas",
            "Cráneos trepanados",
            "Cerámica funeraria",
            "Instrumentos médicos antiguos"
        ],
        context: "Se desarrolló en la costa sur del Perú y es reconocida por sus técnicas funerarias.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Paracas_textil.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/0/08/Paracas_mantle.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/e/e0/Paracas_skull.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/5/54/Paracas_ceramic.jpg"
        ]
    },
    nazca: {
        name: "Nazca",
        description: "La cultura Nazca es conocida mundialmente por las Líneas de Nazca y su cerámica colorida.",
        objects: [
            "Cerámica policromada",
            "Textiles",
            "Instrumentos agrícolas",
            "Figuras de las Líneas de Nazca"
        ],
        context: "Habitaron la costa sur y desarrollaron importantes sistemas hidráulicos.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Nazca_lines.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/9/96/Nazca_pottery.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/4/4c/Nazca_hummingbird.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/7/72/Nazca_textile.jpg"
        ]
    },
    moche: {
        name: "Moche",
        description: "La cultura Moche destacó por su metalurgia, cerámica y arquitectura monumental.",
        objects: [
            "Huacos retrato",
            "Máscaras de oro",
            "Cerámica escultórica",
            "Joyas ceremoniales"
        ],
        context: "Construyeron templos como la Huaca del Sol y la Huaca de la Luna.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/0/05/Huaca_del_Sol.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/5/5f/Moche_portrait_vessel.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/2/21/Moche_mask.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/b/bd/Moche_ceramic.jpg"
        ]
    },
    tiahuanaco: {
        name: "Tiahuanaco",
        description: "La cultura Tiahuanaco se desarrolló cerca del lago Titicaca y tuvo gran influencia religiosa.",
        objects: [
            "Puerta del Sol",
            "Monolitos",
            "Cerámica ritual",
            "Esculturas de piedra"
        ],
        context: "Fue uno de los principales centros ceremoniales de los Andes.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Puerta_del_Sol_Tiwanaku.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/9/9f/Tiwanaku_monolith.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/7/74/Tiwanaku_sculpture.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/6/60/Tiwanaku_ceramic.jpg"
        ]
    },
    wari: {
        name: "Wari",
        description: "La cultura Wari organizó uno de los primeros grandes estados andinos.",
        objects: [
            "Textiles geométricos",
            "Cerámica decorada",
            "Herramientas agrícolas",
            "Arquitectura urbana"
        ],
        context: "Expandieron su influencia por gran parte del territorio peruano.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/4/48/Wari_ruins.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/1/1b/Wari_textile.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/3/3d/Wari_ceramic.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/5/52/Wari_architecture.jpg"
        ]
    },
    chimu: {
        name: "Chimú",
        description: "La cultura Chimú destacó por su arquitectura de barro y trabajos en metal.",
        objects: [
            "Objetos de oro y plata",
            "Cerámica negra",
            "Adornos ceremoniales",
            "Maquetas de Chan Chan"
        ],
        context: "Su capital fue Chan Chan, una de las ciudades de barro más grandes del mundo.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Chan_Chan.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/7/77/Chimu_black_ceramic.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/4/48/Chimu_gold.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/e/e6/Chimu_art.jpg"
        ]
    },
    inca: {
        name: "Inca",
        description: "La civilización Inca fue el imperio más grande de América del Sur.",
        objects: [
            "Quipus",
            "Cerámica inca",
            "Herramientas agrícolas",
            "Objetos de oro"
        ],
        context: "Su capital fue Cusco y desarrollaron una extensa red de caminos.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Machu_Picchu.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/6/6d/Quipu.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/8/89/Inca_ceramic.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/5/5d/Inca_gold.jpg"
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderMenu();
    setupEventListeners();
});

function renderMenu() {
    const grid = document.getElementById('cultures-grid');
    grid.innerHTML = '';

    for (const [key, culture] of Object.entries(culturesData)) {
        const card = document.createElement('a');
        card.href = "#";
        card.className = 'culture-card';
        card.dataset.culture = key;
        
        card.innerHTML = `
            <div class="card-bg" style="background-image: url('${culture.coverImage}');"></div>
            <h2 class="card-title">${culture.name}</h2>
        `;
        
        grid.appendChild(card);
    }
}

function setupEventListeners() {
    const cards = document.querySelectorAll('.culture-card');
    const backBtn = document.getElementById('back-btn');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const cultureKey = card.dataset.culture;
            openImmersiveView(cultureKey);
        });
    });

    backBtn.addEventListener('click', () => {
        closeImmersiveView();
    });
}

function openImmersiveView(cultureKey) {
    const data = culturesData[cultureKey];
    const smoke = document.getElementById('smoke');
    const mainView = document.getElementById('main-view');
    const immersiveView = document.getElementById('immersive-view');

    // Start Transition (Smoke effect in)
    smoke.classList.remove('hidden');
    // Force reflow
    void smoke.offsetWidth;
    smoke.classList.add('active');

    setTimeout(() => {
        // Swap views
        mainView.classList.remove('active');
        setTimeout(() => mainView.classList.add('hidden'), 800); // Wait for fade out
        
        immersiveView.classList.remove('hidden');
        // Force reflow
        void immersiveView.offsetWidth;
        immersiveView.classList.add('active');

        // Populate Data
        populateImmersiveData(data);

        // Smoke effect out
        smoke.classList.remove('active');
        setTimeout(() => smoke.classList.add('hidden'), 800);
        
        // Optional: play sound if implemented
        // document.getElementById('ambient-audio').play().catch(e => console.log("Audio autoplay prevented"));
    }, 800);
}

function closeImmersiveView() {
    const smoke = document.getElementById('smoke');
    const mainView = document.getElementById('main-view');
    const immersiveView = document.getElementById('immersive-view');

    // Start Transition
    smoke.classList.remove('hidden');
    void smoke.offsetWidth;
    smoke.classList.add('active');

    setTimeout(() => {
        // Swap views
        immersiveView.classList.remove('active');
        setTimeout(() => immersiveView.classList.add('hidden'), 800);

        mainView.classList.remove('hidden');
        void mainView.offsetWidth;
        mainView.classList.add('active');

        // Smoke effect out
        smoke.classList.remove('active');
        setTimeout(() => smoke.classList.add('hidden'), 800);
    }, 800);
}

function populateImmersiveData(data) {
    document.getElementById('culture-title').textContent = data.name;
    document.getElementById('culture-desc').textContent = data.description;
    document.getElementById('culture-context').textContent = data.context;
    
    // Objects
    const objectsList = document.getElementById('culture-objects');
    objectsList.innerHTML = '';
    data.objects.forEach(obj => {
        const li = document.createElement('li');
        li.textContent = obj;
        objectsList.appendChild(li);
    });

    // Gallery
    const gallery = document.getElementById('culture-gallery');
    gallery.innerHTML = '';
    data.images.forEach((imgSrc, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'gallery-img-wrapper fade-in-zoom';
        wrapper.style.animationDelay = `${index * 0.15}s`;
        wrapper.innerHTML = `<img src="${imgSrc}" alt="Artefacto ${data.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'200\\' height=\\'200\\'><rect width=\\'200\\' height=\\'200\\' fill=\\'%23333\\'/><text x=\\'50%\\' y=\\'50%\\' fill=\\'%23888\\' font-family=\\'sans-serif\\' font-size=\\'14\\' text-anchor=\\'middle\\' dominant-baseline=\\'middle\\'>Imagen Pendiente</text></svg>'">`;
        gallery.appendChild(wrapper);
    });
}

function initParticles() {
    const container = document.getElementById('particles-bg');
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Randomize properties
        const size = Math.random() * 5 + 2; // 2px to 7px
        const posX = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 15; // 0s to 15s
        const duration = Math.random() * 10 + 10; // 10s to 20s
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.bottom = `-10px`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        container.appendChild(particle);
    }
}
