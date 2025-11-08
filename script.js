// On attend que tout le HTML soit chargé avant d'exécuter le code
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. On récupère l'élément bouton par son ID
    const bouton = document.getElementById('afficherContact');
    const message = document.getElementById('messageJs');

    // 2. On ajoute un "écouteur d'événement" (event listener) sur le clic du bouton
    bouton.addEventListener('click', function() {
        
        // 3. Quand on clique, on modifie le contenu du paragraphe 'messageJs'
        message.textContent = "Mon email est : votre.email@iage.edu.ci";
        
        // On change aussi le texte du bouton une fois qu'il est cliqué
        bouton.textContent = "Email Affiché !";
        
        // On désactive le bouton pour éviter de cliquer plusieurs fois
        bouton.disabled = true; 
    });
});
