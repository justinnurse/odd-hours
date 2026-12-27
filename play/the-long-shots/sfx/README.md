# The sounds of GAS MONEY

Every noise that isn't the record. Made by `gasmoney/tools/sfx/*.py` (run `build.sh`), played by `src/core/sfx.js`. Listen to them all at `labs/sounds.html`.

- Effects peak at -6 dB; rooms sit around -28 LUFS. "Loudness" is the loudest half second.
- A name ending in _1, _2 … is one of several takes: play it without the number and it picks one, never the same twice running.
- **in key** = tuned to the song (`sfx.key('dontwait')`). **loop** = plays round without a seam.
- Where they come from: `src/*.flac` are generated recordings (Seed Audio), talking notes and some drums are cut from the band's own separated recordings, crowd noises from the older game's files, the rest is made from scratch.

## The wagon

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `wagon_cold_start` | 11.2 | -13.1 | Turns the key: cranks, dies, silence, cranks again, nearly gives up, catches (at about 7 s), settles. Fade the idle loop in from 9 s. |
| `wagon_start` | 4.9 | -13.1 | The ordinary start: a short crank, catches at about 1.2 s. Idle loop in from 3 s. |
| `engine_idle` | 10.213 loop | -27.0 | Parked, engine running, heard from the seats. Limps once a beat; give it the next song's speed. |
| `engine_drive` | 20.028 loop | -27.0 | On the road at night, from inside. |
| `wagon_dying` | 10.35 | -13.1 | The tank runs dry: stumbles, one last surge at 3 s, gone at 5.5 s, rolls to a stop on gravel at 9.4 s. |
| `engine_cooling` | 12.0 loop | -40.7 | Parked, engine off: the metal ticking as it cools. Between songs. |
| `door_wes` | 1.18 | -21.0 | Wes: soft. He'd rather nobody noticed. |
| `door_cal` | 1.65 | -15.4 | Cal: far too hard. The window complains. |
| `door_tyler` | 1.54 | -19.5 | Tyler: it did not shut. Again. Then a little fill on the roof. |
| `door_mo` | 2.1 | -15.9 | Mo: gentle, enormous. The whole car sinks. |
| `horn` | 1.43 | -15.0 | The horn, tired. It sags. |
| `horn_short` | 0.68 | -17.0 | Two of these make a polite honk. |
| `tick` | 0.16 | -30.0 | Indicator, first half. Also the timing test. |
| `tock` | 0.16 | -30.0 | Indicator, second half. |
| `wiper_out` | 0.62 | -26.0 | One wiper stroke, out. Knocks at 0.47 s: start it 0.47 s before the beat. |
| `wiper_back` | 0.62 | -26.0 | And back. |
| `glovebox_open` | 0.76 | -20.1 | The glovebox drops open. |
| `glovebox_close` | 0.98 | -20.6 | Shut. It takes two goes. |
| `key_in` | 0.52 | -25.6 | Key into the ignition. |
| `key_turn` | 0.32 | -24.9 | Key turned one click: the dash lights up. Menu yes. |

