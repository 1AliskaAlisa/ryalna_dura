// Ждём загрузки всего контента на странице
document.addEventListener('DOMContentLoaded', () => {

    // Функция анимации для карточек туров при прокрутке
    const revealOnScroll = () => {
        const cards = document.querySelectorAll('.tour-card'); // Находим все карточки туров
        const triggerBottom = window.innerHeight * 0.9; // Устанавливаем точку срабатывания анимации (90% от высоты окна)

        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top; // Получаем расстояние до верхней части карточки
            if (cardTop < triggerBottom) { // Если карточка достигает этой точки, она становится видимой
                card.classList.add('revealed'); // Добавляем класс 'revealed' для показа
            }
        });
    };

    // При прокрутке страницы проверяем, нужно ли показывать карточки
    window.addEventListener('scroll', revealOnScroll);

    // Выполняем проверку сразу после загрузки страницы, чтобы карточки сразу показывались, если они видны
    revealOnScroll();

    // Плавная прокрутка для ссылок в навигации
    document.querySelectorAll('.nav-bar a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // Отменяем стандартное поведение ссылки
            const targetId = this.getAttribute('href'); // Получаем ссылку, на которую кликнули
            if (targetId === '#') return; // Если это не ссылка на якорь, выходим

            // Плавно прокручиваем страницу к нужному разделу
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Взаимодействие с элементами боковой панели
    const sidebarItems = document.querySelectorAll('.sidebar__block li'); // Находим все пункты списка в боковой панели
    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            const destination = item.innerText; // Получаем название места из списка
            alert(`Переходим к просмотру туров в: ${destination}`); // Появляется всплывающее окно с названием направления
        });
    });

    // Анимация поиска
    const searchBtn = document.querySelector('.header__search button'); // Находим кнопку поиска
    const searchInput = document.querySelector('.header__search input'); // Находим поле ввода для поиска

    searchBtn.addEventListener('click', () => {
        if (searchInput.value.trim() !== '') { // Если в поле ввода есть текст
            alert(`Ищем: ${searchInput.value}...`); // Показываем сообщение с запросом поиска
        } else {
            // Если поле пустое, то подчеркиваем его красным, чтобы привлечь внимание
            searchInput.focus(); // Фокусируемся на поле
            searchInput.style.borderColor = 'red'; // Меняем цвет границы на красный
            setTimeout(() => {
                searchInput.style.borderColor = '#7eb6e1'; // Через секунду восстанавливаем прежний цвет
            }, 1000);
        }
    });
});