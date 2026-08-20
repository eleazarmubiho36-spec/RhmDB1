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
            let salaire=document.getElementById('salaire')
            let li=document.createElement('li');

            let divnom=document.createElement('div')
            divnom.style.width='35%'
            let pnom=document.createElement('p')
            pnom.style.paddingLeft='20px'
            pnom.textContent=`${el.nom} ${el.prenom}`
            divnom.appendChild(pnom)

            let divposte=document.createElement('div')
            divposte.style.width='40%'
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
            let divsalaire=document.createElement('div')
            divsalaire.style.width='15%'
            divsalaire.style.textAlign='start'
            let psalaire=document.createElement('p')
            psalaire.textContent=`${el.salaire} fbu`
            divsalaire.appendChild(psalaire)
            li.style.textTransform='uppercase'
            li.appendChild(divnom)
            li.appendChild(divposte)
            li.appendChild(divsexe)
            li.appendChild(divsalaire)
            salaire.appendChild(li)
        li.addEventListener('click',()=>{
            idEmployeSelectionne=el.id
            document.getElementById('modal').style.display="flex"
        })
            })}
})
