const formulasDatabase = {
    algebra: [
        { title: "Қысқаша көбейту (Квадраттар айырымы)", formula: "$$a^2 - b^2 = (a-b)(a+b)$$" },
        { title: "Қысқаша көбейту (Қосындының квадраты)", formula: "$$(a+b)^2 = a^2 + 2ab + b^2$$" },
        { title: "Қысқаша көбейту (Айырымның квадраты)", formula: "$$(a-b)^2 = a^2 - 2ab + b^2$$" },
        { title: "Қысқаша көбейту (Кубтар қосындысы)", formula: "$$a^3 + b^3 = (a+b)(a^2 - ab + b^2)$$" },
        { title: "Қысқаша көбейту (Кубтар айырымы)", formula: "$$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$$" },
        { title: "Квадрат теңдеу түбірлері", formula: "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$" },
        { title: "Виет теоремасы", formula: "$$\\begin{cases} x_1 + x_2 = -p \\\\ x_1 \\cdot x_2 = q \\end{cases}$$" },
        { title: "Дискриминант", formula: "$$D = b^2 - 4ac$$" },
        { title: "Дәрежелер ережесі (көбейту)", formula: "$$a^n \\cdot a^m = a^{n+m}$$" },
        { title: "Дәрежелер ережесі (бөлу)", formula: "$$\\frac{a^n}{a^m} = a^{n-m}$$" }
    ],
    geometry: [
        { title: "Пифагор теоремасы", formula: "$$a^2 + b^2 = c^2$$" },
        { title: "Үшбұрыштың ауданы (негізі мен биіктігі)", formula: "$$S = \\frac{1}{2}ah$$" },
        { title: "Тік төртбұрыштың ауданы", formula: "$$S = a \\cdot b$$" },
        { title: "Шеңбердің ұзындығы", formula: "$$C = 2\\pi r$$" },
        { title: "Шеңбердің ауданы", formula: "$$S = \\pi r^2$$" },
        { title: "Трапецияның ауданы", formula: "$$S = \\frac{a+b}{2}h$$" },
        { title: "Ромбтың ауданы (диагональдары арқылы)", formula: "$$S = \\frac{1}{2}d_1 d_2$$" },
        { title: "Параллелепипедтің көлемі", formula: "$$V = a \\cdot b \\cdot c$$" },
        { title: "Конустың көлемі", formula: "$$V = \\frac{1}{3}\\pi r^2 h$$" },
        { title: "Сфераның бетінің ауданы", formula: "$$S = 4\\pi r^2$$" }
    ]
};

function showFormulas(subject) {
    const listElement = document.getElementById('formula-list');
    const formulas = formulasDatabase[subject];

    listElement.innerHTML = formulas.map(item => `
        <div class="formula-card">
            <h3>${item.title}</h3>
            <p>${item.formula}</p>
        </div>
    `).join('');

    // MathJax-ке жаңа қосылған формулаларды рендерлеуге команда беру
    MathJax.typesetPromise();
}