function factoriel (n)  {
    if (typeof n !== "number" || n<0 || !Number.isInteger(n)) {
        console.log("erreur : veuillez entrer un entier positif.");
        return null;
    }
    if (n===0 ||n ===1) {
        return 1;
    }
    //appel récursif : n!=n* (n-1)!
    return n * factoriel(n -1);
}

console.log("factoriel 5 =" + (factoriel(5)));