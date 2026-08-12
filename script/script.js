
const checkbox = document.getElementById('chk');
const body = document.body;

function aplicarTema(tema) {
    if (tema === 'dark') {
        body.classList.add('dark');

        if (checkbox) {
            checkbox.checked = true;
        }
    } else {
        body.classList.remove('dark');

        if (checkbox) {
            checkbox.checked = false;
        }
    }
}

const temaSalvo = localStorage.getItem('tema-jeanlucca');

if (temaSalvo) {
    aplicarTema(temaSalvo);
} else {
    const prefereModoEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
    aplicarTema(prefereModoEscuro ? 'dark' : 'light');
}

if (checkbox) {
    checkbox.addEventListener('change', () => {
        const novoTema = checkbox.checked ? 'dark' : 'light';

        aplicarTema(novoTema);
        localStorage.setItem('tema-jeanlucca', novoTema);
    });
}
