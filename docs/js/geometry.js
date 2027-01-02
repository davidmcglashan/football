var geometry = {
	// Pitch geometry
	pitch: { 
		TOP_OF_PITCH: 8,
		TOP_GOAL_LINE: 70,
		TOP_THIRD: 623,
		HALFWAY_LINE: 900,
		BOTTOM_THIRD: 1176,
		BOTTOM_GOAL_LINE: 1730,
		BOTTOM_OF_PITCH: 1800,

		LEFT_WING: 400,
		CENTRE_OF_GOAL: 608,
		RIGHT_WING: 800,

		LEFT_OF_PITCH: 0,
		LEFT_TOUCHLINE: 40,
		RIGHT_TOUCHLINE: 1160,
		RIGHT_OF_PITCH: 1200,

		// Goal frame
		BACK_OF_THE_TOP_NET: 40,
		BACK_OF_THE_BOTTOM_NET: 1769,
		OUTSIDE_LEFT_POST: 508.5,
		INSIDE_LEFT_POST: 518.5,
		INSIDE_RIGHT_POST: 682.5,
		OUTSIDE_RIGHT_POST: 692.5,
		INSIDE_CROSSBAR: 56,
		OUTSIDE_CROSSBAR: 65
	},

	thirds: { 
		ATTACKING: 'AT',
		MIDDLE: 'MT',
		DEFENSIVE: 'DT'
	},

	wings: { 
		LEFT: 'LW',
		CENTRE_LEFT: 'CLW',
		CENTRE_RIGHT: 'CRW',
		RIGHT: 'RW'
	},

	/**
	 * Returns the facing direction described by an object using the two
	 * supplied deltas for movement.
	 */
	getFace: ( dx, dy ) => {
		if ( dy < 0 ) {
			return geometry.getNorthFace( dx, dy ) 
		} else {
			return geometry.getSouthFace( dx, dy ) 
		}
	},

	/**
	 * Return the facing direction of an object moving north
	 */
	getNorthFace: ( dx, dy ) => {
		let ratio = dx / dy

		if ( ratio > 3 ) {
			return 12
		} else if ( ratio > 1 ) {
			return 13
		} else if ( ratio > 0.5 ) {
			return 14
		} else if ( ratio > 0 ) {
			return 15
		} else if ( ratio > -0.5 ) {
			return 0
		} else if ( ratio > -1 ) {
			return 1
		} else if ( ratio > -3 ) {
			return 2
		} else {
			return 3
		}
	},

	getSouthFace: ( dx, dy ) => {
		let ratio = dx / dy

		if ( ratio > 3 ) {
			return 4
		} else if ( ratio > 1 ) {
			return 5
		} else if ( ratio > 0.5 ) {
			return 6
		} else if ( ratio > 0 ) {
			return 7
		} else if ( ratio > -0.5 ) {
			return 8
		} else if ( ratio > -1 ) {
			return 9
		} else if ( ratio > -3 ) {
			return 10
		} else {
			return 11
		}
	},

	/**
	 * Return the difference between two faces
	 */
	getFaceDifference: ( f1, f2 ) => {
		let diff = Math.abs( f1 - f2 )
		if ( diff > 8 ) {
			diff = 16 + Math.min( f1, f2 ) - Math.max( f1, f2 )
		}
		return diff
	},

	/**
	 * Find the nearest opponent to this player.
	 */
	nearestOpponent: ( plyr ) => {
		if ( plyr.alignment === teams.alignment.HOME ) {
			return geometry.nearestAwayPlayer( plyr.x, plyr.y )
		}
		return geometry.nearestHomePlayer( plyr.x, plyr.y )
	},

	/**
	 * Find the nearest team mate to this player.
	 */
	nearestTeamMate: ( plyr ) => {
		return geometry.nearestPlayer( 
			plyr.x, plyr.y,
		 	(plyr.alignment === teams.alignment.HOME ? teams.home : teams.away),
			plyr.id
		)
	},

	/**
	 * Find the nearest home player to the the passed in coords
	 */
	nearestHomePlayer: ( x, y ) => {
		return geometry.nearestPlayer( x, y, teams.home )
	},

	/**
	 * Find the nearest home player to the the passed in coords
	 */
	nearestAwayPlayer: ( x, y ) => {
		return geometry.nearestPlayer( x, y, teams.away )
	},

	/**
	 * Find the nearest player of any team to the the passed in coords
	 */
	nearestPlayer: ( x, y, plyrs = teams.all, notThisId = '' ) => {
		let distance = 100000000
		let nearest = null

		for ( let plyr of plyrs ) {
			// Not goalkeepers.
			if ( plyr.isGoalkeeper || plyr.ignoreTimer > 0 ) {
				continue
			}

			// Calculate the distance (squared) to x,y
			let dx = plyr.x - x
			let dy = plyr.y - y
			let d = dx*dx + dy*dy

			// Is this closer than the previous?
			if ( d < distance && plyr.id != notThisId ) {
				distance = d
				nearest = plyr
			}
		}

		if ( nearest ) {
			return { player: nearest, distance: distance }
		}
		return null
	}
};