const helix = document.getElementById('helix');
    const segments = 70;
    const height = window.innerHeight * 1.2;
    const step = height / segments;

    const texts = [
        'gowno.php','','Dziękuje za 2 lata','nauki z nami','','HTML,CSS,JS,PHP',''
    ];

    for (let i = 0; i < segments; i++) {
        const seg = document.createElement('div');
        seg.className = 'segment';

        const y = i * step;
        const angle = i * 18;

        seg.style.transform = `translate(-50%, ${y}px) rotateY(${angle}deg)`;

        const left = document.createElement('div');
        left.className = 'ball left';

        const right = document.createElement('div');
        right.className = 'ball right';

        const text = document.createElement('div');
        text.className = 'text';
        text.textContent = texts[i % texts.length];

        seg.appendChild(left);
        seg.appendChild(right);
        seg.appendChild(text);
        helix.appendChild(seg);
    }