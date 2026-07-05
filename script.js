// script.js
(function () {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const imageDisplay = document.getElementById('imageDisplay');
    const question = document.getElementById('valentineQuestion');
    const responseButtons = document.getElementById('responseButtons');
    const body = document.body;

    const IMAGES = [
        './img/4.jpg',
        './img/3.jpg',
        './img/11.jpg',
        './img/10.jpg',
        './img/2.jpg',
        './img/6.jpg',
        './img/7.jpg',
        './img/5.jpg',
    ];

    const NO_MESSAGES = [
        'No, gracias',
        '¿Segura?',
        'Piénsalo bien, que los buenos somos pocos',
        'No me dejes',
        'Última llamada para la felicidad',
    ];

    const NO_STATES = [
        'state-no-1',
        'state-no-2',
        'state-no-3',
        'state-no-4',
        'state-no-5',
        'state-no-final'
    ];

    const QUESTION_MESSAGES = [
        '¿Quieres ver los Guagulos conmigo?',
        '¿De verdad no? Mira que me pongo triste',
        'Piénsalo con calma, que no hay prisa... bueno sí, un poco',
        'No lo digas tan rápido, que me da algo',
        'Es tu última oportunidad, no me falles',
        'Ya no hay más preguntas, solo el SÍ te queda'
    ];

    let noClicks = 0;
    const MAX_NO_CLICKS = NO_STATES.length - 1;

    function resetBodyStates() {
        body.classList.remove(
            'state-yes',
            'state-no-1', 'state-no-2', 'state-no-3',
            'state-no-4', 'state-no-5', 'state-no-final'
        );
    }

    function launchConfetti() {
        if (typeof confetti === 'undefined') return;

        const heart = confetti.shapeFromPath({
            path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
        });

        const defaults = {
            spread: 360,
            ticks: 100,
            gravity: 0,
            decay: 0.94,
            startVelocity: 22,
            shapes: [heart],
            colors: ['#0f766e', '#14b8a6', '#fb7185', '#f97316', '#facc15'],
        };

        confetti({ ...defaults, particleCount: 55, scalar: 2 });
        confetti({ ...defaults, particleCount: 28, scalar: 3 });
        confetti({ ...defaults, particleCount: 12, scalar: 4 });
    }

    yesButton.addEventListener('click', function () {
        imageDisplay.src = IMAGES[IMAGES.length - 1];
        imageDisplay.alt = 'Aceptación';

        question.textContent = '¡Bien! Has tomado la decisión correcta. Te esperan muchos abrazos.';
        question.className =
            'text-center font-serif text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-8 text-amber-800';

        responseButtons.classList.add('hidden');

        resetBodyStates();
        body.classList.add('state-yes');

        launchConfetti();
    });

    noButton.addEventListener('click', function () {
        if (noClicks > MAX_NO_CLICKS) return;

        const imgIndex = Math.min(noClicks + 1, IMAGES.length - 2);
        imageDisplay.src = IMAGES[imgIndex];
        imageDisplay.alt = 'Reflexión';

        if (noClicks < NO_MESSAGES.length) {
            noButton.textContent = NO_MESSAGES[noClicks];
        }

        if (noClicks < QUESTION_MESSAGES.length) {
            question.textContent = QUESTION_MESSAGES[noClicks];
            if (noClicks >= 3) {
                question.className =
                    'text-center font-serif text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-8 text-slate-100';
            } else {
                question.className =
                    'text-center font-serif text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-8 text-slate-800';
            }
        }

        resetBodyStates();
        const stateClass = NO_STATES[Math.min(noClicks, NO_STATES.length - 1)];
        body.classList.add(stateClass);

        if (noClicks === MAX_NO_CLICKS) {
            noButton.classList.add('hidden-no');
            question.textContent = 'Pues vaya, ya no hay escapatoria... solo el SÍ te libra';
            question.className =
                'text-center font-serif text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-8 text-amber-200';
        }

        noClicks++;
    });

    resetBodyStates();
})();