const touches = [...document.querySelectorAll('.button')];
const ecran = document.getElementById('display');

const listeKeycode = touches.map(touche => touche.dataset.key);

document.addEventListener('keydown', (e) => {
  const valeur = e.keyCode.toString();
  calculer(valeur);
});

touches.forEach(touche => {
  touche.addEventListener('click', () => {
    const valeur = touche.dataset.key;
    calculer(valeur);
  });
});

function calculer(valeur) {
  if (!listeKeycode.includes(valeur)) return;

  switch (valeur) {
    case '13': // Entrée / =
      if (ecran.value.trim() === '') return;
      try {
        ecran.value = eval(ecran.value);
      } catch (err) {
        ecran.value = 'Erreur';
        setTimeout(() => ecran.value = '', 1000);
      }
      break;

    case '8': // C (effacer)
      ecran.value = '';
      break;

    default:
      const touche = touches.find(t => t.dataset.key === valeur);
      ecran.value += touche.innerText;
  }
}
