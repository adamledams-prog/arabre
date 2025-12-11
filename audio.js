// Fonction pour lire le texte arabe avec Google Translate (toujours)
function speakText(text, lang) {
    // Utiliser directement Google Translate pour un meilleur rendu de l'arabe
    console.log('🔊 Lecture audio:', text);
    
    const audio = new Audio();
    const encodedText = encodeURIComponent(text);
    audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ar&client=tw-ob&q=${encodedText}`;
    audio.playbackRate = 1.2; // Augmenter la vitesse de lecture (1.2x plus rapide)
    
    // Événements pour feedback
    audio.onloadstart = function() {
        console.log('⏳ Chargement de l\'audio...');
    };
    
    audio.oncanplay = function() {
        console.log('✅ Audio prêt');
    };
    
    audio.onended = function() {
        console.log('✅ Lecture terminée');
    };
    
    audio.onerror = function(error) {
        console.error('❌ Erreur lors de la lecture:', error);
        alert('Impossible de lire l\'audio. Vérifiez votre connexion Internet.');
    };
    
    // Lire l'audio
    audio.play().catch(error => {
        console.error('Erreur play():', error);
        alert('Cliquez à nouveau sur le bouton pour lire l\'audio.');
    });
}

// Ajouter un effet visuel au clic sur le bouton audio
document.addEventListener('DOMContentLoaded', function() {
    const audioButtons = document.querySelectorAll('.audio-btn');
    
    audioButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Animation du bouton
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Système de coches pour marquer les mots/phrases appris
    initCheckSystem();
});

function initCheckSystem() {
    // Récupérer la progression sauvegardée
    const learned = JSON.parse(localStorage.getItem('learnedItems') || '{}');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Ajouter un bouton de coche à chaque carte
    const wordCards = document.querySelectorAll('.word-card');
    wordCards.forEach((card, index) => {
        const itemId = `${currentPage}-${index}`;
        
        // Créer le bouton de coche
        const checkBtn = document.createElement('button');
        checkBtn.className = 'check-btn';
        checkBtn.onclick = function(e) {
            e.stopPropagation();
            toggleLearned(itemId, card, checkBtn);
        };
        
        // Insérer le bouton au début de la carte
        card.insertBefore(checkBtn, card.firstChild);
        
        // Restaurer l'état si déjà appris
        if (learned[itemId]) {
            card.classList.add('learned');
            checkBtn.classList.add('checked');
        }
    });
}

function toggleLearned(itemId, card, checkBtn) {
    const learned = JSON.parse(localStorage.getItem('learnedItems') || '{}');
    
    if (learned[itemId]) {
        // Retirer l'apprentissage
        delete learned[itemId];
        card.classList.remove('learned');
        checkBtn.classList.remove('checked');
    } else {
        // Marquer comme appris
        learned[itemId] = true;
        card.classList.add('learned');
        checkBtn.classList.add('checked');
    }
    
    // Sauvegarder dans le navigateur
    localStorage.setItem('learnedItems', JSON.stringify(learned));
    
    console.log('✅ Progression sauvegardée');
}