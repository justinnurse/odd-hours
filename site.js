const $ = query => document.querySelector(query)
const {projects, koFi} = window.oddHours
const support = $('#support')
const updates = $('#updates')
const modal = () => support.open || updates.open
const pointer = $('#pointer')
const collection = $('#collection')
const mobile = matchMedia('(max-width:1024px), (max-aspect-ratio:9/10), (max-width:1366px) and (pointer:coarse)')
const reduce = matchMedia('(prefers-reduced-motion:reduce)')
const pad = number=>String(number).padStart(2,'0')
const detail = $('#project')
const labels = {active:'In development', finished:'Finished', experiment:'Experiment'}
const mod = n => (n+projects.length)%projects.length
let index = 0

function node(tag, cls, text){
  const element = document.createElement(tag)
  if(cls) element.className = cls
  if(text) element.textContent = text
  return element
}
function cover(project){
  const art = node('div','cover '+(project.artwork || ''))
  const image = new Image()
  image.className='picture'
  image.src='assets/'+project.cover
  image.alt=project.name+' cover'
  art.append(image)
  const template = document.getElementById('art-'+project.artwork)
  if(template) art.append(template.content.cloneNode(true))
  return art
}
function card(project){
  const link = node('a','card')
  link.href='#'+project.id
  link.setAttribute('aria-label',project.name)
  const arrow = pointer.cloneNode(true)
  arrow.removeAttribute('id')
  link.append(cover(project),arrow)
  link.draggable=false
  return link
}
const cards = projects.map(card)
const stack = $('.stack')
stack.append(...cards)
$('#total').textContent=$('#length').textContent=pad(projects.length)
$('.switch').hidden=projects.length<2

function select(i, movement=0){
  index = mod(i)
  // Animate browsing, but snap into place when switching between the list and the deck.
  stack.classList.toggle('browsing',Boolean(movement))
  cards.forEach((el,n)=>{
    const before=el.dataset.slot
    const relative=mod(n-index)
    const after=relative===0?'front':relative===1?'below':relative===cards.length-1?'above':'away'
    el.tabIndex=mobile.matches || after==='front' ? 0 : -1
    el.inert=!mobile.matches && after==='away'
    el.dataset.slot=after
    el.style.zIndex=mobile.matches?'auto':after==='front'?3:before==='front'?2:1
    // Fade a wrapping cover while it passes beneath the center one.
    el.getAnimations().filter(a=>a.id==='wrap').forEach(a=>a.cancel())
    if(movement && !reduce.matches && !mobile.matches &&
       (before==='below' && after==='above' || before==='above' && after==='below')){
      el.animate([{opacity:1},{opacity:0,offset:.2},{opacity:0,offset:.5},{opacity:1}],
        {id:'wrap',duration:520,easing:'ease-out'})
    }
  })
  $('#position').textContent=pad(index+1)
  $('#picked').textContent=projects[index].name
}
function step(dir){
  const following = cards.includes(document.activeElement)
  select(index+dir,dir)
  if(following) cards[index].focus({preventScroll:true})
}
mobile.addEventListener('change',()=>select(index))
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)))
let until=0, distance=0, last=0
window.addEventListener('wheel',e=>{
  if(collection.hidden || support.open || mobile.matches || e.ctrlKey || document.body.scrollHeight>innerHeight+1)return
  const now=performance.now()
  if(now-last>140 || e.deltaY*distance<0) distance=0
  last=now
  if(now<until)return
  distance += e.deltaY*(e.deltaMode===1?22:1)
  if(Math.abs(distance)>28){
    step(Math.sign(distance))
    until=now+570
    distance=0
  }
},{passive:true})
let y0
stack.addEventListener('touchstart',e=>y0=e.touches[0].clientY,{passive:true})
stack.addEventListener('touchend',e=>{
  const d=y0-e.changedTouches[0].clientY
  if(!mobile.matches && Math.abs(d)>40)step(Math.sign(d))
},{passive:true})
document.addEventListener('keydown',e=>{
  if(modal() || expanded() || e.ctrlKey || e.metaKey || e.altKey)return
  if(e.key==='Escape' && collection.hidden){location.hash='home';return}
  if(collection.hidden || mobile.matches)return
  const dir = {ArrowUp:-1, ArrowLeft:-1, ArrowDown:1, ArrowRight:1}[e.key]
  if(dir){
    e.preventDefault()
    if(!e.repeat){
      step(dir)
      cards[index].focus({preventScroll:true})
    }
  }
  if(e.key==='Enter' && document.activeElement===document.body)location.hash=projects[index].id
})