## Playing

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `powerup` | 3.1 | -13.0 | Power-up: the engine opens right up. Peaks around 1.5 s. |
| `perfect` | 0.11 | -34.0 | A perfect hit. Barely there. Climbs four notes of the song's key as the run goes on. **in key** |
| `streak` | 1.23 | -25.0 | A run worth noticing: three harmonics, up. **in key** |
| `dice` | 0.2 | -28.0 | The multiplier turns over. |
| `in_wes` | 1.12 | -24.0 | Wes is back: a finger along the string, one clean harmonic. **in key** |
| `in_cal` | 0.41 | -24.0 | Cal is back: he breathes in. |
| `in_tyler` | 0.74 | -23.5 | Tyler is back: a flam and a tap. |
| `in_mo` | 0.74 | -21.0 | Mo is back: slides up into the note. **in key** |
| `plug_pulled` | 0.9 | -18.1 | A plug pulled out of the wall. The hum falls over. |
| `amp_hum` | 4.0 loop | -31.0 | An amp left on, nobody playing. |
| `amp_pop` | 0.35 | -20.6 | The amp switched on. |
| `phone_buzz` | 2.0 loop | -24.2 | A phone buzzing on a table. Two buzzes, two beats off; runs at the song's speed. |
| `phone_buzz_once` | 0.52 | -22.0 | One buzz. |
| `snoring` | 12.8 loop | -31.7 | Wes, asleep. Two breaths, then the same again, eight beats each. |
| `photo_smack` | 0.32 | -19.7 | A gem smacks into June's photo. |
| `card_crack_1` | 0.28 | -22.5 | The score card takes a hit. |
| `card_crack_2` | 0.28 | -23.4 | The score card takes a hit. |
| `card_crack_3` | 0.28 | -22.8 | The score card takes a hit. |
| `card_shatter` | 2.72 | -14.3 | The score card, smashed to bits. |
| `clap_one` | 7.38 | -26.6 | One person clapping, in an empty basement. Eight claps. |
| `miss_wes_1` | 0.2 | -21.7 | Wes blows it: a dead, muffled string. |
| `miss_wes_2` | 0.3 | -20.0 | Wes blows it: chk-a, nothing but muted strings. |
| `miss_wes_3` | 0.36 | -21.0 | Wes blows it: an open string next to the right one. Sour. |
| `miss_wes_4` | 0.34 | -20.0 | Wes blows it: the whole chord slides off the neck. |
| `miss_wes_5` | 0.34 | -20.0 | Wes blows it: thud, then the wrong string goes plink. |
| `miss_mo_1` | 0.3 | -19.8 | Mo blows it: clank. The string hits the fret and buzzes. |
| `miss_mo_2` | 0.36 | -19.5 | Mo blows it: a long, loose buzz. |
| `miss_mo_3` | 0.2 | -20.3 | Mo blows it: he pulls it and it snaps back. |
| `miss_mo_4` | 0.34 | -19.3 | Mo blows it: two clanks, one finger. |
| `miss_mo_5` | 0.3 | -19.1 | Mo blows it: clank, and it droops. |
| `miss_tyler_1` | 0.2 | -23.9 | Tyler blows it: the rim, not the drum. |
| `miss_tyler_2` | 0.62 | -21.1 | Tyler blows it: the rim, and the stick clatters away. |
| `miss_tyler_3` | 0.26 | -21.8 | Tyler blows it: his sticks hit each other. |
| `miss_tyler_4` | 0.3 | -22.6 | Tyler blows it: he hits the cymbal stand. |
| `miss_tyler_5` | 0.5 | -21.1 | Tyler blows it: a stick on the floor. |
| `miss_cal_1` | 0.28 | -20.0 | Cal blows it: his voice cracks. |
| `miss_cal_2` | 0.26 | -20.0 | Cal blows it: it cracks the other way. |
| `miss_cal_3` | 0.3 | -20.0 | Cal blows it: he swallows the word. |
| `miss_cal_4` | 0.29 | -20.0 | Cal blows it: it breaks twice. |
| `miss_cal_5` | 0.3 | -20.0 | Cal blows it: it goes to gravel. |

## Talking

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `talk_wes` | 1.59 | -17.8 | Wes: single muted guitar notes from the band's own guitar. |
| `talk_mo` | 2.37 | -17.1 | Mo: round, short bass notes from the band's own bass. |
| `talk_dad` | 3.17 | -18.5 | Mo's dad: the same bass an octave down, and better. |
| `talk_tyler` | 1.92 | -19.1 | Tyler: toms and rim from his own kit, and two sticks. |
| `talk_cal` | 5.8 | -18.0 | Cal: short open bits of his own singing. The vowel follows the word. |
| `talk_june` | 1.81 | -21.8 | June: film winding on, and the shutter to finish. |
| `talk_bex` | 4.17 | -18.0 | Bex: a cowbell. One crash when she has really had it. |
| `talk_trent` | 1.31 | -20.2 | Trent: his own car's horn, very small and friendly. |
| `talk_carla` | 1.7 | -19.5 | Carla: a tape measure. It snaps shut at the end of a sentence. |
| `talk_mom` | 2.61 | -20.3 | Tyler's mom: a spoon on a cup, a pan, the counter. |
| `talk_dane` | 3.9 | -25.0 | Dane: a triangle. |
| `talk_ray` | 2.15 | -20.5 | Ray: a wrench put down, again and again. |
| `talk_typed` | 1.7 | -23.1 | Typed words: a typewriter, and its bell at the end. |
| `talk_phone` | 0.95 | -20.2 | Voices down a wire: the label's machine, the radio. |

