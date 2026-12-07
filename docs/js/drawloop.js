const drawloop = {
	previousTime: 0,
	animationCounter: 0,
	animationDelta: 100,

	/**
	 * Start the drawloop.
	 */
	start: () => {
		window.requestAnimationFrame( drawloop.recordStartTime );
	},

	/**
	 * Intermediate starting step. This records a previousTime before scheduling a further drawloop. 
	 * This daisychaining prevents massive deltas finding their way into loop() if it has been paused
	 * for a short while.
	 */
	recordStartTime: ( time ) => {
		drawloop.previousTime = time
		window.requestAnimationFrame( drawloop.loop );
	},

	/**
	 * Main game loop. Does animation stuff, mostly. State stuff is
	 * done in the tick loop according to numbers.
	 */ 
	loop: ( time ) => {
		// Calculate the delta since the last frame.
		delta = time - drawloop.previousTime;
		drawloop.previousTime = time;

		// Calculate new positions for everything.
		ball.update( delta )
		drawloop.drawPlayers( delta )
		goalkeeper.update( delta )

		// Schedule the next update.
		window.requestAnimationFrame( drawloop.loop );
		drawloop.animationDelta -= delta
		if ( drawloop.animationDelta < 0 ) {
			drawloop.animationCounter += 1
			drawloop.animationDelta = 100
		}
	},

	/**
	 * Drawing loop for players
	 */
	drawPlayers: ( delta ) => {
		for ( let person of player.all ) {
			player.update()
			
			if ( person.timer > 0 ) {
				// Update the model values to their new positions
				person.x = person.x - person.deltaX*delta
				person.y = person.y - person.deltaY*delta
				person.footX = person.x + person.offsetX
				person.footY = person.y + person.offsetY
				person.timer -= delta
				
				// Move the sprite's position.
				let div = document.getElementById( person.id )
				div.style.left = person.x + 'px'
				div.style.top = person.y + 'px'
				
				// If there's still further movement to take place we should
				// update the animation frame.
				if ( person.deltaX < -0.1 ) {
					let mod = drawloop.animationCounter % 6
					if ( mod === 4 ) { mod = 2 }
					if ( mod === 5 ) { mod = 1 }
					let offset = 336 + (mod*36)
					div.style['background-position-x'] = '-' + offset + 'px';
				} else if( person.deltaX > 0.1 ) {
					let mod = drawloop.animationCounter % 6
					if ( mod === 4 ) { mod = 2 }
					if ( mod === 5 ) { mod = 1 }
					let offset = 192 + (mod*36)
					div.style['background-position-x'] = '-' + offset + 'px';
				} else {
					let mod = drawloop.animationCounter % 2
					if ( person.deltaY < 0 ) {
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
		}
	},
};