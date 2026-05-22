document.addEventListener('deviceready', onReady, false);

if (!window.cordova) {
    document.addEventListener('DOMContentLoaded', onReady);
}

function onReady() {
    var form = document.getElementById('imc-form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        calculerIMC();
    });
}

function calculerIMC() {
    var poids = parseFloat(document.getElementById('poids').value);
    var tailleCm = parseFloat(document.getElementById('taille').value);

    if (!poids || !tailleCm || poids <= 0 || tailleCm <= 0) {
        alert('Veuillez entrer des valeurs valides.');
        return;
    }

    var tailleM = tailleCm / 100;
    var imc = poids / (tailleM * tailleM);
    var imcArrondi = imc.toFixed(1);

    var categorie, classe, message;
    if (imc < 18.5) {
        categorie = 'Maigreur';
        classe = 'maigreur';
        message = 'Votre poids est inférieur à la normale. Pensez à consulter un professionnel de santé.';
    } else if (imc < 25) {
        categorie = 'Poids normal';
        classe = 'normal';
        message = 'Félicitations ! Votre poids est dans la norme.';
    } else if (imc < 30) {
        categorie = 'Surpoids';
        classe = 'surpoids';
        message = 'Votre poids est légèrement au-dessus de la normale.';
    } else {
        categorie = 'Obésité';
        classe = 'obesite';
        message = 'Votre poids est trop élevé. Il est conseillé de consulter un médecin.';
    }

    document.getElementById('imc-nombre').textContent = imcArrondi;
    var catEl = document.getElementById('imc-categorie');
    catEl.textContent = categorie;
    catEl.className = 'categorie ' + classe;
    document.getElementById('imc-message').textContent = message;
    document.getElementById('resultat').classList.remove('hidden');
}
