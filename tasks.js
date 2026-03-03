let selectedSubject = '';

// Пән түрін таңдау (Алгебра немесе Геометрия)
function showTaskTypes(subject) {
    selectedSubject = subject;
    document.getElementById('task-types').style.display = 'block';
    document.getElementById('task-list').style.display = 'none';
}

// Тапсырмаларды жүктеу
function loadTasks(type) {
    const listElement = document.getElementById('task-list');
    listElement.style.display = 'grid';
    
    // Сұрақтар базасы
    const tasksDB = {
        algebra: {
            test: [
                { q: "x + 15 = 40 болса, x неге тең?", options: ["20", "25", "30", "35"], correct: 1 },
                { q: "5-тің квадраты ($$5^2$$) нешеге тең?", options: ["10", "20", "25", "50"], correct: 2 }
            ],
            problems: [
                { q: "3x + 10 = 25 теңдеуін шешіңіз.", answer: "x = 5" }
            ]
        },
        geometry: {
            test: [
                { q: "Тік бұрыш неше градусқа тең?", options: ["45°", "90°", "180°", "360°"], correct: 1 },
                { q: "Үшбұрыштың ішкі бұрыштарының қосындысы?", options: ["90°", "180°", "360°", "270°"], correct: 1 }
            ],
            problems: [
                { q: "Шаршының қабырғасы 4 см болса, оның ауданын табыңыз.", answer: "16 см²" }
            ]
        }
    };

    const data = tasksDB[selectedSubject][type];
    listElement.innerHTML = ''; // Тазалау

    data.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'task-card';
        
        if (type === 'test') {
            card.innerHTML = `
                <h3>Сұрақ №${index + 1}</h3>
                <p>${item.q}</p>
                <div class="options-list" id="opt-${index}">
                    ${item.options.map((opt, i) => `
                        <button class="opt-btn" onclick="checkAnswer(this, ${i}, ${item.correct}, ${index})">${opt}</button>
                    `).join('')}
                </div>
                <div id="msg-${index}" class="feedback"></div>
            `;
        } else {
            card.innerHTML = `
                <h3>Есеп №${index + 1}</h3>
                <p>${item.q}</p>
                <button class="type-btn" onclick="this.innerText='Жауабы: ${item.answer}'">Жауабын көру</button>
            `;
        }
        listElement.appendChild(card);
    });
}

// Жауапты тексеру функциясы
function checkAnswer(btn, selected, correct, qIndex) {
    const parent = document.getElementById(`opt-${qIndex}`);
    const buttons = parent.querySelectorAll('.opt-btn');
    const msg = document.getElementById(`msg-${qIndex}`);

    // Басқа батырмаларды басуды тоқтату
    buttons.forEach(b => b.disabled = true);

    if (selected === correct) {
        btn.classList.add('correct');
        msg.innerHTML = "✅ Дұрыс жауап!";
        msg.style.color = "green";
    } else {
        btn.classList.add('wrong');
        buttons[correct].classList.add('correct'); // Дұрыс жауапты көрсету
        msg.innerHTML = "❌ Қате жауап!";
        msg.style.color = "red";
    }
}