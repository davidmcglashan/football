var random = {
	SEED: 0,

	/**
	 * Version of rnd() that takes an object containing a min and max attrs.
	 */
	obj: ( obj ) => {
		if ( random.SEED === 0 ) {
			random.SEED = parseInt( random.getSeed() ) || 1
		}
		return random.get( obj.min, obj.max )
	},

	/**
	 * Perform a weighted random based on the object passed in. Each value in
	 * the object is an integer weight, or an object containing an integer weight
	 * attr.
	 */
	weighted: ( obj ) => {
		let total = 0
		for ( let [key,value] of Object.entries( obj ) ) {
  			if ( typeof value === 'number' ) {
				total += value
			} else if ( typeof value === 'object' ) {
				total += value.weight
			}
		}

		let rand = random.get(1,total)
		total = 0

		for ( let [key,value] of Object.entries( obj ) ) {
  			if ( typeof value === 'number' ) {
				total += value
			} else if ( typeof value === 'object' ) {
				total += value.weight
			}
			if ( total >= rand ) {
				return key
			}
		}
	},

	/**
	 * Does random numbers based on the global SEED which is manipulated a bit!
	 * https://stackoverflow.com/a/65793426
	 */ 
	get: ( min,max ) => {
		if ( random.SEED === 0 ) {
			random.SEED = parseInt( random.getSeed() ) || 1
		}

		// Robert Jenkins’ 32 bit integer hash function ...
		random.SEED = ((random.SEED + 0x7ED55D16) + (random.SEED << 12))  & 0xFFFFFFFF
		random.SEED = ((random.SEED ^ 0xC761C23C) ^ (random.SEED >>> 19)) & 0xFFFFFFFF
		random.SEED = ((random.SEED + 0x165667B1) + (random.SEED << 5))   & 0xFFFFFFFF
		random.SEED = ((random.SEED + 0xD3A2646C) ^ (random.SEED << 9))   & 0xFFFFFFFF
		random.SEED = ((random.SEED + 0xFD7046C5) + (random.SEED << 3))   & 0xFFFFFFFF
		random.SEED = ((random.SEED ^ 0xB55A4F09) ^ (random.SEED >>> 16)) & 0xFFFFFFFF
		let rnd = (random.SEED & 0xFFFFFFF) / 0x10000000

		return min + Math.floor( rnd*(max-min+1) )
	},

	/**
	 * Gets or derives the seed.
	 */
	getSeed: () => {
		const urlParams = new URLSearchParams( window.location.search );
		const seed = urlParams.get( 'seed' );

		// Did we get one?
		if ( seed !== null ) {
			return seed
		}

		// Never mind. Fashion one out of today's date.
		let today = new Date()
		let month = '' + (today.getMonth() + 1)
		let day = '' + today.getDate()
		let year = today.getFullYear()

		if ( month.length < 2 ) {
			month = '0' + month
		}
		if (day.length < 2 ) {
			day = '0' + day
		}

		return year+month+day
	},
}
