var player = {
	activePlayer: null,

	/**
	 * Move a player to the mouse pointer location
	 */
	moveToMousePointer: ( plyr ) => { 
		player.moveToPoint( plyr, input.mouse.x - input.pitch.x, input.mouse.y - input.pitch.y, true )
	},

	/**
	 * Move a player to the ball's current location
	 */
	moveToBall: ( plyr ) => { 
		player.moveToPoint( plyr, ball.x, ball.y )
	},

	/**
	 * Move a player to position which places the player between the ball and the goal
	 */
	trackBall: ( plyr ) => { 
		let dx = ( geometry.pitch.CENTRE_OF_GOAL - ball.x ) / 2
		player.moveToPoint( plyr, geometry.pitch.CENTRE_OF_GOAL-dx, ball.y/1.25 )
	},

	/**
	 * Move a player to position which tracks the ball's y position.
	 */
	trackBallY: ( plyr ) => { 
		player.moveToPoint( plyr, plyr.originX, ball.y/1.25 )
	},

	/**
	 * Determine a player's next action.
	 */
	nextAction: ( plyr ) => {
		// If we're playing the match then we should work out what the positions are.
		if ( match.state === match.states.PLAYING ) {
			tactic.execute( plyr )
		} else {
			player.moveToPoint( plyr, plyr.originX, plyr.originY )
		}
	},

	/**
	 * Stand the player still.
	 */
	stand: ( plyr ) => {
		plyr.originX = plyr.x
		plyr.originY = plyr.y
		plyr.deltaX = 0
		plyr.deltaY = 0

		plyr.timer = 500
	},

	/**
	 * Dribble with the ball for a short distance
	 */
	dribble: ( plyr ) => {
		let dx = geometry.pitch.CENTRE_OF_GOAL
		let dy = plyr.alignment === teams.alignment.HOME ? geometry.pitch.TOP_GOAL_LINE : geometry.pitch.BOTTOM_GOAL_LINE
		player.moveToPoint( plyr, dx,dy, true )
	},

	/**
	 * Pass the ball to the nearest player
	 */
	pass: ( plyr ) => {
		let nearest = geometry.nearestTeamMate( plyr )
		if ( !nearest ) {
			return
		}
		
		ball.wasKicked( plyr, nearest.player.x, nearest.player.y, -0.5, 0 )

		// Stop the player
		ball.playerId = null
		plyr.deltaX = 0
		plyr.deltaY = 0
		plyr.timer = 0
		plyr.ignoreTimer = 1000
	},

	/**
	 * Hoof the ball
	 */
	hoof: ( plyr ) => {
		let dy = plyr.alignment === teams.alignment.HOME ? geometry.pitch.TOP_GOAL_LINE : geometry.pitch.BOTTOM_GOAL_LINE
		ball.wasKicked( plyr, plyr.x, dy, -0.7, -1 )
		
		// Stop the player
		ball.playerId = null
		plyr.deltaX = 0
		plyr.deltaY = 0
		plyr.timer = 0
		plyr.ignoreTimer = 1000
	},

	/**
	 * 
	 */
	reOrigin: ( plyr, params ) => {
		let dx = geometry.pitch.RIGHT_OF_PITCH*params.x
		let dy = geometry.pitch.BOTTOM_OF_PITCH - geometry.pitch.BOTTOM_OF_PITCH*params.y

		// Invert this position for the away team.
		if ( plyr.alignment === teams.alignment.AWAY ) {
			dx = geometry.pitch.RIGHT_OF_PITCH - dx
			dy = geometry.pitch.BOTTOM_OF_PITCH - dy
		}

		player.moveToPoint( plyr, dx, dy, true )
	},

	/**
	 * Move a player towards a stated point.
	 */
	moveToPoint: ( plyr, x, y, setOrigin = false ) => { 	
		if ( !plyr ) { return }

		if ( setOrigin ) {
			plyr.originX = x
			plyr.originY = y
		}

		// calculate distance to new point
		let distX = x - plyr.x 
		let distY = y - plyr.y
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		if ( dist < 10 ) {
			return
		}

		// What speed are we moving at? Dribbling is slower than running which is slower than sprinting.
		// Divide the distance by whichever speed to get new timer value
		let time = 0
		if ( input.latches['s'] ) {
			time = dist / plyr.sprintSpeed
		} else if ( ball.playerId === plyr.id ) {
			time = dist / plyr.dribbleSpeed
		} else {
			time = dist / plyr.runningSpeed
		}

		// scale the timer by the x & y distances to get deltas for each x & y. This is how much the player
		// moves by per frame.
		plyr.deltaX = distX / time
		plyr.deltaY = distY / time
		plyr.face = geometry.getFace( plyr.deltaX, plyr.deltaY )

		// Set the player's timer to the value of time, or their base clock, which ever
		// is the smallest. When this runs out the player will re-evaluate.
		plyr.timer = Math.min( time, plyr.baseClock )
	},

	update: ( delta ) => {
		if ( input.latches['a'] ) {
			player.activePlayer = null
		}
		
		// If there's no active player then find one.
		if ( player.activePlayer === null ) {
			let nearest = geometry.nearestHomePlayer( ball.x, ball.y )
			if ( nearest ) {
				player.activePlayer = nearest.player.id
			}
		}
		
		if ( input.latches['a'] ) {
			if ( ball.playerId !== player.activePlayer && input.wasDouble( 'a' ) ) {
				player.moveToBall( teams.byId[player.activePlayer] )
			} else {
				player.moveToMousePointer( teams.byId[player.activePlayer] )
			}
		} 
		
		for ( let plyr of teams.all ) {
			// Don't process the goalkeepers
			if ( plyr.isGoalkeeper ) {
				continue
			}

			if ( plyr.ignoreTimer > 0 ) {
				plyr.ignoreTimer -= delta
			}

			// If the player has no timer then move them to an origin point
			if ( plyr.timer < 1 ) { //&& plyr.id !== player.activePlayer ) {
				player.nextAction( plyr )
			}

			if ( plyr.timer > 0 ) {
				// Update the model values to their new positions
				plyr.x = plyr.x + plyr.deltaX*delta
				plyr.y = plyr.y + plyr.deltaY*delta
				plyr.timer -= delta
				
				// Move the sprite's position.
				let div = document.getElementById( plyr.id )
				div.style.left = `${plyr.x + plyr.offsetX}px`
				div.style.top = `${plyr.y + plyr.offsetY}px`
				div.style.zIndex = Math.floor( plyr.y )
				
				// If there's still further movement to take place we should
				// update the animation frame.
				if ( plyr.deltaX > 0.05 ) {
					let mod = drawloop.animationCounter % 6
					if ( mod === 4 ) { mod = 2 }
					if ( mod === 5 ) { mod = 1 }
					let offset = 336 + (mod*36)
					div.style['background-position-x'] = '-' + offset + 'px';
				} else if( plyr.deltaX < -0.05 ) {
					let mod = drawloop.animationCounter % 6
					if ( mod === 4 ) { mod = 2 }
					if ( mod === 5 ) { mod = 1 }
					let offset = 192 + (mod*36)
					div.style['background-position-x'] = '-' + offset + 'px';
				} else {
					let mod = drawloop.animationCounter % 2
					if ( plyr.deltaY > 0 ) {
						if ( mod === 0 ) {
							div.style['background-position-x'] = '-40px';
						} else {
							div.style['background-position-x'] = '-78px';
						}
					} else {
						if ( mod === 0 ) {
							div.style['background-position-x'] = '-116px';
						} else {
							div.style['background-position-x'] = '-154px';
						}
					}
				}
			}

			if ( plyr.id === player.activePlayer ) {
				let elem = document.getElementById( '-activePlayer' )
				elem.style.left = `${plyr.x + plyr.offsetX + 6}px`
				elem.style.top = `${plyr.y + plyr.offsetY - 20}px`
				elem.style.zIndex = Math.floor( plyr.y )
				elem.innerHTML = plyr.squadNo
			}
		}
	},
};