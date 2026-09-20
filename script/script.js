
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

    // Função para calcular a idade com base na data de nascimento //
const dataNascimento = new Date(2001, 8, 3);
// Exemplo: 25 de setembro de 2001
// No JavaScript, janeiro é 0 e setembro é 8.

const hoje = new Date();

let idade = hoje.getFullYear() - dataNascimento.getFullYear();

const fezAniversarioNesteAno =
    hoje.getMonth() > dataNascimento.getMonth() ||
    (
        hoje.getMonth() === dataNascimento.getMonth() &&
        hoje.getDate() >= dataNascimento.getDate()
    );

if (!fezAniversarioNesteAno) {
    idade--;
}

const elementoIdade = document.getElementById("idade");

if (elementoIdade) {
    elementoIdade.textContent = idade;
}