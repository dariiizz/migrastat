document.addEventListener("DOMContentLoaded", function() {
    
   const yearButtons = document.querySelectorAll(".year-btn");
const iframe = document.getElementById("pbi-report-iframe");

const baseUrl = "https://app.powerbi.com/view?r=eyJrIjoiNzkxZGRhMzYtZTM3NS00MzZhLWI2NGYtYzBlZWE1Y2VlMGQ4IiwidCI6IjQ4NDhiMWE5LWEyYTEtNDhmMC05ZDQwLTYwZjI3NTU3ZGI4NyJ9";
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