document.querySelectorAll('.card').forEach(link=>{
  link.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch' || support.open)return
    pointer.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'
    pointer.classList.add('visible')
  })
  link.addEventListener('pointerleave',()=>pointer.classList.remove('visible'))
})

const feature = $('#feature')
const viewer = $('#viewer')
const motion = $('#motion')
let paused=reduce.matches, animation=null
const expanded=()=>viewer.open

// Three depths of windblown snow, drawn only while the scene is visible.
function snowfall(canvas){
  const ctx=canvas.getContext('2d')
  const particles=Array.from({length:390},(_,i)=>{
    const z = i<255 ? .45 : i<365 ? .85 : 1.6
    return {x:Math.random(),y:Math.random(),z,
      phase:Math.random()*Math.PI*2,r:(.3+Math.random()*.85)*z,
      speed:(18+Math.random()*42)*z}
  })
  let frame, last=0, time=0
  function draw(now){
    const dt=last?Math.min(.06,(now-last)/1000):0
    time+=dt
    last=now
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(w!==canvas.width || h!==canvas.height){
      canvas.width=w
      canvas.height=h
    }
    ctx.clearRect(0,0,w,h)
    const wind=56+24*Math.sin(time*.83)+18*Math.sin(1.6*time)
    ctx.lineCap='round'
    ctx.strokeStyle='#e2f4ff'
    for(const p of particles){
      const vx=-(wind+Math.sin(time+p.phase)*24)*p.z
      const vy=p.speed+9*Math.sin(time*1.4+p.phase)
      p.x=(p.x+dt*vx/(w+12)+1)%1
      p.y=(p.y+dt*vy/(h+12)+1)%1
      const x=p.x*(w+12)-6,y=p.y*(h+12)-6
      ctx.globalAlpha=(.19+.11*Math.sin(time+p.phase))*Math.min(p.z+0.4,1.35)
      ctx.lineWidth=p.r*1.55
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+vx*.028,y+vy*.028)
      ctx.stroke()
    }
    frame=requestAnimationFrame(draw)
  }
  return {
    start(){cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(draw)},
    stop(){cancelAnimationFrame(frame)}
  }
}
function togglePreview(play){
  motion.setAttribute('aria-label',play?'Pause preview':'Resume preview')
  motion.title=motion.getAttribute('aria-label')
  motion.querySelector('use').setAttribute('href',play?'#pause':'#resume')
}
function stopPreview(){
  animation?.stop()
  animation=null
  feature.replaceChildren()
}
function updatePlayback(){
  if(!animation)return
  const play=!paused && !document.hidden && !modal()
  togglePreview(play)
  if(play)animation.start()
  else animation.stop()
}
document.addEventListener('visibilitychange',updatePlayback)
reduce.addEventListener('change',()=>{
  paused=reduce.matches
  updatePlayback()
})
motion.onclick=()=>{
  paused=!paused
  updatePlayback()
}
function preview(item){
  stopPreview()
  feature.setAttribute('aria-label',item.alt)
  const picture=new Image()
  picture.src='assets/'+item.image
  picture.alt=item.alt
  feature.append(picture)
  if(item.video){
    const video=node('video')
    video.muted=true
    video.defaultMuted=true
    video.playsInline=true
    video.loop=true
    video.preload='none'
    video.setAttribute('aria-hidden','true')
    video.onplaying=()=>video.classList.add('playing')
    video.onerror=()=>{
      if(!video.isConnected)return
      motion.hidden=true
      video.remove()
      animation=null
    }
    video.src=item.video
    feature.append(video)
    animation={
      start:()=>video.play().catch(err=>{
        if(!video.isConnected || err.name==='AbortError')return
        paused=true
        togglePreview(false)
      }),
      stop:()=>video.pause()
    }
  }else if(item.snow){
    const flakes=node('canvas')
    flakes.setAttribute('aria-hidden','true')
    feature.append(flakes)
    animation=snowfall(flakes)
  }
  motion.hidden=!animation
  updatePlayback()
}

