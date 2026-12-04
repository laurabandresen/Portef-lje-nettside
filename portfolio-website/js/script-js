
/* KONTAKTSKJEMA */

document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('kontakt-meg');
    form.addEventListener('submit', function(event){
        event.preventDefault();
    
        const navn = document.getElementById('navn').value;
    const ePost = document.getElementById('e-post').value;
    const melding = document.getElementById('melding').value;
    
    if (navn && ePost && melding) {
        alert('Meldingen er sendt!\n\nNavn:' + navn + '\nE-post:' + ePost +
        '\nMelding:' + melding);
        form.reset();
    } 
    
    else {
        alert('Vær så snill og fyll ut alle feltene.');
    }
    });
});

/* HAMBURGER MENY */

document.addEventListener('DOMContentLoaded', function(){
    const img = document.getElementById('brun-hamburger');
    const button = document.getElementById('lukke-meny');
    const hamburgerMeny = document.getElementById('hamburger-container')
    
    function åpneHamburger(){
        hamburgerMeny.classList.add('show')
    }
    function lukkHamburger (){
        hamburgerMeny.classList.remove('show')
    };
    
    img.addEventListener('click', åpneHamburger);
    button.addEventListener('click', lukkHamburger);

    
    const navigasjon = document.querySelectorAll('.navigasjon-hamburger a');

    navigasjon.forEach(a => {
        a.addEventListener('click', lukkHamburger);
        });
    })