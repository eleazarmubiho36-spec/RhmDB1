
    
    // 
    ouvrirdatab(function(){
         let transaction=datab.transaction("employes","readonly")
        let store=transaction.objectStore("employes")
        let requete= store.getAll()
        requete.onsuccess=function(){
    // let datab=event.target.result;
        let employes=requete.result
        employes.forEach(el => {
            console.log(el.nom);
            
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
            pposte.style.paddingLeft='6rem'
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
                localStorage.setItem("idEmploye",el.id)
                    
    
let id=Number(localStorage.getItem("idEmploye"))
                let transaction=datab.transaction("employes","readonly");
                let store=transaction.objectStore("employes")
                let req=store.get(id)
                req.onsuccess=function(){
                    window.location.href="ajouter.html"

}})})}
let ferme=document.getElementById('ferme')
ferme.addEventListener('click',()=>{
    window.location.href="employe.html"
})

//     let fermer=document.getElementById("fermer")
//     fermer.addEventListener("click",()=>{
//     document.getElementById("modal").style.display="none"
// })
    })
    
        


