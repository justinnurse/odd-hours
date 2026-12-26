window.oddHours = {
  koFi: 'https://ko-fi.com/madeatoddhours',
  // Status can be 'active', 'finished', 'experiment' or a custom label like '20% complete'.
  projects: [
    {
      id:'drift', name:'Drift',
      type:'Survival game', status:'Finishing touches',
      cover:'drift-cover.jpg', artwork:'drift',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/drift/index.html', platform:'Desktop only', computerOnly:true, // Phones and tablets can't open it.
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
      id:'the-long-shots', name:'The Long Shots',
      type:'Rhythm game', status:'20% complete',
      cover:'longshots.webp', artwork:'band',
      pending:'Coming soon', platform:'Desktop only', computerOnly:true, // Not ready to play. Add action and url when it is.
      description:'Play a garage band’s first show at prom, with June behind the camera. Hit the right chords to keep your bandmates in color. Miss a few and watch them fade back into pencil sketches.',
      previews:[
        {image:'on-stage.jpg',video:'assets/prom.mp4',alt:'The band on stage under the disco ball'},
        {image:'rehearsal.webp',alt:'A phone call interrupts rehearsal'},
        {image:'backstage.webp',alt:'Waiting behind the curtain at prom'}
      ]
    },
    {
      id:'unfit-for-purpose', name:'Unfit for Purpose',
      type:'Party game', status:'70% complete',
      cover:'unfit.jpg', artwork:'unfit',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/unfit-for-purpose/index.html', platform:'Desktop & mobile · Solo or with friends',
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
      type:'Dice game', status:'New',
      cover:'battle-dice-cover.jpg', artwork:'dice',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/battle-dice-blitz/index.html', platform:'Desktop & mobile · Solo or with friends',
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
    }
  ]
}
