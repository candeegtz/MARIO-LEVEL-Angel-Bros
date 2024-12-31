export const createAnimations = (game) => {
    // Creación de animaciones
    game.anims.create({
        key: 'mario-walk',
        frames: game.anims.generateFrameNumbers( // genera los frames entre el inicio y el final
            'mario', // nombre de la variable a animar
            { start: 1, end: 3 } // indica el numero de frames
        ),
        frameRate: 12, // velocidad de ejecución
        repeat: -1 // se repite indefinidamente
    })

    game.anims.create({
        key: 'mario-stand',
        frames: [{ key: 'mario', frame: 0 }],
    })

    game.anims.create({
        key: 'mario-jump',
        frames: [{ key: 'mario', frame: 5}]
    })

    game.anims.create({
        key: 'mario-dead',
        frames: [{ key: 'mario', frame: 4}]
    })

    game.anims.create({
        key: 'coin-spin',
        frames: game.anims.generateFrameNumbers(
            'coin',
            { start: 3, end: 0 },
        ),
        frameRate: 7,
        repeat: -1
    })

    game.anims.create({
        key: 'goomba-walk',
        frames: game.anims.generateFrameNumbers(
            'goomba',
            { start: 0, end: 1 }
        ),
        frameRate: 8,
        repeat: -1
    })

    game.anims.create({
        key: 'goomba-die',
        frames: [{ key: 'goomba', frame: 2 }]
    })
}