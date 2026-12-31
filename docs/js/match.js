var match = {
	possession: teams.alignment.HOME,

	/**
	 * These are the available states a game can be in.
	 */
	states: {
		LINEUP: 0,
		WAITING_FOR_PLAYER: 1,
		PLAYING: 2
	},

	/**
	 *
     */
	init: () => {
		match.state = match.states.LINEUP
	},

	/**
	 * Start the match
	 */
	start: () => {
		match.state = match.states.PLAYING
	}
};