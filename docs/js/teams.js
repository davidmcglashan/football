const teams = {
	home: [],
	away: [],
	byId: [],

	/**
	 * Set up the home and away teams.
	 */
	init: () => {
		// Give both teams a goalkeeper
		teams.home.push(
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
		teams.away.push(
			{
				id: 'goalkeeper2',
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

		// Two teams of eleven
		for ( let i=1; i<5; i++) {
			teams.home.push(
				{
					id: `home-${i}`,
					originX: 100 + i*200,
					originY: 1400,
					x: 100 + i*200,
					y: 1400,
					face: 0,
					deltaX: 0,
					deltaY: 0,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					isGoalkeeper: false,
					squadNo: i+1
				}
			)
			teams.away.push(
				{
					id: `away-${i}`,
					originX: 100 + i*200,
					originY: 400,
					x: 100 + i*200,
					y: 400,
					face: 8,
					deltaX: 0,
					deltaY: 0,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					isGoalkeeper: false,
					squadNo: i+1
				}
			)		
		}

		for ( let i=5; i<8; i++) {
			teams.home.push(
				{
					id: `home-${i}`,
					originX: 100 + (i-4)*250,
					originY: 1200,
					x: 100 + (i-4)*250,
					y: 1200,
					face: 0,
					deltaX: 0,
					deltaY: 0,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					isGoalkeeper: false,
					squadNo: i+1
				}
			)
			teams.away.push(
				{
					id: `away-${i}`,
					originX: 100 + (i-4)*250,
					originY: 600,
					x: 100 + (i-4)*250,
					y: 600,
					face: 8,
					deltaX: 0,
					deltaY: 0,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					isGoalkeeper: false,
					squadNo: i+1
				}
			)		
		}

		for ( let i=8; i<11; i++) {
			teams.home.push(
				{
					id: `home-${i}`,
					originX: 200 + (i-7)*200,
					originY: 910,
					x: 200 + (i-7)*200,
					y: 910,
					face: 0,
					deltaX: 0,
					deltaY: 0,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					isGoalkeeper: false,
					squadNo: i+1
				}
			)
			teams.away.push(
				{
					id: `away-${i}`,
					originX: 100 + (i-7)*250,
					originY: i === 9 ? 750 : 800,
					x: 100 + (i-7)*250,
					y: i === 9 ? 750 : 800,
					face: 8,
					deltaX: 0,
					deltaY: 0,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					isGoalkeeper: false,
					squadNo: i+1
				}
			)		
		}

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
		for ( let plyr of teams.home ) {
			let elem = document.createElement( 'div' )
			elem.style.position = 'absolute'
			elem.style.width = '36px'
			elem.style.height = '44px'
			elem.style.backgroundImage = `url('assets/${plyr.isGoalkeeper ? 'goalkeeper' : 'team_amber_black'}@2x.png')`
			elem.setAttribute( 'id', plyr.id )
			pitch.appendChild( elem )
		}
		for ( let plyr of teams.away ) {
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