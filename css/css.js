const slider = document.getElementById('slider');

slider.addEventListener('input', function() {
    // Récupérer la valeur actuelle du slider
    let taille = slider.value;
    // Ici tu pourras modifier un style CSS
    document.documentElement.style.setProperty('--taille', taille + 'px')
});
