const geometry = {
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

	nearestHomePlayer: ( x, y ) => {
		let distance = 100000000
		let nearest = null

		for ( let plyr of teams.home ) {
			// Not goalkeepers.
			if ( plyr.isGoalkeeper || plyr.ignoreTimer > 0 ) {
				continue
			}

			// Calculate the distance (squared) to x,y
			let dx = plyr.x - x
			let dy = plyr.y - y
			let d = dx*dx + dy*dy

			// Is this closer than the previous?
			if ( d < distance ) {
				distance = d
				nearest = plyr
			}
		}

		return nearest
	}
};