document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
    // 1. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ГОДОВ И ДАШБОРДА
    // ==========================================
    // ==========================================
// 1. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ГОДОВ И ДАШБОРДА
// ==========================================
const yearButtons = document.querySelectorAll(".year-btn");
const iframe = document.getElementById("pbi-report-iframe");

// Наша публичная ссылка
const baseUrl = "https://app.powerbi.com/view?r=eyJrIjoiNzkxZGRhMzYtZTM3NS00MzZhLWI2NGYtYzBlZWE1Y2VlMGQ4IiwidCI6IjQ4NDhiMWE5LWEyYTEtNDhmMC05ZDQwLTYwZjI3NTU3ZGI4NyJ9";
const magicParams = "&autoAuth=true&navContentPaneEnabled=false&filterPaneEnabled=false&language=pl-PL";

    const pageNames = {
        "all": "97fa0a930528965a0774",
        "2015": "376e97a8bfd00cfb7f5b",
        "2016": "9b5d520144f4d0276e33",
        "2017": "a3f775ad812393f760ea",
        "2018": "c0e7cadf097b197d0192",
        "2019": "57d415a09c1f3083467a", 
        "2020": "b493637a48125230d025",
        "2021": "6a5b87b0d9d3bca820de",
        "2022": "7fe5bd2c6d6bb735c9e0",
        "2023": "c0b3a95e8144adeecb66",
        "2024": "333594e9335767d65724"
    };

    yearButtons.forEach(button => {
    button.addEventListener("click", function() {
        yearButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        const selectedYear = this.getAttribute("data-year");
        
        if (iframe && pageNames[selectedYear]) {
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