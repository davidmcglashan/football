var football = {
	// This tracks the number of loaded scripts. When it's all of them ready() is called.
	loadCount: 0,

	// The current software version.
	version: 'v0.1',

	// These are the scripts that need to be loaded.
	scripts: [
		'random',
		'ball',
		'teams',
		'player',
		'goalkeeper',
		'geometry',
		'input',
		'match',
		'drawloop',
		'tactic'
	],

	/**
	 * Loads the scripts and then calls init() on the ones with init() funcs.
	 */
	go: () => {
		// Load scripts ...
		for ( let script of football.scripts ) {
			let elem = document.createElement( 'script' )
			elem.onload = football.scriptLoaded
			elem.setAttribute( 'src', `js/${script}.js` )
			document.head.appendChild( elem )
		}
	},
	
	/**
	 * Callback method for scripts being loaded. When all of them have loaded this 
	 * func calls ready().
	 */
	scriptLoaded: ( script ) => {
		football.loadCount += 1
		if ( football.loadCount === football.scripts.length ) {
			football.ready()
		}
	},

	/**
	 * All scripts are loaded so go go go!
	 */
	ready: () => {
		// If any of the scripts have an init() func we call that now.
		for ( let script of football.scripts ) {
			if ( globalThis[script]?.init ) {
				globalThis[script].init()
			}
		}

		// And once that's all done start the drawloop!
		drawloop.start()

		// Final setup on the UI
		// let elem = document.getElementById( '-version' )
		// elem.innerHTML = football.version
		// elem = document.getElementById( '-year' )
		// elem.innerHTML = new Date().getFullYear()
	}
};