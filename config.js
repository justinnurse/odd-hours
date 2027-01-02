window.oddHours = {
  koFi: 'https://ko-fi.com/madeatoddhours',
  // Status can be 'active', 'finished', 'experiment' or a custom label like '20% complete'.
  projects: [
    {
      id:'the-long-shots', name:'The Long Shots',
      type:'Rhythm game', status:'Beta',
      cover:'long-shots-cover.jpg', artwork:'band',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/the-long-shots/index.html', platform:'Desktop only', players:'Solo', controller:true, computerOnly:true, // Phones and tablets can't open it.
      description:'You and your three best friends have one summer to get your band signed. After that, everybody has to get a real job. Nobody’s heard of you, and the car isn’t even yours.',
      previews:[
        {image:'long-shots-video.jpg',video:'assets/long-shots.mp4',alt:'Playing songs with the band, from a borrowed car to a packed basement'},
        {image:'long-shots-song.jpg',alt:'Hitting the notes while the four of them sing in the car'},
        {image:'long-shots-booth.jpg',alt:'The band in a diner booth, shaking out an empty wallet'},
        {image:'long-shots-napkin.jpg',alt:'Tyler as a rock star with eight arms, drawn on a napkin for his mom'},
        {image:'long-shots-headbang.jpg',alt:'All four of them singing at the top of their lungs in the wagon'},
        {image:'long-shots-road.jpg',alt:'Playing on the highway at night, past billboards of their own faces'},
        {image:'long-shots-laugh.jpg',alt:'June on the phone while the band tries very hard not to laugh'},
        {image:'long-shots-fight.jpg',alt:'Choosing a fighter: Wes, Cal and Tyler are terrified, Mo is in love'},
        {image:'long-shots-canoe.jpg',alt:'Mo and Cal holding down a canoe on top of a couch on top of the car'}
      ]
    },
    {
      id:'gas-money', name:'Gas Money',
      type:'Album', status:'finished',
      cover:'gas-money-cover.jpg', artwork:'gas', coverPreview:false,
      platform:'10 songs', players:'29 minutes', needs:'Explicit',
      description:'Ten songs by the band in The Long Shots. They called themselves Gas Money, mostly because they never had any.',
      // Each song has a picture, a small picture and an MP3 in assets, numbered in this order. The ZIP is made while it downloads.
      zip:{file:'gas-money.zip', mb:73},
      tracks:[
        {title:'Don’t Wait Up', shade:'13 10 20', length:164, mb:6.8},
        {title:'Your Second Favorite Guy', shade:'5 14 24', length:225, mb:9.3},
        {title:'Everybody Hates Her', shade:'23 10 26', length:138, mb:5.8},
        {title:'All We Got', shade:'18 8 6', length:164, mb:6.8},
        {title:'Don’t Make It Weird', shade:'11 7 24', length:160, mb:6.7},
        {title:'We Used to Hang Out', shade:'10 26 30', length:194, mb:8.0},
        {title:'Couldn’t Care Less', shade:'10 6 17', length:200, mb:8.2},
        {title:'Nothing to Do', shade:'42 27 18', length:142, mb:5.9},
        {title:'So Much for Potential', shade:'7 6 14', length:183, mb:7.6},
        {title:'Last Good Weekend', shade:'8 7 26', length:168, mb:7.0}
      ]
    },
    {
      id:'stardust-sketchbook', name:'Stardust Sketchbook',
      type:'Puzzle game', status:'Beta',
      cover:'stardust-cover.jpg', artwork:'stardust',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/stardust-sketchbook/index.html', platform:'Desktop & mobile', players:'Solo', needs:'Sideways on phones',
      description:'You take your sketch journal everywhere. During the day, you draw the little things you want to remember. At night, you lie back in the grass, reach up, and draw them again, one star at a time.',
      made:{text:'Made for Trijam #405, a three-hour game jam.', link:'See it on itch.io', url:'https://madeatoddhours.itch.io/stardust-sketchbook'},
      previews:[
        {image:'stardust-video.jpg',video:'assets/stardust.mp4',alt:'Reading a journal page about a sailboat, then drawing it in the sky with stars, followed by a cabin, a balloon and a swan'},
        {image:'stardust-journal.jpg',alt:'A journal page about a runaway kite, with a pencil drawing'},
        {image:'stardust-cabin.jpg',alt:'A finished little cabin made of gold, blue and white stars'},
        {image:'stardust-fish.jpg',alt:'A finished fish made of stars'},
        {image:'stardust-balloon.jpg',alt:'A finished hot-air balloon made of stars'},
        {image:'stardust-swan.jpg',alt:'A finished swan made of stars, gliding on the water'}
      ]
    },
    {
      id:'dapper-dan', name:'Dapper Dan Doesn’t Want to Get Bullied Again',
      type:'Comedy game', status:'Beta',
      cover:'dapper-dan-cover.jpg', artwork:'dan',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/dapper-dan/index.html', platform:'Desktop & mobile', players:'Solo', needs:'Brief flashes',
      description:'Dan finally found an apartment he can afford, and the electricity is included 95% of the day. The other 5% is when he’s getting ready. You’ve got one minute to make him look like the photo, and the neighbors are already outside.',
      previews:[
        {image:'dapper-dan-video.jpg',video:'assets/dapper-dan.mp4',alt:'Getting Dan ready for a pirate cruise in the dark, then sending him out to three laughing neighbors'},
        {image:'dapper-dan-brief.jpg',alt:'A photo of how Dan should look for his job interview'},
        {image:'dapper-dan-mirror.jpg',alt:'Dan at the bathroom mirror with wild hair, stubble and zits, just before the lights go out'},
        {image:'dapper-dan-cat.jpg',alt:'A black cat stealing the comb in the dark, with only Dan’s eyes showing'},
        {image:'dapper-dan-wardrobe.jpg',alt:'Choosing clothes from a dim wardrobe with 58 seconds left'},
        {image:'dapper-dan-neighbors.jpg',alt:'The neighbors laughing at Dan, who left for a pirate cruise in his underwear'},
        {image:'dapper-dan-landlord.jpg',alt:'The landlord handing over the keys and admitting the power is on 95% of the day'},
        {image:'dapper-dan-mornings.jpg',alt:'Ten of the twenty mornings, from a job interview to a battle of the bands'}
      ]
    },
    {
      id:'the-flesh-we-owe', name:'The Flesh We Owe',
      type:'Action game', status:'Beta',
      cover:'flesh-cover.jpg', artwork:'flesh',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/the-flesh-we-owe/index.html', platform:'Desktop only', players:'Solo', controller:true, mature:true, computerOnly:true, // Phones and tablets can't open it.
      description:'Forty years ago, they hanged you for sparing your sister the knife. Tonight you claw your way out of the ground, and the first words out of your mouth are in her voice. She needs one more thing from you.',
      previews:[
        {image:'flesh-video.jpg',video:'assets/flesh.mp4',alt:'Fighting and climbing through a gothic city, a drowned court, a paper theatre and a winter orchard'},
        {image:'flesh-road.jpg',alt:'Sending a guard’s stolen blow down the road under a red moon'},
        {image:'flesh-hand.jpg',alt:'Riding a giant hand up over the rooftops'},
        {image:'flesh-ring.jpg',alt:'Jumping past a wedding ring as big as a house, with a candle burning inside'},
        {image:'flesh-butcher.jpg',alt:'Fighting a giant butcher in the rain'},
        {image:'flesh-diver.jpg',alt:'Standing on a raft of bubbles above a diver with two air hoses'},
        {image:'flesh-plate.jpg',alt:'Running through a sunlit hall with a drowned city upside down beneath it'},
        {image:'flesh-theatre.jpg',alt:'Climbing the shadows in a paper theatre'},
        {image:'flesh-kite.jpg',alt:'Flying a kite at sunset while two shadows fight on the ground'}
      ]
    },
    {
      id:'wornline-rally', name:'Wornline Rally',
      type:'Racing game', status:'Beta',
      cover:'wornline-cover.jpg', artwork:'rally',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/wornline-rally/', platform:'Desktop only', players:'Solo or with friends', controller:true, computerOnly:true, // Phones and tablets can't open it.
      description:'Thirteen roads, twenty cars, and up to fifteen people who want the same corner you do. Every lap digs the road up a little more, so the line that worked on lap one might not be there on lap three.',
      previews:[
        {image:'wornline-video.jpg',video:'assets/wornline.mp4',alt:'Rally cars racing through a forest, snow, an old town, a night road and a desert'},
        {image:'wornline-town.jpg',alt:'Racing down a cobbled street between the houses of an old town'},
        {image:'wornline-snow.jpg',alt:'Sliding through a bend in deep snow'},
        {image:'wornline-canyon.jpg',alt:'A pack of cars in a long bend above a red canyon'},
        {image:'wornline-night.jpg',alt:'Racing at dusk between lanterns and a red gate'},
        {image:'wornline-docks.jpg',alt:'Braking for a bend in the rain at the docks'},
        {image:'wornline-lakes.jpg',alt:'Dust trails on a gravel road through an autumn forest'},
        {image:'wornline-cars.jpg',alt:'Choosing one of twenty cars'}
      ]
    },
    {
      id:'drift', name:'Drift',
      type:'Survival game', status:'Beta',
      cover:'drift-cover.jpg', artwork:'drift',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/drift/index.html', platform:'Desktop only', players:'Solo', computerOnly:true, // Phones and tablets can't open it.
      description:'You wake up in the middle of the night, in the middle of the forest, cold and alone. Home is out there somewhere. You just have to find it before the sun comes up.',
      previews:[
        {image:'drift-video.jpg',video:'assets/drift.mp4',alt:'Walking through a snowy forest at night with a lantern'},
        {image:'drift-wolves.jpg',alt:'Wolves circling at the edge of the lantern light'},
        {image:'drift-campfire.jpg',alt:'Warming up by a campfire beside an orange tent'},
        {image:'drift-log-cabin.jpg',alt:'Coming up to a snowed-in log cabin'},
        {image:'drift-farmhouse.jpg',alt:'Searching an empty farmhouse by lantern light'},
        {image:'drift-blizzard.jpg',alt:'Walking into a blizzard'}
      ]
    },
    {
      id:'unfit-for-purpose', name:'Unfit for Purpose',
      type:'Party game', status:'Beta',
      cover:'unfit.jpg', artwork:'unfit',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/unfit-for-purpose/index.html', platform:'Desktop & mobile', players:'Solo or with friends', controller:true,
      description:'You show up to the village games with a banana, a grand piano and a fainting goat. Nobody’s told you what they’re for. Luckily, your friends didn’t come prepared either.',
      previews:[
        {image:'unfit-video.jpg',video:'assets/unfit.mp4',alt:'Grabbing junk, building something with it, and finding out what it was for'},
        {image:'unfit-build.jpg',alt:'Building an aircraft from an ironing board, a door, a plunger and a fruit bat'},
        {image:'unfit-pier.jpg',alt:'Gliding off the pier on an ironing board with two umbrellas'},
        {image:'unfit-derby.jpg',alt:'Swinging a bat made from a spring and a bowling ball'},
        {image:'unfit-dunk.jpg',alt:'Dunking a biscuit head first into a giant cup of tea'},
        {image:'unfit-maze.jpg',alt:'Creeping through a hedge maze at night with a goose around the corner'},
        {image:'unfit-bedtime.jpg',alt:'Holding up a bed while a hippo falls asleep on it'},
        {image:'unfit-parade.jpg',alt:'A marching band of hens leading the winner’s parade'}
      ]
    },
    {
      id:'battle-dice-blitz', name:'Battle Dice Blitz',
      type:'Dice game', status:'Beta',
      cover:'battle-dice-cover.jpg', artwork:'dice',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/battle-dice-blitz/index.html', platform:'Desktop & mobile', players:'Solo or with friends',
      description:'You’ve got four good dice and a plan. So does everybody else at the table. The gold one in the middle belongs to all of you, and nobody’s going to leave it alone.',
      previews:[
        {image:'battle-dice-video.jpg',video:'assets/battle-dice.mp4',alt:'Rolling four sixes, fighting over the gold die, and taking the trophy'},
        {image:'battle-dice-wild.jpg',alt:'Turning the gold die into a six for five of a kind'},
        {image:'battle-dice-powers.jpg',alt:'Three gold powers to choose from in a Gold Blitz'},
        {image:'battle-dice-steal.jpg',alt:'Stealing a five from another player'},
        {image:'battle-dice-phones.jpg',alt:'Three phones playing the same game'},
        {image:'battle-dice-table.jpg',alt:'Six players showing their dice at the same time'},
        {image:'battle-dice-score.jpg',alt:'Taking fifty points for five of a kind'},
        {image:'battle-dice-trophy.jpg',alt:'The winner’s trophy in a shower of confetti'}
      ]
    },
    {
      id:'reelspin', name:'Reelspin',
      type:'Movie picker', status:'finished',
      cover:'reelspin-logo.jpg', // The title is part of the cover.
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Spin', url:'https://reelspin.madeatoddhours.com/', platform:'Desktop & mobile', needs:'Needs a free TMDB key',
      description:'You’ve got two hours, nine streaming services, and somebody on the couch who’s fine with whatever. Say what you’re in the mood for, give it a spin, and watch what it lands on.',
      previews:[
        {image:'reelspin-spin.jpg',video:'assets/reelspin-spin.mp4',alt:'Setting a minimum rating and spinning a row of movie posters until it lands on one'},
        {image:'reelspin-source-code.jpg',alt:'Source Code, picked from thrillers rated 7 or higher on IMDb, with its scores and where to stream it'},
        {image:'reelspin-thor.jpg',alt:'Thor: Ragnarok, picked from movies rated 85% or higher on Rotten Tomatoes'}
      ]
    }
  ]
}
