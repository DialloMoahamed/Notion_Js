 var taille = parseInt(prompt("entrez la taille du pyramide"));
var pyramide1 ="";
var pyramide2 ="";
var espace = "  ";
var spaces ="";
var pyramideglobal ="";
 for( var i = 1 ; i <= taille; i ++){
pyramide1 +="#";
for (var j = 1; j<=i; j++){
  spaces =" ".repeat(taille - j);
  pyramide2 ="#".repeat(j);
  pyramideglobal = spaces + pyramide2;
}
console.log(pyramideglobal + espace + pyramide1);

 }