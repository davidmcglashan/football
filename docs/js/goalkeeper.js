const goalkeeper = {
	id: 'goalkeeper',
	moving: 0,
	animationCounter: 0,
	x: 602.5,
	y: 108,
	trackSpeed: 0.05,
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
		// Is the ball heading towards the goal quickly?

		// Is the ball close enough to do something rash?
		if ( ball.y < goalkeeper.geometry.TOP_CONCERN ) {

		} 

		// Instead just idly track the ball left and right.
		else {
			// Move left and right with the ball
			if ( ball.x < goalkeeper.geometry.CENTRE_OF_PITCH ) {
				let nx = Math.max( 
					goalkeeper.geometry.CENTRE_OF_PITCH - ( goalkeeper.geometry.CENTRE_OF_PITCH - ball.x ) /2,
					goalkeeper.geometry.INSIDE_LEFT_POST + 10
				)
				goalkeeper.moveToPoint( nx, goalkeeper.geometry.RESET_Y )
			} else {
				let nx = Math.min( 
					goalkeeper.geometry.CENTRE_OF_PITCH + ( ball.x - goalkeeper.geometry.CENTRE_OF_PITCH ) /2,
					goalkeeper.geometry.INSIDE_RIGHT_POST - 10
				)
				goalkeeper.moveToPoint( nx, goalkeeper.geometry.RESET_Y )
			}
		}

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
			div.style.zIndex = goalkeeper.y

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

	moveToPoint: ( x, y ) => { 
		// calculate distance to new point
		let distX = goalkeeper.x - x 
		let distY = goalkeeper.y - y
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		if ( dist < 10 ) {
			return
		}

		// scale the timer by the x & y distances to get deltas for each x & y. This is how much the player
		// moves by per frame.
		goalkeeper.timer = dist / goalkeeper.trackSpeed
		goalkeeper.deltaX = distX / goalkeeper.timer
		goalkeeper.deltaY = distY / goalkeeper.timer
	},

};