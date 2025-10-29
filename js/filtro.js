// 1. crear botones a cascoporro de forma dinámica
// pero basándome en la forma estática

document.addEventListener('DOMContentLoaded', () =>{
    // Variables

    // capturar los elementos del dom
    const botones = document.querySelector('.botones')
    const viajeGrande = document.querySelector('#Viaje-principal')
    const restoDeViajes = document.querySelector('#resto-de-viajes')

    
    const listaDeImagenes = [
        {
            id: 1,
            src: 'assets/viajes/viajes-1.jpg',
            alt: 'Viaje 1',
            titulo: 'Viaje 1',
            texto: 'ven a nuestro primer viaje',
            title: 'Viaje 1',
            tags: ['palmera', 'playa', 'mar', 'cielo']
        },
        {
            id: 2,
            src: 'assets/viajes/viajes-2.jpg',
            alt: 'Viaje 2',
            titulo: 'Viaje 2',
            texto: 'ven a nuestro segundo viaje',
            title: 'Viaje 2',
            tags: ['mar', 'cielo', 'bungalov', 'muelle']
        },
        {
            id: 3,
            src: 'assets/viajes/viajes-3.jpg',
            alt: 'Viaje 3',
            titulo: 'Viaje 3',
            texto: 'ven a nuestro tercer viaje',
            title: 'Viaje 3',
            tags: ['señales', 'cielo']
        },
        {
            id: 4,
            src: 'assets/viajes/viajes-4.jpg',
            alt: 'Viaje 4',
            titulo: 'Viaje 4',
            texto: 'ven a nuestro cuarto viaje',
            title: 'Viaje 4',
            tags: ['monumento', 'barquitos', 'cielo']
        },
        {
            id: 5,
            src: 'assets/viajes/viajes-5.jpg',
            alt: 'Viaje 5',
            titulo: 'Viaje 5',
            texto: 'ven a nuestro quinto viaje',
            title: 'Viaje 5',
            tags: ['monumento', 'barquitos', 'cielo']
        },  {
            id: 6,
            src: 'assets/viajes/viajes-6.jpg',
            alt: 'Viaje 6',
            titulo: 'Viaje 6',
            texto: 'ven a nuestro sexto viaje',
            title: 'Viaje 6',
            tags: ['carretera', 'mar', 'cielo']
        },
        {
            id: 7,
            src: 'assets/viajes/viajes-7.jpg',
            alt: 'Viaje 7',
            titulo: 'Viaje 7',
            texto: 'ven a nuestro septimo viaje',
            title: 'Viaje 7',
            tags: ['monumento', 'castillo', 'cielo', 'casas']
        }
    ]

    // console.log(restoDeViajes)

    const arrayBotones = [
        'monumento',
        'castillo', 
        'cielo', 
        'casas', 
        'carretera', 
        'barquitos',
        'bungalov',
        'palmera'
    ]


    // const arrayEncontradas = []

    //======================================================
    //------------------Eventos--------------------------
    // //=======================================================
    
    document.addEventListener('click', (ev) => {
        
        if (ev.target.matches('.botones button')) {
            console.log(ev.target)
            const tag = ev.target.id
            console.log(tag)
            // cómo relaciono el tag del array con el botón en sí?
                    // arrayBotones = [
                    //  {
                    //     id:
                    //     tag:
                    //     texto:                            
                    //  }]
            
            // Llamar a la función que filtra un array
            // Llamar a la función que pintará a partir del array
            pintarPrincipal(tag)
        }
    })




    //======================================================
    //------------------Funciones--------------------------
    // //=======================================================

    const pintarBotones = (array) => {
        //  const arrayBotones = ['monumento','castillo', 'cielo', ... ]
        document.createDocumentFragment(botones)

        arrayBotones.forEach((element) => {
            const boton = document.createElement('button')
            boton.setAttribute('id', element)
            boton.textContent = element
            botones.append(boton)
        })
        
        // filtrarArray(listaDeImagenes)
    }

    // const filtrarArray = (array, propiedad, valor) => {
    //    return array.filter(objeto => objeto.propiedad.includes(valor))
    // //    return ['cosa 1', 'cosa 2', 'cosa 3']
    // //    console.log(fi)
    // }
    //     console.log(filtrarArray(listaDeImagenes, 'tags', 'mar'))

    const filtrarImágenes = (tag) => {
        /*quiero que me recorra los objetos del array y me saque la combinación de todos. */
        
        const arrayRepetidas = listaDeImagenes.map(x => x.tags).join('')
        const arrayFiltradas = arrayRepetidas.forEach((str) => {
            if (!arrayFiltradas(str)){
                arrayRepetidas.push(str)
            }
        })

        // listaDeImagenes.forEach(element => element.tags)
        console.log(arrayFiltradas)    

        return arrayFiltradas
    }
    filtrarImágenes()

    const pintarPrincipal = (tag) => {
        console.log(tag, 'desde pintarPrincipal')
        const arrayFiltradas=filtrarImágenes(tag)
        console.log(arrayFiltradas)
    }

    //Invocaciones

    pintarBotones(arrayBotones)












})