## Paper and money

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `envelope` | 1.58 | -24.0 | A letter slides out of the envelope. |
| `bills_1` | 0.37 | -24.0 | A few bills put down. |
| `bills_2` | 0.45 | -24.2 | A few bills put down. |
| `bills_3` | 0.27 | -24.4 | A few bills put down. |
| `bills_count` | 2.6 | -22.3 | Money counted, fast. |
| `coin_1` | 0.78 | -23.0 | A coin lands. |
| `coin_2` | 0.67 | -23.0 | A coin lands. |
| `coin_3` | 0.83 | -23.0 | A coin lands. |
| `coin_4` | 0.62 | -23.0 | A coin lands. |
| `coin_5` | 0.99 | -23.0 | A coin lands, and spins. |
| `coin_6` | 0.9 | -23.0 | A coin lands. |
| `pen_biro` | 2.57 | -28.2 | A ballpoint, writing (Wes, Mo). |
| `pen_marker` | 1.9 | -26.0 | A marker, squeaking (Cal, June). |
| `pen_pencil` | 2.14 | -27.0 | A pencil (Tyler, Ray). |
| `pen_crayon` | 1.25 | -26.0 | A crayon (anyone under pressure). |
| `paper_tear` | 1.91 | -20.0 | Paper torn in half, slowly. |
| `paper_rip` | 0.77 | -19.0 | A quick rip. |
| `stamp` | 0.43 | -20.3 | The rubber stamp. Heavy. |
| `sticker_1` | 0.29 | -23.9 | A sticker slapped on. |
| `sticker_2` | 0.28 | -21.8 | A sticker slapped on. |

## Radio and tape

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `tape_in` | 1.51 | -23.2 | A cassette pushed in until it catches. |
| `tape_play` | 0.27 | -21.2 | Play: the button, the clunk. |
| `tape_stop` | 0.26 | -21.2 | Stop. Also menu back. |
| `tape_out` | 1.07 | -21.3 | Eject. |
| `tape_hiss` | 6.035 loop | -40.0 | A tape running with nothing on it. Very quiet. |
| `radio_static` | 7.967 loop | -30.0 | Between stations. |
| `radio_tune_1` | 0.55 | -22.0 | Tuning past a station. |
| `radio_tune_2` | 0.8 | -22.0 | Tuning past a station. |
| `radio_tune_3` | 1.15 | -22.0 | Tuning past a station. |
| `radio_lock` | 0.62 | -20.0 | Found it: the hiss shuts and the station is there. **in key** |

## Rooms

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `crickets` | 16.0 loop | -29.9 | A street at night: crickets, near and far. |
| `far_dog` | 3.36 | -31.0 | A dog, streets away. |
| `far_car` | 5.0 | -31.0 | A car goes by, two streets over. |
| `far_truck` | 8.0 | -29.0 | A truck on the highway. |
| `bulb` | 10.0 loop | -32.1 | The garage: one bulb humming. |
| `radio_far` | 14.006 loop | -34.9 | A radio two rooms away. No words. |
| `wrench_1` | 1.24 | -28.0 | A wrench put down. |
| `wrench_2` | 1.24 | -28.0 | Something metal turned twice and dropped. |
| `rain_roof` | 24.018 loop | -28.0 | Rain on the roof of a parked car, from inside. |
| `rain_out` | 18.02 loop | -30.8 | Rain outside a building. |
| `lanes` | 12.0 loop | -31.2 | A bowling alley with nobody on it: machines, air. |
| `bowl_strike` | 4.3 | -14.1 | The ball goes down the lane: strike at 3.2 s. |
| `bowl_roll` | 3.18 | -22.0 | Just the ball rolling away. |
| `bowl_pins` | 1.43 | -14.8 | Just the pins. |
| `bowl_near` | 2.41 | -18.1 | Near miss: one pin wobbles at 1.5 s, and goes over. |
| `far_strike_1` | 3.28 | -28.0 | Pins falling, behind a wall. |
| `far_strike_2` | 2.5 | -29.0 | Somebody else's spare. |
| `wash_brushes` | 10.001 loop | -21.0 | Car wash: the big brushes, from inside the car. |
| `wash_spray` | 8.01 loop | -24.0 | Car wash: water jets on the roof. |
| `coin_slot` | 1.82 | -21.0 | A coin goes down the slot and the machine wakes up. |
| `basement_crowd` | 15.995 loop | -27.0 | Nineteen people in a basement, talking. |
| `crowd_off_1` | 4.0 | -31.0 | People leaving, a street away. |
| `crowd_off_2` | 5.44 | -32.0 | The same, further off. |
| `sea_night` | 20.0 loop | -29.0 | Small waves at night. |
| `strip_light` | 12.0 loop | -32.1 | A gas station strip light: buzz, and the odd stutter. |
| `fridge` | 10.0 loop | -32.6 | A drinks fridge. |
| `fan` | 7.501 loop | -32.1 | A diner fan. |
| `plate_1` | 1.46 | -29.0 | A plate, a cup. |
| `plate_2` | 1.46 | -29.0 | A plate, a cup. |
| `plate_3` | 1.46 | -29.0 | A plate, a cup. |
| `coffee` | 3.76 | -31.0 | The coffee machine. |
| `cicadas` | 11.978 loop | -32.2 | Noon: cicadas. |
| `rope_1` | 2.2 | -31.0 | A rope tapping a flagpole. |
| `rope_2` | 2.2 | -31.0 | A rope tapping a flagpole. |
| `birds` | 18.0 loop | -32.6 | Early morning: birds. |
| `sprinkler` | 5.4 loop | -34.0 | A lawn sprinkler. |
| `sprinkler_far` | 5.4 | -37.0 | A sprinkler, somewhere. |
| `mower` | 12.0 loop | -33.0 | A mower, streets away. |
| `fire` | 12.037 loop | -29.9 | Small fires. |
| `loose_1` | 0.9 | -31.0 | Something loose in the car, rattling. |
| `loose_2` | 0.9 | -31.0 | Something loose in the car, rattling. |
| `loose_3` | 0.9 | -31.0 | Something loose in the car, rattling. |
| `city_air` | 16.0 loop | -31.3 | A city at night, all of it at once. |
| `far_train` | 8.92 | -31.0 | A train, across the city. |

