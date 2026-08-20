let btnfermer=document.getElementById('ferme')
let modal=document.getElementById('modal')
    btnfermer.addEventListener('click',()=>{
        window.location.href='employe.html'
    })
    let idselection=null
ouvrirdatab(function(){
    let transaction=datab.transaction("employes","readwrite")
    let store=transaction.objectStore("employes")
    let id=Number(localStorage.getItem("idEmploye"))
    console.log(id);
    
    let requete=store.getAll()
    requete.onsuccess=function(){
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
            li.dataset.id=el.id
            li.addEventListener('click',function(){
             console.log(el);
             console.log(el.id);
              idselection=Number(this.dataset.id)               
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
            })})
        let btnsupprimer=document.getElementById('supprimer')
            btnsupprimer.addEventListener('click',()=>{
                if(idselection===null){
                  alert('cliquer sur un employe pour le supprimer')
                  return;  
                }
                ouvrirdatab(function(){
                    let transaction=datab.transaction("employes","readwrite")
                    let store=transaction.objectStore('employes')
                    let request=store.delete(idselection)
                    request.onsuccess=function(){
                        location.reload()
                        alert('employé supprimer')                     
                    }
                    request.onrror=function(){
                        console.log("Erreur de Suppression");
                        
                    }
                })
                    modal.style.display="none"                
            })   }})
        let btnannuler=document.getElementById('annuler')
        btnannuler.addEventListener('click',()=>{            
            modal.style.display="none"
        })
