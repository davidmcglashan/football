var teams = {
	home: [],
	away: [],
	byId: [],

	alignment: {
		HOME: 1,
		AWAY: 2
	},

	/**
	 * Set up the home and away teams.
	 */
	init: () => {
		// Give both teams a goalkeeper
		teams.home.push(
			{
				id: '-goalkeeper1',
				alignment: teams.alignment.HOME,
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
				id: '-goalkeeper2',
				alignment: teams.alignment.AWAY,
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
					baseClock: random.get( 500,1500 ),
					alignment: teams.alignment.HOME,
					id: `-home-${i}`,
					x: -500 + (i*50),
					y: 1000,
					deltaX: 0,
					deltaY: 0,
					trackSpeed: 0.05,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					squadNo: i+1
				}
			)
			teams.away.push(
				{
					baseClock: random.get( 500,1500 ),
					alignment: teams.alignment.AWAY,
					id: `-away-${i}`,
					x: 0 - (i*50),
					y: 800,
					deltaX: 0,
					deltaY: 0,
					trackSpeed: 0.05,
					dribbleSpeed: 0.11,
					runningSpeed: 0.15,
					sprintSpeed: 0.22,
					timer: 1,
					offsetX: -11,
					offsetY: -42,
					squadNo: i+1
				}
			)		
		}

		teams.home[1].tactic = tactic.left_back
		teams.home[2].tactic = tactic.left_centre_back
		teams.home[3].tactic = tactic.right_centre_back
		teams.home[4].tactic = tactic.right_back
		teams.away[1].tactic = tactic.left_back
		teams.away[2].tactic = tactic.left_centre_back
		teams.away[3].tactic = tactic.right_centre_back
		teams.away[4].tactic = tactic.right_back

		// Cache an array of quick access to all players.
		let arr = []
		arr.push.apply( arr, teams.home )
		arr.push.apply( arr, teams.away )
		teams.all = arr

		for ( let plyr of teams.all ) {
			teams.byId[plyr.id] = plyr
		}

		// Put <div>s on the pitch
		let pitch = document.getElementById( '-pitch' )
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

		teams.kickOff()
	},

	/**
	 * Line up the teams in kick off positions
	 */
	kickOff: () => {
		for ( let i=1; i<5; i++) {
			let plyr = teams.byId[`-home-${i}`]
			plyr.originX = 100 + i*200
			plyr.originY = 1400
			plyr.actionTimer = 1
			
			plyr = teams.byId[`-away-${i}`]
			plyr.originX = 100 + i*200
			plyr.originY = 400
			plyr.actionTimer = 1
		}

		// for ( let i=5; i<8; i++) {
		// 	let plyr = teams.byId[`-home-${i}`]
		// 	plyr.originX =  100 + (i-4)*250
		// 	plyr.originY = 1200
		// 	plyr.actionTimer = 1

		// 	plyr = teams.byId[`-away-${i}`]
		// 	plyr.originX =  100 + (i-4)*250
		// 	plyr.originY = 600
		// 	plyr.actionTimer = 1	
		// }

		// for ( let i=8; i<11; i++) {
		// 	let plyr = teams.byId[`-home-${i}`]
		// 	plyr.originX = 200 + (i-7)*200
		// 	plyr.originY = 910
		// 	plyr.actionTimer = 1

		// 	plyr = teams.byId[`-away-${i}`]
		// 	plyr.originX = 100 + (i-7)*250
		// 	plyr.originY = i === 9 ? 750 : 800
		// 	plyr.actionTimer = 1	
		// }
	},
};