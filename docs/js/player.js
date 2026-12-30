const player = {
	activePlayer: null,

	/**
	 * Move a player to the mouse pointer location
	 */
	moveToMousePointer: ( plyr ) => { 
		player.moveToPoint( plyr, input.mouse.x - input.pitch.x, input.mouse.y - input.pitch.y )
	},

	/**
	 * Move a player to the goal they are attacking
	 */
	moveToGoal: ( plyr ) => { 
		player.moveToPoint( plyr, 600, 80 )
	},

	/**
	 * Move a player towards the ball.
	 */
	moveToBall: ( plyr ) => { 
		player.moveToPoint( plyr, ball.x, ball.y )
	},

	/**
	 * Move a player back to their origin point.
	 */
	moveToOrigin: ( plyr ) => { 
		player.moveToPoint( plyr, plyr.originX, plyr.originY )
	},

	/**
	 * Move a player towards a stated point.
	 */
	moveToPoint: ( plyr, x, y ) => { 	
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
			let plyr = geometry.nearestHomePlayer( ball.x, ball.y )
			if ( plyr ) {
				player.activePlayer = plyr.id
			}
		}
		
		if ( input.latches['a'] ) {
			if ( ball.playerId !== player.activePlayer && input.wasDouble( 'a' ) ) {
				player.moveToBall( teams.byId[player.activePlayer] )
			} else {
				player.moveToMousePointer( teams.byId[player.activePlayer] )
			}
		} else if ( input.latches['z'] ) {
			player.moveToGoal( teams.byId[player.activePlayer] )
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
				player.moveToOrigin( plyr )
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
				let elem = document.getElementById( 'activePlayer' )
				elem.style.left = `${plyr.x + plyr.offsetX + 6}px`
				elem.style.top = `${plyr.y + plyr.offsetY - 20}px`
				elem.style.zIndex = Math.floor( plyr.y )
				elem.innerHTML = plyr.squadNo
			}
		}
	},
};