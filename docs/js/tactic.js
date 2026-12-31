var tactic = {
	leftback: {
		title: "Left back",

		individualPossession: {
			DT: 	{ hoof: 1, pass: 1, dribble: 1 },
			DT_XO: 	{ hoof: 1 },
			MT: 	{ hoof: 1, pass: 2, dribble: 2 },
			MT_XO: 	{ hoof: 1, pass: 2 },
			AT: 	{ pass: 5, dribble: 2, shoot: 1 },
			AT_LW: 	{ cross: 5, dribble: 2, pass: 1 },
			AT_XO: 	{ pass: 2, shoot: 1 },
		},

		teamPossession: {
			DT:		{ position: 1, origin: { x: 0.2, y: 0.2 } },
			MT:		{ position: 1, origin: { x: 0.2, y: 0.4 } },
			AT:		{ position: 1, origin: { x: 0.2, y: 0.5 } },
		},

		noPossession: {
			DT: 	{ stand: 1, moveToBall: 1, trackBall: 1, position: { x: 0.2, y: 0.2, weight: 1 } },
			DT_NOB: { moveToBall: 1, trackBall: 1 },
			DT_XOB: { trackBall: 1, tackle: 1 },

			MT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.4 } },

			AT:		{ stand: 3, position: { weight: 1, x: 0.2, y: 0.5 } }
		}
	},

	/**
	 * Execute the tactic of the passed in player.
	 */
	execute: ( plyr ) => {
		// Who is in posession of the ball?
		if ( ball.playerId === plyr.id ) {
			tactic.executeIndividualPossession( plyr )
		} else if ( match.possession === plyr.alignment ) {
			tactic.executeTeamPossession( plyr )
		} else {
			tactic.executeNoPossession( plyr )
		}
	},

	executeIndividualPossession: ( plyr ) => {
		// console.log( 'indi', plyr.id ) 
	},

	executeTeamPossession: ( plyr ) => {
		// console.log( 'team', plyr.id ) 
	},

	executeNoPossession: ( plyr ) => { 
		// Gather the tokens we'll use to find the tactic object
		let third = ball.whichThird( plyr.alignment )
		let wing = ball.whichWing( plyr.alignment )

		// Get the tactic object based on the precedence rules
		let tt = plyr.tactic.noPossession[third]
		let rule = random.weighted( tt )

		tactic.executeRule( plyr, { rule:rule, params:tt[rule] } )
	},

	/**
	 * Have the player do the thing that the rule states it should.
	 */
	executeRule: ( plyr, obj ) => {
		switch ( obj.rule ) {
			// Stand and do nothing!
			case 'stand':
				player.stand( plyr, obj )
				break
			
			// Move towards the ball.
			case 'moveToBall':
				player.moveToBall( plyr )
				break
			
			// Move to the position defined in the rule.
			case 'position':
				player.moveToPoint( 
					plyr, 
					geometry.pitch.RIGHT_OF_PITCH*obj.params.x, 
					geometry.pitch.BOTTOM_OF_PITCH*obj.params.y,
					true
				)
				break
		}
	},
};