// Fonction pour afficher/masquer les commentaires
function toggleComments() {
    const comments = document.getElementById('comments');
    if (comments.style.display === 'none') {
        comments.style.display = 'block';
    } else {
        comments.style.display = 'none';
    }
}

// Vous pouvez ajouter plus de fonctionnalités ici, comme la gestion de formulaires pour les commentaires réels.