## Story

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `car_door` | 1.75 | -19.8 | The wagon, any door: a long creak, a bad clunk. |
| `typing` | 1.59 | -22.2 | Drumsticks on a pump keypad, in time. |
| `typing_bell` | 2.19 | -22.0 | The same, with a little bell. |
| `fill` | 1.7 | -16.8 | A drum fill on whatever is there. |
| `truck_1` | 1.8 | -19.1 | Sticks on the side of a truck. |
| `truck_2` | 2.2 | -24.0 | The same, further off. |
| `truck_3` | 2.6 | -30.0 | The same, at the corner. |
| `horn_bex` | 1.1 | -17.0 | Two impatient toots. |
| `drive_off` | 6.9 | -19.0 | A car leaving. |
| `ding` | 1.0 | -26.0 | The seat belt light. |
| `needle` | 1.3 | -26.0 | The fuel warning light. |
| `cough` | 1.22 | -17.5 | The engine missing a beat. |
| `trash` | 2.08 | -16.8 | A trash can under a bumper. |
| `windows` | 2.6 | -21.0 | Four car windows wound up by hand, one after another. |
| `thud_shoe` | 0.5 | -22.9 | A shoe against the inside of a window. |
| `thud_horn` | 1.3 | -17.0 | A forehead on a horn. |
| `mirror_off` | 2.02 | -19.6 | A wing mirror falls off. |
| `hiss` | 1.6 | -26.0 | A small fire going out. |
| `whoof` | 1.3 | -18.0 | A small fire getting bigger. |
| `fff` | 0.55 | -20.0 | One short, correct burst of extinguisher. |
| `foom` | 4.2 | -16.0 | A fog machine. Much too much. |
| `pour` | 2.8 | -21.0 | A large drink poured on a hot hood. |
| `flash` | 1.9 | -22.7 | A camera flash, charging, and going. |
| `staple` | 0.59 | -22.6 | A staple gun. |
| `badge` | 0.45 | -23.2 | A name badge pinned on: clunk. |
| `plaster` | 0.7 | -18.2 | A slap of wet plaster. |
| `beep` | 0.14 | -25.0 | A till. |
| `squeak` | 0.8 | -26.0 | The hand of an inflatable man. |
| `hook` | 0.6 | -26.0 | A tape measure hung on a nail. |
| `caps` | 2.88 | -25.0 | Bottle caps on concrete, one at a time. |
| `coins` | 1.5 | -22.0 | Coins in a pay phone. |
| `ring` | 1.9 | -27.0 | A phone ringing at the other end. |
| `mailbox` | 1.52 | -19.6 | A mailbox, and a thump. |
| `breath` | 3.2 | -27.0 | Somebody breathing into a phone. |
| `hold_1` | 7.52 | -25.0 | Hold music: four soft bars on the bass. |
| `hold_2` | 7.52 | -25.0 | The second verse of the hold music. |
| `hum` | 4.4 | -22.0 | Ray humming the chorus of All We Got, badly. |

