const goalkeeper = {
	id: 'goalkeeper',
	moving: 0,
	animationCounter: 0,
	x: 580,
	y: 60,
	timer: 1,
	offsetX: -11,
	offsetY: -42,
	deltaX: 0,
	deltaY: 0,

	update: ( delta ) => {
		if ( goalkeeper.timer > 0 ) {
			// Update the model values to their new positions
			goalkeeper.x = goalkeeper.x - goalkeeper.deltaX*delta
			goalkeeper.y = goalkeeper.y - goalkeeper.deltaY*delta
			goalkeeper.footX = goalkeeper.x + goalkeeper.offsetX
			goalkeeper.footY = goalkeeper.y + goalkeeper.offsetY
			goalkeeper.timer -= delta
				
			// Move the sprite's position.
			let div = document.getElementById( goalkeeper.id )
			div.style.left = `${goalkeeper.x}px`
			div.style.top = `${goalkeeper.y}px`
		}		
	},

	init: () => {}
};