// An album plays on its own page. Each song's picture fills the page, and the row of pictures is the track list.
const sound=new Audio()
sound.preload='none'
const listen=$('#listen'), toggle=$('#toggle'), seek=$('#seek')
let album=null, song=0, seeking=false
const clock=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60))
function showTime(){
  const length=sound.duration||album?.tracks[song].length||0, at=seeking?seek.value*length:sound.currentTime
  if(!seeking)seek.value=length?at/length:0
  seek.style.setProperty('--at',seek.value*100+'%')
  seek.setAttribute('aria-valuetext',length?clock(at)+' of '+clock(length):'')
  $('#song-time').textContent=length?clock(at)+' / '+clock(length):''
}
function showSound(){
  const on=!sound.paused
  listen.querySelector('span').textContent=on?'Pause':'Listen'
  listen.querySelector('use').setAttribute('href',on?'#pause':'#resume')
  toggle.querySelector('use').setAttribute('href',on?'#pause':'#resume')
  toggle.title=on?'Pause':'Play'
  toggle.setAttribute('aria-label',toggle.title)
  detail.classList.toggle('playing',on)
}
function pick(i,play){
  song=i
  const track=album.tracks[i], file='assets/gas-money-'+pad(i+1)
  preview({image:file.slice(7)+'.jpg',alt:track.title})
  detail.style.setProperty('--shade',track.shade)
  $('#stills').childNodes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  $('#stills').childNodes[i].scrollIntoView({block:'nearest',inline:'nearest'})
  $('#song-title').textContent=track.title
  sound.src=file+'.mp3'
  const name=track.title.replaceAll('’',"'")
  $('#save-song').href=file+'.mp3'
  $('#save-song').download=pad(i+1)+' '+name+'.mp3'
  $('#save-song span').textContent=track.title+', '+Math.round(track.mb)+' MB'
  showTime()
  if(play)sound.play().catch(()=>{})
  if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:track.title,artist:album.name,album:album.name,artwork:[{src:'assets/gas-money-album.jpg',sizes:'1500x1500',type:'image/jpeg'}]})
}
function renderAlbum(project){
  sound.pause()
  album=project.tracks?project:null
  $('#player').hidden=toggle.hidden=!album
  closeSave()
  detail.classList.toggle('album',Boolean(album))
  detail.style.removeProperty('--shade')
  if(!album)return
  $('#save-all').href='assets/'+album.zip.file
  $('#save-all').download=album.name+'.zip'
  $('#save-all span').textContent=album.tracks.length+' songs in a ZIP, '+album.zip.mb+' MB'
  $('#stills').hidden=false
  $('#stills').replaceChildren(...album.tracks.map((track,i)=>{
    const button=node('button'), thumb=new Image()
    thumb.alt=''
    thumb.src='assets/gas-money-'+pad(i+1)+'-small.jpg'
    button.title=track.title
    button.setAttribute('aria-label',track.title)
    button.append(thumb)
    button.onclick=()=>i===song && sound.src && !sound.paused ? null : pick(i,true)
    return button
  }))
  pick(0,false)
}
listen.onclick=toggle.onclick=()=>sound.paused?sound.play().catch(()=>{}):sound.pause()
// Download offers the song that's on, or all of them.
const saveOpen=$('#save-open'), saveMenu=$('#save-menu')
function closeSave(){saveMenu.hidden=true;saveOpen.setAttribute('aria-expanded','false')}
saveOpen.onclick=()=>{saveMenu.hidden=!saveMenu.hidden;saveOpen.setAttribute('aria-expanded',String(!saveMenu.hidden))}
saveMenu.onclick=()=>setTimeout(closeSave)
addEventListener('pointerdown',e=>{if(!saveMenu.hidden && !$('#save').contains(e.target))closeSave()})
addEventListener('keydown',e=>{
  if(e.key!=='Escape' || saveMenu.hidden)return
  e.preventDefault();e.stopPropagation()
  closeSave();saveOpen.focus()
},true)
for(const event of ['play','pause'])sound.addEventListener(event,showSound)
for(const event of ['timeupdate','loadedmetadata','emptied'])sound.addEventListener(event,showTime)
sound.addEventListener('ended',()=>pick((song+1)%album.tracks.length,song+1<album.tracks.length))
seek.oninput=()=>{seeking=true;showTime()}
seek.onchange=()=>{if(sound.duration)sound.currentTime=seek.value*sound.duration;seeking=false;showTime()}
if('mediaSession' in navigator){
  navigator.mediaSession.setActionHandler('nexttrack',()=>album && pick((song+1)%album.tracks.length,true))
  navigator.mediaSession.setActionHandler('previoustrack',()=>album && pick((song+album.tracks.length-1)%album.tracks.length,true))
}

