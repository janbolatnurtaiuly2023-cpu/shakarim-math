let selectedSubject = '';

function showClasses(subject) {
    selectedSubject = subject;
    document.getElementById('class-selection').style.display = 'block';
    document.getElementById('book-list').style.display = 'none';
}

function showBooks(grade) {
    const listElement = document.getElementById('book-list');
    listElement.style.display = 'grid';
    
    // Кітаптар деректер қоры (Әр сыныпқа екі кітаптан)
    const booksDatabase = {
        algebra: {
            7: [
                { title: "Алгебра 7-сынып", img: "https://avatars.mds.yandex.net/i?id=05d498639b6b5ef66250aac6d92e807b_l-5138710-images-thumbs&n=13", pdf: "https://drive.google.com/file/d/1E7JDqPx5PGzWx2_L-QDQh42DtN_U1O-M/view?usp=sharing" },
                { title: "Алгебра 7-сынып", img: "https://goods-photos.static1-sima-land.com/items/6272132/0/700.jpg", pdf: "https://okulyk.com/7-klass/algebra-7/3610/" }
            ],
            8: [
                { title: "Алгебра 8-сынып", img: "https://avatars.mds.yandex.net/i?id=3ae2ceca733781fdbf7e2e3787891fecd594897b-10637407-images-thumbs&n=13", pdf: "https://okulyk.com/download?3707" },
                { title: "Алгебра 8-сынып (БЖБ/ТЖБ)", img: "https://avatars.mds.yandex.net/i?id=b0ef83fb456194ee4a86e855d7b020929491cef6-5160943-images-thumbs&n=13", pdf: "https://drive.google.com/file/d/12BA-7QIyKZT-skIKYsgQINR69hCnDyye/view?usp=sharing" }
            ]
        },
        geometry: {
            7: [
                { title: "Геометрия 7-сынып", img: "https://avatars.mds.yandex.net/i?id=7840061b224a9165de77cee2c2686b98c62742cf-2219214-images-thumbs&n=13", pdf: "fileeeeeeeeee" },
                { title: "Геометрия 7-сынып (БЖБ/ТЖБ)", img: "https://avatars.mds.yandex.net/i?id=19794069185606375f1ce73aae92cba2944551c4-12421995-images-thumbs&n=13", pdf: "files/geo7-2.pdf" }
            ]
        }
    };

    const books = booksDatabase[selectedSubject][grade];

    if (books && books.length > 0) {
        // Екі кітапты массив арқылы циклмен шығару
        listElement.innerHTML = books.map(book => `
            <div class="book-item">
                <img src="${book.img}" alt="${book.title}">
                <h4>${book.title}</h4>
                <a href="${book.pdf}" class="download-btn" target="_blank">PDF жүктеу</a>
            </div>
        `).join('');
    } else {
        listElement.innerHTML = "<p>Бұл сыныпқа кітаптар әзірге жоқ.</p>";
    }
}