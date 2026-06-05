
function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var anof = window.document.getElementById('txtano')
    var res = window.document.querySelector('div#res')
    if (anof.value.length == 0 || Number(anof.value) > ano){
        window.alert('[ERRO] verifique os dados e tente novamente')
    } else {
        var fsex = window.document.getElementsByName('radsex')
        var idade = ano - Number(anof.value)
        var idadeg = ''
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if (fsex[0].checked){
            genero = 'Masculino'
            if (idade >=0 && idade < 10) {
                //criança
                img.setAttribute('src', 'img/foto-criança-m.png')
                idadeg = 'Criança'
            } else if (idade <= 21){
                //jovem
                img.setAttribute('src', 'img/foto-jovem-m.png')
                idadeg = 'Jovem'
            } else if (idade <= 50){
                //adulto
                img.setAttribute('src', 'img/foto-adulto-m.png')
                idadeg = 'Adulto'
            } else if (idade <= 195) {
                //idoso
                img.setAttribute('src', 'img/foto-idoso-m.png')
                idadeg = 'Idoso'
            } else {
                //falecido
                img.setAttribute('src', 'img/foto-lapide.png')
                idadeg = 'Falecido'
            }
        } else if (fsex[1].checked){
            genero = 'Feminino'
            if (idade >=0 && idade < 10) {
                //criança
                img.setAttribute('src', 'img/foto-criança-f.png')
                idadeg = 'Criança'
            } else if (idade <= 21){
                //jovem
                img.setAttribute('src', 'img/foto-jovem-f.png')
                idadeg = 'Jovem'
            } else if (idade <= 50){
                //adulto
                img.setAttribute('src', 'img/foto-adulto-f.png')
                idadeg = 'Adulta'
            } else if (idade <= 195) {
                //idoso
                img.setAttribute('src', 'img/foto-idoso-f.png')
                idadeg = 'Idosa'
            } else {
                //falecido
                img.setAttribute('src', 'img/foto-lapide.png')
                idadeg = 'Falecida'
            }
        }
        res.style.textAlign = 'center'
        res.style.color = 'black'
        res.innerHTML = `<p>Detectamos como <strong>${idadeg}</strong> com gênero <strong>${genero}</strong> <br> e com idade <strong>${idade} anos</strong></p>`
        res.appendChild(img)
    }
}