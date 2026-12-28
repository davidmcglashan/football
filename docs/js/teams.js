const teams = {
	home: [],
	away: [],
	byId: [],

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
				squadNo: 1
			}
		)

		// Give the gome team an outfield player
		teams.home.push(
			{
				id: 'player1',
				originX: 605,
				originY: 500,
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
				squadNo: 9
			},{
				id: 'player2',
				originX: 305,
				originY: 700,
				x: 305,
				y: 700,
				deltaX: 0,
				deltaY: 0,
				dribbleSpeed: 0.12,
				runningSpeed: 0.16,
				sprintSpeed: 0.24,
				timer: 1,
				offsetX: -11,
				offsetY: -42,
				isGoalkeeper: false,
				squadNo: 23
			},{
				id: 'player3',
				x: 1105,
				y: 300,
				originX: 1105,
				originY: 300,
				deltaX: 0,
				deltaY: 0,
				dribbleSpeed: 0.10,
				runningSpeed: 0.15,
				sprintSpeed: 0.20,
				timer: 1,
				offsetX: -11,
				offsetY: -42,
				isGoalkeeper: false,
				squadNo: 14
			}
		)	

		// Cache an array of quick access to all players.
		let arr = []
		arr.push.apply( arr, teams.home )
		arr.push.apply( arr, teams.away )
		teams.all = arr

		for ( let plyr of teams.all ) {
			teams.byId[plyr.id] = plyr
		}

		// Put <div>s on the pitch
		let pitch = document.getElementById( 'pitch' )
		let counter = 1
		for ( let plyr of teams.all ) {
			let elem = document.createElement( 'div' )
			elem.style.position = 'absolute'
			elem.style.width = '36px'
			elem.style.height = '44px'
			elem.style.backgroundImage = `url('assets/${plyr.isGoalkeeper ? 'goalkeeper' : 'team_blue_white'}@2x.png')`
			elem.setAttribute( 'id', plyr.id )
			pitch.appendChild( elem )
		}
	},
};