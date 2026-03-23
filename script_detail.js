document.addEventListener("DOMContentLoaded", function() {
    //attend que le document HTML soit complètement chargé avant d'exécuter le code. Cela garantit que le code JavaScript ne s'exécutera pas avant que la structure HTML ne soit prête.
    const urlParams = new URLSearchParams(window.location.search);
    // crée un nouvel objet URLSearchParams pour obtenir les paramètres de l'URL de la page actuelle. L'objet window.location.search représente la partie de l'URL après le point d'interrogation.
    const imageUrl = urlParams.get("image");
    //donc on recupere les informations de l'image sur laquelle l'utilisateur a clicker
    
    const imageContainer = document.getElementById("imageContainer");
    // donc on recupere dans la page HTML la reference de la partie ou on va ajouter l'immage

    const descriptionElement = document.getElementById("description");
    // donc on recupere dans la page HTML la reference de la partie ou on va ajouter la description

    const imagesAssocieesContainer = document.getElementById("imagesAssociees");
    // donc on recupere dans la page HTML la reference de la partie ou on va ajouter les images aassociees a ce dernier que nous avons enregister dans le dictionnaire


    const visiterSiteButton = document.getElementById("visiterSiteButton");
    // Récupère la référence à l'élément HTML ayant l'ID "visiterSiteButton". Cet élément est le bouton "Visiter le site".
    
    const visiterSiteLink = document.getElementById("visiterSiteLink");
    // recupere la reference au bouton visiter le site mais avec cette variable on va definir le lien de redirection. l'autre etait pour gerer le positionnement du bouton
    

    
    if (imageUrl) {
        //vérifie si le paramètre "image" a une valeur (c'est-à-dire s'il y a une image spécifiée dans l'URL).
        imageContainer.src = imageUrl;

        visiterSiteLink.href = "visite.html?image=" + imageUrl;

        // Obtenez la description correspondante à l'image
        const details = descriptions[imageUrl].informations;

        if (details) {

            descriptionElement.innerHTML = details;
            // je remplace la description par description.

            // Positionnez le bouton en fonction de la hauteur de la description
            visiterSiteButton.textContent="Visiter le site"
            visiterSiteButton.style.position = "relative";
            visiterSiteButton.style.marginTop = "30px";
            visiterSiteButton.style.padding = "10px 30px";
            visiterSiteButton.style.marginBottom = "50px";
            visiterSiteButton.style.cursor = "pointer";
            
        }

    

        // Afficher les images associées
        if (descriptions[imageUrl].imagesAssociees && descriptions[imageUrl].imagesAssociees.length > 0){
            //donc on verifie s'ily'a des images associes a l'image dans le dictionaire qu'ona definit

            const proposTitle = document.getElementById("propos");
            proposTitle.textContent = "A propos";


            const photosTitle = document.getElementById("photo");
            photosTitle.textContent="Photos("+descriptions[imageUrl].imagesAssociees.length+")";

            descriptions[imageUrl].imagesAssociees.forEach(function(imageSrc) {
                //. Cette boucle parcourt chaque élément du tableau, en exécutant la fonction spécifiée pour chaque élément.
                const imageElement = document.createElement("img");
                // Cela crée un élément <img> qui sera utilisé pour afficher chaque image associée.
        
                imageElement.src = imageSrc;
                imageElement.width = 250; 
                imageElement.height = 200; 
                imageElement.style.borderRadius = "20px";
                imageElement.style.marginRight = "20px";
                imageElement.style.cursor = "pointer";
                imageElement.title = "Cliquez pour agrandir";

                // INTERACTIVITÉ : Cliquer pour afficher en grand et défiler vers le haut
                imageElement.addEventListener("click", function() {
                    // Animation de transition douce
                    imageContainer.style.opacity = "0";
                    setTimeout(() => {
                        imageContainer.src = imageSrc;
                        imageContainer.style.opacity = "1";
                        // Défilement fluide vers le cadre principal
                        imageContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 250);
                });
                
                imagesAssocieesContainer.appendChild(imageElement);
                //nous ajoutons l'élément <img> (représentant l'image associée) au conteneur spécifié avec l'ID imagesAssocieesContainer. Cela ajoute chaque image associée au conteneur, de sorte qu'elles seront affichées sur la page.

            });
        }
        
    }
})