## The band

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `chord_1` | 1.12 | -15.1 | One big ringing guitar chord, E. |
| `bandhit_1` | 1.12 | -14.2 | The whole band, one hit, E. |
| `chord_2` | 2.6 | -15.1 | One big ringing guitar chord, A. |
| `bandhit_2` | 2.6 | -14.1 | The whole band, one hit, A. |
| `chord_3` | 2.6 | -15.5 | One big ringing guitar chord, B. |
| `bandhit_3` | 2.6 | -14.2 | The whole band, one hit, B. |
| `chord_4` | 1.24 | -15.5 | One big ringing guitar chord, B flat. |
| `bandhit_4` | 1.24 | -14.7 | The whole band, one hit, B flat. |
| `crash_1` | 1.9 | -17.2 | Crash cymbal and kick, ringing out. |
| `crash_2` | 1.9 | -17.2 | Crash cymbal and kick, ringing out. |
| `crash_3` | 1.9 | -17.3 | Crash cymbal and kick, ringing out. |
| `crash_choke_1` | 0.75 | -18.1 | A crash cymbal grabbed by hand. |
| `crash_choke_2` | 0.75 | -17.4 | A crash cymbal grabbed by hand. |
| `drumfill_1` | 2.78 | -15.7 | Tyler, a fill and a crash. One bar. |
| `drumfill_2` | 3.27 | -15.2 | Tyler, a fill and a crash. One bar. |
| `drumfill_3` | 3.11 | -15.4 | Tyler, a fill and a crash. One bar. |
| `drumfill_short_1` | 2.16 | -15.7 | Tyler, a fill and a crash. Two beats. |
| `drumfill_short_2` | 2.05 | -15.4 | Tyler, a fill and a crash. Two beats. |
| `drumfill_short_3` | 2.39 | -15.4 | Tyler, a fill and a crash. Two beats. |
| `snare_1` | 0.3 | -18.8 | One snare. |
| `snare_2` | 0.3 | -18.9 | One snare. |
| `snare_3` | 0.3 | -19.4 | One snare. |
| `kick_1` | 0.3 | -19.1 | One kick drum. |
| `kick_2` | 0.3 | -18.9 | One kick drum. |
| `rimshot_1` | 1.67 | -16.3 | Ba-dum-tss. |
| `rimshot_2` | 1.6 | -16.2 | Ba-dum-tss. |
| `hey_1` | 0.61 | -15.1 | HEY! Shouted by the lot of them. |
| `hey_2` | 0.77 | -15.0 | HEY! Shouted by the lot of them. |
| `hey_3` | 0.81 | -15.0 | HEY! Shouted by the lot of them. |
| `hey_4` | 0.67 | -15.0 | HEY! Shouted by the lot of them. |
| `hey_three` | 2.34 | -15.0 | HEY! HEY! HEY! One every two beats of All We Got. |
| `bass_note_1` | 1.0 | -16.0 | One bass note. |
| `bass_note_2` | 1.0 | -16.0 | One bass note. |
| `bass_slide_up` | 0.85 | -15.0 | Mo slides up into it. |
| `bass_slide_down` | 1.0 | -15.0 | And all the way back down. |
| `stick_1` | 0.24 | -26.8 | Two drumsticks together, once. |
| `stick_2` | 0.24 | -25.7 | Two drumsticks together, once. |
| `stick_3` | 0.24 | -27.6 | Two drumsticks together, once. |
| `count_four` | 1.75 | -25.7 | Sticks: one, two, three, four. 150 a minute; sfx.count(seconds a beat) does it at any speed. |

