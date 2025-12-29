const codeText = [
    { text: "// Panie Dawidzie, szczerze dziękuję za 1.5 roku nauki!\n\n", class: "comment" },
    
    { text: "function ", class: "keyword" },
    
    { text: "podziekowania", class: "function" },
    { text: "= {\n\n", class: "" },


    { text: "const ", class: "keyword" },
    { text: "plusy ", class: "variable" },
    { text: "= {\n", class: "" },
    
    { text: "    wsparcie: ", class: "variable" },
    { text: "'Pomoc z trudnymi problemami, zwlaszcza z JavaScripta'", class: "string" },
    { text: ",\n", class: "" },
    
    { text: "    material: ", class: "variable" },
    { text: "'Ambitniejsze zadania wykraczające poza wymagania egzaminu'", class: "string" },
    { text: ",\n", class: "" },

    { text: "    narzedzia: ", class: "variable" },
    { text: "'Pokazanie nowych i pomocnych narzędzi ułatwiających pracę'", class: "string" },
    { text: "\n};\n\n", class: "" },

    { text: "const ", class: "keyword" },
    { text: "rozwoj ", class: "variable" },
    { text: "= [\n", class: "" },
    { text: "    'Cenne wskazówki',\n", class: "string" },
    { text: "    'Dobre praktyki',\n", class: "string" },
    { text: "    'Motywacja',\n", class: "string" },
    { text: "    'Wskazanie drogi dalszego rozwoju'\n", class: "string" },

    { text: "];\n\n", class: "" },

    { text: "if ", class: "keyword" },
    { text: "(", class: "" },
    { text: "atmosfera ", class: "variable" },
    { text: "=== ", class: "" },
    { text: "'świetna'", class: "string" },
    { text: ") {\n", class: "" },
    
    { text: "    console", class: "variable" },
    { text: ".", class: "" },
    { text: "log", class: "function" },
    { text: "(", class: "" },
    { text: "'Wielkie dzięki za wszystko!'", class: "string" },
    { text: ");\n", class: "" },
    
    { text: "};\n\n", class: "" },
    { text: "// Kacper Balcerek", class: "comment" },

    { text: "\n\n", class: "", delay: 2000 }, 
    { text: "// PS: To jeszcze tak w ramach tradycji z zajęć:  ", class: "comment" }
];

const codeContainer = document.getElementById('code-content');
const cursor = document.querySelector('.cursor');
const runBtn = document.getElementById('run-btn');

let currentPartIndex = 0;
let currentCharIndex = 0;

function typeCode() {
    if (currentPartIndex < codeText.length) {
        const part = codeText[currentPartIndex];
        
        let span = codeContainer.children[codeContainer.children.length - 2]; 
        
        if (currentCharIndex === 0) {
            span = document.createElement('span');
            if (part.class) span.className = part.class;
            codeContainer.insertBefore(span, cursor);
        }

        span.textContent += part.text[currentCharIndex];
        codeContainer.scrollTop = codeContainer.scrollHeight;
        currentCharIndex++;

        if (currentCharIndex >= part.text.length) {
            currentPartIndex++;
            currentCharIndex = 0;
            
            let nextStepDelay = 40; 
            if (currentPartIndex < codeText.length && codeText[currentPartIndex].delay) {
                nextStepDelay = codeText[currentPartIndex].delay;
            }

            setTimeout(typeCode, nextStepDelay);
        } else {
            setTimeout(typeCode, Math.random() * 30 + 20);
        }
    } else {
        runBtn.style.opacity = 1;
    }
}

setTimeout(typeCode, 1000);

runBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('Ekko').then(() => {
        alert("Tradycyjnie skopiowałem nasze standardowe rozpoczęcie do schowka! \nWystarczy, że zrobi pan CTRL+V na stronie :)");
    }).catch(err => {
        console.log('Nie udało się skopiować', err);
        alert("Coś się wysypało, ale może Pan i tak zacząć od naszego standardowego rozpoczęcia: Ekko");
    }).finally(() => {
        window.open('https://loldle.net/classic', '_blank');
    });
});