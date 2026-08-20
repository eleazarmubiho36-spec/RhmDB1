// let body=document.body
// let navigation=document.getElementsByClassName('navigation')[0]
// let btn=document.getElementById('btn')
//     btn.addEventListener('click',()=>{
//         btn.remove()
//         navigation.remove()  
//         window.location.href='employe.html'     
// })
// import  jsemploye  from "ajouter.js";
// jsemploye()
// const transaction=datab.transaction("employes","readonly");
// const store=transaction.objtectStore("employes")

//     store.getall().onsucces=function(e){
//         console.log(e.target.result);
//         let liste=document.getElementById('')
        
//     }

// let requete=indexedDB.open("rhmDB1",3)
    
// requete.onsuccess=function(event){
    
//     let datab=event.target.result;
    ouvrirdatab(function(){
        let transaction=datab.transaction("employes","readonly")
    let store=transaction.objectStore("employes")
    let getrequest=store.getAll()
    getrequest.onsuccess=function(){
        let employes=getrequest.result
        employes.forEach(el => {
            console.log(el.nom);
            console.log(datab.objectStoreNames);
            
            let liste=document.getElementById('list')
            let li=document.createElement('li');

            let divnom=document.createElement('div')
            divnom.style.width='40%'
            let pnom=document.createElement('p')
            pnom.style.paddingLeft='20px'
            pnom.textContent=`${el.nom} ${el.prenom}`
            divnom.appendChild(pnom)

            let divposte=document.createElement('div')
            divposte.style.width='30%'
            let pposte=document.createElement('p')
            pposte.style.paddingLeft='8rem'
            pposte.textContent=`${el.poste}`
            divposte.appendChild(pposte)

            let divsexe=document.createElement('div')
            divsexe.style.width='30%'
            divsexe.style.textAlign='center'
            let psexe=document.createElement('p')
            psexe.textContent=`${el.sexe}`
            divsexe.appendChild(psexe)
            
            li.appendChild(divnom)
            li.appendChild(divposte)
            li.appendChild(divsexe)
            liste.appendChild(li)
            li.style.textTransform="uppercase"
            li.addEventListener('click',()=>{
                
                
    document.getElementById("nomEmp").textContent=`Nom: ${el.nom}`;
    document.getElementById("prenomEmp").textContent=`Prenom: ${el.prenom}`;
    document.getElementById("matriculeEmp").textContent=`Matricule: ${el.matricule}`;
    document.getElementById("sexeEmp").textContent=`Sexe: ${el.sexe}`;
    document.getElementById("naissanceEmp").textContent=`Date de naissance: ${el.naissance}`;
    document.getElementById("adressEmp").textContent=`Adresse: ${el.adresse}`;
    document.getElementById("numEmp").textContent=`Numero de Telephone: ${el.num}`;
    document.getElementById("mailEmp").textContent=`E-mail: ${el.mail}`;
    document.getElementById("posteEmp").textContent=`Poste: ${el.poste}`;
    document.getElementById("dateEmp").textContent=`Date d'embauche: ${el.date}`;
    document.getElementById("salaireEmp").textContent=`Salaire: ${el.salaire}`;
    document.getElementById("modal").style.display="block"
})
    let fermer=document.getElementById("fermer")
    fermer.addEventListener("click",()=>{
    document.getElementById("modal").style.display="none"
})

        });
    }
})
    
    

