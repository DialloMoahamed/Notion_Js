var Ladate = Date();
var dtems = Date.now();
console.log('la date litterale :' + Ladate + '\date sous forme de ms :' + dtems);
var songs = {
    Artist: "davido",
    Title: "baddest boy",
    year: "2022",
    id: function () {
        return this.Artist + " " + this.Title;

    }
};
alert(songs.id());
function Identite(p, n, a) {
    this.prenom = p;
    this.nom = n;
    this.age = a;
};    