function renderPreviews(project){
  const items=[...(project.previews||[])]
  if(project.coverPreview!==false && !items.some(p=>p.image===project.cover))items.push({image:project.cover,alt:project.name+' cover'})
  const thumbs=items.map((item,i)=>{
    const button=node('button')
    button.setAttribute('aria-label',item.alt)
    const thumb=new Image()
    thumb.alt=''
    thumb.src='assets/'+item.image
    button.append(thumb)
    if(item.video || item.snow)button.classList.add('moving')
    button.onclick=()=>{
      if(button.getAttribute('aria-pressed')==='true')return
      preview(item)
      thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
    }
    return button
  })
  $('#stills').replaceChildren(...thumbs)
  $('#stills').hidden=thumbs.length===1
  thumbs[0].click()
}

// Keep the same media and playback position when opening the uncropped view.
const controls=$('.media-controls')
function moveMedia(parent,element){
  if(parent.moveBefore)parent.moveBefore(element,null)
  else parent.append(element)
}
function closeViewer(){
  moveMedia($('.project-media'),feature)
  $('.media-foot').prepend(controls)
  $('#enlarge').hidden=false
  viewer.close()
  updatePlayback()
}
$('#enlarge').onclick=()=>{
  $('#enlarge').hidden=true
  moveMedia(viewer,feature)
  viewer.append(controls)
  viewer.showModal()
  updatePlayback()
}
$('#viewer .close').onclick=closeViewer
viewer.oncancel=e=>{ e.preventDefault();closeViewer() }
viewer.onclick=e=>{if(e.target===viewer)closeViewer()}

// Notes live in assets/updates.json, newest first. The link stays hidden for a project without any.
let notes={}
const day=date=>{
  const [year,month,number]=date.split('-').map(Number)
  const options={month:'short',day:'numeric'}
  if(year!==new Date().getFullYear())options.year='numeric'
  return new Date(year,month-1,number).toLocaleDateString('en-US',options)
}
function offerUpdates(){
  $('#show-updates').hidden=!notes[projects[index].id]?.length
}
fetch('assets/updates.json').then(r=>r.ok?r.json():{}).then(found=>{
  notes=found
  offerUpdates()
}).catch(()=>{})
// Feedback opens an email with the project's name in the subject.
const inbox=['hello','madeatoddhours.com'].join('@') // In two parts, so programs that collect addresses for spam don't find it.
function offerFeedback(project){
  const link=$('#feedback')
  link.textContent='Feedback'
  link.setAttribute('aria-label','Feedback on '+project.name)
  link.href=`mailto:${inbox}?subject=${encodeURIComponent('Feedback on '+project.name)}`
}
$('#feedback').onclick=()=>{
  // Without an email program nothing opens and this page keeps the focus. Then the link shows the address itself.
  const project=projects[index]
  let opened=false
  const left=()=>{opened=true}
  addEventListener('blur',left)
  setTimeout(()=>{
    removeEventListener('blur',left)
    if(opened || document.hidden || projects[index]!==project)return
    $('#feedback').textContent=inbox
    $('#feedback').removeAttribute('aria-label')
  },1500)
}
$('#show-updates').onclick=()=>{
  const project=projects[index]
  $('#updates-heading').textContent=project.name+' updates'
  $('#log').replaceChildren(...notes[project.id].map(entry=>{
    const group=node('section')
    const date=node('h3')
    const time=node('time','',day(entry.date))
    time.dateTime=entry.date
    date.append(time)
    const list=node('ul')
    list.append(...entry.notes.map(text=>node('li','',text)))
    group.append(date,list)
    return group
  }))
  updates.showModal()
  $('#log').scrollTop=0
  updatePlayback()
}

