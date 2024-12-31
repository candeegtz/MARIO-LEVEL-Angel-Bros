// Configuración del juego

import { createAnimations } from "./animations.js"
import { checkControls } from "./controls.js"

/* global Phaser */
const config = {
    type: Phaser.AUTO, // empleará la tecnología para renderizar los gráficos más adecuada: 1. webgl 2. canvas
    width: 256,
    height: 244,
    backgroundColor: '#049cd8',
    parent: 'game', // contenedor 
    physics: {
        default:'arcade', // motor de físicas
        arcade: {
            gravity: { y: 300 }, // gravedad
            debug: false // modo de depuración
        }
    },
    scene: {
        preload, // escena que se ejecuta para precargar los recursos
        create, // escena que se ejecutará cuando el juego comienza
        update // escena que se ejecutará en cada fotograma
    }
}

new Phaser.Game(config)

// this -> game -> el juego que estamos construyendo


function preload (){ //1.
    this.load.image(
        'cloud1', 
        'assets/scenery/overworld/cloud1.png')

    this.load.image(
        'floorbricks',
        'assets/scenery/overworld/floorbricks.png'
    )

    this.load.image(
        'pepiPeach',
        'assets/entities/pepiPeach.png'
    )

    this.load.spritesheet(
        'mario',
        'assets/entities/mario.png',
        { frameWidth: 18, frameHeight: 16 }
    )

    this.load.spritesheet(
        'coin',
        'assets/collectibles/coin.png',
        { frameWidth: 18, frameHeight: 16 }
    )

}

function create (){ //2.
    // image(pixel central del eje x, pixel central del eje y, nombre de variable)
    this.add.image(100, 50, 'cloud1')
    // poner el origen de donde se pone la imagen, esquian superior izquierda
        .setOrigin(0,0)
        .setScale(0.15)

    this.add.image(100, 200, 'pepiPeach')
        .setOrigin(0,0.7)
        .setScale(1)

    this.floor = this.physics.add.staticGroup() // grupo de objetos, suelos

    // SUELO (donde empieza, donde termina, ancho imagen, altura imagen)
    this.floor
        .create(0, config.height - 16, 'floorbricks')
        .setOrigin(0,0.5)
        .refreshBody() // sincronizar el cuerpo dinamico con el objeto estable

    this.floor
        .create(175, config.height - 16, 'floorbricks')
        .setOrigin(0,0.5)
        .refreshBody()

        //this.mario = this.add.sprite(50,210,'mario') sin físicas

    // MONEDAS
    this.coin = this.physics.add.sprite(100, 200, 'coin')
        .setOrigin(0,0)
        .setScale(1)
        .refreshBody()

    // MARIO
    this.mario = this.physics.add.sprite(50, 210, 'mario')
        .setOrigin(0,1) 
        .setCollideWorldBounds(true) // colisión con los bordes del mundo
        .setGravityY(500) // se puede indicar la gravedad de cada objeto   

    //              (inicial x, inicial y, final x, final y)
    this.physics.add.world.setBounds(0, 0, 2000, config.height) // delimitar el mundo
    this.physics.add.collider(this.mario, this.floor) // colisión entre mario y el suelo
    this.physics.add.collider(this.coin, this.floor) // colisión entre moneda y suelo

    this.cameras.main.setBounds(0, 0, 2000, config.height) // delimitar de las camaras igual al mundo
    this.cameras.main.startFollow(this.mario) // la cámara sigue a mario

    createAnimations(this) // se crean las animaciones

    // se crean las teclas 
    this.keys = this.input.keyboard.createCursorKeys()
}

function update (){ // 3. continuamente

    const {mario, scene} = this
    checkControls(this) // se llama a la función que controla las teclas

    this.coin.anims.play('coin-spin', true) // animación de la moneda

    if(mario.isDead) return // si se muere mario no se ejecuta el resto del código

    if(mario.y >= config.height){ // si la altura de mario es mayor o igual a la altura del juego
        mario.isDead = true
        mario.anims.play('mario-dead', true)
        mario.setCollideWorldBounds(false) // para que se pueda salir del mundo

        setTimeout(() => {
            mario.setVelocityY(-350) // brinco de cuando muere
        },100)

        setTimeout(() => {
            scene.restart() // para que no siga cayendo
        }, 2000)
    }
    
}