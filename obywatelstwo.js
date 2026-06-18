document.addEventListener("DOMContentLoaded", function() {
    
   // ==========================================
// 1. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ГОДОВ И ДАШБОРДА
// ==========================================
const yearButtons = document.querySelectorAll(".year-btn");
const iframe = document.getElementById("pbi-report-iframe");

// НОВАЯ ПУБЛИЧНАЯ ССЫЛКА
const baseUrl = "https://app.powerbi.com/view?r=eyJrIjoiNzkxZGRhMzYtZTM3NS00MzZhLWI2NGYtYzBlZWE1Y2VlMGQ4IiwidCI6IjQ4NDhiMWE5LWEyYTEtNDhmMC05ZDQwLTYwZjI3NTU3ZGI4NyJ9";
// Параметры (скрываем нижнюю навигацию и боковые фильтры)
const magicParams = "&autoAuth=true&navContentPaneEnabled=false&filterPaneEnabled=false&language=pl-PL";


    const pageNames = {
        "all": "b9c864b2a59c15433e03",
        "2015": "5c1930f802d450499dd1",
        "2016": "ce3992ba1152bfb696ff",
        "2017": "3c9450ff58fe1af54030",
        "2018": "c0d605f8ad16315acfde",
        "2019": "ec20bb3b384d36ba0d3a", 
        "2020": "1839a5e5207939d4177e",
        "2021": "033187a42658b618f0a4",
        "2022": "a5096d691b6d896d54ac",
        "2023": "517e9a9fe5e92007fae4",
        "2024": "9809aadec0aebcf57e7f"
    };


yearButtons.forEach(button => {
    button.addEventListener("click", function() {
        // 1. Переключаем визуальный класс "active" на кнопках
        yearButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        // 2. Получаем год из атрибута data-year кнопки
        const selectedYear = this.getAttribute("data-year");
        
        // 3. Если iframe существует и у нас есть ID страницы для этого года
        if (iframe && pageNames[selectedYear]) {
            // Собираем полную ссылку: Базовая + &pageName=ХЭШ_ГОДА + скрытие панелей
            iframe.src = baseUrl + "&pageName=" + pageNames[selectedYear] + magicParams;
        }
    });
});

    // ==========================================
    // 2. ЛОГИКА МОДАЛЬНОГО ОКНА ИНСТРУКЦИИ
    // ==========================================
    const modal = document.getElementById('instruction-modal');
    const openModalBtn = document.querySelector('.btn-instruction');
    const closeModalBtn = document.getElementById('close-modal-btn');

    // Открыть окно
    if (openModalBtn && modal) {
        openModalBtn.addEventListener('click', function() {
            modal.classList.add('show');
        });
    }

    // Закрыть окно (кнопкой)
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', function() {
            modal.classList.remove('show');
        });
    }

    // Закрыть окно (кликом по пустому темному фону)
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    // ==========================================
    // 3. ЭКСПОРТ В PDF
    // ==========================================
    const exportPdfBtn = document.getElementById('export-pdf-btn');
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', function() {
            // Вызываем окно печати/сохранения PDF
            window.print();
        });
    }

    // ==========================================
    // 4. КОПИРОВАНИЕ ССЫЛКИ (ПОДЕЛИТЬСЯ)
    // ==========================================
    const copyLinkBtn = document.getElementById('copy-link-btn');
    
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function() {
            // Берем адрес текущей страницы
            const currentUrl = window.location.href;
            
            // Ищем саму иконку (тег span) внутри нажатой кнопки
            const iconSpan = this.querySelector('.material-symbols-outlined');
            
            // Копируем ссылку в буфер обмена браузера
            navigator.clipboard.writeText(currentUrl).then(() => {
                if (iconSpan) {
                    // Плавно меняем иконку с 'link' на гугловскую галочку 'check'
                    iconSpan.innerText = 'check';
                    
                    // Через 2 секунды возвращаем иконку 'link' обратно
                    setTimeout(() => {
                        iconSpan.innerText = 'link';
                    }, 2000);
                }
            }).catch(err => {
                console.error('Błąd kopiowania:', err);
                alert("Nie udało się skopiować linku.");
            });
        });
    }

    // ==========================================
    // 5. АВТОМАТИЧЕСКОЕ ЧТЕНИЕ ДАТЫ ИЗ ТХТ
    // ==========================================
    fetch('refresh.txt')
        .then(response => {
            if (!response.ok) throw new Error('Nie znaleziono pliku');
            return response.text();
        })
        .then(data => {
            const dateElement = document.getElementById('site-refresh-date');
            if (dateElement) {
                dateElement.innerText = data;
            }
        })
        .catch(err => {
            console.log('Ładowanie danych z pliku pominięto:', err.message);
            // Если файла еще нет, на экране просто ничего не будет мешать
        });

});