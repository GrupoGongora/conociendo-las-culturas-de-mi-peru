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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Arte_chav%C3%ADn.jpg/500px-Arte_chav%C3%ADn.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Arte_chav%C3%ADn.jpg/330px-Arte_chav%C3%ADn.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Paron_Lake.jpg/300px-Paron_Lake.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Incised_Strombus-Shell_Trumpet%2C_400-200_B.C.E%2C_L52.1.jpg/250px-Incised_Strombus-Shell_Trumpet%2C_400-200_B.C.E%2C_L52.1.jpg"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Paracas_Textile.jpg/500px-Paracas_Textile.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/ParacasSkullsIcaMuseum.jpg/250px-ParacasSkullsIcaMuseum.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Paracas_Textile.jpg/250px-Paracas_Textile.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/ParacasMap.svg/250px-ParacasMap.svg.png"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/N%C3%A1horn%C3%AD_plo%C5%A1ina_Nasca_-_panoramio_%282%29.jpg/800px-N%C3%A1horn%C3%AD_plo%C5%A1ina_Nasca_-_panoramio_%282%29.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Ande_centrali%2C_costa_del_sud%2C_nasca%2C_figura_femminile%2C_ceramica%2C_100_ac-650_dc_ca.jpg/250px-Ande_centrali%2C_costa_del_sud%2C_nasca%2C_figura_femminile%2C_ceramica%2C_100_ac-650_dc_ca.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/N%C3%A1horn%C3%AD_plo%C5%A1ina_Nasca_-_panoramio_%282%29.jpg/500px-N%C3%A1horn%C3%AD_plo%C5%A1ina_Nasca_-_panoramio_%282%29.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/NazcaMap.svg/250px-NazcaMap.svg.png"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Senor_de_Sipan.jpg/500px-Senor_de_Sipan.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Senor_de_Sipan.jpg/250px-Senor_de_Sipan.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Huaco_retrato_mochica.jpg/250px-Huaco_retrato_mochica.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Huaca_del_Sol_y_la_Luna.jpg/250px-Huaca_del_Sol_y_la_Luna.jpg"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Zonnepoort_tiwanaku.jpg/800px-Zonnepoort_tiwanaku.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Zonnepoort_tiwanaku.jpg/330px-Zonnepoort_tiwanaku.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Monolito_Ponce.jpg/250px-Monolito_Ponce.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Bolivia_adm_location_map.svg/250px-Bolivia_adm_location_map.svg.png"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Huari_-_Head_Pot_with_Painted_Design_-_Walters_482849.jpg/500px-Huari_-_Head_Pot_with_Painted_Design_-_Walters_482849.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Huari_-_Head_Pot_with_Painted_Design_-_Walters_482849.jpg/250px-Huari_-_Head_Pot_with_Painted_Design_-_Walters_482849.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Huari_pottery_01.png/250px-Huari_pottery_01.png",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Map_of_Wari_in_Peru.svg/250px-Map_of_Wari_in_Peru.svg.png"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Photomontage_Chimu_Culture.jpg/500px-Photomontage_Chimu_Culture.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Photomontage_Chimu_Culture.jpg/250px-Photomontage_Chimu_Culture.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tumi_de_Illimo.jpg/250px-Tumi_de_Illimo.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Chan_Chan_-_Perú.jpg/250px-Chan_Chan_-_Per%C3%BA.jpg"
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
        bgImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Peru_Machu_Picchu_Sunrise_2.jpg/800px-Peru_Machu_Picchu_Sunrise_2.jpg",
        images: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Peru_Machu_Picchu_Sunrise_2.jpg/250px-Peru_Machu_Picchu_Sunrise_2.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Banner_of_the_Inca_Empire.svg/250px-Banner_of_the_Inca_Empire.svg.png",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Inca_Quipu.jpg/250px-Inca_Quipu.jpg"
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
        
        // Use Wikipedia images for the background
        card.innerHTML = `
            <div class="card-bg" style="background-image: url('${culture.bgImage}');"></div>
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
    data.images.forEach(imgSrc => {
        const wrapper = document.createElement('div');
        wrapper.className = 'gallery-img-wrapper';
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
