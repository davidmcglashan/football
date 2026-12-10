const ball = {
	boundStates: {
		ON_PITCH: 0,
		INSIDE_GOAL: 1,
		OUTSIDE_GOAL_LEFT: 2,
		OUTSIDE_GOAL_RIGHT: 3
	},

	animationCounter: 0,
	x: 300,
	y: 300,
	z: 100,
	deltaX: 0,
	deltaY: 0,
	deltaZ: 0,
	offsetX: -8,
	offsetY: -11,
	rollResistance: 0.99,
	playerId: null,
	topBoundState: 0,

	/**
	 * 
	 */
	init: () => {
		ball.elem = document.getElementById( 'ball' )
		ball.shadow = document.getElementById( 'ballshadow' )
	},

	/**
	 * Drawing loop for the ball
	 */
	update: ( delta ) => {
		// If the kick latch is down we shoot the ball.
		if ( input.latches['s'] ) {
			ball.shoot()
			input.latches['s'] = 0
		} else if ( input.latches['d'] ) {
			ball.pass()
			input.latches['d'] = 0
		}

		// If the ball 'belongs' to a player it takes their movement values.
		if ( ball.playerId ) {
			ball.moveWithPlayer()
		} else {
			// Update the ball's x&y values to their new positions
			ball.x = ball.x - ball.deltaX*delta
			ball.y = ball.y - ball.deltaY*delta
			ball.deltaX *= ball.rollResistance
			ball.deltaY *= ball.rollResistance

			// If the ball is in the air subject it to gravity.
			if ( ball.z > 0 ) {
				ball.z = ball.z + ball.deltaZ*delta
				ball.deltaZ = ball.deltaZ - 0.03

				// If it's underground make it bounce.
				if ( ball.z < 0 ) {
					ball.deltaZ *= -0.65
					ball.z = 0.001
					if ( ball.deltaZ < 0.1 ) {
						ball.z = 0
						ball.deltaZ = 0
					}
				}
			}

			// Is the ball near a player?
			if ( ball.captureClock > 0 ) {
				ball.captureClock -= 1
			} else {
				for ( let pl of player.all ) {
					let dx = ball.x + 8 - pl.x
					let dy = ball.y + 8 - pl.y
					let d = dx*dx + dy*dy
					if ( d < 200 ) {
						// The ball 'belongs' to this player now
						ball.playerId = pl.id
						ball.captureClock = 5

						// Stop any vertical movement
						ball.deltaZ = 0
						ball.z = 0
					}
				}
			}
		}
			
		// Bounds checks
		ball.topGoalBoundsCheck()

		if ( ball.x < -4 ) {
			ball.x = -4
			ball.deltaX *= -1
		}
		if ( ball.x > 1192 ) {
			ball.x = 1192
			ball.deltaX *= -1
		}
		if ( ball.y > 900 ) {
			ball.y = 900
			ball.deltaY *= -1
		}

		// Move the sprite's position.
		ball.elem.style.left =  `${ball.x + ball.offsetX}px`
		ball.elem.style.top = `${ball.y - ball.z + ball.offsetY}px`
		ball.shadow.style.left =  `${ball.x + ball.z/2 + ball.offsetX + 2}px`
		ball.shadow.style.top = `${ball.y - ball.z/2 + ball.offsetY + 6}px`
	},

	/**
	 * Checks the ball position and behaviour around the elements at the top of the
	 * map: the goal nets, the posts, the backboards, etc.
	 */
	topGoalBoundsCheck: () => {
		// Nothing doing if we're still in play!
		if ( ball.y > 63 ) { 
			ball.topBoundState = ball.boundStates.ON_PITCH
			return
		}

		// If the ball still thinks it's on the pitch then we might need to update its state.
		if ( ball.topBoundState === ball.boundStates.ON_PITCH ) {
			// Hitting either post just bounces the ball back.
			if ( ( ball.x > 505 && ball.x < 521 ) || ( ball.x > 678 && ball.x < 694 ) ) {
				ball.deltaY *= -1
				ball.y = 63
				return
			}

			// If the ball inside the posts then it's inside the goal
			else if ( ball.x < 521 ) {
				ball.topBoundState = ball.boundStates.OUTSIDE_GOAL_LEFT
			} else if ( ball.x >= 521 && ball.x <= 678 ) {
				ball.topBoundState = ball.boundStates.INSIDE_GOAL
			} else {
				ball.topBoundState = ball.boundStates.OUTSIDE_GOAL_RIGHT
			}
		}

		// Inside the goal means a soft collision with the netting.
		if ( ball.topBoundState === ball.boundStates.INSIDE_GOAL ) {
			// Back of the net
			if ( ball.y < 40 ) {
				ball.y = 40
				ball.deltaY *= -0.05
				ball.deltaX *= 0.1
			}

			// Inside sides
			if ( ball.x < 521 || ball.x > 678 ) {
				ball.deltaX = 0
			}

			return
		}

		// Collision off the back boards (or the top of the screen)
		if ( ball.y < 0 ) {
			ball.y = 0
			ball.deltaX *= 0.5
			ball.deltaY *= -0.1
		}

		if ( ball.x > 515 && ball.topBoundState === ball.boundStates.OUTSIDE_GOAL_LEFT ) {
			ball.x = 515
			ball.deltaX = 0
			ball.deltaY *= 0.1
		}

		if ( ball.x < 684 && ball.topBoundState === ball.boundStates.OUTSIDE_GOAL_RIGHT ) {
			ball.x = 684
			ball.deltaX = 0
			ball.deltaY *= 0.1
		}
	},

	/**
	 * The ball is in a player's possession and so moves with them.
	 */
	moveWithPlayer: () => {
		let pl = player.get( ball.playerId )

		// Update the model values to their new positions. 100 is the dribble distance
		// in front of the player.
		ball.x = pl.x - (pl.deltaX*100)
		ball.y = pl.y - (pl.deltaY*100)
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
		ball.deltaX = 0.6 * ( distX / dist )
		ball.deltaY = 0.6 * ( distY / dist )
		ball.deltaZ = -0.7
		ball.z = 0.01
		ball.playerId = null

		// Stop the player
		let pl = player.all[0]
		pl.deltaX = 0
		pl.deltaY = 0
		pl.timer = 0
	},

	/**
	 * Passes the ball
	 */
	pass: () => {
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