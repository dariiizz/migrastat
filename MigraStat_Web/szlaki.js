document.addEventListener("DOMContentLoaded", function() {
    
    const yearButtons = document.querySelectorAll(".year-btn");
const iframe = document.getElementById("pbi-report-iframe");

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

        const modal = document.getElementById('instruction-modal');
    const openModalBtn = document.querySelector('.btn-instruction');
    const closeModalBtn = document.getElementById('close-modal-btn');

    if (openModalBtn && modal) {
        openModalBtn.addEventListener('click', function() {
            modal.classList.add('show');
        });
    }

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', function() {
            modal.classList.remove('show');
        });
    }

    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

       const exportPdfBtn = document.getElementById('export-pdf-btn');
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', function() {
            window.print();
        });
    }

       const copyLinkBtn = document.getElementById('copy-link-btn');
    
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function() {
            const currentUrl = window.location.href;
            
            const iconSpan = this.querySelector('.material-symbols-outlined');
            
            navigator.clipboard.writeText(currentUrl).then(() => {
                if (iconSpan) {
                    iconSpan.innerText = 'check';
                    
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
        });

});