export function checkControls({mario, keys}) {

    const isMarioTouchingFloor = mario.body.touching.down
    const isLeftKeyDown = keys.left.isDown
    const isRightKeyDown = keys.right.isDown
    const isSpaceKeyDown = keys.space.isDown

    if(isLeftKeyDown){
        isMarioTouchingFloor && mario.anims.play('mario-walk', true) // el true indica que si se está ejecutando no se quiere que se reinicie
        mario.x -= 2
        mario.flipX = true // le da la vuelta a mario
    } else if(isRightKeyDown){
        isMarioTouchingFloor && mario.anims.play('mario-walk', true)
        mario.x += 2
        mario.flipX = false
    } else if (isMarioTouchingFloor){
        // paras la animación y estableces el frame mario-stand
        mario.anims.play('mario-stand', true)
    }

    if(isSpaceKeyDown && isMarioTouchingFloor){
        mario.anims.play('mario-jump', true)
        mario.setVelocityY(-300) // velocidad en el eje y, no se modifica la posición hay velocidad

    }
}