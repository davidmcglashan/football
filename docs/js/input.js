const input = {
	/**
	 * Initialise the input system. This mostly registers key event listeners.
	 */
	init: () => {
		document.addEventListener( 'keydown', input.keyDown )
		document.addEventListener( 'mousemove', input.mouseMoved )
	},

	/**
	 * Tracks mouse movement and stores the page x,y in a local object so there is
	 * always quick cached access to it.
	 */
	mouse: { x:0, y: 0 },
	mouseMoved: ( event ) => {
		input.mouse.x = event.pageX
		input.mouse.y = event.pageY
	},

	/**
	 * Call a game function based on a keypress.
	 */
	keyMaps: { s: player.moveToMousePointer },
	keyDown: ( event ) => {
		let fn = input.keyMaps[event.key]
		if ( fn ) { 
			fn()
		}
	},
};