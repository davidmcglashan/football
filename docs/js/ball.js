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
		// If the kick latch is down we shoot the ball.
		if ( input.latches['d'] ) {
			ball.shoot()
			input.latches['d'] = 0
		}

		// If the ball 'belongs' to a player it takes their movement values.
		if ( ball.playerId ) {
			ball.moveWithPlayer()
		} else {
			// Update the model values to their new positions
			ball.x = ball.x - ball.deltaX*delta
			ball.y = ball.y - ball.deltaY*delta
			ball.deltaX *= ball.rollResistance
			ball.deltaY *= ball.rollResistance

			// Bounds checks
			if ( ball.x < -4 ) {
				ball.x = -4
				ball.deltaX *= -1
			}
			if ( ball.x > 1192 ) {
				ball.x = 1192
				ball.deltaX *= -1
			}
			if ( ball.y < 0 ) {
				ball.y = 0
				ball.deltaY *= -1
			}
			if ( ball.y > 900 ) {
				ball.y = 900
				ball.deltaY *= -1
			}

			// Is the ball near a player?
			if ( ball.captureClock > 0 ) {
				ball.captureClock -= 1
			} else {
				for ( let pl of player.all ) {
					let dx = ball.x + ball.offsetX - pl.footX
					let dy = ball.y + ball.offsetY - pl.footY
					let d = dx*dx + dy*dy
					if ( d < 64 ) {
						ball.playerId = pl.id
						ball.captureClock = 5
					}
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
	},

	/**
	 * Shoots the ball
	 */
	shoot: () => {
		if ( ball.playerId === null ) {
			return
		}
		
		// calculate distance to new point
		let distX = ball.x - input.mouse.x + input.pitch.x + ball.offsetX
		let distY = ball.y - input.mouse.y + input.pitch.y + ball.offsetY
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )

		// scale x & y distances to get deltas
		ball.deltaX = 0.3 * ( distX / dist )
		ball.deltaY = 0.3 * ( distY / dist )
		ball.playerId = null

		// Stop the player
		let pl = player.all[0]
		pl.deltaX = 0
		pl.deltaY = 0
		pl.timer = 0
	},
};