## Cartoon

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `whoosh_fast_1` | 0.3 | -20.0 | Something goes past, fast. |
| `whoosh_fast_2` | 0.24 | -20.0 | Something goes past, fast. |
| `whoosh_fast_3` | 0.34 | -20.0 | Something goes past, fast. |
| `whoosh_slow_1` | 0.9 | -21.0 | Something big swings past. |
| `whoosh_slow_2` | 1.1 | -21.0 | Something big swings past. |
| `whip_1` | 0.2 | -19.5 | Whip pan: the picture is thrown sideways. |
| `whip_2` | 0.16 | -20.1 | Whip pan: the picture is thrown sideways. |
| `whip_3` | 0.23 | -19.5 | Whip pan: the picture is thrown sideways. |
| `pop_1` | 0.09 | -21.3 | A speech bubble pops open. |
| `pop_2` | 0.09 | -21.5 | A speech bubble pops open. |
| `pop_3` | 0.09 | -21.9 | A speech bubble pops open. |
| `boing_1` | 0.85 | -18.0 | Boing. |
| `boing_2` | 0.6 | -18.1 | Boing. |
| `boing_3` | 1.1 | -18.0 | Boing. |
| `slide_up_1` | 0.62 | -21.0 | Slide whistle: up it goes. |
| `slide_up_2` | 0.46 | -21.0 | Slide whistle, up, quicker. |
| `slide_down_1` | 0.77 | -21.0 | Slide whistle: down it comes. |
| `slide_down_2` | 0.57 | -21.0 | Slide whistle, down, quicker. |
| `splat_1` | 0.5 | -19.2 | Splat. |
| `splat_2` | 0.5 | -18.8 | Splat. |
| `splat_3` | 0.5 | -18.8 | Splat. |
| `bonk_1` | 0.28 | -18.6 | Bonk. A hollow head. |
| `bonk_2` | 0.28 | -18.7 | Bonk. A hollow head. |
| `bonk_3` | 0.28 | -19.3 | Bonk. A hollow head. |
| `punch_1` | 0.32 | -17.1 | Punch, out of an arcade fighter. |
| `punch_2` | 0.32 | -17.1 | Punch, out of an arcade fighter. |
| `punch_3` | 0.32 | -16.5 | Punch, out of an arcade fighter. |
| `ko` | 2.8 | -13.2 | K.O. The whole cabinet shakes. |
| `thud_big_1` | 0.9 | -17.4 | Something very heavy lands. |
| `thud_big_2` | 0.9 | -17.0 | Something very heavy lands. |
| `slam_1` | 0.45 | -21.7 | A flat hand slammed on a table. |
| `slam_2` | 0.45 | -20.9 | A flat hand slammed on a table. |
| `boxes_1` | 1.5 | -17.7 | A person falls into cardboard boxes. One more box falls. |
| `boxes_2` | 1.5 | -17.5 | A person falls into cardboard boxes. One more box falls. |
| `creak_1` | 1.1 | -20.0 | Creeeak. |
| `creak_2` | 0.8 | -20.0 | Creeeak. |
| `glass_1` | 1.4 | -19.0 | Glass, all of it. |
| `glass_2` | 1.4 | -19.1 | Glass, all of it. |
| `fuse` | 2.029 loop | -27.0 | A fuse burning. Loop; cut it dead and play ko. |
| `balloon_1` | 0.62 | -22.0 | A thumb on a balloon. |
| `balloon_2` | 0.38 | -22.0 | A balloon being twisted. |
| `raccoon_1` | 0.88 | -20.0 | The raccoon has opinions. |
| `raccoon_2` | 0.61 | -20.0 | The raccoon has opinions. |
| `raccoon_3` | 1.3 | -20.0 | The raccoon has opinions. |
| `goose_no_1` | 0.47 | -18.0 | A goose says no. |
| `goose_no_2` | 0.65 | -18.0 | A goose says no. |
| `slurp_1` | 1.0 | -19.0 | Trent finds the bottom of the cup. |
| `slurp_2` | 1.35 | -19.0 | Trent finds the bottom of the cup. |
| `confetti_1` | 1.1 | -21.1 | Confetti: pop, then all the little papers. |
| `confetti_2` | 1.1 | -20.4 | Confetti: pop, then all the little papers. |
| `trombone_sad` | 2.69 | -17.0 | Wah, wah, wah, waaah. |
| `triangle_1` | 1.6 | -23.0 | Triangle. Ding. |
| `triangle_2` | 1.6 | -23.0 | Triangle. Ding. |
| `whistle_1` | 0.6 | -21.0 | The referee blows. |
| `whistle_2` | 1.1 | -21.0 | The referee blows twice. |
| `airhorn_1` | 1.4 | -17.0 | Stadium air horn. |
| `airhorn_2` | 1.5 | -17.0 | Stadium air horn: ba ba ba baaa. |
| `heartbeat_1` | 0.55 | -18.0 | One heartbeat: lub-dub. Put one on every beat. |
| `heartbeat_2` | 0.55 | -18.0 | One heartbeat: lub-dub. Put one on every beat. |

