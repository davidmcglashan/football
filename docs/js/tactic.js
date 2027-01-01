var tactic = {
	left_back: {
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
			DT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.1 } },
			MT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.2 } },
			AT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.4 } },
		},

		noPossession: {
			DT: 	{ stand: 1, moveToBall: 1, trackBallY: 1, position: { x: 0.2, y: 0.1, weight: 1 } },
			DT_NOB: { moveToBall: 1, trackBall: 1 },
			DT_XOB: { trackBall: 1, tackle: 1 },

			MT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.2 } },

			AT:		{ stand: 3, position: { weight: 1, x: 0.2, y: 0.4 } }
		}
	},
	left_centre_back: {
		title: "Left centre back",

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
			DT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.1 } },
			MT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.2 } },
			AT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.4 } },
		},

		noPossession: {
			DT: 	{ stand: 1, moveToBall: 1, trackBallY: 10, position: { x: 0.4, y: 0.1, weight: 1 } },
			DT_NOB: { trackBall: 1 },
			DT_XOB: { trackBall: 1 },

			MT: 	{ stand: 2, position: { weight: 1, x: 0.4, y: 0.2 } },

			AT:		{ stand: 3, position: { weight: 1, x: 0.4, y: 0.4 } }
		}
	},
	right_centre_back: {
		title: "Right centre back",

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
			DT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.1 } },
			MT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.2 } },
			AT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.4 } },
		},

		noPossession: {
			DT: 	{ stand: 1, moveToBall: 1, trackBallY: 10, position: { x: 0.6, y: 0.1, weight: 1 } },
//			DT_NOB: { moveToBall: 1, trackBall: 100 },
//			DT_XOB: { trackBall: 1, tackle: 1 },
			DT_NOB: { trackBall: 1 },
			DT_XOB: { trackBall: 1 },

			MT: 	{ stand: 2, position: { weight: 1, x: 0.6, y: 0.2 } },

			AT:		{ stand: 3, position: { weight: 1, x: 0.6, y: 0.4 } }
		}
	},
	right_back: {
		title: "Right back",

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
			DT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.1 } },
			MT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.2 } },
			AT: 	{ stand: 2, position: { weight: 1, x: 0.2, y: 0.4 } },
		},

		noPossession: {
			DT: 	{ stand: 1, moveToBall: 1, trackBallY: 1, position: { x: 0.8, y: 0.1, weight: 1 } },
			DT_NOB: { moveToBall: 1, trackBall: 1 },
			DT_XOB: { trackBall: 1, tackle: 1 },

			MT: 	{ stand: 2, position: { weight: 1, x: 0.8, y: 0.2 } },

			AT:		{ stand: 3, position: { weight: 1, x: 0.8, y: 0.4 } }
		}
	},

	/**
	 * Execute the tactic of the passed in player.
	 */
	execute: ( plyr ) => {
		// Don't do home just yet.
		if ( plyr.alignment === teams.alignment.HOME ) { return }

		// Who is in posession of the ball?
		let pt = null
		if ( ball.playerId === plyr.id ) {
			pt = plyr.tactic.individualPossession
		} else if ( match.possession === plyr.alignment ) {
			pt = plyr.tactic.teamPossession
		} else {
			pt = plyr.tactic.noPossession
		}

		// Gather the tokens we'll use to find the tactic object
		let tt = null
		let third = ball.whichThird( plyr.alignment )
		let wing = ball.whichWing( plyr.alignment )
		
		let opposition = 'FO'
		let nearest = geometry.nearestOpponent( plyr )
		if ( nearest.distance < 20000 ) {
			opposition = 'XO'
		} else if ( nearest.distance < 40000 ) {
			opposition = 'NO'
		}

		// Get the tactic object based on the precedence rules
		// If that nearest player is in possession we might have a case for that?
		if ( nearest.player.id === ball.playerId ) {
			tt = pt[`${third}_${opposition}B`]
		} else {
			tt = pt[`${third}_${opposition}`]
		}

		// No tactic found, so just try the pitch third on its own.
		if ( !tt ) {
			tt = pt[third]
		}

		// Make a random stab at one its rules and execute it.
		let rule = random.weighted( tt )
		let params = tt[rule]

		if ( rule === undefined ) {
			console.log( 'undefined rule', plyr.id, third, wing, opposition )
			return
		}

		switch ( rule ) {
			// Stand and do nothing!
			case 'stand':
				player.stand( plyr )
				break
			
			// Move towards the ball.
			case 'moveToBall':
				player.moveToBall( plyr )
				break
			
			// Track the ball
			case 'trackBall':
				player.trackBall( plyr )
				break
			
			// Track the ball
			case 'trackBallY':
				player.trackBallY( plyr )
				break
			
			// Track the ball
			case 'dribble':
				player.dribble( plyr )
				break
			
			// Pass the ball
			case 'pass':
				player.pass( plyr )
				break
			
			// Hoof the ball
			case 'hoof':
				player.hoof( plyr )
				break
			
			// Move to the position defined in the rule.
			case 'position':
				player.moveToPoint( 
					plyr, 
					geometry.pitch.RIGHT_OF_PITCH*params.x, 
					geometry.pitch.BOTTOM_OF_PITCH*params.y,
					true
				)
				break

			default:
				console.log( 'no outcome for', rule, plyr.id, third, wing, opposition )
		}
	},
};