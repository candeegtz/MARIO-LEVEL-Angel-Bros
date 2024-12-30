// Configuración del juego
/* global Phaser */
const config = {
    type: Phaser.AUTO, // empleará la tecnología para renderizar los gráficos más adecuada: 1. webgl 2. canvas
    width: 256,
    height: 244,
    backgroundColor: '#049cd8',
    parent: 'game', // contenedor 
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

    this.load.spritesheet(
        'mario',
        'assets/entities/mario.png',
        { frameWidth: 18, frameHeight: 16 }
    )

}

function create (){ //2.
    // image(pixel central del eje x, pixel central del eje y, nombre de variable)
    this.add.image(100, 50, 'cloud1')
    // poner el origen de donde se pone la imagen, esquian superior izquierda
        .setOrigin(0,0)
        .setScale(0.15)

    // (donde empieza, donde termina, ancho, tamaño imagen)
    this.add.tileSprite(0, config.height - 32, config.width, 32, 
        'floorbricks')
        .setOrigin(0,0)

    this.mario = this.add.sprite(50,210,'mario')
        .setOrigin(0,1)    

    // Creaciónd de animaciones
    this.anims.create({
        key: 'mario-walk',
        frames: this.anims.generateFrameNumbers( // genera los frames entre el inicio y el final
            'mario', // nombre de la variable a animar
            { start: 1, end: 3 } // indica el numero de frames
        ),
        frameRate: 12, // velocidad de ejecución
        repeat: -1 // se repite indefinidamente
    })

    this.anims.create({
        key: 'mario-stand',
        frames: [{ key: 'mario', frame: 0 }],
    })

    // se crean las teclas 
    this.keys = this.input.keyboard.createCursorKeys()
}

function update (){ // 3. continuamente
    if(this.keys.left.isDown){
        this.mario.anims.play('mario-walk', true) // el true indica que si se está ejecutando no se quiere que se reinicie
        this.mario.x -= 2
        this.mario.flipX = true // le da la vuelta a mario
    } else if(this.keys.right.isDown){
        this.mario.anims.play('mario-walk', true)
        this.mario.x += 2
        this.mario.flipX = false
    } else {
        // paras la animación y estableces el frame mario-stand
        this.mario.anims.play('mario-stand', true)
    }
}