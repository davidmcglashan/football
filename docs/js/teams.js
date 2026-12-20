const teams = {
	home: [],
	away: [],

	/**
	 * Set up the home and away teams.
	 */
	init: () => {
		// Give the away team a goalkeeper
		teams.away.push(
			{
				id: 'goalkeeper1',
				x: 602.5,
				y: 108,
				trackSpeed: 0.05,
				runningSpeed: 0.15,
				timer: 1,
				offsetX: -11,
				offsetY: -42,
				deltaX: 0,
				deltaY: 0,
				diving: 0,
				isGoalkeeper: true,
			}
		)

		// Give the gome team an outfield player
		teams.home.push(
			{
				id: 'player1',
				x: 605,
				y: 500,
				deltaX: 0,
				deltaY: 0,
				dribbleSpeed: 0.11,
				runningSpeed: 0.15,
				sprintSpeed: 0.22,
				timer: 1,
				offsetX: -11,
				offsetY: -42,
				isGoalkeeper: false,
			}
		)	

		let arr = []
		arr.push.apply( arr, teams.home )
		arr.push.apply( arr, teams.away )
		teams.all = arr
	},
};