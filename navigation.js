let body=document.body
let navigation=document.getElementsByClassName('navigation')[0]
let btn=document.getElementById('btn')
    btn.addEventListener('click',()=>{
        btn.remove()
        navigation.remove()  
        window.location.href='first.html'     
})