## Audience

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `laugh_1` | 1.44 | -17.0 | The studio audience laughs, short. |
| `laugh_2` | 1.16 | -17.0 | The studio audience laughs, short. |
| `laugh_3` | 1.72 | -17.0 | The studio audience laughs, short. |
| `laugh_big_1` | 2.88 | -16.0 | The studio audience loses it. |
| `laugh_big_2` | 3.24 | -16.0 | The studio audience loses it. |
| `laugh_few` | 1.24 | -21.0 | Three or four people laugh. The rest did not get it. |
| `aww_1` | 1.67 | -18.0 | Awwww. |
| `aww_2` | 1.91 | -18.0 | Awwww. |
| `oooh_1` | 1.78 | -18.0 | Ooooh. Somebody is in trouble. |
| `oooh_2` | 1.62 | -18.0 | Ooooh. Somebody is in trouble. |
| `applause_1` | 3.08 | -18.0 | Applause from a small crowd. |
| `applause_2` | 4.15 | -18.0 | Applause from a small crowd. |

## Machines

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `record_scratch_1` | 0.62 | -16.0 | Record scratch: everybody stops and looks. |
| `record_scratch_2` | 0.38 | -16.1 | Record scratch, short. |
| `record_scratch_3` | 0.72 | -16.1 | Record scratch, wicka wicka. |
| `camera_charge` | 1.5 | -25.0 | The flash charging up, then ready. |
| `camera_1` | 0.34 | -20.3 | Camera shutter: ka-chick. |
| `camera_2` | 0.34 | -20.0 | Camera shutter: ka-chick. |
| `typewriter_ding` | 1.0 | -22.0 | Typewriter bell: end of the line. |
| `typewriter_return` | 1.0 | -20.0 | Typewriter: ding, zzzip, clunk. |
| `projector` | 2.0 loop | -26.4 | A film projector running. Loop, 24 frames a second. |
| `vhs_in` | 1.75 | -20.2 | A video goes in and is swallowed. |
| `vhs_tracking_1` | 0.7 | -21.0 | A bad tape: the picture rolls. |
| `vhs_tracking_2` | 0.45 | -21.0 | A bad tape: the picture rolls. |
| `stopwatch_tick_1` | 0.09 | -29.5 | One tick of a stopwatch. |
| `stopwatch_tick_2` | 0.09 | -27.9 | One tick of a stopwatch. |
| `stopwatch` | 1.0 loop | -28.6 | A stopwatch running, five ticks a second. Loop. |
| `tape_measure_1` | 0.52 | -21.0 | Tape measure, out: zzzip. |
| `tape_measure_2` | 0.4 | -21.0 | Tape measure, out: zzzip. |
| `tape_measure_snap` | 0.75 | -19.6 | Tape measure, back: zip and SNAP. |
| `hammer_1` | 0.6 | -20.3 | One hammer blow on a nail. |
| `hammer_2` | 0.6 | -19.6 | One hammer blow on a nail. |
| `hammer_3` | 0.6 | -20.1 | One hammer blow on a nail. |
| `hammer_sign_1` | 1.8 | -18.7 | A sign goes up on the lawn: three blows. |
| `hammer_sign_2` | 1.8 | -17.8 | A sign goes up on the lawn: three blows. |
| `cash_register_1` | 1.4 | -19.1 | Ka-ching. The drawer opens. |
| `cash_register_2` | 1.4 | -19.1 | Ka-ching. The drawer opens. |
| `computer_crash` | 1.75 | -17.0 | Computer crash: the song sticks, stutters, and one flat buzz. |
| `computer_crash_stuck` | 0.68 | -18.0 | Only the stutter. |
| `reboot` | 2.4 | -20.0 | He is back: a friendly start-up chime of our own. |

## Arcade

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `arcade_coin_1` | 0.95 | -20.0 | A coin goes in: clink, clunk, CREDIT 1. |
| `arcade_coin_2` | 0.95 | -20.0 | A coin goes in: clink, clunk, CREDIT 1. |
| `arcade_select_1` | 0.07 | -23.0 | Arcade: the box moves to the next fighter. |
| `arcade_select_2` | 0.07 | -23.0 | Arcade: the box moves to the next fighter. |
| `arcade_select_3` | 0.07 | -23.0 | Arcade: the box moves to the next fighter. |
| `arcade_choose` | 0.34 | -20.0 | Arcade: this one. |
| `arcade_start` | 0.8 | -19.0 | Arcade: START pressed. |
| `arcade_ready` | 0.5 | -20.0 | Arcade: ready. |
| `arcade_go` | 0.55 | -18.0 | Arcade: GO. The last of three readys. |
| `arcade_fanfare` | 1.45 | -18.0 | Arcade: YOU WIN, in one and a half seconds. |

