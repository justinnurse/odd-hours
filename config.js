window.oddHours = {
  koFi: 'https://ko-fi.com/madeatoddhours',
  // Projects appear in this order.
  // Status can be 'active', 'finished', 'experiment' or a custom label like '20% complete'.
  projects: [
    {
      id:'unfit-for-purpose', name:'Unfit for Purpose',
      type:'Party game', status:'50% complete',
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
      type:'Rhythm game', status:'20% complete',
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
      type:'Survival game', status:'Finishing touches',
      cover:'drift.jpg', artwork:'drift',
      coverPreview:false, // Keeps the cover out of the row of previews.
      action:'Play', url:'play/drift/index.html', platform:'Browser only',
      description:'You wake up in the middle of the night, in the middle of the forest, cold and alone. Home is out there somewhere. You just have to find it before the sun comes up.',
      previews:[
        {image:'drift-video.jpg',video:'assets/drift.mp4',alt:'Walking through a snowy forest at night with a lantern'},
        {image:'drift-wolves.jpg',alt:'Wolves circling at the edge of the lantern light'},
        {image:'drift-campfire.jpg',alt:'Warming up by a campfire beside an orange tent'},
        {image:'drift-log-cabin.jpg',alt:'Coming up to a snowed-in log cabin'},
        {image:'drift-farmhouse.jpg',alt:'Searching an empty farmhouse by lantern light'},
        {image:'drift-blizzard.jpg',alt:'Walking into a blizzard'}
      ]
    }
  ]
}
