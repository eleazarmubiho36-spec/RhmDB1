
let body=document.body
let btn=document.getElementById('btn')
    btn.addEventListener('click',()=>{
        window.location.href='employe.html'
    })

ouvrirdatab(function(){
    let transaction=datab.transaction("employes","readwrite");
    let store=transaction.objectStore("employes")
    let request=store.getAll()
    request.onsuccess=function(event){
    datab=event.target.result;
    console.log("base ouverte");
    console.log(datab.name);
    console.log(datab.version);
    let id=Number(localStorage.getItem("idEmploye"))

    // let transaction=datab.transaction("employes","readonly")
    // let store=transaction.objectStore("employes")
    request=store.get(id)
    request.onsuccess=function(){
        let employe=request.result
    document.getElementById("nom").value=employe.nom;
    document.getElementById("prenom").value=employe.prenom;
    document.getElementById("matricule").value=employe.matricule
    document.getElementById("sexe").value=employe.sexe
    document.getElementById("naissance").value=employe.naissance
    document.getElementById("adresse").value=employe.adresse
    document.getElementById("num").value=employe.num
    document.getElementById("mail").value=employe.mail
    document.getElementById("poste").value=employe.poste
    document.getElementById("date").value=employe.date
    document.getElementById("salaire").value=employe.salaire
    }
}
})
document.getElementById("enreg").addEventListener('click',function(e){
    e.preventDefault();
    let champ=[
        "nom",
        "prenom",
        "matricule",
        "sexe",
        "naissance",
        "adresse",
        "num",
        "mail",
        "poste",
        "date",
        "salaire"    
    ]
    for(let id of champ){
        if(document.getElementById(id).value.trim()===""){
            alert("veuillez remplir toutes les cases pour la suite");
            document.getElementById(id).focus();
            return;
        }
    }
    ouvrirdatab(function(){
        let transaction=datab.transaction("employes","readwrite")
    let store=transaction.objectStore("employes")
    let employe={
    nom:document.getElementById("nom").value,
    prenom:document.getElementById("prenom").value,
    matricule:document.getElementById("matricule").value,
    sexe:document.getElementById("sexe").value,
    naissance:document.getElementById("naissance").value,
    adresse:document.getElementById("adresse").value,
    num:document.getElementById("num").value,
    mail:document.getElementById("mail").value,
    poste:document.getElementById("poste").value,
    date:document.getElementById("date").value,
    salaire:document.getElementById("salaire").value
    }
    let id=localStorage.getItem("idEmploye")
        let req;
        console.log("ID localstorage:",id);
        console.log(employe);
        
        if(id){
            employe.id=Number(id)
            req=store.put(employe)
        }else{
            req=store.add(employe)
        }
    req.onsuccess=function(){
        alert(id?"Modification réussie":"Enregistrement réussi")
        localStorage.removeItem("idEmploye")
        document.getElementById("nom").value=""
        document.getElementById("prenom").value=""
        document.getElementById("matricule").value=""
        document.getElementById("sexe").value=""
        document.getElementById("naissance").value=""
        document.getElementById("adresse").value=""
        document.getElementById("num").value=""
        document.getElementById("mail").value=""
        document.getElementById("poste").value=""
        document.getElementById("date").value=""
        document.getElementById("salaire").value=""
        window.location.href="ajouter.html"
    }})
    })
    