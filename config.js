// Add Drift's browser link when it's ready.
window.oddHours = {
  koFi: 'https://ko-fi.com/madeatoddhours',
  // Projects appear in this order. Status options are 'active', 'finished' and 'experiment'.
  projects: [
    {
      id:'unfit-for-purpose', name:'Unfit for Purpose',
      type:'Party game', status:'active',
      cover:'unfit.jpg', artwork:'unfit',
      action:'Play', url:'play/unfit-for-purpose/index.html', platform:'Browser · Solo or with friends',
      description:'Grab four pieces of junk off a conveyor belt. Only then do you find out what you’re supposed to build. Put your invention to the test against friends or a bunch of bots.',
      previews:[
        {image:'birdman.webp', video:'play/unfit-for-purpose/how/birdman.mp4', alt:'An umbrella-powered glider over the water'},
        {image:'derby.webp', video:'play/unfit-for-purpose/how/derby.mp4', alt:'A dinosaur lines up a swing with a homemade bat'},
        {image:'dunk.webp', video:'play/unfit-for-purpose/how/dunk.mp4', alt:'A very precarious spring over a cup of tea'}
      ]
    },
    {
      id:'the-long-shots', name:'The Long Shots',
      type:'Rhythm game', status:'active',
      cover:'longshots.webp', artwork:'band',
      action:'Play', url:'play/the-long-shots/index.html', platform:'Browser · Keyboard',
      description:'Play a garage band’s first show at prom, with June behind the camera. Hit the right chords to keep your bandmates in color. Miss a few and watch them fade back into pencil sketches.',
      previews:[
        {image:'on-stage.jpg',video:'assets/prom.mp4',alt:'The band on stage under the disco ball'},
        {image:'rehearsal.webp',alt:'A phone call interrupts rehearsal'},
        {image:'backstage.webp',alt:'Waiting behind the curtain at prom'}
      ]
    },
    {
      id:'drift', name:'Drift',
      type:'Survival game', status:'active',
      cover:'drift.jpg', artwork:'drift',
      action:'Play', url:'', platform:'Browser', pending:'Browser play coming soon',
      description:'You wake up in the snow at four in the morning. You have 24 minutes to get home before sunrise. Follow the roads, search empty cabins for something warm, and keep moving. Even when you stop to check the map, the clock keeps ticking.',
      previews:[
        {image:'drift.jpg',snow:true,alt:'Snow blowing through the forest at night'},
        {image:'in-the-snow.jpg',alt:'Waking up among the pines'},
        {image:'cabin.jpg',alt:'A light in the cabin window'},
        {image:'lodge.jpg',alt:'Inside the lodge by the fire'}
      ]
    }
  ]
}