function showProject(project){
  index=projects.indexOf(project)
  const heading=$('#project-heading')
  const title=document.getElementById('art-'+project.artwork)
  heading.setAttribute('aria-label',project.name)
  heading.replaceChildren(title ? title.content.cloneNode(true) : project.name)
  detail.dataset.artwork=project.artwork || ''
  $('#description').textContent=project.description
  const made=$('#made')
  made.hidden=!project.made
  if(project.made){
    made.firstElementChild.textContent=project.made.text
    made.lastElementChild.textContent=project.made.link
    made.lastElementChild.href=project.made.url
  }
  $('#status').textContent=labels[project.status] || project.status || ''
  // Always in this order. Anything a project doesn't have is left out.
  const facts=[project.type,project.platform,project.players,project.controller && 'Controller support',project.mature && 'Mature',project.needs]
  $('#platform').replaceChildren(...facts.filter(Boolean).flatMap(fact=>[node('span','',fact),' ']))
  // Without a link the button stays, greyed out, and says why.
  const elsewhere=project.computerOnly && window.handheld
  const url=!elsewhere && project.url
  const play=$('#play')
  play.hidden=!project.url && !project.pending
  $('#play span').textContent=!project.url ? project.pending : elsewhere ? 'Play on a computer' : project.action || 'View'
  if(url){
    play.href=url
    play.removeAttribute('role')
    play.removeAttribute('aria-disabled')
  }else{
    play.removeAttribute('href')
    play.setAttribute('role','link')
    play.setAttribute('aria-disabled','true')
  }
  renderAlbum(project)
  if(!project.tracks)renderPreviews(project)
  offerUpdates()
  offerFeedback(project)
  $('#next-project').hidden=projects.length<2
  $('#next-project').href='#'+projects[mod(index+1)].id
}
// On the scrolling list, the header leads to the introduction. Back returns to the card.
let viaHeader=false
document.querySelectorAll('header a[href="#home"]').forEach(link=>{
  link.addEventListener('click',e=>{
    viaHeader=!detail.hidden && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
  })
})
function route(initial=false){
  const restoreCard=!detail.hidden && !(viaHeader && mobile.matches)
  viaHeader=false
  const slug = location.hash.slice(1)
  if(slug==='about')history.replaceState(history.state,'','#home')
  const project = projects.find(p=>p.id===slug)
  if(expanded())closeViewer()
  if(!project){stopPreview();sound.pause()}
  document.body.classList.toggle('immersive',Boolean(project))
  const variant=project?'#night':''
  const logo=$('.home img')
  if(logo.getAttribute('src')!=='assets/odd-hours-clock.svg'+variant){
    $('.home source').srcset='assets/odd-hours-still.svg'+variant
    logo.src='assets/odd-hours-clock.svg'+variant
  }
  collection.hidden=Boolean(project)
  detail.hidden=!project
  pointer.classList.remove('visible')
  if(support.open) support.close()
  if(updates.open) updates.close()
  if(project) $('.nav-projects').removeAttribute('aria-current')
  else $('.nav-projects').setAttribute('aria-current','page')
  document.title=(project?.name || 'Projects')+' — Odd Hours'
  if(project)showProject(project)
  select(index)
  window.scrollTo(0,0)
  if(!initial){
    const target=project ? $('#project-heading') : restoreCard ? cards[index] : $('.nav-projects')
    target.focus({preventScroll:true})
    if(!project && restoreCard && mobile.matches)target.scrollIntoView({block:"nearest"})
  }
}
addEventListener('hashchange',()=>route())
route(true)

if(/^https:\/\/ko-fi\.com\/[a-z0-9_-]+\/?$/i.test(koFi)){
  $('#pending').hidden=true
  $('#kofi').href=koFi
  $('#kofi').hidden=false
}
document.querySelectorAll('[data-support]').forEach(button=>button.onclick=()=>{support.showModal();updatePlayback()})
for(const dialog of [support,updates]){
  dialog.onclose=updatePlayback
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.onclick=e=>{
    const rect=dialog.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()
  }
}
$('#share').onclick=async ()=>{
  const link=new URL(location.href)
  if(!location.hash)link.hash='home'
  try{
    await navigator.clipboard.writeText(link.href)
    $('#share').firstChild.data='Copied! '
    $('#copied').textContent='Link copied'
    setTimeout(()=>{$('#share').firstChild.data='Copy link ';$('#copied').textContent=''},2000)
  }catch{
    window.prompt('Copy this link',link.href)
  }
}
