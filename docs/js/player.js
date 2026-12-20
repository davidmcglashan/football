const player = {
	activePlayer: null,

	/**
	 * Move the current player to the mouse pointer location
	 */
	moveToMousePointer: () => { 
		player.moveToPoint( input.mouse.x - input.pitch.x, input.mouse.y - input.pitch.y )
	},

	/**
	 * Move the current player to the goal they are attacking
	 */
	moveToGoal: () => { 
		player.moveToPoint( 600, 80 )
	},

	/**
	 * Move the current player towards the ball.
	 */
	moveToBall: () => { 
		player.moveToPoint( ball.x, ball.y )
	},

	moveToPoint: ( x, y ) => { 
		let pl = teams.byId[player.activePlayer]
	
		// calculate distance to new point
		let distX = x - pl.x 
		let distY = y - pl.y
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		if ( dist < 10 ) {
			return
		}

		// What speed are we moving at? Dribbling is slower than running which is slower than sprinting.
		// Divide the distance by whichever speed to get new timer value
		if ( input.latches['s'] ) {
			pl.timer = dist / pl.sprintSpeed
		} else if ( ball.playerId === pl.id ) {
			pl.timer = dist / pl.dribbleSpeed
		} else {
			pl.timer = dist / pl.runningSpeed
		}

		// scale the timer by the x & y distances to get deltas for each x & y. This is how much the player
		// moves by per frame.
		pl.deltaX = distX / pl.timer
		pl.deltaY = distY / pl.timer
		pl.face = geometry.getFace( pl.deltaX, pl.deltaY )
	},

	update: ( delta ) => {
		if ( input.latches['a'] ) {
			player.activePlayer = null
		}
		
		// If there's no active player then find one.
		if ( player.activePlayer === null ) {
			let plyer = geometry.nearestHomePlayer( ball.x, ball.y )
			if ( plyer ) {
				player.activePlayer = plyer.id
			}
		}
		
		if ( input.latches['a'] ) {
			player.moveToMousePointer()
		} else if ( input.latches['z'] ) {
			player.moveToGoal()
		} else if ( input.latches['q'] ) {
			player.moveToBall()
		} 
		
		for ( let person of teams.all ) {
			// Don't process the goalkeepers
			if ( person.isGoalkeeper ) {
				continue
			}

			if ( person.timer > 0 ) {
				// Update the model values to their new positions
				person.x = person.x + person.deltaX*delta
				person.y = person.y + person.deltaY*delta
				person.timer -= delta
				
				// Move the sprite's position.
				let div = document.getElementById( person.id )
				div.style.left = `${person.x + person.offsetX}px`
				div.style.top = `${person.y + person.offsetY}px`
				div.style.zIndex = Math.floor( person.y )
				
				// If there's still further movement to take place we should
				// update the animation frame.
				if ( person.deltaX > 0.05 ) {
					let mod = drawloop.animationCounter % 6
					if ( mod === 4 ) { mod = 2 }
					if ( mod === 5 ) { mod = 1 }
					let offset = 336 + (mod*36)
					div.style['background-position-x'] = '-' + offset + 'px';
				} else if( person.deltaX < -0.05 ) {
					let mod = drawloop.animationCounter % 6
					if ( mod === 4 ) { mod = 2 }
					if ( mod === 5 ) { mod = 1 }
					let offset = 192 + (mod*36)
					div.style['background-position-x'] = '-' + offset + 'px';
				} else {
					let mod = drawloop.animationCounter % 2
					if ( person.deltaY > 0 ) {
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

			if ( person.id === player.activePlayer ) {
				let elem = document.getElementById( 'activePlayer' )
				elem.style.left = `${person.x + person.offsetX + 6}px`
				elem.style.top = `${person.y + person.offsetY - 20}px`
				elem.style.zIndex = Math.floor( person.y )
				elem.innerHTML = person.squadNo
			}
		}
	},
};