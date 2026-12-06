const player = {
	all: [],

	init: () => {
		player.all.push(
			{
				id: 'player',
				moving: 0,
				animationCounter: 0,
				x: 450,
				y: 600,
				deltaX: 0,
				deltaY: 0,
				walkingSpeed: 0.05,
				runningSpeed: 0.15,
				timer: 0
			},
		)
	},

	/**
	 * Move the current player to the mouse pointer location
	 */
	moveToMousePointer: () => { 
		let pl = player.all[0]

		// calculate distance to new point
		let distX = pl.x - input.mouse.x
		let distY = pl.y - input.mouse.y
		let dist = Math.sqrt( ( distX * distX )  + ( distY * distY ) )
		
		// divide by running speed to get new timer value
		pl.timer = dist / pl.runningSpeed

		// scale x & y distances to get deltas
		pl.deltaX = distX / pl.timer
		pl.deltaY = distY / pl.timer
	}
};