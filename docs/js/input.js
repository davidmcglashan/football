const input = {
	latches: {},
	durations: {},
	previous: {},

	/**
	 * Initialise the input system. This mostly registers key event listeners.
	 */
	init: () => {
		document.addEventListener( 'keydown', input.keyDown )
		document.addEventListener( 'keyup', input.keyUp )
		document.addEventListener( 'mousemove', input.mouseMoved )
		input.readPitchDimensions()
		input.viewport = document.getElementById( 'viewport' )
	},

	/**
	 * Reads the dimensions of the pitch DOM element and stores the offset so that
	 * clicks on the screen can be converted to pitch co-ordinates rapidly.
	 */
	pitch: { x:0, y: 0 },
	readPitchDimensions: () => {
		let pitch = document.getElementById( 'pitch' )
		let bounds = pitch.getBoundingClientRect()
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
		input.mouse.y = event.pageY + input.viewport.scrollTop
	},

	/**
	 * Records the system time of a keypress. Subsequent keypress won't register a fresh
	 * time until the key is lifted and processed in keyUp()
	 */
	keyDown: ( event ) => {
		// Get the latch for this keypress.
		let key = event.key.toLowerCase()
		let latch = input.latches[key]

		// Don't do anything if we already have a latch - we don't care about
		// continued keypresses. 
		if ( !latch ) {
			input.latches[key] = Date.now()
		}
	},

	/**
	 * Was the current latch a double press (two quick presses)?
	 */
	wasDouble: ( key ) => {
		let now = input.latches[key]
		let previous = input.previous[key]

		if ( now && previous && ( now - previous < 500 ) ) {
			return true
		}

		return false
	},

	/**
	 * Processes a key bring lifted by releasing its latch and recording the duration of
	 * the keypress.
	 */
	keyUp: ( event ) => {
		// Calculate the length of the keypress.
		let key = event.key.toLowerCase()
		input.durations[key] = Date.now() - input.latches[key]
		input.previous[key] = input.latches[key]

		// Reset the latch so that subsequent keypresses will register.
		input.latches[key] = 0
	},
};