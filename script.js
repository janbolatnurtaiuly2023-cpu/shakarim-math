document.addEventListener('DOMContentLoaded', () => {
    const storedRole = localStorage.getItem('shakarimRole');
    const isLoggedIn = localStorage.getItem('shakarimUser');

    // Егер пайдаланушы жүйеге кірген болса, оның рөліне сай интерфейсті көрсету
    if (isLoggedIn && storedRole) {
        showInterfaceByRole(storedRole);
    }
});

function showInterfaceByRole(role) {
    const featuresSection = document.querySelector('.features');
    if (!featuresSection) return; // Егер бұл бетте features блогы болмаса, функцияны тоқтату

    if (role === 'student') {
        featuresSection.innerHTML = `
            <div class="feature-card"><i class="fas fa-graduation-cap"></i><h3>Кітаптар</h3><a href="books.html" class="more-btn">Ашу</a></div>
            <div class="feature-card"><i class="fas fa-university"></i><h3>Видео сабақ</h3><a href="videos.html" class="more-btn">Көру</a></div>
            <div class="feature-card"><i class="fas fa-book-open"></i><h3>Формулалар</h3><a href="formulas.html" class="more-btn">Білу</a></div>
            <div class="feature-card"><i class="fas fa-tasks"></i><h3>Тапсырмалар</h3><a href="tasks.html" class="more-btn">Бастау</a></div>
        `;
    } else if (role === 'teacher') {
        featuresSection.innerHTML = `
            <div class="feature-card teacher-block"><i class="fas fa-file-alt"></i><h3>БЖБ/ТЖБ</h3><a href="tests.html" class="more-btn">Басқару</a></div>
            <div class="feature-card teacher-block"><i class="fas fa-file-signature"></i><h3>ҚМЖ/ОМЖ</h3><a href="plans.html" class="more-btn">Жүктеу</a></div>
            <div class="feature-card teacher-block"><i class="fas fa-comments"></i><h3>Кері байланыс</h3><a href="feedback.html" class="more-btn">Көру</a></div>
            <div class="feature-card teacher-block"><i class="fas fa-gamepad"></i><h3>Ойындар</h3><a href="games.html" class="more-btn">Ашу</a></div>
        `;
    }
}


let currentSubject = ''; 

// Видеолардың деректер қоры
const lessons = {
    algebra: {
        7: [
            { title: "Алгебралық өрнектер", id: "MtidyvNliw8" },
            { title: "Бірмүшелер", id: "ID_FOR_ALG_7_2" }
        ],
        8: [
            { title: "Квадрат түбірлер", id: "ID_FOR_ALG_8_1" },
            { title: "Квадрат теңдеулер", id: "ID_FOR_ALG_8_2" }
        ],
        11: [
            { title: "Туындының анықтамасы", id: "ID_FOR_ALG_11_1" },
            { title: "Интеграл негіздері", id: "ID_FOR_ALG_11_2" }
        ]
        // Қалған сыныптарды осылай қоса бересіз
    },
    geometry: {
        7: [
            { title: "Геометриялық фигуралар", id: "ID_FOR_GEO_7_1" },
            { title: "Бұрыштар", id: "ID_FOR_GEO_7_2" }
        ],
        11: [
            { title: "Стереометрия", id: "ID_FOR_GEO_11_1" },
            { title: "Денелер көлемі", id: "ID_FOR_GEO_11_2" }
        ]
    }
};

// --- Функциялар ---

function selectSubject(subject) {
    currentSubject = subject;
    document.getElementById('selection-screen').style.display = 'none';
    document.getElementById('class-screen').style.display = 'block';
    
    const title = subject === 'algebra' ? "Алгебра: Сыныпты таңдаңыз" : "Геометрия: Сыныпты таңдаңыз";
    document.getElementById('selected-subject-name').innerText = title;
}

function showVideos(grade) {
    document.getElementById('class-screen').style.display = 'none';
    document.getElementById('video-content').style.display = 'block';
    
    const titleElement = document.getElementById('final-title');
    const listElement = document.getElementById('video-list');
    
    titleElement.innerText = `${currentSubject.toUpperCase()} - ${grade}-сынып`;
    
    // Таңдалған пән мен сыныпқа сай видеоларды алу
    const subjectLessons = lessons[currentSubject][grade];
    
    if (subjectLessons && subjectLessons.length > 0) {
        listElement.innerHTML = subjectLessons.map(video => `
            <div class="video-item">
                <h3>${video.title}</h3>
                <iframe width="100%" height="250" src="https://www.youtube.com/embed/${video.id}" frameborder="0" allowfullscreen></iframe>
            </div>
        `).join('');
    } else {
        listElement.innerHTML = "<p>Бұл сыныпқа әзірге видео жоқ.</p>";
    }
}

