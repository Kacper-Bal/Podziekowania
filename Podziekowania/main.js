document.addEventListener("DOMContentLoaded", function() {
    
    const students = ["Oskar_Adamczewski", "Pawel_Augustyniak", "Kacper_Balcerek", "Franciszek_Berlinski", "Olek_Cholewa", "Kacper_Hajdyla", "Jakub_Kaczmarek", "Maksym_Knasiecki", "Kacper_Krzeminski", "Maksym_Lankiewicz", "Marceli_Lewandowski", "Krystian_Lawniczak","Mateusz_Manczak", "Maciej_Maslowski", "Piotr_Olejniczak", "Jan_Opalka", "Krzysztof_Stojczyk", "Jakub_Scibiorski", "Kamil_Taterka", "Bartlomiej_Witko"];

    const path = window.location.pathname;
    const currentStudent = students.find(student => path.includes(student));

    if (currentStudent) {
        styleHeader();
        linkiNawigacja(currentStudent);
    }

    function styleHeader() {
        const cssLink = document.createElement("link");
        cssLink.rel = "stylesheet";
        cssLink.href = "../../styleMain.css"; 
        document.head.prepend(cssLink);
    }

    function linkiNawigacja(currentName) {
        const currentIndex = students.indexOf(currentName);
        
        let prevIndex = (currentIndex - 1 + students.length) % students.length;
        let nextIndex = (currentIndex + 1) % students.length;

        const prevStudent = students[prevIndex];
        const nextStudent = students[nextIndex];

        const homeLink = "../../index.html"; 
        const prevLink = `../${prevStudent}/index.html`;
        const nextLink = `../${nextStudent}/index.html`;

        const navHTML = `
                <div class="main-header">
                    <a href="${prevLink}" class="nav-arrow nav-prev" title="Poprzedni">
                        &#10094;
                    </a>

                    <a href="${homeLink}" class="nav-home">
                        <span class="desktop-text">Strona Główna</span>
                    </a>

                    <a href="${nextLink}" class="nav-arrow nav-next" title="Następny">
                        &#10095;
                    </a>
                </div>
        `;

        document.body.insertAdjacentHTML('afterbegin', navHTML);
    }
});