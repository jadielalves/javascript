
let agora = new Date()

let hora = agora.getHours()

    if(hora < 12){
        console.log(`Bom dia, são ${hora} da manhã.`)
    } else if (hora >= 12 && hora <= 18){
        console.log(`Boa tarde, são ${hora} horas.`)
    } else {
        console.log(`Boa noite, são ${hora} horas.`)
    }