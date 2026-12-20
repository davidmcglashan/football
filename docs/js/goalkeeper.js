const goalkeeper = {
	geometry: {
		TOP_GOAL_LINE: 70,
		INSIDE_LEFT_POST: 520.5,
		INSIDE_RIGHT_POST: 684.5,
		CENTRE_OF_PITCH: 602.5,
		TOP_CONCERN: 300,
		RESET_Y: 108
	},

	init: () => {
		goalkeeper.away = teams.away[0]
	},

	/**
	 * Update the goalkeeper.
	 */
	update: ( delta ) => {
		let gk = goalkeeper.away

		if ( input.latches['o'] ) {
			input.latches['o'] = false
			gk.diving = 1
			goalkeeper.loadAnimation( goalkeeper.leftDiveAnimation )
		}
		if ( input.latches['p'] ) {
			input.latches['p'] = false
			gk.diving = 2
			goalkeeper.loadAnimation( goalkeeper.rightDiveAnimation )
		}

		if ( gk.diving === 0 ) {
			goalkeeper.trackBall( delta )
		} else {
			goalkeeper.animate( delta )
		}
	},

	// This describes the frames used when the goalkeeper dives to the left.
	leftDiveAnimation: [
		{
			offsetX: -16,
			offsetY: 0,
			deltaX: -0.15,
			deltaY: 0,
			duration: 200,
			spriteOffset: -264,
			spriteWidth: 38
		},{
			offsetX: -16,
			offsetY: 0,
			deltaX: -0.20,
			deltaY: 0,
			duration: 200,
			spriteOffset: -306,
			spriteWidth: 56
		},{
			offsetX: 0,
			offsetY: 0,
			deltaX: 0,
			deltaY: 0,
			duration: 1000,
			spriteOffset: -364,
			spriteWidth: 44
		}
	],
	rightDiveAnimation: [
		{
			offsetX: 4,
			offsetY: 0,
			deltaX: 0.15,
			deltaY: 0,
			duration: 200,
			spriteOffset: -114,
			spriteWidth: 38
		},{
			offsetX: 0,
			offsetY: 0,
			deltaX: 0.20,
			deltaY: 0,
			duration: 200,
			spriteOffset: -158,
			spriteWidth: 56
		},{
			offsetX: 0,
			offsetY: 0,
			deltaX: 0,
			deltaY: 0,
			duration: 1000,
			spriteOffset: -218,
			spriteWidth: 44
		}
	],

	loadAnimation: ( anim ) => {
		let gk = goalkeeper.away

		goalkeeper.animation = anim
		goalkeeper.animationPhase = 0
		goalkeeper.setAnimation()
	},

	setAnimation: () => {
		let gk = goalkeeper.away

		let anim = goalkeeper.animation[goalkeeper.animationPhase]
		if ( !anim ) { 
			return
		}
		goalkeeper.x += anim.offsetX
		goalkeeper.y += anim.offsetY
		goalkeeper.deltaX = anim.deltaX
		goalkeeper.deltaY = anim.deltaY
		goalkeeper.timer = anim.duration
	},

	/**
	 * Track the ball as it moves and adjust the goalkeeper accordingly.
	 */
	trackBall: ( delta ) => {
		let gk = goalkeeper.away

		// bx & by stand in for the ball's position. If the ball has a destination then we 
		// use those values instead
		let bx = ball.x
		let by = ball.y
		if ( ball.destinationX ) {
			bx = ball.destinationX
			by = ball.destinationY
		}

		// This is a very convenient shorthand for the geometry object used a lot in this func.
		let geo = goalkeeper.geometry

		let nx = gk.x
		let speed = gk.trackSpeed
		let dx = bx - gk.x
		let dy = by - gk.y
		let dsq = dx*dx + dy*dy
		
		// First the y-position. This is done by simply trying to scale the ball's y pos
		// so the goalie is close to the line when the ball is, and stands further out if
		// the ball is far away.
		let ny = by - geo.TOP_GOAL_LINE
		ny = geo.TOP_GOAL_LINE + ny*0.15
		ny = Math.max( ny, geo.TOP_GOAL_LINE )
		ny = Math.min( ny, geo.TOP_CONCERN )

		// Is the ball heading towards the goal quickly?
		//if ( ball.deltaY > 0 && dsq < 1000 ) {
			// goalkeeper.diving = bx < goalkeeper.x ? 1 : 2
			// goalkeeper.deltaY = 0
			// goalkeeper.deltaX = 0.4
			// goalkeeper.timer = 250
			// goalkeeper.animate( delta )
		//	return
		//}

		// Is the ball close enough to do something rash?
		if ( bx > geo.INSIDE_LEFT_POST - 30 && bx < geo.INSIDE_RIGHT_POST + 30 && ball.y > geo.TOP_GOAL_LINE && by < geo.TOP_CONCERN && ball.playerId === null ) {
			nx = bx
			speed = gk.runningSpeed
		} 

		// Instead just idly track the ball left and right.
		else {
			// Move left and right with the ball
			if ( bx < geo.CENTRE_OF_PITCH ) {
				nx = Math.max( 
					geo.CENTRE_OF_PITCH - ( geo.CENTRE_OF_PITCH - ball.x ) /2,
					geo.INSIDE_LEFT_POST + 10
				)
			} else {
				nx = Math.min( 
					geo.CENTRE_OF_PITCH + ( ball.x - geo.CENTRE_OF_PITCH ) /2,
					geo.INSIDE_RIGHT_POST - 10
				)
			}
		}
		
		goalkeeper.moveToPoint( nx, ny, speed )

		// Animate the goalie sprite if it is currently moving.
		let div = document.getElementById( gk.id )
		div.style.width = '36px'
		div.style.zIndex = Math.floor(gk.y)

		if ( gk.timer > 0 ) {
			// Update the model values to their new positions
			gk.x = gk.x + gk.deltaX*delta
			gk.y = gk.y + gk.deltaY*delta
			gk.timer -= delta
				
			// Move the sprite's position.
			div.style.left = `${gk.x + gk.offsetX}px`
			div.style.top = `${gk.y + gk.offsetY}px`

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

	animate: ( delta ) => {
		let gk = gk.away

		// Animate the goalie sprite if it is currently moving.
		let div = document.getElementById( gk.id )
		if ( gk.timer > 0 ) {
			gk.timer -= delta
			if ( gk.timer <= 0 ) {
				gk.animationPhase += 1
				gk.setAnimation()
			}
			let anim = goalkeeper.animation[ gk.animationPhase ]
			if ( !anim ) {
				gk.diving = 0
				return
			}

			// Update the model values to their new positions
			gk.x = gk.x + gk.deltaX*delta
			gk.y = gk.y + gk.deltaY*delta
			
			// Move the sprite's position.
			div.style.left = `${gk.x + gk.offsetX}px`
			div.style.top = `${gk.y + gk.offsetY}px`
			div.style.zIndex = Math.floor(gk.y)

			// The sprite's frame comes from its animation
			div.style['background-position-x'] = `${anim.spriteOffset}px`
			div.style.width = `${anim.spriteWidth}px`
		}
	},

	moveToPoint: ( x, y, speed ) => { 
		let gk = goalkeeper.away

		// calculate distance to new point
		let distX = x - gk.x
		let distY = y - gk.y
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		if ( dist < 10 ) {
			return
		}

		// scale the timer by the x & y distances to get deltas for each x & y. This is how much the player
		// moves by per frame.
		gk.timer = dist / speed
		gk.deltaX = distX / gk.timer
		gk.deltaY = distY / gk.timer
	},

};