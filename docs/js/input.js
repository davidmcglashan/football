const input = {
	latches: {},

	/**
	 * Initialise the input system. This mostly registers key event listeners.
	 */
	init: () => {
		document.addEventListener( 'keydown', input.keyDown )
		document.addEventListener( 'keyup', input.keyUp )
		document.addEventListener( 'mousemove', input.mouseMoved )
		input.readPitchDimensions()
	},

	/**
	 * Reads the dimensions of the pitch DOM element and stores the offset so that
	 * clicks on the screen can be converted to pitch co-ordinates rapidly.
	 */
	pitch: { x:0, y: 0 },
	readPitchDimensions: () => {
		let elem = document.getElementById( 'pitch' )
		let bounds = elem.getBoundingClientRect()
		input.pitch.x = bounds.x
		input.pitch.y = bounds.y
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
	keyDown: ( event ) => {
		input.latches[event.key.toLowerCase()] = 1
	},

	keyUp: ( event ) => {
		input.latches[event.key.toLowerCase()] = 0
	},
};