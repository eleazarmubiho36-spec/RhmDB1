
const came=document.getElementById("camembert");
new Chart(came,{
    type:"pie",
    data:{
        labels:["Payez","Non_Payez","Remuneration"],
        datasets:[{
            label:"Salaires",
            data:[30,5,10],
            backgroundColor:[
                "green","red","black"
            ]
        }]
    },
    options:{
        responsive:true
    }
});

let body=document.body;
let divtotal=document.getElementById('total')
ouvrirdatab(function(){
    let req=indexedDB.open('rhmDB1',3)
req.onsuccess=function(event){
    let datab=event.target.result
    console.log();
    
    let transaction=datab.transaction('employes','readonly')
    console.log(transaction);
    
let store=transaction.objectStore('employes')
let nbretotal=store.count();
console.log(nbretotal);

nbretotal.onsuccess=function() {
      
    let nbre=document.createElement('p');
    nbre.textContent=nbretotal.result
    nbre.style.color='white'
    nbre.style.fontSize='18px'
    divtotal.appendChild(nbre)
}
}
// let detail1=document.getElementsByClassName("detail1")
// class presences {
//     constructor(present,absent,conge) {
//         this.present=present
//         this.absent=absent
//         this.conge=conge
//     }
// } 
// let presences = new type(arguments);
})
ouvrirdatab(function(){
    let transaction=datab.transaction("presences","readonly")
    let store=transaction.objectStore("presences")
    let req=store.getAll()
    req.onsuccess=function(){
        let presences=req.result
        let aujourdhui= new Date().toISOString().split("T")[0]
        let presents=presences.filter(p=>p.date===aujourdhui && p.statut==="present")
        document.getElementById("presence").textContent=presents.length
        document.getElementById("presence").style.color='white'
        document.getElementById("presence").style.paddingLeft='12rem'
        document.getElementById("presence").style.fontSize='18px'
        let absents=presences.filter(p=>p.date===aujourdhui && p.statut==="absent")
        document.getElementById("absence").textContent=absents.length
        document.getElementById("absence").style.color='white'
        document.getElementById("absence").style.paddingLeft='12rem'
        document.getElementById("absence").style.fontSize='18px'
        let conges=presences.filter(p=>p.date===aujourdhui && p.statut==="conge")
        document.getElementById("cong").textContent=conges.length
        document.getElementById("cong").style.color='white'
        document.getElementById("cong").style.paddingLeft='12rem'
        document.getElementById("cong").style.fontSize='18px'
        const histo=document.getElementById("histogramme");
new Chart(histo,{
    type:"bar",
    data:{
        labels:["Employé_Present","Employé_Absent","Employé_En_Congé"],
        datasets:[{
            label:"Employés",
            data:[presents.length,absents.length,conges.length],
            backgroundColor:[
                "green","black","blue"
            ]
        }]
    },
    options:{
        responsive:true
    }
});
    }
})
