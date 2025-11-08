let gausses = document.getElementById('gausses-game')

document.addEventListener('click',function(e){
    e.preventDefault()

    function generateNmbr(value){
        const Number = Math.floor((Math.random() * 10))
        gausses.value = Number;
    }
    generateNmbr()

})