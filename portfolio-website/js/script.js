
/* KONTAKTSKJEMA */

//Venter til HTML-dokumentet er ferdig lastet
document.addEventListener('DOMContentLoaded', function(){
    
    //Henter kontatkskjema fra HTML
    const form = document.getElementById('kontakt-meg');
    
    //Lytter etter innsending av skjemaet
    form.addEventListener('submit', function(event){
       
    //Forhindrer standardinnsending av skjemaet
    event.preventDefault();
    
    const navn = document.getElementById('navn').value trim();
    const ePost = document.getElementById('e-post').value trim();
    const melding = document.getElementById('melding').value trim();
    
    
    //Kontrollerer at alle feltene er fylt ut
    if (navn && ePost && melding) {
        
        //Viser en simulert bekreftelse og nullstiller skjemaet
        alert('Meldingen er sendt!\n\nNavn:' + navn + '\nE-post:' + ePost +
        '\nMelding:' + melding);
        form.reset();
    }

    // Gir beskjed om at skjemaet ikke er fylt ut 
    else {
        alert('Vær så snill og fyll ut alle feltene.');
    }
    });
});

/* HAMBURGER MENY */
//Venter til HTML-dokumentet er ferdig lastet

document.addEventListener('DOMContentLoaded', function(){

    //Henter elementene fra HTML
    const img = document.getElementById('brun-hamburger');
    const button = document.getElementById('lukke-meny');
    const hamburgerMeny = document.getElementById('hamburger-container');
    
    //Viser hamburger meny
    function åpneHamburger(){
        hamburgerMeny.classList.add('show')
    };

    //Fjerner hamburger meny
    function lukkHamburger (){
        hamburgerMeny.classList.remove('show')
    };

    //Åpner eller lukker menyen ved klikk
    img.addEventListener('click', åpneHamburger);
    button.addEventListener('click', lukkHamburger);

    //Henter alle navigasjonslenkene i hamburgermenyen
    const navigasjon = document.querySelectorAll('.navigasjon-hamburger a');

    //Lukker hamburgermenyen når en navigasjonslenke klikkes
    navigasjon.forEach(a => {
        a.addEventListener('click', lukkHamburger);
        });
    });