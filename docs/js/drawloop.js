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
		player.update( delta )
	},
};