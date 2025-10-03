function generer() {
  // On récupère la valeur du champ "longueur".
  // Attention : .value renvoie une string ; on la convertit en nombre pour éviter des problèmes.
  let longueur = Number(document.getElementById("longueur").value);

  // Chaîne qui va contenir tous les caractères possibles (pool) à utiliser pour générer le mot de passe.
  let caracteres = "";

  // === Premier if : lettres ===
  // document.getElementById("lettres").checked renvoie true si la case "lettres" est cochée, false sinon.
  // Si l'utilisateur a coché "lettres", on ajoute toutes les lettres minuscules ET majuscules
  // à la variable 'caracteres' (on concatène avec +=).
  // Sans cette concaténation, le pool n'aurait pas de lettres et le générateur ne pourrait pas en utiliser.
  if (document.getElementById("lettres").checked) {
    caracteres += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  }

  // === Deuxième if : chiffres ===
  // Même logique : si la case "chiffres" est cochée, on ajoute les chiffres 0 à 9 au pool.
  // Cela permet au générateur de choisir des chiffres quand il construit le mot de passe.
  if (document.getElementById("chiffres").checked) {
    caracteres += "0123456789";
  }

  // === Troisième if : symboles ===
  // Si la case "symboles" est cochée, on ajoute des caractères spéciaux au pool.
  // Les symboles augmentent la complexité du mot de passe, mais certains services n'acceptent pas tous les symboles,
  // donc on laisse le choix à l'utilisateur via cette case.
  if (document.getElementById("symboles").checked) {
    caracteres += "!@#$%^&*()_-+=<>?";
  }

  // === Construction du mot de passe ===
  // On initialise le mot de passe vide juste pour éviter les bugs.
  let motDePasse = "";

  // Boucle qui tourne 'longueur' fois pour choisir 'longueur' caractères aléatoires en mélangeant les cases cochés.
  // - Math.random() donne un nombre entre 0 (inclus) et 1 (exclus).
  // - En le multipliant par caracteres.length, on obtient une position possible dans la chaîne 'caracteres'.
  // - Math.floor(...) permet d'arrondir vers le bas pour obtenir un index entier (0..caracteres.length-1).
  // - caracteres.charAt(alea) récupère le caractère à l'index 'alea'.
  // - On ajoute (+=) ce caractère à la fin de 'motDePasse'.
  for (let i = 0; i < longueur; i++) {
    let alea = Math.floor(Math.random() * caracteres.length);
    motDePasse += caracteres.charAt(alea);
  }

  // On affiche le mot de passe généré dans l'élément ayant l'id "mdp".
  // innerText affiche du texte brut (sans interpréter du HTML).
  document.getElementById("mdp").innerText = motDePasse;
}

