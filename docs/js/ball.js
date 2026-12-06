const ball = {
	animationCounter: 0,
	x: 550,
	y: 500,
	deltaX: 0,
	deltaY: 0,
	offsetX: 8,
	offsetY: 8,
	rollResistance: 0.99,
	playerId: null,

	/**
	 * 
	 */
	init: () => {
		ball.elem = document.getElementById( 'ball' )
	},

	/**
	 * Drawing loop for the ball
	 */
	update: ( delta ) => {
		// If the ball 'belongs' to a player it takes their movement values.
		if ( ball.playerId ) {
			ball.moveWithPlayer()
		} else {
			// Update the model values to their new positions
			ball.x = ball.x - ball.deltaX*delta
			ball.y = ball.y - ball.deltaY*delta
			ball.deltaX *= ball.rollResistance
			ball.deltaY *= ball.rollResistance

			// Is the ball near a player?
			for ( let pl of player.all ) {
				if ( ball.x - pl.x < 8 && ball.y - pl.y - 30 < 8 ) {
					ball.playerId = pl.id
				}
			}
		}
				
		// Move the sprite's position.
		ball.elem.style.left = ball.x + 'px'
		ball.elem.style.top = ball.y + 'px'
	},

	moveWithPlayer: () => {
		let pl = player.get( ball.playerId )

		// Update the model values to their new positions
		ball.x = pl.x + 2 - (pl.deltaX*100)
		ball.y = pl.y- (pl.deltaY*100) + 30
	}
};