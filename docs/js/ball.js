var ball = {
	animationCounter: 0,
	x: 605,
	y: 900,
	z: 100,
	deltaX: 0,
	deltaY: 0,
	deltaZ: 0,
	subjectToGravity: true,
	offsetX: -8,
	offsetY: -11,
	rollResistance: 0.99,
	playerId: null,
	boundState: 0,

	/**
	 * 
	 */
	init: () => {
		ball.elem = document.getElementById( '-ball' )
		ball.shadow = document.getElementById( '-ballshadow' )
		ball.viewport = document.getElementById( '-viewport' )
	},

	/**
	 * Drawing loop for the ball
	 */
	update: ( delta ) => {
		// If the kick latch is down we shoot the ball.
		if ( input.durations['d'] ) {
			ball.kick( true )
			input.durations['d'] = 0
		} else if ( input.durations['f'] ) {
		  	ball.kick( false )
		  	input.durations['f'] = 0
		} else if ( input.latches['m'] ) {
			ball.moveToPoint()
		} else if ( input.latches['h'] ) {
			ball.increaseHeight()
		} else if ( input.latches['g'] ) {
			ball.subjectToGravity = true
		}

		// If the ball 'belongs' to a player it takes their movement values.
		if ( ball.playerId ) {
			ball.moveWithPlayer()
		} else {
			ball.move()
			ball.checkForPlayerCapture()
		}
			
		ball.checkForGoalkeeperCapture()
		ball.moveWithGravity()

		// Bounds checks
		ball.goalLineBoundsCheck()

		// Move the sprite's position.
		ball.elem.style.left =  `${ball.x + ball.offsetX}px`
		ball.elem.style.top = `${ball.y - ball.z + ball.offsetY}px`
		ball.elem.style.zIndex = Math.floor( ball.y )
		ball.shadow.style.left =  `${ball.x + ball.z/2 + ball.offsetX + 2}px`
		ball.shadow.style.top = `${ball.y - ball.z/2 + ball.offsetY + 6}px`

		// Finally, adjust the viewport
		let offsetY = ball.viewport.getBoundingClientRect().height/2
		ball.viewport.scrollTop = ball.y - offsetY

		let elem = document.getElementById( '-data' )
		elem.innerHTML = ball.whichThird( teams.alignment.HOME ) + ' - ' + ball.whichWing( teams.alignment.HOME ) + ' - ' + ball.playerId
	},

	move: () => {
		// Update the ball's x&y values to their new positions
		ball.x = ball.x + ball.deltaX*delta
		ball.y = ball.y + ball.deltaY*delta
		ball.deltaX *= ball.rollResistance
		ball.deltaY *= ball.rollResistance

		let speedSq = (ball.deltaX * ball.deltaX) + (ball.deltaY * ball.deltaY)
		if ( speedSq < 0.05 ) {
			ball.destinationX = null
			ball.destinationY = null
		}
	},

	checkForPlayerCapture: () => {
		// Only do this when play is active.
		if ( match.state !== match.states.PLAYING ) { return }

		// Is the ball near a player?
		if ( ball.captureClock > 0 ) {
			ball.captureClock -= 1
		} else {
			// Ball must be low enough to collide with a player
			if ( ball.z < 37 ) {
				for ( let pl of teams.all ) {
					let dx = ball.x - pl.x
					let dy = ball.y - pl.y
					let d = dx*dx + dy*dy

					// The ball is close enough to interact with this player.
					if ( d < 200 ) {
						ball.captureClock = 5

						// If the ball is above knee height it can't be controlled, but will be knocked ahead of the player
						if ( ball.z > 10 ) {
							ball.deltaX = pl.deltaX * 1.5
							ball.deltaY = pl.deltaY * 1.5
							ball.subjectToGravity = true
						} 

						// The ball 'belongs' to this player now
						else {
							ball.playerId = pl.id
							match.possession = pl.alignment
							player.activePlayer = pl.id

							// Stop any vertical movement
							ball.deltaZ = 0
							ball.z = 0
						}
						return
					}
				}
			}
		}
	},

	checkForGoalkeeperCapture: () => {
		// Check collisions with the goalkeepers
		if ( ball.z < 37 ) {
			let gk = goalkeeper.away

			let dx = ball.x - gk.x
			let dy = ball.y - gk.y
			let d = dx*dx + dy*dy

			// The ball is close enough to interact with this player.
			if ( d < 500 && ball.deltaY < 0 ) {
				ball.deltaY *= -0.5
			}
		}
	},

	moveWithGravity: () => {
		// If the ball is in the air subject it to gravity.
		if ( ball.z > 0 && ball.subjectToGravity ) {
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
	},

	boundStates: {
		ON_PITCH: 0,
		INSIDE_GOAL: 1,
		OUTSIDE_GOAL_LEFT: 2,
		OUTSIDE_GOAL_RIGHT: 3,
		OVER_THE_BAR: 4,
	},

	/**
	 * Checks the ball position and behaviour around the elements at the top of the
	 * map: the goal nets, the posts, the backboards, etc.
	 */
	goalLineBoundsCheck: () => {
		// X checks are quick so always do those
		if ( ball.x < geometry.pitch.LEFT_OF_PITCH ) {
			ball.x = geometry.pitch.LEFT_OF_PITCH
			ball.deltaX *= -1
		}
		if ( ball.x > geometry.pitch.RIGHT_OF_PITCH ) {
			ball.x = geometry.pitch.RIGHT_OF_PITCH
			ball.deltaX *= -1
		}

		// Nothing doing if we're still in play!
		if ( ball.y > geometry.pitch.TOP_GOAL_LINE && ball.y < geometry.pitch.BOTTOM_GOAL_LINE ) { 
			ball.boundState = ball.boundStates.ON_PITCH
			return
		}

		let backOfNet = geometry.pitch.BACK_OF_THE_TOP_NET
		let edgeOfPitch = geometry.pitch.TOP_OF_PITCH
		let goalLine = geometry.pitch.TOP_GOAL_LINE
		if ( ball.y > geometry.pitch.BOTTOM_GOAL_LINE ) {
			backOfNet = geometry.pitch.BACK_OF_THE_BOTTOM_NET
			edgeOfPitch = geometry.pitch.BOTTOM_OF_PITCH
			goalLine = geometry.pitch.BOTTOM_GOAL_LINE
		}


		// The ball is no longer on the pitch but it it still thinks it is then we
		// need to update its state.
		if ( ball.boundState === ball.boundStates.ON_PITCH ) {
			// It's quick and easy to check if the ball is too far left ...
			if ( ball.x < geometry.pitch.OUTSIDE_LEFT_POST ) {
				ball.boundState = ball.boundStates.OUTSIDE_GOAL_LEFT
			}

			// ... or too far right ...
			else if ( ball.x > geometry.pitch.OUTSIDE_RIGHT_POST ) {
				ball.boundState = ball.boundStates.OUTSIDE_GOAL_RIGHT
			}

			// ... or over the top of the bar
			else if ( ball.z > geometry.pitch.OUTSIDE_CROSSBAR ) {
				ball.boundState = ball.boundStates.OVER_THE_BAR
			}

			// The ball is on track to hit the goal.
			else {
				// If it's inside all the inside dimensions then it's in the goal!
				if ( ball.x > geometry.pitch.INSIDE_LEFT_POST && ball.x < geometry.pitch.INSIDE_RIGHT_POST && ball.z < geometry.pitch.INSIDE_CROSSBAR ) {
					ball.boundState = ball.boundStates.INSIDE_GOAL
				} 
				
				// Failure to miss the goal or go in the goal cleanly means the ball has hit the goal posts or bar.
				else {
					ball.deltaY *= -0.8
					ball.y = goalLine

					// This has no bound state since the ball is still in play, so we return
					return
				}
			}
		}

		// Inside the goal means a soft collision with the netting.
		if ( ball.boundState === ball.boundStates.INSIDE_GOAL ) {
			// Back of the net
			if ( ball.y < geometry.pitch.BACK_OF_THE_TOP_NET || ball.y > geometry.pitch.BACK_OF_THE_BOTTOM_NET ) {
				ball.y = backOfNet
				ball.deltaY *= -0.05
				ball.deltaX *= 0.1
			}

			// Inside sides
			if ( ball.x < geometry.pitch.INSIDE_LEFT_POST || ball.x > geometry.pitch.INSIDE_RIGHT_POST ) {
				ball.deltaX = 0
			}

			return
		}

		// Collision off the back boards (or the top/bottom of the screen)
		if ( ball.y < geometry.pitch.TOP_OF_PITCH || ball.y > geometry.pitch.BOTTOM_OF_PITCH ) {
			ball.y = edgeOfPitch
			ball.deltaX *= 0.5
			ball.deltaY *= -0.1
		}

		if ( ball.x > geometry.pitch.OUTSIDE_LEFT_POST && ball.boundState === ball.boundStates.OUTSIDE_GOAL_LEFT ) {
			ball.x = geometry.pitch.OUTSIDE_LEFT_POST
			ball.deltaX = 0
			ball.deltaY *= 0.1
		}

		if ( ball.x < geometry.pitch.OUTSIDE_RIGHT_POST && ball.boundState === ball.boundStates.OUTSIDE_GOAL_RIGHT ) {
			ball.x = geometry.pitch.OUTSIDE_RIGHT_POST
			ball.deltaX = 0
			ball.deltaY *= 0.1
		}
	},

	/**
	 * The ball is in a player's possession and so moves with them.
	 */
	moveWithPlayer: () => {
		// Only do this when play is active.
		if ( match.state !== match.states.PLAYING ) { return }

		let pl = teams.byId[ball.playerId]

		// Update the model values to their new positions. 100 is the dribble distance
		// in front of the player.
		ball.x = pl.x + (pl.deltaX*100)
		ball.y = pl.y + (pl.deltaY*100)

		// If the player is sprinting then they don't hold posession but tap the ball
		// ahead of them.
		if ( input.latches['s'] ) {
			ball.tap()
		}
	},

	/**
	 * Move the ball to an arbitrary point.
	 */
	moveToPoint: () => {
		ball.subjectToGravity = true
		ball.playerId = null

		ball.x = input.mouse.x - input.pitch.x
		ball.y = input.mouse.y - input.pitch.y
		ball.deltaX = 0
		ball.deltaY = 0

		let elem = document.getElementById( '-data' )
		elem.innerHTML = Math.floor( ball.x ) + ' - ' + Math.floor( ball.y )
	},

	increaseHeight: () => {
		ball.z += 0.2
		ball.subjectToGravity = false
	},
	
	/**
	 * Passes the ball forward along the ground.
	pass: () => {
		let x = input.mouse.x - input.pitch.x - ball.offsetX
		let y = input.mouse.y - input.pitch.y - ball.offsetY
		ball.kick( -0.3, 0, x, y )
	},
	*/

	wasKicked: ( plyr, x, y, power, height ) => {
		// First we calculate distance to new point.
		let distX = ball.x - x
		let distY = ball.y - y

		// scale x & y distances to get deltas
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		let dx = distX / dist
		let dy = distY / dist

		// Calculate deltas for the ball
		ball.deltaX = power * dx
		ball.deltaY = power * dy
		ball.deltaZ = height
		ball.z = 0.01
		
		// Work out where on the top goal line this ball will go out and
		// mark this as the destination for the goalkeeper to consider.
		ball.destinationY = plyr.alignment === teams.alignment.HOME ? geometry.pitch.TOP_GOAL_LINE : geometry.pitch.BOTTOM_GOAL_LINE
		let ratio = distX / distY
		let newX = (ball.y - ball.destinationY ) * ratio
		ball.destinationX = ball.x - newX
		
		// move the marker to this location
		let elem = document.getElementById( '-marker' )
		elem.style.left = `${ball.destinationX + ball.offsetX}px`
		elem.style.top = `${ball.destinationY + ball.offsetY}px`
	},

	/**
	 * Shoots the ball
	 */
	kick: ( isShot = true ) => {
		if ( ball.playerId === null ) {
			return
		}
		
		let pl = teams.byId[player.activePlayer]

		// Taps are scaled up to 150ms duration. Full strength at 300ms
		let duration = Math.max( 150, Math.min( 300, input.durations['d'] ) )
		let height = 0 - Math.max( 0.4, duration / 300 )
		
		// Shots are aimed at the middle of the goal.
		let x = isShot ? geometry.pitch.CENTRE_OF_GOAL + ball.offsetX : input.mouse.x - input.pitch.x
		let y = isShot ? geometry.pitch.TOP_GOAL_LINE : input.mouse.y - input.pitch.y
		
		// Set the power to maximum.
		let power = isShot ? -0.8 : -0.5
		
		// Now scale it down depending on where the player is facing: towards the goal is
		// the strongest shot. First we calculate distance to new point.
		let distX = ball.x - x
		let distY = ball.y - y

		// scale x & y distances to get deltas
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		let dx = distX / dist
		let dy = distY / dist

		// Compare where the ball is facing (shooting direction) with where the player is facing
		let shootingDirection = geometry.getFace( -dx, -dy )
		let diff = geometry.getFaceDifference( shootingDirection, pl.face )

		// Scale the power and height down accordingly
		if ( diff > 4 ) {
			power *= 0.25
			height = 0
		} else if ( diff > 3 ) {
			power *= 0.5
			height *= 0.5
		} else if ( diff > 2 ) {
			power *= 0.75
			height *= 0.75
		} else if ( diff > 1 ) {
			power *= 0.9
			height *= 0.9
		}

		// Calculate deltas for the ball
		ball.deltaX = power * dx
		ball.deltaY = power * dy
		ball.deltaZ = isShot ? height : 0
		ball.z = 0.01
		
		// Work out where on the top goal line this ball will go out and
		// mark this as the destination for the goalkeeper to consider.
		let ratio = distX / distY
		let newX = (ball.y - geometry.pitch.TOP_GOAL_LINE) * ratio
		ball.destinationX = ball.x - newX
		ball.destinationY = geometry.pitch.TOP_GOAL_LINE
		
		// move the marker to this location
		let elem = document.getElementById( '-marker' )
		elem.style.left = `${ball.destinationX + ball.offsetX}px`
		elem.style.top = `${ball.destinationY + ball.offsetY}px`
		
		// Stop the player
		ball.playerId = null
		pl.deltaX = 0
		pl.deltaY = 0
		pl.actionTimer = 0
		pl.ignoreTimer = 1000
	},

	/**
	 * Taps the ball out in front of a moving player
	 */
	tap: () => {
		if ( ball.playerId === null ) {
			return
		}
		
		// scale x & y distances to get deltas
		let pl = teams.byId[player.activePlayer]

		//ball.x = pl.x - (pl.deltaX*100)
		//ball.y = pl.y - (pl.deltaY*100)
		ball.deltaX = 1.25 * pl.deltaX
		ball.deltaY = 1.25 * pl.deltaY
		ball.playerId = null
	},

	/**
	 * Returns the third of the pitch the ball is in: defensive, middle, attacking
	 * relative to the alignment passed in.
	 */
	whichThird: ( alignment ) => {
		if ( ball.y < geometry.pitch.TOP_THIRD ) {
			return alignment === teams.alignment.HOME ? geometry.thirds.ATTACKING : geometry.thirds.DEFENSIVE
		} else if ( ball.y > geometry.pitch.BOTTOM_THIRD ) {
			return alignment === teams.alignment.HOME ? geometry.thirds.DEFENSIVE : geometry.thirds.ATTACKING
		} else {
			return geometry.thirds.MIDDLE
		}
	},

	/**
	 * Returns the wing of the pitch the ball is in: left, centre, right
	 * relative to the alignment passed in.
	 */
	whichWing: ( alignment ) => {
		if ( ball.x < geometry.pitch.LEFT_WING ) {
			return alignment === teams.alignment.HOME ? geometry.wings.LEFT : geometry.wings.RIGHT
		} else if ( ball.x > geometry.pitch.RIGHT_WING ) {
			return alignment === teams.alignment.HOME ? geometry.wings.RIGHT : geometry.wings.LEFT
		} else if ( ball.x < geometry.pitch.CENTRE_OF_GOAL ) {
			return alignment === teams.alignment.HOME ? geometry.wings.CENTRE_LEFT : geometry.wings.CENTRE_RIGHT
		} else {
			return alignment === teams.alignment.HOME ? geometry.wings.CENTRE_RIGHT : geometry.wings.CENTRE_LEFT
		}
	} 
};