const modoDonoBtn = document.getElementById('modo-dono-btn');
const modalDono = document.getElementById('modal-dono');
const closeModalBtn = modalDono.querySelector('.close-btn');
const entrarDonoBtn = document.getElementById('entrar-dono');
const senhaDonoInput = document.getElementById('senha-dono');
const painelDono = document.getElementById('painel-dono');

const gridFotos = document.getElementById('grid-fotos');
const albunsContainer = document.getElementById('albuns-container');

const senhaCorreta = 'alef1235';

modoDonoBtn.addEventListener('click', () => {
  modalDono.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
  modalDono.style.display = 'none';
});

entrarDonoBtn.addEventListener('click', () => {
  if(senhaDonoInput.value === senhaCorreta){
    painelDono.classList.remove('hidden');
    alert('Modo dono ativado!');
  } else {
    alert('Senha incorreta!');
  }
});

// Função para carregar fotos
const fotos = [
  'uploads/foto1.jpg',
  'uploads/foto2.jpg'
];

fotos.forEach(src => {
  const img = document.createElement('img');
  img.src = src;
  gridFotos.appendChild(img);
});

// Função para carregar álbuns
const albuns = [
  {nome:'Album 1', foto:'uploads/foto1.jpg'},
  {nome:'Album 2', foto:'uploads/foto2.jpg'}
];

albuns.forEach(a => {
  const div = document.createElement('div');
  div.innerHTML = `<img src=\"${a.foto}\" style=\"width:100%; border-radius:8px;\"><p>${a.nome}</p>`;
  albunsContainer.appendChild(div);
});

// Personalização cores
const corFundoInput = document.getElementById('cor-fundo');
const corTextoInput = document.getElementById('cor-texto');

corFundoInput?.addEventListener('input', e => {
  document.documentElement.style.setProperty('--bg', e.target.value);
});

corTextoInput?.addEventListener('input', e => {
  document.documentElement.style.setProperty('--text', e.target.value);
});
