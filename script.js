var infos = {
    // ----- PROJECTS ----- (информация не используется, т.к. открывается ссылка)
    "markuiz": {
        "text": [
            "<h1>Маркуйз</h1>",
            "<h3>Новая версия соцсети</h3>",
            "<p>Моя собственная соцсеть для общения и публикаций.</p>"
        ]
    },

    // ----- DEVICES -----
    "mainpc": {
        "text": [
            "<h1>Основная печка</h1>",
            "<h3>Кастомный ПК</h3>",
            "<p>Intel Core i5-10050, RTX 4060 TI, 512 GB SSD, 4 TB HDD, 1 TB SSD, 32 GB RAM, ASUS ROG</p>"
        ]
    },
    "notebook": {
        "text": [
            "<h1>Ноутбук</h1>",
            "<h3>Lenovo ThinkPad T14s / X280</h3>",
            "<p>T14s: Intel Core i7-1185G7, 32 GB RAM, 512 GB NVMe SSD, сенсорный экран и Windows Hello. X280 теперь используется как ноутбук, а не сервер.</p>"
        ]
    },
    "server": {
        "text": [
            "<h1>Сервер</h1>",
            "<h3>Не скажу :)</h3>",
            "<p>Сервер есть, но где и на чём он работает — не скажу :)</p>"
        ]
    },
    "phone": {
        "text": [
            "<h1>Телефон</h1>",
            "<h3>Pixel 10</h3>",
            "<p>Новый основной смартфон. Отличная камера и чистый Android.</p>"
        ]
    },
    "huawei": {
        "text": [
            "<h1>Huawei</h1>",
            "<h3>Huawei Mate 50 Pro (полумёртвый)</h3>",
            "<p>Произошёл баг прошивки. Жду патча, чтобы восстановился.</p>"
        ]
    },
    "oldphone": {
        "text": [
            "<h1>POCO M4 Pro</h1>",
            "<h3>Evolution X 11.4</h3>",
            "<p>Восстановлен после кирпича и прошит на Evolution X 11.4 (Android 16).</p>"
        ]
    },
    "nas": {
        "text": [
            "<h1>NAS-сервер</h1>",
            "<h3>QNAP TS-253E-8G</h3>",
            "<p>Сетевой накопитель для хранения файлов и бэкапов.</p>"
        ]
    },
    "tablet": {
        "text": [
            "<h1>Планшет</h1>",
            "<h3>Xiaomi Pad 5</h3>",
            "<p>Смотрю видео, рисую и иногда залипаю в интернете.</p>"
        ]
    },

    // ----- SOCIALS -----
    "markuiz_social": {
        "text": [
            "<h1>Маркуйз</h1>",
            "<h3>Моя страница</h3>",
            "<p>Мой профиль в социальной сети Маркуйз.</p>",
            "<p><a href='https://markuiz.markol.fun/markol' target='_blank'>Перейти в профиль</a></p>"
        ]
    }
};

// Обработчик кликов с поддержкой data-link (открытие сайта)
document.querySelectorAll('.elbox').forEach(function(el) {
    el.addEventListener('click', function(e) {
        // Если клик был по ссылке внутри, не обрабатываем (чтобы не мешать)
        if (e.target.closest('a')) return;

        // Если есть data-link, открываем в новой вкладке и выходим
        if (this.dataset.link) {
            window.open(this.dataset.link, '_blank');
            return;
        }

        // Иначе стандартная логика с панелью
        if (document.querySelector('.elbox.active') === this) {
            document.querySelector('.elbox.active').classList.remove('active');
            document.getElementById('infocontainer').classList.add('hide');
            return;
        }
        if (document.querySelector('.elbox.active')) {
            document.querySelector('.elbox.active').classList.remove('active');
        }
        this.classList.add('active');
        document.getElementById('infocontainer').innerHTML = infos[this.getAttribute('info')].text.join('');
        document.getElementById('infocontainer').insertAdjacentHTML('afterbegin', `<div class="closebutton" onclick="document.querySelector('.elbox.active').click()">Закрыть</div>`);
        if (document.getElementById('infocontainer').classList.contains('hide')) {
            document.getElementById('infocontainer').classList.remove('hide');
        }
    });
});


// --- PROJECTS: поиск, запасные иконки и лаймовый режим ---
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const projectSearch = document.getElementById('project-search');
const projectSearchEmpty = document.getElementById('project-search-empty');
if (projectSearch) {
    projectSearch.addEventListener('input', () => {
        const query = projectSearch.value.trim().toLocaleLowerCase('ru');
        let visibleCount = 0;
        projectCards.forEach(card => {
            const found = card.dataset.search.includes(query);
            card.hidden = !found;
            if (found) visibleCount++;
        });
        if (projectSearchEmpty) projectSearchEmpty.hidden = visibleCount > 0;
    });
}
document.querySelectorAll('.project-icon img').forEach(img => {
    const fallback = () => {
        img.style.display = 'none';
        const mark = img.nextElementSibling;
        if (mark) mark.style.display = 'grid';
    };
    img.addEventListener('error', fallback, {once:true});
    if (img.complete && img.naturalWidth === 0) fallback();
});
const vibeButton = document.getElementById('vibe-button');
function applyLime(active) {
    document.body.classList.toggle('lime-mode', active);
    if (vibeButton) {
        vibeButton.setAttribute('aria-pressed', String(active));
        vibeButton.textContent = active ? '✦ LIME MODE: ON' : '✦ LIME MODE';
    }
}
try { applyLime(localStorage.getItem('markol-lime-mode') === '1'); } catch (_) {}
if (vibeButton) vibeButton.addEventListener('click', () => {
    const active = !document.body.classList.contains('lime-mode');
    applyLime(active);
    try { localStorage.setItem('markol-lime-mode', active ? '1' : '0'); } catch (_) {}
});

// --- ALISKA: фото в доступном всплывающем окне ---
const aliskaTrigger = document.getElementById('aliska-trigger');
const aliskaModal = document.getElementById('aliska-modal');
const aliskaClose = document.getElementById('aliska-close');
function closeAliska() {
    if (!aliskaModal || aliskaModal.hidden) return;
    aliskaModal.hidden = true;
    aliskaModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('aliska-is-open');
    if (aliskaTrigger) aliskaTrigger.focus();
}
if (aliskaTrigger && aliskaModal && aliskaClose) {
    aliskaTrigger.addEventListener('click', () => {
        aliskaModal.hidden = false;
        aliskaModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('aliska-is-open');
        aliskaClose.focus();
    });
    aliskaClose.addEventListener('click', closeAliska);
    aliskaModal.addEventListener('click', event => { if (event.target === aliskaModal) closeAliska(); });
    document.addEventListener('keydown', event => {
        if (aliskaModal.hidden) return;
        if (event.key === 'Escape') closeAliska();
        if (event.key === 'Tab') {
            event.preventDefault();
            aliskaClose.focus();
        }
    });
    const photo = aliskaModal.querySelector('.aliska-photo-frame img');
    if (photo) photo.addEventListener('error', () => {
        photo.hidden = true;
        const alt = photo.nextElementSibling;
        if (alt) alt.hidden = false;
    });
}
