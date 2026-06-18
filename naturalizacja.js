document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
// 1. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ГОДОВ И ДАШБОРДА
// ==========================================
const yearButtons = document.querySelectorAll(".year-btn");
const iframe = document.getElementById("pbi-report-iframe");

// Наша общая публичная ссылка
const baseUrl = "https://app.powerbi.com/view?r=eyJrIjoiNzkxZGRhMzYtZTM3NS00MzZhLWI2NGYtYzBlZWE1Y2VlMGQ4IiwidCI6IjQ4NDhiMWE5LWEyYTEtNDhmMC05ZDQwLTYwZjI3NTU3ZGI4NyJ9";
const magicParams = "&autoAuth=true&navContentPaneEnabled=false&filterPaneEnabled=false&language=pl-PL";

    const pageNames = {
        "all": "5c87e2ebe7192aca33f1",
        "2015": "f4ce9c0b6416d7e3ecaf",
        "2016": "eddf4ed9c73037cacde4",
        "2017": "68b7b072d994c3536267",
        "2018": "29714557f14a9d0a37b8",
        "2019": "9eb579c1b9b93560f91c", 
        "2020": "d419ba443cf1ec0b88e3",
        "2021": "d3c02cb9255fb53c19f8",
        "2022": "a12f36d3029e5a665adc",
        "2023": "1237b278c3ee54db470d",
        "2024": "69ec0f9c07caa3b45b72"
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