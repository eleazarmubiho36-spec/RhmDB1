let datab;
function ouvrirdatab(callBack) {
    const request=indexedDB.open("rhmDB1",3)
    request.onupgradeneeded=function(e){
        datab=e.target.result
        if(!datab.objectStoreNames.contains("employes")){
            datab.createObjectStore("employes",{
                keyPath:"id",
                autoIncrement:true
            })
        }
        if(!datab.objectStoreNames.contains("presences")){
            let store= datab.createObjectStore("presences",{
                keyPath:"id",
                autoIncrement:true
            })
            store.createIndex("idemployes","idemployes",{
                unique:false
            })
        }
    }
    request.onsuccess=function(e){
        datab=e.target.result;
        callBack();
    }
}