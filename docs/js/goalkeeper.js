const goalkeeper = {
	id: 'goalkeeper',
	moving: 0,
	animationCounter: 0,
	x: 602.5,
	y: 108,
	trackSpeed: 0.05,
	runningSpeed: 0.15,
	timer: 1,
	offsetX: -11,
	offsetY: -42,
	deltaX: 0,
	deltaY: 0,

	geometry: {
		TOP_GOAL_LINE: 70,
		INSIDE_LEFT_POST: 520.5,
		INSIDE_RIGHT_POST: 684.5,
		CENTRE_OF_PITCH: 602.5,
		TOP_CONCERN: 300,
		RESET_Y: 108
	},

	/**
	 * Update the goalkeeper.
	 */
	update: ( delta ) => {
		// bx & by stand in for the ball's position. If the ball has a destination then we 
		// use those values instead
		let bx = ball.x
		let by = ball.y
		if ( ball.destinationX ) {
			bx = ball.destinationX
			by = ball.destinationY
		}

		let nx = goalkeeper.x
		let speed = goalkeeper.trackSpeed
		let dx = bx - goalkeeper.x
		let dy = by - goalkeeper.y
		let dsq = dx*dx + dy*dy
		
		// First the y-position. This is done by simply trying to scale the ball's y pos
		// so the goalie is close to the line when the ball is, and stands further out if
		// the ball is far away.
		let ny = by - goalkeeper.geometry.TOP_GOAL_LINE
		ny = goalkeeper.geometry.TOP_GOAL_LINE + ny*0.15
		ny = Math.max( ny, goalkeeper.geometry.TOP_GOAL_LINE )
		ny = Math.min( ny, goalkeeper.geometry.TOP_CONCERN )

		// Is the ball heading towards the goal quickly?
		if ( ball.deltaY > 0 && dsq < 1000 ) {
		}

		// Is the ball close enough to do something rash?
		if ( by < goalkeeper.geometry.TOP_CONCERN && ball.playerId === null ) {
			nx = bx
			speed = goalkeeper.runningSpeed
		} 

		// Instead just idly track the ball left and right.
		else {
			// Move left and right with the ball
			if ( bx < goalkeeper.geometry.CENTRE_OF_PITCH ) {
				nx = Math.max( 
					goalkeeper.geometry.CENTRE_OF_PITCH - ( goalkeeper.geometry.CENTRE_OF_PITCH - ball.x ) /2,
					goalkeeper.geometry.INSIDE_LEFT_POST + 10
				)
			} else {
				nx = Math.min( 
					goalkeeper.geometry.CENTRE_OF_PITCH + ( ball.x - goalkeeper.geometry.CENTRE_OF_PITCH ) /2,
					goalkeeper.geometry.INSIDE_RIGHT_POST - 10
				)
			}
		}
		
		goalkeeper.moveToPoint( nx, ny, speed )

		// Animate the goalie sprite if it is currently moving.
		let div = document.getElementById( goalkeeper.id )
		if ( goalkeeper.timer > 0 ) {
			// Update the model values to their new positions
			goalkeeper.x = goalkeeper.x - goalkeeper.deltaX*delta
			goalkeeper.y = goalkeeper.y - goalkeeper.deltaY*delta
			goalkeeper.timer -= delta
				
			// Move the sprite's position.
			div.style.left = `${goalkeeper.x + goalkeeper.offsetX}px`
			div.style.top = `${goalkeeper.y + goalkeeper.offsetY}px`
			div.style.zIndex = Math.floor(goalkeeper.y)

			// Change the animation frame
			let mod = drawloop.animationCounter % 2
			if ( mod === 0 ) {
				div.style['background-position-x'] = '-40px';
			} else {
				div.style['background-position-x'] = '-78px';
			}
		} else {
			div.style['background-position-x'] = '0px';
		}
	},

	init: () => {

	},

	moveToPoint: ( x, y, speed ) => { 
		// calculate distance to new point
		let distX = goalkeeper.x - x 
		let distY = goalkeeper.y - y
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		if ( dist < 10 ) {
			return
		}

		// scale the timer by the x & y distances to get deltas for each x & y. This is how much the player
		// moves by per frame.
		goalkeeper.timer = dist / speed
		goalkeeper.deltaX = distX / goalkeeper.timer
		goalkeeper.deltaY = distY / goalkeeper.timer
	},

};