function backToSubjects() {
    document.getElementById('class-screen').style.display = 'none';
    document.getElementById('selection-screen').style.display = 'flex';
}

function backToClasses() {
    document.getElementById('video-content').style.display = 'none';
    document.getElementById('class-screen').style.display = 'block';
}

// book
// Тіркелу логикасы
function registerUser() {
    const user = document.getElementById('regUsername').value;
    const pass = document.getElementById('regPassword').value;
    const role = document.getElementById('regRole').value; // Категорияны алу

    if (user && pass) {
        localStorage.setItem('shakarimUser', user);
        localStorage.setItem('shakarimPass', pass);
        localStorage.setItem('shakarimRole', role); // Категорияны сақтау
        alert('Тіркелу сәтті аяқталды! Енді кіріңіз.');
        closeModal('registerModal');
        openModal('loginModal');
    } else {
        alert('Барлық өрісті толтырыңыз!');
    }
}

// Логин логикасы
function loginUser() {
    const user = document.getElementById('loginUsername').value;
    const pass = document.getElementById('loginPassword').value;

    const storedUser = localStorage.getItem('shakarimUser');
    const storedPass = localStorage.getItem('shakarimPass');
    const storedRole = localStorage.getItem('shakarimRole'); // Сақталған категорияны алу

    if (user === storedUser && pass === storedPass) {
        alert('Қош келдіңіз, ' + user + ' (' + (storedRole === 'teacher' ? 'Мұғалім' : 'Оқушы') + ')!');
        closeModal('loginModal');
        
        // Категорияға сай интерфейсті өзгерту
        showInterfaceByRole(storedRole);
    } else {
        document.getElementById('loginMessage').innerText = 'Қате логин немесе пароль!';
    }
}

// Категорияға байланысты басты бетті өзгерту
function showInterfaceByRole(role) {
    const featuresSection = document.querySelector('.features');
    
    if (role === 'student') {
        featuresSection.innerHTML = `
            <div class="feature-card"><i class="fas fa-graduation-cap"></i><h3>Кітаптар</h3><a href="books.html" class="more-btn">Ашу</a></div>
            <div class="feature-card"><i class="fas fa-university"></i><h3>Видео сабақ</h3><a href="videos.html" class="more-btn">Көру</a></div>
            <div class="feature-card"><i class="fas fa-book-open"></i><h3>Формулалар</h3><a href="formulas.html" class="more-btn">Білу</a></div>
            <div class="feature-card"><i class="fas fa-tasks"></i><h3>Тапсырмалар</h3><a href="tasks.html" class="more-btn">Бастау</a></div>
        `;
    } else if (role === 'teacher') {
        featuresSection.innerHTML = `
            <div class="feature-card"><i class="fas fa-file-alt"></i><h3>БЖБ/ТЖБ</h3><a href="tests.html" class="more-btn">Басқару</a></div>
            <div class="feature-card"><i class="fas fa-file-signature"></i><h3>ҚМЖ/ОМЖ</h3><a href="plans.html" class="more-btn">Жүктеу</a></div>
            <div class="feature-card"><i class="fas fa-comments"></i><h3>Кері байланыс</h3><a href="feedback.html" class="more-btn">Көру</a></div>
            <div class="feature-card"><i class="fas fa-gamepad"></i><h3>Ойындар</h3><a href="games.html" class="more-btn">Ашу</a></div>
        `;
    }
}
// 123
// Модальды терезені ашу
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    } else {
        console.error("Қате: " + modalId + " табылмады!");
    }
}

// Модальды терезені жабу
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Тіркелу функциясы
function registerUser() {
    const user = document.getElementById('regUsername').value;
    const pass = document.getElementById('regPassword').value;
    const role = document.getElementById('regRole').value;

    if (user && pass) {
        localStorage.setItem('shakarimUser', user);
        localStorage.setItem('shakarimPass', pass);
        localStorage.setItem('shakarimRole', role);
        alert('Тіркелу сәтті аяқталды! Енді логин арқылы кіріңіз.');
        closeModal('registerModal');
    } else {
        alert('Барлық жолақты толтырыңыз!');
    }
}

// Терезеден тыс жерді басқанда жабылуы үшін (қосымша)
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
}