## Menus

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `menu_move_1` | 0.13 | -24.3 | Menu: one down. A muted string. |
| `menu_move_2` | 0.13 | -24.2 | Menu: one down. A muted string. |
| `menu_move_3` | 0.13 | -24.5 | Menu: one down. A muted string. |
| `menu_choose_1` | 0.55 | -17.9 | Menu: this one. Snare and a chord, cut short. |
| `menu_choose_2` | 0.55 | -19.0 | Menu: this one. Snare and a chord, cut short. |
| `menu_back_1` | 0.26 | -21.4 | Menu: go back. Two low dead strings. |
| `menu_back_2` | 0.26 | -21.4 | Menu: go back. Two low dead strings. |
| `menu_start` | 1.5 | -15.0 | Menu: start. Da-dum, and the band is in. |
| `menu_no` | 0.2 | -23.0 | Menu: that one is not open yet. |

## Real noises

| Name | Seconds | Loudness | What it is |
|---|---|---|---|
| `r_coins` | 1.24 | -27.8 | A handful of coins dropped |
| `r_coin` | 0.68 | -31.0 | One single quarter coin |
| `r_plate` | 0.22 | -27.2 | Heavy ceramic diner plate |
| `r_glass_tap` | 0.56 | -30.7 | A metal spoon taps a drinking |
| `r_splat` | 0.5 | -29.4 | Thick milkshake splats |
| `r_amp_drop` | 0.42 | -28.6 | Heavy guitar amplifier dropped |
| `r_step` | 0.48 | -30.5 | One heavy sneaker footstep |
| `r_squeak` | 0.24 | -25.7 | Rubber sneaker sole squeaks |
| `r_creak` | 1.164 | -20.1 | Rusty suspension of an old |
| `r_car_door` | 0.5 | -24.6 | Heavy door of a 1970s |
| `r_hubcap` | 1.18 | -25.8 | Steel hubcap falls off |
| `r_camera` | 0.16 | -26.6 | Shutter of an old 35mm |
| `r_napkin` | 0.481 | -31.6 | A paper napkin unfolded |
| `r_marker` | 1.847 | -23.8 | Felt marker drawing fast |
| `r_stamp` | 0.28 | -25.4 | Heavy rubber stamp slammed |
| `r_lamp_post` | 1.18 | -30.7 | Forehead bumps into a hollow |
| `r_smack` | 0.14 | -29.5 | Open palm slaps a forehead |
| `r_bills` | 1.1 | -32.8 | Crumpled dollar bills counted |
| `r_key` | 0.841 | -30.1 | Car key pushed into an old |
| `r_engine_dies` | 2.228 | -32.0 | Old car engine cranks slowly |
| `r_kick_dash` | 0.36 | -23.9 | Boot kicks a hollow plastic |
| `r_trash` | 0.82 | -27.6 | Metal trash can knocked over |
| `r_register` | 0.92 | -31.0 | Old mechanical cash register |
| `r_skid` | 0.862 | -25.0 | Jeans and sneakers skid |
| `r_shimmer` | 1.46 | -21.4 | Dreamy rising shimmer, wind |
| `r_power_off` | 1.22 | -31.2 | Big electric breaker switched |
| `r_whoosh` | 0.56 | -24.2 | Fast swish of a thin bamboo |
| `r_pop` | 0.48 | -29.9 | Mouth pop, finger popped |
| `r_chip` | 0.6 | -26.1 | One bite into a crispy |
| `r_payphone` | 0.68 | -25.3 | Old payphone: receiver |
| `r_dial` | 1.02 | -18.2 | Touch-tone telephone, seven |
| `r_raccoon` | 0.94 | -24.8 | A raccoon chitters mischievously |
| `r_boys_laugh` | 2.98 | -25.1 | Four teenage boys burst |
| `r_slurp` | 1.087 | -23.2 | Loud slurp through a |
| `r_hangup` | 0.56 | -28.9 | Telephone receiver hung up |
| `r_mmf` | 0.66 | -24.3 | A hand claps over |
| `r_ringback` | 1.28 | -18.6 | Telephone ringing on the |
| `r_strike` | 1.94 | -24.6 | Bowling strike: a heavy ball |
| `r_ballroll` | 2.72 | -33.6 | Heavy bowling ball rolls |
| `r_mo_hold` | 2.1 | -25.2 | Mo tries hard not to laugh |
