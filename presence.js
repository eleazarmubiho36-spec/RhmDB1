let btnferme=document.getElementById('ferme')
let idEmployeSelectionne=null;
btnferme.addEventListener('click',()=>{
    window.location.href='navigation.html'
})
ouvrirdatab(function(){
    let transaction=datab.transaction("employes","readonly")
    let store=transaction.objectStore("employes")
    let getrequest=store.getAll()
    getrequest.onsuccess=function(){
        let employes=getrequest.result
        employes.forEach(el => {
            let liste=document.getElementById('list')
            let li=document.createElement('li');
            let divnom=document.createElement('div')
            divnom.style.width='40%'
            let pnom=document.createElement('p')
            pnom.style.paddingLeft='20px'
            pnom.textContent=`${el.nom} ${el.prenom}`
            divnom.appendChild(pnom)
            let divposte=document.createElement('div')
            divposte.style.width='35%'
            let pposte=document.createElement('p')
            pposte.style.paddingLeft='8rem'
            pposte.textContent=`${el.poste}`
            divposte.appendChild(pposte)
            let divsexe=document.createElement('div')
            divsexe.style.width='20%'
            divsexe.style.textAlign='center'
            let psexe=document.createElement('p')
            psexe.textContent=`${el.sexe}`
            divsexe.appendChild(psexe)
            li.style.textTransform="uppercase"
            li.appendChild(divnom)
            li.appendChild(divposte)
            li.appendChild(divsexe)
            liste.appendChild(li)
        li.addEventListener('click',()=>{
            // let transaction=datab.transaction("presences","readonly")
            // let store=transaction.objectStore("presences")
            // let index=store.index("idemployes")
            // let aujourdhui= new Date().toISOString().split("T")[0]
            // let recherche=index.getAll(el.id)
            // recherche.onsuccess=function(){
            //     let liste=recherche.result
            //     let dejaenregistre=liste.find(p=>p.date===aujourdhui)
            //     if(dejaenregistre){
            //         alert("Statut déjà Enregistrer")
            //         return
            //     }
            // }
            idEmployeSelectionne=el.id
            document.getElementById('modal').style.display="flex"
        })})}})
const mois=document.getElementById("mois");
const dates=document.getElementById("dates");
let date=new Date();
function calendrier(){
    dates.innerHTML="";
    const noms=[
    "Janvier","Février","Mars","Avril","Mai","Juin",
    "Juillet","Août","Septembre","Octobre","Novembre","Décembre"
    ];
    mois.textContent=noms[date.getMonth()]+" "+date.getFullYear();
    let premier=new Date(date.getFullYear(),date.getMonth(),1);
    let dernier=new Date(date.getFullYear(),date.getMonth()+1,0);
    let debut=premier.getDay();
    debut=(debut===0)?6:debut-1;
    for(let i=0;i<debut;i++){
        dates.innerHTML+="<div></div>";
    }
    for(let j=1;j<=dernier.getDate();j++){
        let div=document.createElement("div");
        div.textContent=j;
        let auj=new Date();
        if(
            j===auj.getDate() &&
            date.getMonth()===auj.getMonth() &&
            date.getFullYear()===auj.getFullYear()
        ){
            div.classList.add("aujourdhui");
        }
        dates.appendChild(div);
    }
}
calendrier();
precedent.onclick=()=>{
    date.setMonth(date.getMonth()-1);
    calendrier();
}
suivant.onclick=()=>{
    date.setMonth(date.getMonth()+1);
    calendrier();
}
ouvrirdatab(function(){ 
    function enregistrepresence(idEmploye,statut) {
        console.log('fonctiiii');
        console.log(idEmploye);
        console.log(statut);
        
        
        
        let date=new Date().toISOString().split("T")[0]

        let transaction=datab.transaction("presences","readonly")
            let store=transaction.objectStore("presences")
            let index=store.index("idemployes")
            // let aujourdhui= new Date().toISOString().split("T")[0]
            let recherche=index.getAll(idEmploye)
            recherche.onsuccess=function(){
                let liste=recherche.result
                let dejaenregistre=liste.find(p=>p.date===date)
                if(dejaenregistre){
                    alert("Statut déjà Enregistrer")
                    return
                }
            
            // function enregistrepresence(idEmploye,statut) {
        let transaction2=datab.transaction("presences","readwrite")
        let store2=transaction2.objectStore("presences")
        // let index=store.index("idemployes")
        
        // let recherche=index.getAll(idEmploye)

        // recherche.onsuccess=function(){
        //     let liste =recherche.result
        //     let trouve=liste.find(p=>p.date===date)
        //     if(trouve){
        //         trouve.statut=statut
        //         store.put(trouve)
        //     }else{
                let ajout=store2.add({
                employeId:idEmploye,
                date:date,
                statut:statut})
              
        ajout.onsuccess=function(){
            alert('Statut enregistré')
        } }}
    
document.getElementById("enregistrerpresence").addEventListener("click",()=>{
    let choix=document.querySelector("input[name='presence']:checked")
    if(!choix){
        alert("choisissez un statut")
        return;
    }
    if(idEmployeSelectionne===null){
        alert("Selectionnez un Employe")
    }
    enregistrepresence(idEmployeSelectionne,choix.value)
    document.getElementById('modal').style.display='none'
    location.reload()
})
ouvrirdatab(function(){
let transaction=datab.transaction("presences","readonly")
    let store=transaction.objectStore("presences")
    let request=store.getAll()
    request.onsuccess=function(){
let aujourdhui=new Date().toISOString().split('T')[0]
let presents=0
let absents=0
let conges=0
    request.result.forEach(p=>{  
    if(p.date===aujourdhui){
        if(p.statut==='present')presents++
        if(p.statut==='absent')absents++
        if(p.statut==='conge')conges++   
    }
document.getElementById('presents').textContent=presents
document.getElementById('presents').style.color='white'
document.getElementById('absents').textContent=absents
document.getElementById('absents').style.color='white'
document.getElementById('conges').textContent=conges
document.getElementById('conges').style.color='white'
})}})})
let btnannul=document.getElementById('annuler').addEventListener('click',()=>{
    modal.remove()
    window.location.href='presence.html'   
})