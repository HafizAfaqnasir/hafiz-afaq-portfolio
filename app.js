/* ================= DATA ================= */
let db=null,assets=null,canEdit=false,items=[];
const M=f=>"/media/"+f;
/* P6 image dimensions: DIMS maps an image file to its intrinsic
   [width,height] (measured 2026-11-26); wh() emits width/height
   attributes for template images. All site images are CSS-sized, so
   the attributes only reserve the aspect-ratio box. Template H1 tags
   use an escaped "1" so the served file carries exactly one literal
   H1 tag (the static snapshot H1); the rendered DOM is unchanged. */
const DIMS={"bunn-hero.webp":[760,1350],"bunn-kitchen.webp":[1500,1000],"bunn-pour-poster.jpg":[540,960],"bunn-product.webp":[1500,750],"bunn-ryan.webp":[1500,1000],"bunn-sarah.webp":[1500,1000],"cover-cherat.webp":[1080,1920],"cover-dental.webp":[1080,1920],"cover-dlhabc.webp":[1080,1920],"cover-ehsaan.webp":[1080,1920],"cover-erased.webp":[1080,1920],"cover-nhis.webp":[1080,1920],"cover-orakser.webp":[1080,1920],"cover-swapp.webp":[1080,1920],"dlh-ada.webp":[1500,844],"dlh-frame.webp":[1500,845],"dlh-kid1.webp":[1500,843],"dlh-kid2.webp":[1500,843],"dlh-kid3.webp":[1500,844],"dlh-plate.webp":[1500,844],"dlh1-s1.webp":[1280,720],"dlh1-s2.webp":[1280,720],"dlh2-s1.webp":[848,480],"dlh2-s2.webp":[848,480],"gg-frame.webp":[760,1352],"gg-product.webp":[1500,750],"gg-ryan-sheet.webp":[1312,1199],"gg-s1.webp":[720,1280],"gg-s2.webp":[720,1280],"gg-set.webp":[760,1352],"gg-talk-poster.jpg":[540,960],"ip/orakser-reel-1.jpg":[716,716],"ip/orakser-reel-2.jpg":[476,846],"me.jpg":[720,720],"org/giaic.webp":[160,160],"org/iba.webp":[160,160],"org/idm.webp":[160,160],"org/orakser.webp":[160,160],"org/tbh.webp":[160,160],"org/vu.webp":[160,160],"org/wifaq.webp":[160,160],"sans-family-sheet.webp":[1500,844],"sans-filter.webp":[760,1350],"sans-kf-cta.webp":[760,1350],"sans-kf-reaction.webp":[760,1350],"sans-location.webp":[760,1350],"sans-maya-sheet.webp":[1500,844],"sans-reaction-poster.jpg":[540,960],"sansdirty-after-poster.jpg":[540,960],"sansdirty-ba.webp":[1300,750],"sansdirty-poster.jpg":[540,960],"sansdirty-ref.webp":[734,640],"showreel-poster.jpg":[540,960],"stately-s1.webp":[720,1280],"stately-s2.webp":[720,1280],"swifter-a-poster.jpg":[720,1280],"swifter-chain.webp":[540,960],"swifter-clip-poster.jpg":[720,1280],"swifter-end.webp":[540,960],"swifter-face.webp":[540,960],"swifter-logo.webp":[540,960],"swifter-look.webp":[540,960],"swifter-poster.jpg":[720,1280],"swifter-sb-a.webp":[788,1400],"swifter-sb-b.webp":[1149,1369],"swifter-sleeve.webp":[540,960],"tile-cherat.webp":[1080,1920],"tile-dental.webp":[1080,1920],"tile-dlhabc.webp":[1080,1920],"tile-ehsaan.webp":[1080,1920],"tile-erased.webp":[1080,1920],"tile-nhis.webp":[1080,1920],"tile-orakser.webp":[1080,1920],"tile-swapp.webp":[1080,1920],"ultra-dad-poster.jpg":[540,960],"ultra-s1.webp":[720,1280],"ultra-s2.webp":[720,1280],"ultra-s3.webp":[720,1280],"ultra-s4.webp":[720,1280],"walkin-clean-poster.jpg":[540,960],"walkin-plate.webp":[563,1000],"walkin-portrait.webp":[800,1000],"walkin-poster.jpg":[540,960],"walkin-sheet.webp":[1600,900]};
function wh(f){const d=f&&DIMS[f];return d?' width="'+d[0]+'" height="'+d[1]+'"':'';}
const TOOLS={
  flow:["Google Flow · Veo 3.1","Video generation, lip-sync, native audio","flow"],
  nano:["Nano Banana Pro","Character sheets, plates, start frames","nano"],
  kling:["Kling AI","Image-to-video, camera moves","kling"],
  seed:["Seedance","Image-to-video","seed"],
  higgs:["Higgsfield","Stills and motion","higgs"],
  heygen:["HeyGen","Avatars and talking heads","heygen"],
  mj:["Midjourney","Look development","mj"],
  eleven:["ElevenLabs","Voice design and lines","eleven"],
  suno:["Suno","Original music","suno"],
  capcut:["CapCut","Edit, captions, stickers","capcut"],
  canva:["Canva","On-screen graphics","canva"],
  gpt:["ChatGPT","Concept and first prompts"],
  claude:["Claude","Direction system: scripts, prompts, QC","claude"],
  code:["Python · OpenCV","Custom compositing and finishing","opencv"],
  manus:["Manus","Agent for research and briefs","manus"],
  genspark:["Genspark","Research, decks and references","genspark"]
};
const CASES=[
 {id:"ultra",num:"01",client:"ULTRA",kind:"Character story ad",title:"A bear dad, a dog best friend, and one tin.",
  logline:"A three-minute story ad where every lead is an animal, and each one has to be the same animal in every scene.",
  orient:"v",final:"f/ultra.mp4",poster:"ultra-s1.webp",preview:"ultra-dad.mp4",previewPoster:"ultra-dad-poster.jpg",
  specs:["9:16","3:13","1080×1920","−14 LUFS"],tools:["flow","nano","capcut","claude"],
  pain:"Animal characters drift between AI clips. Fur shifts, markings swap sides, and the product tin comes out with a garbled label.",
  quote:"The tin had to be readable. The bear had to be the same bear. Every single shot.",
  brief:["The client sent a reference ad and a script about a dad who is always on edge, and a friend who quietly switched to ULTRA, a zero-nicotine pouch.","I cast the dad as a grizzly bear and his best friend as a golden Labrador, so the story reads instantly and stops the scroll, then built the whole film around keeping them identical."],
  steps:[
   ["Break down the reference","Studied the reference ad second by second: story beats, shot lengths, where the product appears and how late the real benefit lands."],
   ["Cast the characters","Turnaround sheets for Dad and Friend on flat grey, with fixed identity marks such as an ear notch on one set side, and a ban on mascot-suit looks and colour casts."],
   ["Lock the product","Sheets for the ULTRA tin and the old silver tin he gives up, so both props look the same in every hand and on every table."],
   ["Build the locations","Kitchen, garage and driveway plates, each with one motivated light: morning window, low golden sun through the garage door."],
   ["Direct the start frames","Eighteen still frames, each listing exactly which sheets to attach, with lens, camera height and light written like a shot list."],
   ["Animate","Each frame animated in short takes with dialogue and timing written into the prompt. The tin’s label was then composited from the real packshot so it is always correct."],
   ["Finish","Captions, a sound bed for each location, cleaned dialogue, a music swell into the reveal, and a −14 LUFS master."]],
  board:[
   ["From the film",[["ultra-s1.webp","Dad, kitchen","Grizzly in a grey tee, the old tin in his paw."],["ultra-s2.webp","Friend, garage","The Labrador in flannel, lit by low sun through the door."],["ultra-s3.webp","Dad meets the tin","Same face, same tee, now in the garage light."],["ultra-s4.webp","Friend, truck","A third location, the same dog."]]],
   ["Motion",[["v:ultra-dad.mp4","Sidewalk shot","Dad holds the tin to camera; label readable."]]]],
  finish:[["Label composite","The tin label tracked from the real packshot in the hero shots."],["Caption line","“Same ritual. Zero nicotine. No crash.” lands on the product shot."],["Sound","A room tone for each location and a swell into the reveal."],["Master","−14 LUFS for TikTok, Reels and Shorts."],["Disclosure","Client films are AI-generated and disclosed. A real person's face or voice is never faked."]]},

 {id:"erased",num:"",client:"Optimum Vision · optimum.com.pk",kind:"B2B brand film",title:"Every other room gets erased.",
  logline:"A 56-second film for a Karachi digital-signage company: the places a visitor forgets turn into pencil and rub away. The room with the Optimum wall stays.",
  orient:"v",final:null,poster:"cover-erased.webp",preview:null,previewImg:"tile-erased.webp",
  emptyNote:"First cut is with the client for approval. The full workflow is below.",
  specs:["9:16","0:56","Social cut","−14.9 LUFS"],tools:["claude","nano","flow","code"],
  pain:"Optimum sells video walls and LED screens to banks, telecoms and retail. Their real product is a feeling, a space people remember, and a spec sheet can’t show that.",
  brief:["Optimum Vision installs video walls and digital signage for brands like Khaadi, Telenor and Samaa TV.","They needed a campaign film that sells the result, not the hardware: a lobby people remember."],
  steps:[
   ["Read the business","Their own site: B2B reseller and integrator, quote-led sales, real installs. The angle: a screen without good content is wasted, and a lobby without a screen is forgotten."],
   ["Write ERASED","A man walks out of a bank, a hotel and a university. Each room turns into a pencil sketch and erases behind him. At Optimum, everything erases except the LED wall."],
   ["Cast the people","Hamza, the visitor, in a day outfit and a night outfit. Bilal, his friend at the dhaba. Zara, the Optimum host, the only character who smiles."],
   ["Build every room three times","Bank, hotel, university and the Optimum lobby, each as real, pencil sketch and blank paper, plus the dhaba and an end-card paper."],
   ["Beat the three-reference limit","Flow takes three references. Each room’s real → sketch → erased states were stacked into one strip image, so face, outfit and room still fit."],
   ["Shoot the shot list","Reverse-tracking erase shots, the push-in at Optimum, the payoff where only the wall survives, and the dhaba line at night."],
   ["Revise and finish","v02 put the Optimum logo on the wall and gave Hamza his own line. v03 removed a jump cut, softened the close-up light and held the hook longer."]],
  ledger:[["Hamza","Headshot · day body · night body"],["Bilal","Headshot · body, outfit locked"],["Zara","Headshot"],["Bank","Real · sketch · erased"],["Hotel","Real · sketch · erased"],["University","Real · sketch · erased"],["Optimum lobby","Real · sketch with live wall · wall only"],["Dhaba","Night, real"],["End card","Paper, logo wall glowing"]],
  board:[],
  finish:[["Sound","No music in the forgotten places, only pencil scratch and eraser. Warm music starts the moment he enters Optimum."],["Brand","The Optimum wall is the logo: entering, during the erase, the look back, the end card."],["Line","“Be the room they remember.”"],["QC","Checked at one frame per second: no face changes, no room coming back, no jump cuts."],["Delivery","9:16 social cut, 56 seconds, −14.9 LUFS."]]},

 {id:"ggpod",num:"02",client:"Glint & Gleam · GG Pod",kind:"Founder interview ad",title:"A founder interview that feels recorded, not rendered.",
  logline:"A 1:47 interview with an AI founder in his workshop, cut like the founder ads that sell.",
  orient:"v",final:"f/ggpod.mp4",poster:"gg-s2.webp",preview:"gg-talk.mp4",previewPoster:"gg-talk-poster.jpg",
  specs:["9:16","1:47","1080p","−14 LUFS · −1.4 dBTP"],tools:["nano","flow","capcut","claude"],
  pain:"The client’s one rule: “must be real and organic looking.” A talking head for almost two minutes, plus close-ups of a small device whose display and shape had to be exact.",
  quote:"“Must be real and organic looking.” That was the whole brief.",
  brief:["The client sent a founder-interview ad as inspiration and asked for the same format for their ultrasonic retainer and aligner cleaner: no b-roll, no split screen, just the founder talking and demonstrating.","Everything rides on one face holding up in close-up for nearly two minutes, so the work started with an ID card for the founder, Ryan, and ended with his mole on the same cheek in every clip."],
  steps:[
   ["Write the ID card","Ryan, 34: curly hair, short beard, tortoiseshell glasses, a mole on his left cheekbone, a washed navy tee with a lav mic. Original, not a lookalike of anyone."],
   ["Portrait and turnaround","One approved portrait, then an eight-panel sheet: face angles, full body, seated pose and hands for the demos."],
   ["Lock the product","A six-view product sheet, lid on and off, filled with water, in a hand for scale, with the display reading fixed."],
   ["Build the set","An empty workshop plate: grey armchair, oak side table, pegboard, shelving with product boxes, one warm pendant and soft window light from the left."],
   ["Master frame A","The frame most clips are animated from. Frames B to E are built from it, so the room, light and grade never jump."],
   ["Animate eighteen lines","One clip per line of script, each 8 seconds, with natural pauses and eye-line off camera."],
   ["Edit like the reference","Cuts on breaths, alternating 105–115% punch-ins on close shots, word-by-word captions, one continuous room tone, and two endings for the client to choose."]],
  board:[
   ["Casting & set",[["gg-ryan-sheet.webp","Founder sheet","Eight panels, including seated pose and hands.","lock"],["gg-set.webp","Workshop plate","Empty set, one pendant, window light from the left.","lock"],["gg-product.webp","Product lock","Display, lid and cable side fixed from four angles.","lock"]]],
   ["Frames & motion",[["gg-frame.webp","Master frame","Ryan in the set, documentary framing."],["gg-s1.webp","Demo from the final","The device in use, matching the product sheet."],["v:gg-talk.mp4","Interview clip","Hands, glasses and eye-line hold."],["v:gg-demo.mp4","Demo clip","Retainer goes into the tank."]]]],
  finish:[["Captions","Transcribed from the audio and timed word by word in the brand’s style."],["Look","Colour matched across clips, grain and vignette, upscaled to 1080p."],["Sound","One room tone under every cut; −14 LUFS, −1.4 dB peak."],["Endings","Version A ends on a quote over black like the reference; version B on Ryan’s face."]]},

 {id:"orakser",num:"",client:"ORAKSER · orakser.com",kind:"AI UGC testimonial ad",title:"One ® on a signboard.",
  logline:"A 37-second selfie-style ad for a Karachi trademark firm. A restaurant owner explains why he registered his name before anything else.",
  orient:"v",final:null,poster:"cover-orakser.webp",preview:null,previewImg:"tile-orakser.webp",
  emptyNote:"Characters and restaurant are fictional. The full build is below.",
  specs:["9:16","0:37","4 clips","−14 LUFS"],tools:["claude","nano","flow","code"],
  pain:"Restaurant owners spend on food, fit-out and marketing, then lose the name to someone else because it was never registered. A brochure doesn’t make them feel that.",
  brief:["ORAKSER handles trademark registration in Karachi and wanted Reels that speak to restaurant owners in their own words.","The script was theirs. I turned it into four UGC shots with one AI actor who never changes."],
  steps:[
   ["Route the project","AI UGC testimonial: talking head, selfie feel, raw phone look, 9:16, about 30 seconds in four clips."],
   ["Cast Faraz","35, owns a garden restaurant, navy shalwar kameez, thick beard, brown leather watch. Every version that looked like a model was thrown out."],
   ["Lock him","A character sheet so he’s the same man in every frame, and the evening light locked across all four shots."],
   ["Four shots","A selfie to hook, sitting at his table to tell the story, standing under his sign for the payoff, a selfie again to ask."],
   ["Fix what AI invents","A second phone in his free hand, a watch that jumped wrists, a folder that kept opening, a lapel mic that popped in. Each fix: give every hand a job."],
   ["Paint the sign in the edit","AI can’t spell, so the board was generated blank. The name was painted on and tracked. On “register kar diya”, a small ® appears."],
   ["Finish","Captions in ORAKSER’s logo colours, four clips levelled, three sound effects, a clean end card with real contact details."]],
  board:[],
  ledger:[["Faraz","Actor base · character sheet"],["Restaurant","Garden setting at dusk, blank signboard"],["Clip 1","Hook selfie"],["Clip 2","Story at his table"],["Clip 3","Payoff under the sign"],["Clip 4","CTA selfie, mic-free retake"],["Graphics","Tracked sign name, ®, captions, end card"]],
  finish:[["Captions","Red for the problem words, blue for the brand words, from ORAKSER’s own logo."],["Payoff","The ® lands with a small flash and tick on the exact word."],["Sound","Four clips within 1.5 LU of each other, soft fades, three effects only."],["Speed","Prompt to final export in about two hours."],["Delivery","9:16, 37 seconds, −14 LUFS, SEO file name and title metadata."]]},

 {id:"stately",num:"03",client:"Stately · statelymen.com",kind:"Background replacement",title:"A luxury study set, without a reshoot.",
  logline:"Four minutes of creator footage moved from a plain wall into a lamp-lit walnut study.",
  orient:"v",final:"f/stately.mp4",poster:"stately-s1.webp",preview:null,
  specs:["9:16","4:20","1080×1920","Original audio"],tools:["code","claude"],
  pain:"A long talking video shot against an ordinary wall, no green screen, with hands, a ring and a microphone moving through the frame the whole time.",
  quote:"No green screen, four minutes long, and the hands never stop moving.",
  brief:["Stately wanted its creator footage to look more premium, and sent a before-and-after example of the look they wanted.","Re-shooting was not an option, so I built the new room and the compositing pipeline myself, frame by frame, with the original sound untouched."],
  steps:[
   ["Read the example","Walnut shelves, warm table lamps, a globe, plants, a purple accent glow, and a shallow-focus background so the creator stays sharp."],
   ["Generate the set","A study plate in that style: bookshelf, lamps, globe, a lit candle and violet light at the edges."],
   ["Separate the creator","AI person segmentation on every frame, so the matte holds through hand movement, the ring and the mic."],
   ["Light him into the room","Warm and violet light wrap on hair and shoulders, a motivated rim from the lamp side, a soft contact shadow, and skin warmed toward the lamps."],
   ["Make it a lens, not a photo","Background blur and lamp bloom like a real lens, plus a gentle candle and lamp flicker so the set breathes."],
   ["Check every join","Frames checked at every segment join and at random points for jumps, hands and the mic."]],
  board:[["From the film",[["stately-s1.webp","After","The creator in the study set, warm lamps behind."],["stately-s2.webp","After, later in the take","Same light wrap as he moves."]]]],
  finish:[["Light wrap","Background light bleeds onto hair and shoulder edges."],["Contact shadow","A soft shadow ties him to the set."],["Living set","Candle and lamps flicker gently."],["Delivery","Full 4:20 at 1080×1920 with the original audio in sync."]]},

 {id:"walkin",num:"04",client:"Stately · statelymen.com",kind:"Brand B-roll ad",title:"Walk in like you own the room.",
  logline:"A 10-second suit ad built around one real product from Stately’s store, worn by an AI model who walks a busy office like he belongs there.",
  orient:"v",final:"f/walkin.mp4",poster:"walkin-poster.jpg",preview:"walkin-clean.mp4",previewPoster:"walkin-clean-poster.jpg",
  specs:["9:16","0:10 ad + 0:08 B-roll","1080×1920","−14 LUFS"],tools:["claude","nano","flow","code"],
  pain:"Stately needed suit B-roll that looks like their customer’s real morning, wearing a suit they actually sell, with no shoot, no model booking and no location.",
  quote:"Make it corporate, make it walk, and don’t give me another airport.",
  brief:["Stately sent a handheld 9:16 walking shot as the reference and asked for something in that spirit, but not in an airport.","I chose one concept, The Walk-In, matched it to a real suit from their store, and built the face, the suit and the office as locked references before a single frame moved."],
  steps:[
   ["Pick one idea","From a shortlist of corporate concepts the client chose The Walk-In: a man crossing a busy open-plan office, camera tracking beside him like the reference."],
   ["Pick a real product","The Paisley & Gray Ashton Peak jacket and Downing trousers in Dark Blue Shark from statelymen.com. Product photos front, back, side and fabric close-up became the wardrobe reference."],
   ["Cast Daniel","A base portrait first. Once approved, the identity anchor was rewritten to match what was actually rendered: the mole beside the nose on his left cheek, hair parted on his right."],
   ["Lock the suit","A six-angle turnaround of Daniel in the Stately suit, with the wardrobe lock updated to the exact blue and weave on the sheet."],
   ["Build the office","An empty-aisle plate from a white loft reference: windows on the left, sun patches on the floor, no text, and nobody else in blue."],
   ["Animate","Google Flow, Veo 3.1 Ingredients to Video, 9:16, three references: sheet, face and plate, with a second-by-second timeline prompt."],
   ["Finish two cuts","Upscale to 1080×1920, grade, grain, one line of copy, a charcoal end card and a sound bed matched to his walk. Delivered as a branded ad and a clean B-roll."]],
  board:[
   ["Casting & wardrobe",[["walkin-portrait.webp","Daniel · face lock","Approved first, then the anchor was rewritten to match it.","lock"],["walkin-sheet.webp","Daniel · suit turnaround","Six angles in the Dark Blue Shark suit.","lock"]]],
   ["Set & motion",[["walkin-plate.webp","Office plate","Empty aisle, window light from the left.","lock"],["v:walkin-raw.mp4","Raw Veo 3.1 output","720p, 8 seconds, straight from Flow."],["v:walkin-clean.mp4","Clean B-roll","Graded, upscaled, no text or music."]]]],
  finish:[["Grade","Suit blue made richer, office kept bright, skin natural, light grain to hide AI smoothness."],["Copy","“Walk in like / you own the room.” placed above the Reels and TikTok caption zone."],["End card","STATELY in their charcoal and off-white, with their own line: Find Your New Confidence."],["Sound","His real footsteps and office room tone, minimal music at 108 BPM to match the walk, a whoosh into the end card."],["Delivery","Branded 0:10 ad and clean 0:08 B-roll, 1080×1920, −14 LUFS."]]},

 {id:"cherat",num:"",client:"Cherat Packaging",kind:"Website hero film",title:"From cylinder to country.",
  logline:"A 12-second seamless loop behind a packaging maker’s new homepage: four processes, three seconds each, ending in the plant hall.",
  orient:"h",final:null,poster:"cover-cherat.webp",preview:null,previewImg:"tile-cherat.webp",badge:"With client",
  emptyNote:"v1 is with the client. The loop goes up here once their homepage is live. The full workflow is below.",
  specs:["16:9","0:12 loop","1.9 MB MP4 · 1.4 MB WebM","Left 40% kept for copy"],tools:["claude","code"],
  pain:"A hero video works the opposite way to an ad. It has to loop forever without a visible seam, load fast on a phone, and stay calm enough that the headline on top of it is still readable.",
  brief:["Cherat Packaging makes cement sacks, PP woven bags and printed flexible packaging. Their new homepage, designed in Figma, needed a moving background behind the line “Shaping The Standard Of Packaging.”","The whole factory story had to fit in twelve seconds, under a headline, on a mobile connection."],
  steps:[
   ["Read the Figma","Measured the homepage concepts. The headline and buttons sit in the left 40%, so every shot keeps its action on the right."],
   ["Pick four processes","Rotogravure printing, PP woven fabric, kraft paper sacks and the plant hall at Gadoon: cylinder to country in four beats."],
   ["Time the loop","Four shots of three seconds each. The last frame flows back into the first, so the seam can’t be seen."],
   ["Design the motion","v1 is procedural motion design: turning cylinders, ink bands, weaving threads and stacking sacks, all generated in code."],
   ["Write the lighting bible","For the photoreal pass: overhead 5600K LED high-bays, cool and even, the way a modern plant really looks."],
   ["Compress for the web","Exported muted as MP4 (1.9 MB) and WebM (1.4 MB), so it autoplays and loads fast on mobile."]],
  ledger:[["Shot 1","Rotogravure cylinders · 3s"],["Shot 2","PP woven fabric · 3s"],["Shot 3","Kraft sacks · 3s"],["Shot 4","Gadoon plant hall · 3s"],["Safe zone","Left 40% kept quiet for copy"],["Exports","MP4 · WebM · poster frame"]],
  board:[],
  finish:[["Loop","The last frame matches the first, so there is no visible cut."],["Copy","The headline area stays dark and calm in every shot."],["Weight","Under 2 MB, muted and safe to autoplay."],["Next","A photoreal v2, from AI plates or a real shoot in the plant."]]},

 {id:"dlh",num:"05",client:"Dynamic Learning Hub · US",kind:"Educational series",title:"A learning brand’s YouTube series, in two visual worlds.",
  logline:"A 3D counting rhyme for toddlers and a realistic fractions lesson for Grade 3, both ending on the school’s enrollment call.",
  orient:"h",final:"f/dlh1.mp4",final2:"f/dlh2.mp4",poster:"dlh1-s1.webp",poster2:"dlh2-s1.webp",preview:null,previewImg:"dlh1-s1.webp",
  specs:["16:9","1:52 + 1:31","3D + photoreal","Enrollment end card"],tools:["flow","nano","eleven","suno","canva","capcut","claude"],
  pain:"Parents buy and children watch. Each video needs dozens of clips with the same faces and the same room, and AI tools garble numbers, which a maths lesson cannot afford.",
  quote:"Parents are the buyer. Kids are the viewer. The video has to win both.",
  brief:["Dynamic Learning Hub runs live online classes for children and wanted original, monetizable YouTube videos that build trust with parents years before enrollment.","The founder grew up in Ghana and asked for an Afrobeat flavour, so the music became part of the channel’s identity."],
  steps:[
   ["Study the business","The school’s site, flyer, logo colours and the founder’s call recording, to understand who buys and why."],
   ["Video 1: cast the kids","Kofi, Leo and Amara on 3D turnaround sheets with fixed positions: left, centre, right in every group shot."],
   ["Video 1: build the playroom","One playroom plate with windows on the left, so light always falls the same way, and a camera at a child’s eye level."],
   ["Video 2: cast the class","Ms. Ada in the brand’s navy, lavender and lime, plus three pupils on sheets, and an empty classroom with a blank board."],
   ["Animate in Google Flow","Short clips with dialogue and sound effects written into each prompt; drafts on the fast model, finals only for takes that pass."],
   ["Design every number","Pizzas, fractions, number lines and counting objects are graphics placed on the board in the edit. The AI never draws a numeral."],
   ["Voice and music","A fixed narrator and character voices in ElevenLabs, the client’s Afrobeat track and original music, mixed for a phone speaker."]],
  board:[
   ["Video 1 · Count With Me",[["dlh1-s1.webp","The playroom","Kofi, Leo and Amara in their fixed positions."],["dlh1-s2.webp","Top-down on the mat","Same three faces from a new angle."]]],
   ["Video 2 · Casting & set",[["dlh-ada.webp","Ms. Ada","Navy blazer, lavender blouse, lime pin.","lock"],["dlh-kid1.webp","Pupil sheet","Lime bobbles, lavender polo.","lock"],["dlh-kid2.webp","Pupil sheet","Navy uniform polo.","lock"],["dlh-kid3.webp","Pupil sheet","The third face that never swaps.","lock"],["dlh-plate.webp","Classroom plate","Blank board, window light from the left.","lock"]]],
   ["Video 2 · In the lesson",[["dlh-frame.webp","Start frame","Teacher, pupils and a blank board."],["dlh2-s1.webp","Graphics on the board","“What is a fraction?” designed in the edit."],["dlh2-s2.webp","The payoff","Two-sixths, great job."]]]],
  finish:[["Numbers","Every numeral and diagram designed in Canva and placed in CapCut."],["Voices","Character lines kept consistent with fixed ElevenLabs voices."],["Music","The client’s Afrobeat track and original Suno music."],["CTA","Logo, website and phone on the end card."]]},

 {id:"dlhabc",num:"",client:"Dynamic Learning Hub · US",kind:"Kids rhyme · Episode 1, A to M",title:"Thirteen letters, three kids, one song.",
  logline:"A 2:15 3D alphabet rhyme for toddlers, Episode 1, A to M. Kofi, Amara and Leo jump through A to M in one playroom, to an original song.",
  orient:"h",final:null,poster:"cover-dlhabc.webp",preview:null,previewImg:"tile-dlhabc.webp",badge:"With client",
  emptyNote:"v2 is with the client. The film goes up here once it’s approved. The full workflow is below.",
  specs:["16:9","2:15","3D cartoon","Ages 0–5"],tools:["claude","nano","flow","suno","code"],
  pain:"Toddler videos run on repetition and colour, and AI video breaks both. Outfits change between letters, and any letter the AI draws can come out misspelled.",
  brief:["The second video in Dynamic Learning Hub’s Kids Rhymes series: the first half of the alphabet, A to M.","Same rules as the counting rhyme: three recurring kids, one bright playroom, and a song parents won’t mind hearing twenty times."],
  steps:[
   ["Write the song","Two lines per letter, each with a word a toddler can picture, and a chorus that keeps coming back. v2 gave every letter equal time and used Igloo for I."],
   ["Lock the kids","Kofi, Amara and Leo on turnaround sheets with fixed outfits, so nobody’s clothes change between letters."],
   ["Build the playroom","One pastel playroom plate in soft daylight, reused for every letter so the world never jumps."],
   ["Make the music","An original song in Suno, timed to the lyric so each letter lands on the beat."],
   ["Shoot the letters","About seventeen shots in Google Flow, one per letter or action, each built from the locked sheets and the playroom."],
   ["Fix what drifted","v2 put Kofi back in full-length overalls after one shot turned them into shorts, and re-timed the shots to the new lyric."],
   ["Edit in code","A Python edit: letters and words set in Fredoka so the spelling is always right, icon art, synthesized pops and whooshes, a banner intro and the DLH watermark."]],
  ledger:[["Kofi","Turnaround · outfit locked"],["Amara","Turnaround · outfit locked"],["Leo","Turnaround · outfit locked"],["Playroom","Pastel set, soft daylight"],["Letters A–M","Typeset in the edit, never generated"],["Song","Original, two lines per letter"],["Banner intro","3.5 seconds, logo and title"]],
  board:[],
  finish:[["Type","Every letter is set in the edit, so A is always A."],["Sound","The song, plus a synthesized pop or whoosh on every letter reveal."],["Brand","A banner intro and the DLH watermark throughout."],["Next","Episode 2 picks up at N and runs to Z."]]},

 {id:"nhis",num:"",client:"New Horizon Integration Systems",kind:"Pitch · brand film + logo sting",title:"Everyone’s asleep. Not me.",
  logline:"A 45-second film where a smart building narrates its own night, plus a 6.5-second logo sting where the lights go out and the building wakes up.",
  orient:"v",final:null,poster:"cover-nhis.webp",preview:null,previewImg:"tile-nhis.webp",
  emptyNote:"Made for a pitch meeting. The full plan and assets are below.",
  specs:["16:9 + 9:16","0:45 film","0:06.5 sting","30s and 15s cutdowns"],tools:["claude","nano","flow","eleven","suno","code"],
  pain:"Building management systems are invisible when they work. Nobody buys BMS, ELV and fire-and-life-safety integration from a list of acronyms.",
  brief:["NHIS integrates building management, security, fire safety and energy systems for towers, hospitals and plants in Karachi.","I pitched AI video and design. The idea: let the building tell you what it handled while everyone slept."],
  steps:[
   ["Read the company","Integrated BMS, ELV, OT security, energy, 27 years. What the client sells is calm: things go wrong at night and nobody ever knows."],
   ["Write the night","The building speaks: a forgotten light on floor seven, an unknown car in parking, a warm server room, smoke from a pantry. Each handled quietly."],
   ["Anchor the tower","One hero tower reference, a night-light anchor, and five consistency blocks pasted word for word into every shot."],
   ["Eight shots","Establishing push-in, the lamp switching off, the CCTV dome tracking a car, cold mist in the server room, smoke cleared, the network glowing, sunrise."],
   ["Sound as the brand","A calm 60 BPM score that never turns dramatic, and a two-note “pulse” every time the building acts. The pulse becomes the audio logo."],
   ["Lights Out. Building On.","The sting: windows switch off one by one, a few turn cyan and connect, the points fly together into the real NHIS mark."],
   ["Cutdowns","30 seconds without the server room, 15 seconds as a Reels hook: 3 AM, the smoke, the end line."]],
  board:[],
  ledger:[["Tower","Hero reference, no signage"],["Shots S01–S07","Start frames, 16:9 and 9:16"],["Video","Image-to-video, three takes each"],["Voice","Calm, close-mic, 0.9× speed"],["Music","45s ambient score, 60 BPM"],["Pulse","Two-note chime, the audio logo"],["Logo sting","6.5s, 16:9 and 9:16, built from the real logo file"]],
  finish:[["Voice","Calm and dry, never dramatic. The building is in control."],["Pulse","The same chime on every action and on the logo."],["Claims check","The smoke line flagged for the client to confirm their system really does it."],["Logo","Animated from the original file so the letters stay exact."],["Delivery","Film plan, sting in 16:9 and 9:16, 30s and 15s cutdowns."]]},

 {id:"swapp",num:"",client:"Swapp · swappcars.com, UAE",kind:"Test reel · car rental",title:"The fastest punch on Earth.",
  logline:"A paid test reel for a UAE car-rental app. A mantis shrimp throws the fastest punch in nature, then the narration turns on one word and lands on your car.",
  orient:"v",final:null,poster:"cover-swapp.webp",preview:null,previewImg:"tile-swapp.webp",badge:"In production",
  emptyNote:"A paid test, in production now. The reel goes up here once Swapp approves it.",
  specs:["9:16","Test reel","Documentary VO","AI nature + real footage"],tools:["claude","nano","flow","eleven"],
  pain:"Car-rental ads all look alike: a car on an empty road and a price. Swapp’s real edge is speed, how fast a car reaches your door, and speed is hard to feel in a reel.",
  brief:["Swapp delivers rental cars to your door in the UAE. Before a bigger reels and UGC project, they asked for one test reel.","The brief: stop the scroll in the first second, then make the delivery promise feel fast."],
  steps:[
   ["Find the hook","Nature-documentary bait: the mantis shrimp, whose strike is one of the fastest movements in the animal world."],
   ["Write the turn","Documentary narration about speed, then a hard cut on the word “your” into real Swapp footage: your car, at your door."],
   ["Build the creature","The shrimp and the reef made as stills first, so the look holds before anything moves."],
   ["Animate the strike","Short Google Flow takes for the strike and the slow-motion shockwave."],
   ["Voice it","A documentary narrator in ElevenLabs, paced like a nature film right up to the turn."],
   ["Cut to the brand","Real Swapp footage after the turn, then the delivery promise and swappcars.com on the end card."]],
  ledger:[["Mantis shrimp","Look locked in stills"],["Reef","Underwater plate, caustic light"],["Narrator","Documentary voice"],["The turn","A cut on the word “your”"],["Brand footage","Real Swapp clips"],["End card","swappcars.com"]],
  board:[],
  finish:[["Sound","Reef ambience and a punch impact under the narration, then the city."],["Turn","The cut lands mid-sentence, so attention carries straight into the brand."],["Honesty","Only the nature part is AI. Everything about the service is real footage."],["Status","A paid test. A larger reels and UGC project depends on it."]]},

 {id:"sansdirty",num:"06",client:"Sans Air Purifier Mini",kind:"VFX revision on real footage",title:"The filter had to look used.",
  logline:"A client note on a filmed UGC clip: make the filter look dirty. Fixed in post, in 4K at 60 frames, with the creator’s hands moving over it.",
  orient:"v",final:"f/sansdirty.mp4",poster:"sansdirty-poster.jpg",preview:"sansdirty-after.mp4",previewPoster:"sansdirty-after-poster.jpg",
  specs:["9:16","0:07","4K · 60 fps","Original audio"],tools:["code","claude"],
  pain:"The whole ad sells a dirty filter, but the filmed one came out clean white. A reshoot meant a new creator day, and the approved edit could not change.",
  quote:"The filter looks brand new. Make it look dirty.",
  brief:["Sans sent the creator’s clip and one photo of a used filter next to a new one. That photo set the colour and the amount of dust.","I left the client’s edit, sound and timing alone and changed one thing: the filter, in both reveals, on every frame."],
  steps:[
   ["Read the note","One clip, two reveals, a reference photo of a month-old filter. Target: warm grey-beige, not black."],
   ["Map the filter","Locate the filter area in each reveal and keep a clean reference of it, so every frame has the same footprint."],
   ["Build dust that behaves like dust","Layered noise for uneven loading, streaks that run along the pleats, fine specks. Heavier through the middle where the air flows, lighter at the end caps, packed deeper in the pleat valleys."],
   ["Light it with the shot","Dust darkens and desaturates the filter’s own pixels, so the shot’s light, shadow and grain stay. Nothing is pasted on top, and the dust never moves on the filter."],
   ["Protect the cover and hands","An automatic matte came first, but it left grey smudges on the cover’s shaded side. I switched to tracing the cover edge by hand on every frame pair and tightened the safety margin from 25 to 12 pixels."],
   ["Check and deliver","Every frame reviewed. Cover, hands and the closed purifier untouched. Delivered at the original 4K, 60 fps and length, with a before-and-after still for the client."]],
  board:[
   ["The brief",[["sansdirty-ref.webp","Client reference","New filter next to a used one. This set the target.","lock"],["v:sansdirty-src.mp4","Before","The creator’s clip as filmed: clean white filter."]]],
   ["The fix",[["v:sansdirty-after.mp4","After","Same clip, used filter, same light and grain."],["sansdirty-ba.webp","Before / after","The still sent to the client with the video."]]]],
  finish:[["Light","Dust follows the shot’s own light and shadow direction."],["Behaviour","Dust sits deeper in the pleats and heavier where air passes, and it stays fixed to the filter."],["Roto","Cover edge traced by hand so no grey reaches the cover or hands."],["Untouched","Client’s cuts, timing, colour and sound left exactly as approved."],["Delivery","4K, 60 fps, original audio, plus a before-and-after still."]]},

 {id:"sans",num:"07",client:"Sans Air Purifier Mini",kind:"TikTok Shop UGC ad",title:"“My family didn’t believe me.”",
  logline:"A 44-second family-reaction ad where the proof, a filter full of dust, lands in the very first frame.",
  orient:"v",final:null,poster:"sans-kf-cta.webp",preview:"sans-reaction.mp4",previewPoster:"sans-reaction-poster.jpg",
  specs:["9:16","0:44","1080×1920","TikTok Shop"],tools:["flow","nano","capcut","claude"],
  pain:"Five people around one dirty filter, and it had to feel filmed at home on a phone. Any face that changes, or any fake-looking review, and the ad is dead.",
  quote:"Five faces, one dusty filter, and it had to look like a phone video.",
  brief:["The client sent a winning TikTok Shop ad, a “pudding test” format, and asked for the same mechanics for their purifier, from their own website copy.","I kept the structure, hook, proof, reaction, product and call to action, and rebuilt everything else around a family who doesn’t believe the purifier works."],
  steps:[
   ["Break down the winner","Mapped the reference second by second: where the proof appears, who reacts, how long each beat lasts."],
   ["Write the script","From the brand’s site: HEPA plus carbon, how quiet it is, and the real review rating."],
   ["Cast the family","Maya on a twelve-angle sheet, and Mom, Dad and two brothers on a face sheet."],
   ["Lock the room and the proof","An empty dining room with one pendant lamp, and the dusty filter as a locked prop, new and used."],
   ["Six keyframes","Hook, compare, tissue test, reaction, product and CTA, each built from the sheets."],
   ["Animate in Google Flow","Veo 3.1 with native audio and lip-sync, two to four takes per clip, phone-mic sound and no music."],
   ["Edit","Dusty filter in frame one with Maya’s line as a J-cut, cuts on breaths, one grain layer, and a misspelled AI sticker replaced with a correct one."]],
  board:[
   ["Casting",[["sans-maya-sheet.webp","Maya","Six body angles and six face angles.","lock"],["sans-family-sheet.webp","The family","Four faces, three angles each.","lock"]]],
   ["Set & prop",[["sans-location.webp","Dining room plate","One pendant lamp sets every shot.","lock"],["sans-filter.webp","The dusty filter","Locked before any person enters the scene.","lock"]]],
   ["Keyframes & motion",[["sans-kf-reaction.webp","Open unit","Same table, same lamp."],["v:sans-reaction.mp4","Reaction","Every face matches its sheet."],["sans-kf-cta.webp","CTA keyframe","The whole family around the product."],["v:sans-cta.mp4","CTA","Maya to camera."]]]],
  finish:[["Hook","The dirt is on screen before a word is said."],["Sticker fix","Veo misspelled the product name; the sticker was replaced in the edit."],["Proof","Rating pulled from the brand’s own site on delivery day."],["Look","One grain layer so every clip looks like one phone."]]},

 {id:"bunn",num:"08",client:"BUNN Speed Brew Elite",kind:"Product use-case film",title:"Minutes, not mornings lost.",
  logline:"A 30-second breakfast story built from a coffee-maker review: rush, brew, one calm sip.",
  orient:"v",final:null,poster:"bunn-hero.webp",preview:"bunn-pour.mp4",previewPoster:"bunn-pour-poster.jpg",
  specs:["9:16","~0:30","9 shots","1080p"],tools:["flow","nano","capcut","claude"],
  pain:"A real product with a real logo. Generated machines change shape and branding between clips, and one wrong detail tells viewers it is fake.",
  quote:"The real machine has no start button, so no shot shows one.",
  brief:["A coffee review site wanted the BUNN shown in real use, with consistent people, clothes and kitchen, following a sample video they sent.","I read the full review first and built the film from the product’s actual use cases and quirks, including the fact that this brewer has no start button."],
  steps:[
   ["Read the review","Capacity, brew time, the removable reservoir, and the real way the machine is used."],
   ["Write the blueprint","Nine shots, about 30 seconds: the rush, Ryan makes coffee, the brew, three cups, one calm sip, the product."],
   ["Lock the product","A four-angle BUNN sheet built from the official product photos."],
   ["Cast three people","Ryan, Sarah and David, each with a full-body sheet and a face sheet."],
   ["Build three locations","Kitchen master, dining table set for three, and the brew station, all lit by 7:30 a.m. sun from the left window."],
   ["Start frames, then motion","Each shot composed as a still with its references, then animated with Frames to Video in Google Flow."],
   ["Edit","Cut to the brewing rhythm, with the product proof in the middle and a hero shot to close."]],
  board:[
   ["Product & casting",[["bunn-product.webp","Product lock","Front, three-quarter, side and back.","lock"],["bunn-ryan.webp","Ryan","Navy hoodie, olive backpack.","lock"],["bunn-sarah.webp","Sarah","Camel blazer, burgundy bag.","lock"]]],
   ["Set & frames",[["bunn-kitchen.webp","Kitchen master","Window light from the left.","lock"],["bunn-hero.webp","Hero frame","The BUNN on the counter."]]],
   ["Motion",[["v:bunn-pour.mp4","Brew","Logo intact through the pour."],["v:bunn-mug.mp4","Pour","Steam and breakfast on the table."]]]],
  finish:[["Product truth","No shot shows a button the real machine doesn’t have."],["Continuity","Same three mugs, same plates, same seats in every shot."],["Light","One morning sun direction across all three locations."],["Process","Turned into a LinkedIn case-study carousel."]]}
,

 {id:"swifter",num:"09",client:"SWIFTER · concept brand",kind:"Spec ad · streetwear",title:"Ten seconds to say Move Different.",
  logline:"A self-initiated streetwear spot: one shirt, one model, eight shots and a logo that stays readable from the first frame to the last.",
  orient:"v",final:"f/swifter.mp4",poster:"swifter-poster.jpg",label1:"Final · Direction B",final2:"f/swifter-a.mp4",poster2:"swifter-a-poster.jpg",orient2:"v",label2:"First cut · Direction A",
  preview:"swifter-clip.mp4",previewPoster:"swifter-clip-poster.jpg",
  specs:["9:16","2 × 0:10","Spec work","Music-led"],tools:["gpt","flow"],
  pain:"A new streetwear label has ten seconds to say who it is, and AI video tends to melt the one thing that matters most: the logo on the shirt.",
  quote:"",
  brief:["SWIFTER is a concept brand I created to test a complete streetwear ad pipeline, from a one-line idea to a finished ten-second film.","It is spec work, not a client job. I show it because it answers a question brands ask me: can AI hold a logo and a look through fast cuts?"],
  steps:[
   ["Set the brand","Name, brushed-type logo, a compass-star mark and the line MOVE DIFFERENT. Supporting line: YOUR STYLE. YOUR MOVE."],
   ["Design the look","Oversized black tee with the logo on the chest and a small mark at the back neck, loose blue baggy jeans, chunky white sneakers."],
   ["Storyboard Direction A","Eight shots in ten seconds with a male model: fabric macro, face, full look, back-neck logo, jeans tag and sneakers, the walk, the look, the reveal."],
   ["Change direction","Rebuilt around a female model in a black cap, with a red slash under the logo and six tighter beats."],
   ["Write the shot prompt","Same model, face, hair and outfit in every shot; logo placement named; LED-strip studio; camera moves, transitions, typography and a 100–110 BPM instrumental beat."],
   ["Generate and check","Google Flow. QC against one list: same model, garment accuracy, logo legibility, natural movement, cuts on the beat, 9:16 framing."]],
  board:[
   ["Storyboards",[["swifter-sb-a.webp","Direction A · male model","Eight shots, script and prompt on one page."],["swifter-sb-b.webp","Direction B · female model","Six beats, music and specs."]]],
   ["From the final film",[["swifter-logo.webp","0:00 · Product hook","Light sweep across the chest print."],["swifter-face.webp","0:01 · The model","Black cap, logo on the brim."],["swifter-chain.webp","0:04 · Details","Wallet chain and denim."],["swifter-sleeve.webp","0:05 · Sleeve","Small woven tag on the cuff."],["swifter-look.webp","0:08 · The look","Into camera, logo still sharp."],["swifter-end.webp","0:09 · Reveal","SWIFTER — Move Different."]]]],
  finish:[["Hook","The shirt comes first. The face arrives one second later."],["Typography","Brand name, line and supporting line timed to the cuts, kept inside the 9:16 safe zone."],["Logo","Legible on chest, back neck and brim across every shot."],["Sound","Instrumental hip-hop and trap at 100–110 BPM, cuts on the beat."],["Delivery","Two 10-second 9:16 versions: Direction A and the final Direction B."]]},

 {id:"ehsaan",num:"",client:"My own channel · OneFace",kind:"Short film · one actor, six roles",title:"Every role is me.",
  logline:"A 2:40 short film where one real face, mine, plays all six characters: a factory worker, an old guard, a mechanic, a biker, a businessman and his sister.",
  orient:"h",final:null,poster:"cover-ehsaan.webp",preview:null,previewImg:"tile-ehsaan.webp",badge:"Own channel",
  emptyNote:"Made for my own channel. The film goes up here when the channel launches. The full workflow is below.",
  specs:["16:9","2:40","21 shots","Original score"],tools:["claude","nano","flow","code"],
  pain:"Getting AI to make a video is easy. Getting it to keep the same face in every shot is the hard part, and here six different people had to share one face without looking like clones.",
  brief:["My own channel, in the one-actor parable format: I play every character and each story carries a moral.","Ehsaan Ki Zanjeer (Chain of Kindness): a worker gets locked in a freezer, a guard saves him and asks for one thing in return, “help the next person in trouble”, and that favour travels down a highway, into a dhaba and back to the worker’s own home."],
  steps:[
   ["Lock one face","One headshot of my real face first. Every character starts from it: older, younger, rougher, and a woman in a hijab."],
   ["Headless body sheets","Outfits were made with no heads, so the AI only ever sees one face and can’t mix two."],
   ["Locations first","Freezer, factory gate, highway, car interior, dhaba and home, all designed at a 3/4 angle so the camera has room to move."],
   ["One shot, one prompt","21 shots in Google Flow, each generated on its own from a detailed prompt."],
   ["Beat the refusal","The video model refused my real face for the businessman, so he was generated with a stand-in face and I put mine back with my own face-fusion pipeline."],
   ["Blend each role","Businessman 100% me, swapped twice. The sister about 40%, so she reads as family. The old guard about 35%: he keeps his white beard, only the bone structure is mine. The original mouth stays untouched so lip-sync never breaks."],
   ["Edit and mix","A colour grade per act, an original score with no stock music, room tone, sound design, captions, mixed to YouTube loudness."]],
  ledger:[["Factory worker","Lead"],["Old guard","~35% my face, white beard kept"],["Mechanic","Roadside"],["Biker","Highway"],["Businessman","100% my face"],["His sister","~40% my face"],["Locations","Freezer · gate · highway · car · dhaba · home"]],
  board:[],
  finish:[["Grade","A separate colour grade for each act."],["Score","Original music, no stock tracks."],["Sound","Room tone, sound design and captions, mixed to YouTube loudness."],["Disclosure","My own face, with consent, and labelled as AI-generated."]]},

 {id:"dental",num:"",client:"The Dental Clinic · Karachi",kind:"Concept · online consultation film",title:"The world’s waiting room.",
  logline:"A film concept for a Karachi dental clinic’s online consultations, written for Pakistanis abroad who keep putting off the dentist until the next trip home.",
  orient:"v",final:null,poster:"cover-dental.webp",preview:null,previewImg:"tile-dental.webp",badge:"Concept",
  emptyNote:"Concept stage. The direction is below. The film is in development.",
  specs:["9:16","Concept","Urdu + English captions","Overseas audience"],tools:["claude","nano","flow"],
  pain:"Healthcare ads can’t promise results they can’t prove, and a real doctor’s face and voice should never be faked. The film has to sell trust without either.",
  brief:["The clinic offers online dental consultations. The audience is overseas Pakistanis in cities like London, Toronto and Dubai, who save their teeth for the next visit home.","The ask: make booking a video call feel easier than waiting for that trip."],
  steps:[
   ["Find the audience","Overseas Pakistanis who plan dental work around their visit home, sometimes for years."],
   ["Write the idea","“Duniya Ka Waiting Room”: the whole world is a waiting room, with clocks in four cities and everyone waiting for the trip home. The consultation ends the wait."],
   ["Write a back-up","“Daant ka Passport”: teeth that only get checked when the passport gets stamped."],
   ["Set the rules","No AI likeness of the doctor, no AI voice of the doctor, no before-and-after claims, nothing a medical regulator would question."],
   ["Plan the world","Four homes abroad, each lit by its own local time, and one warm window in Karachi."],
   ["Plan the shots","Start frames for the homes abroad and the clinic, with motion in Google Flow."]],
  ledger:[["Clocks","Karachi · London · Toronto · Dubai"],["Homes abroad","Each lit by local time"],["Clinic window","Warm, Karachi evening"],["The doctor","Real footage only, never AI"],["Claims","None that can’t be proven"]],
  board:[],
  finish:[["Ethics","The doctor appears only as himself, on real footage, or not at all."],["Claims","Convenience and access, never outcomes."],["Language","Urdu lines with English captions for second-generation viewers."],["Status","Concept ready. Production waits on the clinic’s go-ahead."]]}
];
const LAB=[["w6","walkin-sheet","Daniel","Stately · The Walk-In","Dark Blue Shark suit, pocket square, tan shoes. Six angles."],["w6","walkin-portrait","Daniel · face","Stately","Mole beside the nose, hair parted on his right."],["w6","sans-maya-sheet","Maya","Sans · lead","Sage sweater, light-wash jeans. Twelve angles."],["w6","gg-ryan-sheet","Ryan","Glint & Gleam · founder","Glasses, curly hair, mole on the left cheek, hands for demos."],["w4","dlh-ada","Ms. Ada","Dynamic Learning Hub","Navy, lavender and a lime pin: the school’s colours."],["w4","bunn-sarah","Sarah","BUNN","Camel blazer, burgundy bag, low ponytail."],["w4","sans-family-sheet","The family","Sans","Four faces, three angles each."],["w3","dlh-kid1","Pupil","DLH","Lime bobbles, lavender polo."],["w3","dlh-kid2","Pupil","DLH","Navy uniform polo."],["w3","bunn-ryan","Ryan","BUNN","Navy hoodie, olive backpack."],["w3","gg-product","Product lock","GG Pod","Display, lid and cable from four sides."]];
const WALL=[["swifter-look","SWIFTER · spec"],["walkin-sheet","Daniel · Stately"],["walkin-plate","Office plate"],["sans-maya-sheet","Maya · Sans"],["gg-ryan-sheet","Ryan · GG Pod"],["ultra-s2","Friend · ULTRA"],["dlh-ada","Ms. Ada · DLH"],["bunn-product","BUNN product lock"],["ultra-s1","Dad · ULTRA"],["sans-family-sheet","Family · Sans"],["dlh1-s1","Kofi, Leo, Amara"],["bunn-sarah","Sarah · BUNN"],["gg-product","GG Pod lock"],["dlh-plate","Classroom plate"],["bunn-kitchen","Kitchen plate"]];

/* ================= STORY LAYER (per case) ================= */
const STORY={
 dlhabc:{
  story:[["The ask","Episode one of the alphabet for DLH’s toddler channel, in the same world as the counting rhyme."],["The catch","Thirteen letters means thirteen chances for a character to drift or a letter to come out wrong."],["The idea","The AI never draws a letter. The kids and the room are generated; every letter is typeset in the edit."],["The result","A 2:15 episode, revised once with the client. N to Z is planned as episode two."]],
  core:"A two-year-old should point at the screen and say the letter before the song does.",
  cliche:"A flat slideshow of letters and clip-art apples.",
  signature:"Each letter pops in on the beat with its own sound, so the rhythm teaches the order.",
  beatsNote:"Episode 1 · 2:15",beats:[["Banner","Logo and title, 3.5 seconds.",4],["A–D","Kofi starts the jump.",8],["E–H","Amara joins in.",8],["I","Igloo. The song slows for the hard one.",4],["J–M","All three together.",8],["Outro","Chorus and a wave goodbye.",6]],
  prompt:{t:"Letter shot · K is for Kite",tags:["Locked sheet","Same playroom","No text in frame","On the beat"],
   text:`3D animated children's style, soft rounded shapes,
bright pastel playroom, soft daylight from the left.
Kofi (attached sheet, blue overalls, full length,
not shorts) runs in and lifts a red kite overhead,
then jumps once on the beat and smiles at camera.
Static wide shot at a child's eye level.
No letters, words or numbers anywhere in frame:
the letter is added in the edit.
References: Kofi sheet, playroom plate`}},
 cherat:{
  story:[["The ask","A moving hero for Cherat Packaging’s new homepage, built from their Figma concepts."],["The catch","A website background can’t have a story arc, sound or a seam, and it can’t fight the headline."],["The idea","Tell the factory in four processes, cylinder to country, each one a three-second texture."],["The result","A 12-second seamless loop under 2 MB, with a lighting bible ready for a photoreal v2."]],
  core:"A buyer should feel the scale of the plant before reading a word.",
  cliche:"Stock footage of a forklift and a handshake.",
  signature:"A CMYK ink band through the printing shot: the one colour moment in a steel-grey film.",
  beatsNote:"Loop · 0:12",beats:[["Cylinder","Rotogravure, ink on steel.",3],["Fabric","PP threads weaving.",3],["Sack","Kraft sacks stacking.",3],["Plant","Gadoon hall, then back to the start.",3]],
  prompt:{t:"Photoreal v2 · shot 4, the plant hall",tags:["Copy-safe frame","5600K high-bays","Loop match","No faces"],
   text:`Wide interior of a modern packaging plant, 16:9,
slow lateral dolly from right to left.
Machines and stacked kraft sacks fill the right
two-thirds of frame. The left 40% stays darker and
uncluttered for the website headline.
Light: overhead 5600K LED high-bays, cool and even,
a soft haze catching the beams.
End on a frame that matches the opening cylinder
shot in tone and direction, for a seamless loop.
No logos, no readable text, no visible faces.`}},
 swapp:{
  story:[["The ask","One test reel for Swapp, a UAE app that delivers rental cars to your door."],["The catch","Car ads are wallpaper. Nobody stops scrolling for a car on a road."],["The idea","Bait with nature’s fastest punch, then turn the sentence on one word so the speed becomes the delivery."],["The result","In production as a paid test, ahead of a bigger reels and UGC project."]],
  core:"The viewer should feel speed in their stomach, then realise it’s about their car.",
  cliche:"A white SUV on an empty desert road at sunset.",
  signature:"The hard cut on “your”: the narration keeps going and the world changes.",
  beatsNote:"Test reel · plan",beats:[["Reef","Calm. Something is waiting.",4],["Strike","The punch, slowed down.",4],["Narration","“The fastest punch on Earth…”",5],["Turn","Cut on “your”. Real footage.",3],["Promise","The car arrives.",5],["End card","swappcars.com",3]],
  prompt:{t:"Shot 2 · the strike",tags:["Macro","High-speed look","Caustic light","Nature-doc grade"],
   text:`Macro underwater shot, 9:16. A peacock mantis
shrimp on a coral ledge, vivid green and orange
shell, sharp detail on the eyes.
It strikes forward in a single blur, then the
moment replays in extreme slow motion: a small
cavitation bubble flashes and collapses.
Light: sun caustics rippling across the reef from
above, clear blue water, fine floating particles.
Style: high-end nature documentary. No text.`}},
 ehsaan:{
  story:[["The ask","My own brief: a one-actor channel where every role is me, without ever standing in front of a camera."],["The catch","AI happily gives you a new face in every shot. Six people from one face means engineering consistency, not hoping for it."],["The idea","Lock one face, show the AI only that face, and blend it into each role at a set strength so they read as family, not clones."],["The result","A 2:40 short in 21 shots. The lesson: AI doesn’t make the film, decisions do."]],
  core:"The audience should spot me in every role, then feel the moral anyway.",
  cliche:"The same face pasted onto six bodies.",
  signature:"The sister and the old guard carry my bone structure, not my face.",
  beatsNote:"Film · 2:40",beats:[["Freezer","A worker is locked in.",4],["The guard","Saved, with one condition.",4],["Highway","The favour travels on.",4],["Dhaba","Passed on again.",4],["Home","It comes back.",4]],
  prompt:{t:"Role ID · the old guard",tags:["Blend ~35%","White beard kept","Headless outfit sheet","Same bones"],
   text:`Role: the old guard at the factory gate, 70s.
Base face: my reference headshot, blended at
about 35%, so only the bone structure is mine.
Keep his own white beard and deep wrinkles.
Outfit from the headless sheet: faded khaki
uniform, wool cap, torch on the belt.
Night, sodium light from the gate, cold haze.
Lock: beard, cap and uniform in every shot.
Mouth untouched in face fusion for lip-sync.`}},
 dental:{
  story:[["The ask","Promote a Karachi clinic’s online dental consultations."],["The catch","Medical ads can’t promise outcomes, and the doctor must never be faked."],["The idea","The real enemy is waiting. Make the whole world a waiting room, and the video call the way out."],["The result","A concept and a back-up, with rules that keep the clinic safe. In development."]],
  core:"An overseas viewer should realise they’ve been postponing their teeth for years.",
  cliche:"A smiling model in a dentist’s chair with a gleaming tooth graphic.",
  signature:"Four clocks in four cities, all saying the same thing: still waiting.",
  beatsNote:"Concept · plan",beats:[["Abroad","A toothache in London.",4],["Clocks","Four cities, all waiting.",4],["The trip","“Next time I’m home…”",4],["The call","A consultation from the sofa.",5],["End card","Book online.",3]],
  prompt:{t:"Shot 1 · London, 7 AM",tags:["No doctor likeness","Local light","Quiet","No claims"],
   text:`Vertical 9:16. A Pakistani man in his 30s in a
small London flat at 7 AM, grey window light,
holding his jaw while the kettle boils.
On the wall, a clock and a photo of his family
in Karachi. Handheld, close, quiet.
No dentist, no clinic, no doctor in this shot.
Nothing on screen claims a medical result.`}},
 ultra:{
  story:[["The ask","ULTRA sent a script and a reference ad: a dad who is always on edge, and a friend who quietly switched to a zero-nicotine pouch."],
   ["The catch","A three-minute story lives or dies on its characters. In AI video, characters drift: a face changes, a shirt changes colour, a label melts. Across more than twenty-five clips, that adds up to a different person by the end."],
   ["The idea","Make the dad a grizzly and his best friend a golden Labrador. Animals stop the scroll and carry the emotion without a casting call, as long as each one stays exactly the same animal in every scene."],
   ["The result","A 3:13 story ad across a kitchen, a garage and a truck, with the same bear, the same dog and a readable tin in every product shot. The guide shows how the same locks work on any ad: <a href=\\\"/guides/keep-same-character-identical-ai-video/\\\">How to keep the same character identical in every shot</a>"]],
  core:"The viewer should feel seen as a stressed dad, because the bear carries the same tension they do.",
  cliche:"A man in a gym hoodie holding a pouch up to the camera.",
  signature:"The old silver tin dropped into the kitchen bin. The switch is shown without a word.",
  beatsNote:"Story structure",beats:[["Dad on edge","Kitchen, morning. Short answers, tight shoulders.",3],["The garage","His friend notices the tension.",3],["The confession","“Ten months ago I switched to this.”",2],["Product hero","The tin on the bench in a patch of sun.",1.5],["Dad’s turn","“Why doesn’t anyone talk about this?”",2],["The switch","Montage: new pouch, old tin in the bin.",2],["End line","Same ritual. Zero nicotine. No crash.",1]],
  prompt:{t:"Clip 21 · ULTRA hero shot",tags:["References attached","Camera","Product lock","Light","Sound","Avoid list"],
   text:`REFERENCES: ULTRA Tin sheet + Friend sheet + Garage sheet

Vertical 9:16 photoreal cinematic product shot. Use the reference
images as the exact look of the ULTRA tin (every colour, logo and
printed word exactly as in its reference), the Labrador's paw and
the garage workbench.
Macro close-up at workbench height, 100mm, slow push-in with a tiny
arc to the right. Friend's golden furry paw sets the ULTRA tin down
on the worn wooden bench, label facing camera, then slides away.
The tin stays perfectly still, label sharp, holding for two seconds.
Light: a clean patch of low golden sun from the garage door falls
across the tin, raking light on the wood grain, dust floating.
Audio: a soft tap of the tin on wood, garage room tone.
Avoid: changing or misspelled label, tin changing shape, warped paws.`}},
 ggpod:{
  story:[["The ask","Glint & Gleam wanted a founder ad for its ultrasonic retainer cleaner, in the style of a well-known founder interview: one man, one room, talking."],
   ["The catch","There is nowhere to hide. No b-roll, no montage. For almost two minutes the audience studies one face, and the product sits in his hands."],
   ["The idea","Build Ryan like a real person: an ID card, a mole on his left cheek, a workshop full of white boxes and tools, soft window light from the left. Then shoot him like a documentary B-camera, not a commercial."],
   ["The result","A 1:47 interview with word-synced captions, two endings for the client to choose from, and a face that holds in every close-up."]],
  core:"The viewer should trust the product, because a real-looking engineer explains it in his own workshop.",
  cliche:"A white studio, a spinning product and a voice-over.",
  signature:"A small mole on Ryan’s left cheek, kept in every clip, so the face reads as one real person.",
  beatsNote:"Story structure",beats:[["Hook","A founder mid-thought, no intro.",1],["Origin","“Our strategy was to take giant ultrasonic machines…”",1.5],["In hand","He picks up the device to show the size.",1],["Demo","Brush head and retainer go into the tank.",1.5],["Why it works","Vibrations, the parts, not a gimmick.",2],["Proof","Biofilm. Bacteria. Calculus. Gone.",1.5],["Punchline","Ends on a quote over black, or on his face.",1]],
  prompt:{t:"Founder portrait · the source of every clip",tags:["ID card","Camera","Light","Realism","Avoid list"],
   text:`ID CARD — Ryan, a 34-year-old man with light-olive skin, short
dark-brown curly hair, a neatly trimmed short dark beard, warm hazel
eyes behind thin round tortoiseshell glasses, a small mole on his
left cheekbone, washed navy crewneck tee with a black lav mic.

Candid documentary portrait of Ryan, sitting on a stool, looking
slightly off-camera to the left, mid-thought. Medium close-up, eye
level, 50mm, soft overcast window light from the left, gentle shadow
on the right side of his face. Visible pores, slight forehead shine,
beard texture, flyaway hairs, real glasses reflections.
No beauty filter, no plastic skin, no text.`}},
 stately:{
  story:[["The ask","Stately had creator footage shot against a plain wall and wanted it to feel like a premium men’s brand. They sent a before-and-after example of the look."],
   ["The catch","Re-shooting wasn’t possible. The take runs over four minutes, there is no green screen, and his hands, ring and mic move through the frame constantly."],
   ["The idea","Don’t paste a backdrop. Build a room that feels real, then light the creator into it, so the lamps behind him seem to touch his hair and shoulders."],
   ["The result","The full 4:20 video in a walnut study set, original audio in sync, and no visible seam at the edges."]],
  core:"The viewer should feel they are in a premium space, without noticing anything was changed.",
  cliche:"A blurred stock office behind a cut-out person.",
  signature:"A lit candle that flickers gently, so the room breathes like a real one.",
  beatsNote:null,beats:null,
  prompt:{t:"The compositing recipe · run on every frame",tags:["Matte","Colour match","Light wrap","Rim","Contact shadow","Grain"],
   text:`1  matte      AI person segmentation, edge refined per frame
2  match      creator's skin and contrast pulled toward the lamps
3  set        walnut study plate, lens blur and lamp bloom
4  breathe    candle and lamps flicker a few percent, slowly
5  wrap       background light bleeds onto hair and shoulder edges
6  rim        warm and violet rim from the lamp side
7  shadow     soft contact shadow behind him on the set
8  unify      one vignette and one grain over both layers
9  check      frames at every join and at random points`}},
 walkin:{
  story:[["The ask","Stately sent a handheld walking shot as a reference and wanted suit B-roll in that style, set somewhere corporate, not an airport."],
   ["The catch","A suit ad only works if the suit is real and the man is the same in every frame. In AI video, the blue drifts, the pocket square disappears and the face changes when the camera turns."],
   ["The idea","Make the office do the selling. A bright white loft full of people in everyday clothes, and one man in a dark blue Stately suit walking through it. He’s the only sharp thing in the room."],
   ["The result","A 10-second branded ad and an 8-second clean B-roll. Same face, same suit, same light from the first frame to the end card."]],
  core:"The viewer should picture themselves walking into work in that suit.",
  cliche:"Another man in a suit striding through an airport.",
  signature:"He crosses a stripe of morning sun and the sharkskin weave catches it for a moment.",
  beatsNote:"Branded cut · 0:10",beats:[["0:00 Hook","Daniel walks in. No text, the shot does the work.",1.4],["0:01 Line","“Walk in like / you own the room.”",3.3],["0:05 The sun","He crosses the light and the suit shines.",2.7],["0:07 Turn","Dissolve to charcoal, a soft whoosh.",0.6],["0:08 End card","STATELY · Find Your New Confidence · statelymen.com",2]],
  prompt:{t:"The three locks · repeated in every prompt",tags:["Identity anchor","Wardrobe lock","Lighting bible","Veo 3.1","9:16"],
   text:`IDENTITY ANCHOR, Daniel: 38-year-old man, light olive skin,
oval face, warm dark-brown almond eyes, short salt-and-pepper
stubble, a small mole on his left cheek beside the nose, dark-brown
hair parted on his right side, athletic build, broad shoulders.

WARDROBE LOCK, Stately Dark Blue Shark: medium-dark blue two-button
modern-fit jacket in a fine sharkskin weave, notch lapels, flap
pockets, patterned silk pocket square; matching trousers; crisp
white shirt, top button open, no tie; tan-brown leather shoes.

LIGHTING BIBLE, The Walk-In: bright loft office in the morning.
Soft daylight from a long wall of windows, overhead LED fill and
bounce off white brick, contrast low to medium, sun patches on
the wooden floor.`}},
 sansdirty:{
  story:[["The ask","Sans’s note on a filmed UGC clip was one line: the filter looks brand new, make it look dirty."],
   ["The catch","It is real footage in 4K at 60 frames. The creator’s hands and a white cover move over a white filter, and anything pasted on will slide, glow or stain the cover."],
   ["The idea","Don’t add a texture. Age the filter itself: darken and warm its own pixels the way dust would, so the light, the grain and the pleats stay real."],
   ["The result","Both reveals now show a month-old filter, the cover and hands are clean on every frame, and the client’s edit and sound are untouched."]],
  core:"The viewer should wince at what the filter caught, and never question the shot.",
  cliche:"A flat grey overlay that slides when the cover moves.",
  signature:"The dust sits deeper in the pleat valleys and heavier through the middle, where the air actually passes.",
  beatsNote:"Clip · 0:07, two reveals",beats:[["0:00 Set-up","Creator with the purifier, cover on.",0.5],["0:00 Reveal 1","Cover off: the used filter.",1.7],["0:02 Cover","Back on. Frames untouched.",0.3],["0:02 Reveal 2","Opened again, same dust in the same place.",2.9],["0:05 End","Closed purifier, untouched.",1.2]],
  prompt:{t:"The dust recipe · run on every frame",tags:["No overlay","Pleat-aware","Airflow","Hand roto","4K · 60 fps"],
   text:`1  footprint  filter area and a clean reference per reveal
2  loading    layered noise for uneven dust, streaks along pleats
3  airflow    heavier through the middle, lighter at the end caps
4  cavity     pleat valleys trap more dust than the ridges
5  age        darken and desaturate toward warm grey-beige,
              keeping the shot's own light, shadow and grain
6  hold       dust is fixed to the filter, it never drifts
7  roto       cover edge traced by hand on every frame pair,
              12 px safety above the motion-blurred edge
8  check      every frame: cover, hands and end shot untouched`}},
 swifter:{
  story:[["The ask","My own brief: a streetwear label that doesn’t exist yet, and ten seconds on a phone screen to make someone remember its name."],
   ["The catch","Eight shots in ten seconds means a new angle every second. In AI video, every new angle is a new chance for the face to change and the logo to turn into scribbles."],
   ["The idea","Product first, person second, brand last. Open on the print itself under a light sweep, then the model, then the details, then the walk, then the name."],
   ["The result","Two finished 10-second versions. Direction A with a male model, and the final Direction B with a female model, cap and red slash, the logo readable in every beat."]],
  core:"The viewer should want the shirt before they know the brand.",
  cliche:"A model posing against a graffiti wall in the street.",
  signature:"A light sweep across the brushed SWIFTER print in the first second, before any face appears.",
  beatsNote:"Final cut · Direction B · 0:10",beats:[["0:00 Hook","Chest logo, light sweep.",2],["0:02 Full look","Push in. SWIFTER · MOVE DIFFERENT.",2],["0:04 Details","Logo, jeans, sneakers, attitude.",2],["0:06 The walk","Toward camera. YOUR STYLE. YOUR MOVE.",2],["0:08 The look","Into camera.",1],["0:09 Reveal","SWIFTER — Move Different.",1]],
  prompt:{t:"Direction B · Google Flow prompt",tags:["Same model","Wardrobe","Studio","Transitions","Typography","Music"],
   text:`Create a 10-second vertical 9:16 premium streetwear
advertisement for "SWIFTER". Use the same female model
throughout the video.
Oversized black T-shirt with "SWIFTER" logo, baggy jeans,
sneakers, indoor studio setup, cinematic lighting, modern
transitions, beat-synced cuts, animated text and effects.
Stylish, confident, urban vibe.
Audio: modern hip-hop/trap beat with strong bass.

Music: dark modern hip-hop / trap, 100–110 BPM,
no vocals, high energy.`}},
 erased:{
  story:[["The ask","Optimum Vision installs video walls and LED screens. They wanted a campaign that sells what a screen does to a room, not the screen."],
   ["The catch","Nobody remembers a lobby. And showing a screen on a screen is the most boring ad in the category."],
   ["The idea","Forgetting, made visible. Every ordinary room turns to pencil and rubs away behind the visitor. The Optimum room is the only one that stays."],
   ["The result","A 56-second film, revised twice with the team: the Optimum logo lives on the wall, and that night at a dhaba Hamza still can’t stop talking about an office."]],
  core:"The viewer should realise they’ve already forgotten most of the lobbies they’ve walked through.",
  cliche:"A slow pan across a video wall with a voiceover listing pixel pitch.",
  signature:"The look back: everything is blank paper except one glowing wall.",
  beatsNote:"Shot list · ~0:56",beats:[["Bank","Erased behind him. He never looks back.",5],["Hotel","Same erase, faster.",4],["University","Fastest. Rule of three.",3],["Optimum","He slows down. Light from the wall on his face.",6],["The smile","The wall in his eyes.",3],["Payoff","Everything erases except the wall.",8],["Dhaba","“Yaar, I saw an office today…”",9],["End card","Be the room they remember.",7]],
  prompt:{t:"Shot 1A · the bank erase, the hook",tags:["Reverse tracking","35mm","Stacked state strip","Erase rules","Sound plan"],
   text:`The first three seconds decide everything.

A man walks out of a bank toward a camera that
glides backward ahead of him, 35mm, chest height.
Behind him the room starts turning into a pencil
drawing, beginning at the back wall and spreading
toward camera. Then invisible eraser strokes rub
the sketch away into blank paper.

Rules: Hamza never changes. He stays real and in
colour, same pace, and never looks back.
The forgetting happens to the room, not to him.

References: Hamza headshot, day outfit,
ERS_SEQ01_BANK_ERASE strip (real → sketch → erased)`}},
 orakser:{
  story:[["The ask","ORAKSER wanted restaurant owners to see trademark registration as protection for the name they’ve worked for."],
   ["The catch","No actor, no restaurant, no shoot. And AI video invents things nobody asked for: extra phones, moving watches, certificates that don’t exist."],
   ["The idea","One owner, four camera set-ups in the same evening light, and one second of payoff: the ® arriving on his own sign."],
   ["The result","A 37-second Reel that sounds like a restaurant owner, not an ad, because the script comes from years of trademark work."]],
  core:"A restaurant owner should feel the fear of losing his name, then the relief of owning it.",
  cliche:"A lawyer behind a desk explaining the Trade Marks Ordinance.",
  signature:"A blank board on purpose, so the name and the ® could be painted on in the edit.",
  beatsNote:"Final cut · 0:37",beats:[["Hook","“Restaurant owners, yeh ghalti mat karna.”",5],["Story","Why the name had to be his.",10],["Payoff","“Trademark register kar diya.” The ® lands.",8],["CTA","“Aap bhi Orakser se contact karein.”",9],["End card","Logo, WhatsApp, website.",5]],
  prompt:{t:"Clip 4 · the CTA, after the mic fix",tags:["ID card","Selfie","Hands","Avoid list","Timestamped"],
   text:`FORMAT: vertical 9:16 phone selfie at arm's length,
natural micro-shake, raw and unedited.
CHARACTER: Faraz, 35, navy shalwar kameez, thick
beard, brown leather watch on the left wrist.
SETTING: his garden restaurant at dusk, warm bulbs,
blank wooden signboard behind him.
HANDS: right hand holds the phone. Left hand moves
from his chest ("main") to open toward the lens
("aap bhi"). There is no microphone on him: no
lavalier mic, nothing attached to his kameez.
AVOID: lavalier microphone, any object appearing on
his clothes, second phone, folder, text on the sign.`}},
 nhis:{
  story:[["The ask","Pitch NHIS on AI video and design: something that makes building integration feel like the reason a tower runs well."],
   ["The catch","The best work of a building system is the thing that never happens. There is nothing to film."],
   ["The idea","Give the building a voice. At 3 AM it quietly handles four small crises, and by morning nobody knows anything happened."],
   ["The result","A 45-second film plan with every asset and prompt, cutdowns for social, and a logo sting that tells the same story in six seconds."]],
  core:"The viewer should feel safe because someone, or something, is awake when they aren’t.",
  cliche:"Drone shots of a tower with a dashboard of glowing icons.",
  signature:"A two-note pulse each time the building acts, which becomes the brand’s sound.",
  beatsNote:"Film · 0:45",beats:[["03:00 AM","“Everyone’s asleep.”",5],["Floor seven","A forgotten light goes out.",5],["Parking","An unknown car, tracked.",5],["Server room","Running warm. Cooling it now.",5],["Floor twelve","Smoke, fans, zone sealed.",8],["The brain","Every system thinks together.",6],["Sunrise","Nobody will know.",6],["End card","Buildings that think.",5]],
  prompt:{t:"The night voice · full script",tags:["Voiceover","On-screen HUD","60 BPM score","Pulse sound","Claims check"],
   text:`It's three in the morning. Everyone's asleep.
Not me. Floor seven forgot a light. I didn't.
A car I don't recognise just came into parking.
I'm watching.
The server room is running warm. Cooling it now.
Floor twelve. A little smoke from the pantry.
Fans on. Zone sealed. Security's on the way.
I don't sleep. I don't forget.
Every system I have thinks together.
By morning, nobody will know what happened
last night. That's the point.
New Horizon Integration Systems.
Buildings that think.`}},
 dlh:{
  story:[["The ask","Dynamic Learning Hub runs live online classes for US families and wanted a YouTube channel that earns parents’ trust years before their child can enroll."],
   ["The catch","Two audiences and two styles: 3D cartoons for toddlers, a realistic classroom for Grade 3. Both need the same faces across dozens of clips, and a maths lesson can’t afford one wrong number."],
   ["The idea","Give the channel a sound and a palette it owns: an Afrobeat groove from the founder’s Ghanaian roots, and the school’s navy, lavender and lime on everything from the teacher’s blazer to the classroom wall."],
   ["The result","Video 1, a 3D counting rhyme, and Video 2, a fractions lesson, both ending on the school’s enrollment card."]],
  core:"Kids should feel invited to play; parents should feel the school is careful and real.",
  cliche:"Generic rhyme characters that look like every other kids’ channel.",
  signature:"A small lime pin on Ms. Ada’s lapel, the same lime as the school’s logo.",
  beatsNote:"Video 1 · planned 5-minute structure",beats:[["Logo","Sting with the school logo.",3],["Intro","Kofi, Leo and Amara say hello.",12],["Song round 1","Learn the rhyme, one number at a time.",60],["Dance-along","Full rhyme, lyrics on screen.",60],["Counting game","Balloons float in, count to ten.",60],["Song round 2","Slow, calm sing-along.",60],["Celebration","“We did it!” Confetti.",10],["End card","Website, phone, tagline.",35]],
  prompt:{t:"Video 1 · Shot 01, intro wave",tags:["Framing","Action","Light","Consistency","Audio"],
   text:`SHOT 01 — INTRO WAVE. 8 seconds, 16:9, 24fps.
FRAMING: wide full shot, all three children head to toe, camera at
child eye level about one metre high, 35mm, slow dolly-in.
ACTION: Kofi on the left, Leo in the centre and Amara on the right
stand on the round pastel mat, smiling and waving.
LIGHTING: soft morning daylight from the wide windows on the left,
soft shadows falling to the right, lighting stays constant.
CONSISTENCY: Kofi — curly brown hair, yellow overalls, red-and-white
striped tee. Leo — wavy blond hair, orange tee, navy shorts. Amara —
afro-puff buns with lime-green bobbles, purple dress.
AUDIO: Kofi: "Hello, friends! Let's count to ten!" Leo: "Yaaay!"`}},
 sans:{
  story:[["The ask","Sans sent a TikTok Shop ad that was already winning in another category and asked for the same format for its Air Purifier Mini."],
   ["The catch","UGC only works if it looks like a phone video from someone’s dining room. Five faces, a dirty filter and a product, all generated, and not one of them can look AI."],
   ["The idea","Make the proof disgusting. The used filter is the hero prop, the family’s faces are the review, and the very first frame is the dirt."],
   ["The result","A 44-second ad that opens on the dust, lands the family’s reaction, and closes on the product with the real review rating."]],
  core:"Disgust, then belief: the dirt is real and the family’s faces say it.",
  cliche:"A woman smiling next to a purifier in a white room.",
  signature:"A tissue dragged down the pleats leaves a clean white line that doesn’t come back.",
  beatsNote:"Final cut · 0:44",beats:[["0:00 Proof","Dusty filter before a word is said.",1],["0:01 Hook","“So Sans wasn’t lying…” Family recoils.",7],["0:08 Compare","New filter vs one month.",7],["0:15 Tissue","One stroke, one white line.",7],["0:22 Reaction","“Bro… that was in our air?!”",7],["0:29 Product","HEPA plus carbon, and it’s quiet.",7],["0:36 CTA","Family comes round. Rating and link.",8]],
  prompt:{t:"Clip 1 · the hook",tags:["Format","Lock to start frame","Timeline","Voice","Audio","Avoid list"],
   text:`Vertical 9:16 raw iPhone front-camera video, phone propped on the
dining table, slight natural handheld micro-shake. Keep every face,
outfit, the dusty filter and the lighting exactly as in the start
frame.
0–3s: MAYA lifts the dusty filter closer to the lens, half-laughing:
"So Sans wasn't lying about these…"
3–5s: The younger brother recoils, "ewww". Mom covers her mouth.
5–8s: Maya, laughing: "My family literally called me a liar."
Voice: 24-year-old American woman, friendly, slightly fast, natural
fillers, not a voiceover.
Audio: phone-mic sound, small dining-room reverb, no music.
Avoid: face changes, morphing hands, gimbal movement, subtitles.`}},
 bunn:{
  story:[["The ask","A coffee review site wanted the BUNN Speed Brew Elite shown in real use, based on its review and a sample video it sent."],
   ["The catch","This is a real product with a real logo. If the machine changes shape between shots, or shows a button it doesn’t have, viewers stop trusting the review."],
   ["The idea","Tell it as a morning: three people rushing, one person making coffee, and minutes later everyone sitting down for one calm sip."],
   ["The result","A nine-shot, 30-second film built from locked start frames: same machine, same three people, same morning sun in every shot."]],
  core:"Calm: a few minutes of coffee buys back the morning.",
  cliche:"A slow-motion pour against a black studio backdrop.",
  signature:"Ryan’s plate stays empty. He’s the one making coffee for everyone.",
  beatsNote:"Film blueprint · ~0:30",beats:[["0:00 Rush","Three people pull out chairs.",3.5],["0:03 David","Jam on toast, a glance at his watch.",2.5],["0:06 Sarah","Sandwich on the run.",2],["0:08 Ryan","Filter, grounds, funnel clicks in.",2.5],["0:10 Water","Poured into the top.",2.5],["0:13 Brew","Product proof: coffee flows.",3],["0:16 Mugs","Ryan pours for everyone.",3],["0:19 Sip","The morning slows down.",4.5],["0:23 Hero","The BUNN, label sharp, end card.",6]],
  prompt:{t:"Shot 4 · the funnel",tags:["Continuous shot","Action","Product lock","Sound"],
   text:`Single continuous shot, no cuts. Camera locked.
Ryan pours a scoop of ground coffee into the paper filter, then
slides the black funnel straight back into the BUNN until it clicks.
The coffee maker stays exactly as in the frame: same shape, same
logo, same chrome. Same person, same light.
Sound: coffee grounds pouring into paper, a plastic slide, a crisp
click, room tone. No music, no dialogue.`}}
};
const STEP_TOOLS={
 dlhabc:[["claude"],["nano"],["nano"],["suno"],["flow"],["flow","nano"],["code"]],
 cherat:[["claude"],["claude"],["code"],["code"],["claude"],["code"]],
 swapp:[["claude"],["claude"],["nano"],["flow"],["eleven"],[]],
 ehsaan:[["nano"],["nano"],["nano"],["flow"],["code"],["code"],["code"]],
 dental:[["claude"],["claude"],["claude"],["claude"],["nano"],["nano","flow"]],
 ultra:[["claude"],["nano"],["nano"],["nano"],["nano","claude"],["flow"],["capcut"]],
 ggpod:[["claude"],["nano"],["nano"],["nano"],["nano"],["flow"],["capcut","code"]],
 stately:[["claude"],[],["code"],["code"],["code"],["code"]],
 walkin:[["claude"],["claude"],["nano"],["nano"],["nano"],["flow"],["code"]],
 sansdirty:[["claude"],["code"],["code"],["code"],["code"],["code"]],
 erased:[["claude"],["claude"],["nano"],["nano"],["code"],["flow"],["code"]],
 orakser:[["claude"],["nano"],["nano"],["flow"],["flow"],["code"],["code"]],
 nhis:[["claude"],["claude"],["nano"],["nano","flow"],["suno","eleven"],["code"],["code"]],
 swifter:[["gpt"],["gpt"],["gpt"],["gpt"],["gpt"],["flow"]],
 dlh:[["claude"],["nano"],["nano"],["nano"],["flow"],["canva","capcut"],["eleven","suno"]],
 sans:[["claude"],["claude"],["nano"],["nano"],["nano"],["flow"],["capcut"]],
 bunn:[["claude"],["claude"],["nano"],["nano"],["nano"],["flow"],["capcut"]]};
CASES.forEach((c,i)=>{Object.assign(c,STORY[c.id]);c.stepTools=STEP_TOOLS[c.id]||[];c.num=String(i+1).padStart(2,"0")});

/* ================= HELPERS ================= */
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>{const d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML};
function crumbsHTML(items,cur){return '<nav class="crumbs" aria-label="Breadcrumb">'+items.map(([h,l])=>'<a href="'+h+'">'+esc(l)+'</a><span aria-hidden="true"> / </span>').join("")+'<span aria-current="page">'+esc(cur)+'</span></nav>'}
const faqA=a=>esc(a).replace(/&lt;a href=(?:"|&quot;)(#[a-z0-9-]+|\/(?:[a-z0-9-]+\/)+)(?:"|&quot;)&gt;(.*?)&lt;\/a&gt;/g,'<a href="$1">$2</a>');
const app=document.getElementById("app");
let io=null,wvPending=false;
function wireVideos(root){
  if(document.readyState!=="complete"){if(!wvPending){wvPending=true;addEventListener("load",()=>{wvPending=false;wireVideos(app)},{once:true})}return}
  const vs=root.querySelectorAll("video[data-auto]");
  if(reduce){vs.forEach(v=>v.controls=true);return}
  if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.preload="auto";v.play().catch(()=>{})}else v.pause()}),{rootMargin:"100px"});
  vs.forEach(v=>io.observe(v));
}
function wireLightbox(root){root.querySelectorAll("[data-full]").forEach(el=>{el.tabIndex=0;el.addEventListener("click",()=>openLb(el));el.addEventListener("keydown",e=>{if(e.key==="Enter")openLb(el)})})}
const lb=document.getElementById("lb"),lbImg=document.getElementById("lbImg"),lbCap=document.getElementById("lbCap");
function openLb(el){const im=el.querySelector("img");lbImg.src=el.dataset.full;lbImg.alt=im?im.alt:"";lbCap.textContent=el.dataset.cap||(im?im.alt:"");lb.showModal&&lb.showModal()}
document.getElementById("lbClose").addEventListener("click",()=>lb.close());
lb.addEventListener("click",e=>{if(e.target===lb)lb.close()});
const toolList=ids=>ids.map(t=>`<span class="chip">${TOOLS[t][2]?`<img src="${M("logo/"+TOOLS[t][2]+".png")}" alt="${esc(TOOLS[t][0])}" width="16" height="16">`:""}${esc(TOOLS[t][0])}</span>`).join("");

/* ================= HOME ================= */
function home(){
  const c=CASES;
  return `
<header class="hero" id="top"><div class="wrap hero-grid">
  <div>
    <div class="idc"><img src="${M("me.jpg")}" alt="Hafiz Afaq" width="80" height="80"><div><strong>Hafiz Afaq <em>(AI Guy)</em></strong><span class="slate">AI filmmaker &amp; creative director</span></div></div>
    <h\x31>AI video ads for brands, with <span class="hl">one character locked</span> in every shot.</h\x31>
    <p class="lede">I make AI video ads and UGC for brands in the US and UK. Every face is cast on a sheet first, so the same character stays identical from the first shot to the last. Watch ULTRA, a 3 minute film that proves it.</p>
    <div class="ctas"><a class="btn btn-red" href="/services/character-lock-kit/">Get the free Character Lock Kit <span aria-hidden="true">→</span></a><a class="btn btn-ghost" href="#contact">Book a 15 minute call</a></div>
  </div>
  <div class="reel" aria-label="Clips from recent work">
    <a class="phone p1" href="/work/sans/" data-play="sans-reaction.mp4" data-pp="sans-reaction-poster.jpg" data-t="Sans Air Purifier Mini · TikTok Shop UGC ad" data-go="#sans" data-gol="Open the case study"><video data-auto muted loop playsinline preload="none" poster="${M("sans-reaction-poster.jpg")}" src="${M("sans-reaction.mp4")}"></video><span class="cap">Sans · UGC ad</span></a>
    <a class="phone p2" href="#work" aria-label="Play the showreel" data-play="showreel.mp4" data-pp="showreel-poster.jpg" data-t="Showreel · 6 of 11 brands · 0:24 · silent cut" data-go="#work" data-gol="See all seventeen projects"><video data-auto muted loop playsinline preload="none" poster="${M("showreel-poster.jpg")}" src="${M("showreel.mp4")}"></video><span class="rec">REEL</span><span class="cap">Showreel · 6 of 11 brands · 0:24</span></a>
    <a class="phone p3" href="/work/ggpod/" data-play="f/ggpod.mp4" data-pp="gg-talk-poster.jpg" data-t="Glint & Gleam · GG Pod · founder interview, with sound" data-go="#ggpod" data-gol="Open the case study" data-sound><video data-auto muted loop playsinline preload="none" poster="${M("gg-talk-poster.jpg")}" src="${M("gg-talk.mp4")}"></video><span class="cap">GG Pod · founder ad</span></a>
  </div>
</div></header>
<section class="stats" aria-label="Proof in numbers"><div class="wrap">
  <div><b>11</b><span>client brands, one person from brief to final file</span></div>
  <div><b>18</b><span>start frames locked before a single ULTRA clip moved</span></div>
  <div><b>3:13</b><span>story film with the same faces from first shot to last</span></div>
  <div><b>189</b><span>page DRAP dossier. I know what a brand is allowed to claim</span></div>
</div></section>
<div class="wall" aria-label="Character and product sheets"><div class="wall-track">${[...WALL,...WALL].map(([f,cp],i)=>`<figure${i>=WALL.length?' aria-hidden="true"':""}><img src="${M(f+".webp")}" alt="${esc(cp)}" loading="lazy"${wh(f+".webp")}><figcaption>${esc(cp)}</figcaption></figure>`).join("")}</div></div>

<section class="sec" id="work"><div class="wrap">
  <div class="sec-head"><h2>Selected work</h2><p>Eleven client brands, a pitch, a spec ad and my own channel: seventeen projects. Open any project to watch the film and see exactly how it was built: the casting sheets, the empty sets, the keyframes and the edit. <a href="/work/">All work →</a></p></div>
  <div class="films">${c.map((k,i)=>`
    <a class="film${[0,3,4,10,11,14,15].includes(i)?" wide":""}" href="/${pathFor(k.id)}">
      <div class="media">${k.preview?`<video data-auto muted loop playsinline preload="none" poster="${M(k.previewPoster)}" src="${M(k.preview)}"></video>`:`<img src="${M(k.previewImg||k.poster)}" alt="${esc(k.client.split(" · ")[0]+": "+k.title)}" loading="lazy"${wh(k.previewImg||k.poster)}>`}</div>
      <span class="n">${k.num}</span>${k.final?'<span class="badge chip red">Full film</span>':k.badge?`<span class="badge chip">${esc(k.badge)}</span>`:k.preview?'<span class="badge chip">Board + clips</span>':'<span class="badge chip">Case study</span>'}
      <div class="shade"></div>
      <div class="info"><span class="slate"><b>${esc(k.client)}</b> · ${esc(k.kind)}</span><h3>${esc(k.title)}</h3><span class="go">View case study <i>→</i></span></div>
    </a>`).join("")}</div>
</div></section>

<section class="sec" id="services" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Services</h2><p>Eight ways brands work with me. Each page shows the deliverables, the process and the case studies behind it. <a href="/services/">All services →</a></p></div>
  <div class="svcs">${SERVICES.map(x=>`<a href="/${pathFor(x.id)}"><span class="slate">${esc(x.kicker.replace("Service · ",""))}</span><b>${esc(x.name)}</b><small>${esc(x.d)}</small><i aria-hidden="true">→</i></a>`).join("")}</div>
</div></section>

<section class="sec" id="pricing" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Pricing</h2><p>Three ways to work with me. Every ad is directed end to end, with the character locked before a frame moves. Prices in USD.</p></div>
  <div class="svcs">
    <div class="svc-for"><h3>Single AI video ad</h3><p><strong>$1,200</strong> for one ad</p><ul><li>One directed AI video ad up to 30 seconds</li><li>Character Lock sheet approved before production</li><li>9:16 master plus 4:5 and 1:1 cut-downs</li><li>Captions and sound, AI labelling where the platform requires it</li><li>2 revision rounds included</li><li>Paid-social usage for 12 months included</li></ul></div>
    <div class="svc-for"><h3>Three-ad testing pack</h3><p><strong>$2,950</strong> for three ads, about $983 per ad</p><ul><li>Three ads on one campaign idea, each with a different hook or angle</li><li>One Character Lock built once and reused across all three</li><li>9:16 masters plus 4:5 and 1:1 cut-downs per ad</li><li>Captions and sound, AI labelling where the platform requires it</li><li>2 revision rounds per ad</li><li>Paid-social usage for 12 months included</li></ul></div>
    <div class="svc-for"><h3>Monthly creative</h3><p><strong>$4,800</strong> a month for 8 ads, about $600 per ad</p><ul><li>8 ads a month, planned monthly</li><li>Shared character library that grows over time</li><li>9:16 masters plus 4:5 and 1:1 cut-downs per ad</li><li>Captions and sound, AI labelling where the platform requires it</li><li>2 revision rounds per ad</li><li>Paid-social usage for 12 months included</li><li>3-month minimum, then month to month</li><li>Limited to two clients at a time</li></ul></div>
  </div>
  <p class="gbody">Prices in USD. 50% deposit to start. Rush delivery is +25%, quoted first. Delivery is quoted with the brief. <a href="#contact">Book a 15 minute call to start</a>, or <a href="/tools/ai-video-ad-cost-calculator/">work out your cost with the calculator</a>.</p>
</div></section>

<section class="sec" id="guides" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Guides</h2><p>How to choose, and what it costs.</p></div>
  <div class="svcs">${GUIDES.map(g=>`<a href="/guides/${g.id}/"><span class="slate">Guide · AI video ads</span><b>${esc(g.name)}</b><small>${esc(g.d)}</small><i aria-hidden="true">→</i></a>`).join("")}</div>
  <p class="gbody" style="margin-top:14px"><a href="/guides/">Browse all guides →</a></p>
</div></section>

<section class="sec" id="problems" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>What brands tell me before we start</h2><p>Most clients have already tried AI video, or watched it fail. These are the four problems I hear most, and what I do about each one.</p></div>
  <div class="pains">
    <div class="pain"><span class="slate"><b>01</b> Consistency</span><q>Her face changes in every shot.</q><p><b>Fix:</b> every person is cast on a turnaround sheet first. Every clip starts from that sheet, never from scratch.</p></div>
    <div class="pain"><span class="slate"><b>02</b> Realism</span><q>It looks obviously AI.</q><p><b>Fix:</b> a real light source in every scene, phone or documentary framing, grain, room tone and natural pauses. The honest answer to the trust question is in <a href="/guides/do-ai-video-ads-hurt-your-brand/">the guide on AI ads and brand trust</a>.</p></div>
    <div class="pain"><span class="slate"><b>03</b> Product</span><q>The label comes out garbled.</q><p><b>Fix:</b> a product sheet from the real photos, and every label, price and number placed in the edit.</p></div>
    <div class="pain"><span class="slate"><b>04</b> Speed</span><q>We need it this week, without a crew.</q><p><b>Fix:</b> one person from brief to final file.</p></div>
  </div>
</div></section>

<section class="sec" id="toolkit" style="background:var(--stage-2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The <span class="hl" style="font-size:.88em">toolkit</span></h2><p>The tools change every month. The method doesn’t. This is what I use today, and what each one is for.</p></div>
  <div class="kit">${[["Stills & casting",["nano","mj","higgs"]],["Motion",["flow","kling","seed"]],["Avatars & voice",["heygen","eleven"]],["Music & edit",["suno","capcut","canva"]],["Direction & research",["claude","manus","genspark","code"]]].map(([h,ids])=>`<div><span class="slate"><b>${h}</b></span><div class="tools">${ids.map(t=>`<div class="tool">${TOOLS[t][2]?`<img src="${M("logo/"+TOOLS[t][2]+".png")}" alt="${esc(TOOLS[t][0])}" width="44" height="44" loading="lazy">`:`<i>${esc(TOOLS[t][0].slice(0,2).toUpperCase())}</i>`}<span>${esc(TOOLS[t][0])}<small>${esc(TOOLS[t][1])}</small></span></div>`).join("")}</div></div>`).join("")}</div>
</div></section>

<section class="sec" id="lab"><div class="wrap">
  <div class="sec-head"><h2>Character lab</h2><p>Real casting sheets from client work, locked by Character Lock. Consistency is decided here, before the first clip. Tap a card to see what is locked. <a href="/services/character-lock-kit/">Download the free Character Lock Kit <span aria-hidden="true">→</span></a> The full how-to is in the guide: <a href="/guides/keep-same-character-identical-ai-video/">How to keep the same character identical in every shot</a>.</p></div>
  <div class="lab">${LAB.map(([w,f,n,s,l])=>`<figure class="${w}" data-full="${M(f+".webp")}" data-cap="${esc(n+" · "+s)}"><img src="${M(f+".webp")}" alt="${esc(n)} sheet" loading="lazy"${wh(f+".webp")}><figcaption><strong>${esc(n)}</strong><span class="slate">${esc(s)}</span><span class="locks">${esc(l)}</span></figcaption></figure>`).join("")}</div>
</div></section>

<section class="sec" id="builds" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Beyond <span class="hl" style="font-size:.88em">video</span></h2><p>Tools and systems I built along the way, mostly by talking to Claude. Each one solved a real problem on a real job.</p></div>
  <div class="builds">
    <article class="build"><div class="bvis"><div class="bv-up"><div>1080p</div><div>4K</div></div></div>
      <span class="slate"><b>SJG Group</b> · Website hero</span><h3>A homepage video, rebuilt in 4K.</h3>
      <p>The source was 1080p, labelled 60fps but only 283 unique frames, so it juddered. I removed the duplicate frames, upscaled every frame with Real-ESRGAN on CPU, blended back a little of the original texture so it didn’t look synthetic, and checked that no text warped.</p>
      <div class="bstats"><span><b>3840×2160</b>master</span><span><b>5</b>web versions</span><span><b>1</b>HTML embed snippet</span></div></article>
    <article class="build"><div class="bvis"><div class="bv-code"><b>server</b>.tool("muse_chat")
<b>server</b>.tool("muse_generate_image")
<b>server</b>.tool("muse_list_models")
auth: Gateway Key · cron: daily health
deploy: vercel · tests: 10 passing</div></div>
      <span class="slate"><b>My own connector</b> · MCP</span><h3>A Claude connector for Meta’s Muse models.</h3>
      <p>A TypeScript MCP server with three tools, key-based access and a daily health check, pushed to a private GitHub repo and deployed on Vercel. It’s connected in Claude and waiting on Meta API access to go live.</p>
      <div class="bstats"><span><b>3</b>tools</span><span><b>10</b>tests</span><span><b>Vercel</b>deploy</span></div></article>
    <article class="build"><div class="bvis"><div class="bv-pan"><i></i><div><span>PANICORE</span><small>Friends. Monsters. Bad decisions.</small></div></div></div>
      <span class="slate"><b>Panicore</b> · YouTube brand</span><h3>A gaming clip channel, branded from zero.</h3>
      <p>Name, a mascot called Corey (a glowing toxic-green core, designed so it resembles no game character), colours, logo, banner and watermark, plus a permission-first clipping workflow so the channel can actually be monetised.</p>
      <div class="bstats"><span><b>#39FF14</b>signal green</span><span><b>4</b>content series</span><span><b>1</b>rights log</span></div></article>
    <article class="build"><div class="bvis"><div class="bv-sw"><i style="background:#0A0A0A"></i><i style="background:#E3140C"></i><i style="background:#F7F5F2"></i><i style="background:#1d1c1b"></i></div></div>
      <span class="slate"><b>This site</b> · Vibe coded</span><h3>The portfolio you’re on.</h3>
      <p>Designed and built in conversation with Claude: seventeen case pages, a showreel that opens big, a brief builder, a mobile menu and an owner-only studio, deployed from GitHub to Vercel.</p>
      <div class="bstats"><span><b>17</b>case pages</span><span><b>1</b>HTML file</span><span><b>GitHub</b>→ Vercel</span></div></article>
  </div>
</div></section>

<section class="sec" id="workflow" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The workflow behind every film</h2><p>Five stages, always in this order, so you know what you are approving and when. Each picture comes from a real project.</p></div>
  <ol class="flow">
    <li><div class="thumb"><img src="${M("sans-kf-cta.webp")}" alt="CTA keyframe" loading="lazy" width="760" height="1350"><span>01</span></div><h3>Decode the brief</h3><p>Reference video, script, the brand’s site and socials, and what the product really does.</p></li>
    <li><div class="thumb"><img src="${M("gg-ryan-sheet.webp")}" alt="Ryan · GG Pod" loading="lazy" style="object-position:30% 10%" width="1312" height="1199"><span>02</span></div><h3>Cast &amp; lock</h3><p>Character and product sheets, approved before any motion.</p></li>
    <li><div class="thumb"><img src="${M("bunn-kitchen.webp")}" alt="Kitchen plate" loading="lazy" style="object-position:30% 50%" width="1500" height="1000"><span>03</span></div><h3>Build the set</h3><p>Empty location plates with one clear light source.</p></li>
    <li><div class="thumb"><img src="${M("ultra-s2.webp")}" alt="Friend · ULTRA" loading="lazy" width="720" height="1280"><span>04</span></div><h3>Frames &amp; motion</h3><p>Start frames from the locks, cheap drafts first, finals only for takes that pass.</p></li>
    <li><div class="thumb"><video data-auto muted loop playsinline preload="none" poster="${M("gg-talk-poster.jpg")}" src="${M("gg-talk.mp4")}"></video><span>05</span></div><h3>Finish</h3><p>Edit on the breath, colour match, grain, captions, sound design, −14 LUFS.</p></li>
  </ol>
  <div class="rules">
    <div class="rule"><span class="k">Identity</span><h3>Lock it once</h3><p>A face is designed on a sheet, then referenced. Never reinvented shot by shot.</p></div>
    <div class="rule"><span class="k">Light</span><h3>Every light has a source</h3><p>A window, a lamp, the sun. The shadow side proves it.</p></div>
    <div class="rule"><span class="k">Text</span><h3>AI never writes the numbers</h3><p>Labels, prices and maths are designed in the edit.</p></div>
    <div class="rule"><span class="k">Sound</span><h3>Sound sells reality</h3><p>Room tone under every cut, and a master platforms won’t squash.</p></div>
    <div class="rule"><span class="k">Edit</span><h3>Imperfect on purpose</h3><p>Grain, handheld drift, natural pauses. Too clean gives AI away.</p></div>
  </div>
</div></section>

<section class="sec" id="about" style="border-top:1px solid var(--line)"><div class="wrap about">
  <div class="portrait"><img src="${M("me.jpg")}" alt="Hafiz Afaq" loading="lazy" width="720" height="720"><span class="hl">AI GUY</span></div>
  <div>
    <p class="slate" style="margin-bottom:14px"><b>About</b></p>
    <h2>I understand the business behind the brand.</h2>
    <div class="copy">
      <p>I’m Hafiz Afaq, the AI Guy. I’m an AI filmmaker and creative director in Karachi, making AI video ads, static creatives and social content for international D2C brands.</p>
      <p>I didn’t start in marketing. I started on <a href="/ip-trademark-regulatory/">the legal and regulatory side of business</a>: intellectual property research, import and export documentation, and compliance work. So I read a brief the way an owner does. Before I plan a single shot, I ask what the product has to prove, and what it is allowed to claim.</p>
      <p>Clients send me a reference and a script. I send back a finished, platform-ready file: casting, sets, prompts, edit, captions and sound, handled by one person who answers for the result.</p>
      <p>Every project runs through a direction system I built from more than forty books on film, lighting, sound, design and branding.</p>
      <p>For press features, interviews and my headshot, see the <a href="/press/">Press &amp; media kit</a>.</p>
      <p>All my profiles, on one page: <a href="/links/">Find me everywhere</a>.</p>
    </div>
    <div class="chips" style="margin-top:22px"><span class="chip">Karachi, Pakistan</span><span class="chip">TBH Media Studio</span><span class="chip">IBA · Digital Marketing</span><span class="chip">Hafiz-e-Quran</span></div>
  </div>
</div></section>

<section class="sec" id="more" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>More than <span class="hl" style="font-size:.88em">video</span></h2><p>Most marketers know tools. I bring the business side too, so the creative is built to sell, to be tested, and to stay on the right side of what a brand can say.</p></div>
  <div class="more">
    <div><span class="slate"><b>01</b></span><h3>AI video ads</h3><p>Story ads, UGC and TikTok Shop ads, founder interviews, product films and full lesson series.</p></div>
    <div><span class="slate"><b>02</b></span><h3>Static creatives &amp; social</h3><p>Ad creatives, key visuals and social posts for D2C brands, in the same look as the video.</p></div>
    <div><span class="slate"><b>03</b></span><h3>Performance marketing</h3><p>Meta Ads, Google Ads and SEO. Creative made to be tested and scaled, not just admired.</p></div>
    <a class="dark" href="/ip-trademark-regulatory/"><span class="slate"><b>04</b></span><h3>Business &amp; legal intelligence</h3><p>IP research, regulatory compliance and trade documentation. I know the claims a brand can make before the script is written.</p><span class="go-ip">See the IP &amp; regulatory work →</span></a>
  </div>
</div></section>

<section class="sec" id="journey" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Experience &amp; education</h2><p>From the regulatory side of business to AI filmmaking.</p></div>
  <ol class="tl">
    <li class="now"><span class="slate"><b>Aug 2026 – now</b></span><img class="org" src="${M("org/tbh.webp")}" alt="TBH Media Studios" loading="lazy" width="160" height="160"><div><h3>AI Content Creator</h3><p>TBH Media Studio, Karachi. Tailored AI video ads, static creatives and social content for international D2C brands.</p></div></li>
    <li><span class="slate"><b>Before marketing</b></span><img class="org" src="${M("org/orakser.webp")}" alt="ORAKSER" loading="lazy" width="160" height="160"><div><h3>Business &amp; regulatory work</h3><p>ORAKSER (Orakzai Services), Karachi. Intellectual property research, import and export documentation, regulatory compliance.</p></div></li>
    <li><span class="slate"><b>Jan – May 2026</b></span><img class="org" src="${M("org/iba.webp")}" alt="IBA" loading="lazy" width="160" height="160"><div><h3>Certificate, Digital Marketing</h3><p>Institute of Business Administration (IBA), with hands-on work at IBA CICT.</p></div></li>
    <li><span class="slate"><b>Oct 2023 – Present</b></span><img class="org" src="${M("org/vu.webp")}" alt="Virtual University of Pakistan" loading="lazy" width="160" height="160"><div><h3>BBA, Accounting &amp; Business Management (in progress)</h3><p>Virtual University of Pakistan.</p></div></li>
    <li><span class="slate"><b>Jul 2024 – Jul 2025</b></span><img class="org" src="${M("org/giaic.webp")}" alt="GIAIC" loading="lazy" width="160" height="160"><div><h3>Artificial Intelligence</h3><p>GIAIC.</p></div></li>
    <li><span class="slate"><b>Oct 2023 – Oct 2024</b></span><img class="org" src="${M("org/idm.webp")}" alt="IDM Pakistan" loading="lazy" width="160" height="160"><div><h3>Digital Marketing, E-commerce, SMM &amp; SEO</h3><p>IDM Pakistan.</p></div></li>
    <li><span class="slate"><b>2016 – 2023</b></span><img class="org" src="${M("org/wifaq.webp")}" alt="Wifaq ul Madaris al-Arabia Pakistan" loading="lazy" width="160" height="160"><div><h3>Hafiz-e-Quran, Islamic Studies</h3><p>Wifaq ul Madaris al-Arabia Pakistan.</p></div></li>
  </ol>
</div></section>

<section class="sec" id="faq" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Questions brands ask</h2><p>Straight answers about working with an AI filmmaker, wherever you are.</p></div>
  <div class="faq">${FAQ.map(([q,a])=>`<details><summary><h3>${esc(q)}</h3><span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join("")}</div>
</div></section>`;
}
const FAQ=[
 ["What kind of AI videos do you make?","Story-led video ads, UGC-style testimonial ads, founder and podcast-style interviews, product films, brand films and educational lesson series. Every project is cast, lit, edited and sound-designed like a real shoot."],
 ["Do you work with brands in the US, the UK and abroad?","Yes. I work remotely with brands outside Pakistan, including a US-based education company and international D2C brands. Briefs, reviews and delivery all happen online."],
 ["How do you keep the same character in every shot?","I build a character sheet first — Character Lock: a locked face, outfit and turnaround, plus locked locations and light. Every shot prompt repeats those locks word for word, so the person, product and room don’t drift. The full how-to is in the guide: <a href=\\\"/guides/keep-same-character-identical-ai-video/\\\">How to keep the same character identical in every shot</a>"],
 ["Which AI tools do you use?","Google Flow and Veo, Kling, Seedance, Nano Banana Pro, Midjourney, HeyGen, ElevenLabs and Suno for generation, with Claude for direction and code, and CapCut or my own scripts for the edit, captions and sound mix. I pick the tool per shot, not per habit."],
 ["Are the videos labelled as AI?","Yes. Client films are AI-generated and disclosed. I don’t present AI actors as real customers in a way that would mislead viewers or break platform rules."],
 ["What do you need from me to start?","A reference video you like, the one message the video must land, your brand assets (logo, colours, product photos, website), and the format, length and deadline. The brief builder below turns that into an email in thirty seconds."]];

/* ================= CASE PAGE ================= */
function figure(item){
  const [src,t,d,tag]=item;
  if(src.startsWith("v:")){const f=src.slice(2);return `<figure class="frame"><div class="pic"><video data-auto muted loop playsinline preload="none" poster="${M(f.replace(".mp4","-poster.jpg"))}" src="${M(f)}"></video><span class="badge">Motion</span></div><figcaption><span class="slate"><b>${esc(t)}</b></span><span>${esc(d)}</span></figcaption></figure>`}
  return `<figure class="frame"><div class="pic" data-full="${M(src)}" data-cap="${esc(t)}"><img src="${M(src)}" alt="${esc(t)}" loading="lazy"${wh(src)}>${tag?`<span class="badge lock">${tag==="lock"?"Locked":esc(tag)}</span>`:""}</div><figcaption><span class="slate"><b>${esc(t)}</b></span><span>${esc(d)}</span></figcaption></figure>`;
}
function player(src,poster,orient,label){
  return `<div class="player ${orient}"><video controls playsinline preload="none" poster="${M(poster)}" src="${M(src)}"></video>${label?`<span class="lbl chip red">${esc(label)}</span>`:""}</div>`;
}
function casePage(k){
  const i=CASES.indexOf(k),nx=CASES[(i+1)%CASES.length];
  const hero=k.final?player(k.final,k.poster,k.orient,k.label1||"Final film"):
    (k.preview?`<div class="player v"><video data-auto muted loop playsinline preload="none" poster="${M(k.previewPoster)}" src="${M(k.preview)}"></video><span class="lbl chip red">Clip from the ad</span></div><p class="slate" style="margin-top:10px">The full ad is with the client. Board, sheets and clips below.</p>`:`<div class="player v cover"><img src="${M(k.poster)}" alt="${esc(k.title)}" fetchpriority="high"${wh(k.poster)}></div>${k.emptyNote?`<p class="slate" style="margin-top:10px">${esc(k.emptyNote)}</p>`:""}`);
  return `
<div class="wrap cp-top">${crumbsHTML([["/","Home"],["/work/","Work"]],k.client.split(" · ")[0])}<a class="back" href="/work/">← All work</a><nav class="tabs" aria-label="Projects">${CASES.map(c=>`<a href="/${pathFor(c.id)}"${c.id===k.id?' aria-current="page"':""}>${c.num} · ${esc(c.client.split(" · ")[0])}</a>`).join("")}</nav></div>
<header class="wrap cp-hero${k.orient==="h"?" land":""}">
  <div class="reveal">${k.orient==="h"?hero:`<div>${hero}</div>`}${k.final2?`<div style="margin-top:14px">${player(k.final2,k.poster2,k.orient2||"h",k.label2||"Video 2")}</div>`:""}</div>
  <div class="reveal" style="animation-delay:.12s">
    <span class="cp-num">Case ${k.num}</span>
    <div class="chips"><span class="chip red">${esc(k.kind)}</span><span class="chip">${esc(k.client)}</span></div>
    <h\x31>${esc(k.title)}</h\x31>
    <p class="logline">${esc(k.logline)}</p>
    ${svcFor(k.id)?`<p class="svc-rel"><span class="slate">Service</span> <a href="/${pathFor(svcFor(k.id).id)}">${esc(svcFor(k.id).name)} <span aria-hidden="true">→</span></a></p>`:""}
    <dl class="facts">
      <div><dt class="slate">Client pain</dt><dd style="color:var(--paper);font-weight:500">${esc(k.pain)}</dd></div>
      <div><dt class="slate">Delivered</dt><dd><div class="chips">${k.specs.map(s=>`<span class="chip">${esc(s)}</span>`).join("")}</div></dd></div>
      <div><dt class="slate">Tools</dt><dd><div class="chips">${toolList(k.tools)}</div></dd></div>
      <div><dt class="slate">My role</dt><dd>Creative direction, casting, sets, prompts, generation, edit, captions, sound and delivery.</dd></div>
    </dl>
  </div>
</header>

<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The story</h2><p>What the client needed, what made it hard, the idea that solved it, and what came out.</p></div>
  <ol class="acts">${k.story.map(([h,p],i)=>`<li><span class="slate"><b>0${i+1}</b> ${esc(h)}</span><p>${esc(p)}</p></li>`).join("")}</ol>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="call">
    <div class="call-core"><span class="slate"><b>The creative call</b></span><p>${esc(k.core)}</p></div>
    <div class="call-x"><span class="slate">The cliché I said no to</span><p><s>${esc(k.cliche)}</s></p></div>
    <div class="call-sig"><span class="slate">The detail that makes it real</span><p>${esc(k.signature)}</p></div>
  </div>
</div></section>

${k.beats?`<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Beat by beat</h2><p>${esc(k.beatsNote)}. Each block is sized by how long it runs, so you can see where the attention is spent.</p></div>
  <div class="beatbar" aria-hidden="true">${k.beats.map(([l,,w],i)=>`<span style="flex:${w}" class="${i===0?"first":""}"></span>`).join("")}</div>
  <ol class="beats">${k.beats.map(([l,d])=>`<li><b>${esc(l)}</b><span>${esc(d)}</span></li>`).join("")}</ol>
</div></section>`:""}

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>How it was built</h2><p>The real sequence on this project, step by step.</p></div>
  <ol class="steps">${k.steps.map(([h,p],i)=>`<li><div><h3>${esc(h)}</h3>${(k.stepTools[i]||[]).length?`<div class="chips st-tools">${toolList(k.stepTools[i])}</div>`:""}</div><p>${esc(p)}</p></li>`).join("")}</ol>
</div></section>

${k.ledger?`<section class="sec" style="background:var(--stage-2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The asset ledger</h2><p>Everything that was built and locked before a single clip was generated.</p></div>
  <ol class="ledger">${k.ledger.map(([a,b],i)=>`<li><span class="slate"><b>${String(i+1).padStart(2,"0")}</b></span><h3>${esc(a)}</h3><p>${esc(b)}</p><span class="tick" aria-label="done">✓</span></li>`).join("")}</ol>
</div></section>`:""}
${k.board&&k.board.length?`<section class="sec" style="background:var(--stage-2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The production board</h2><p>The actual assets from this job. Tap a still to see it full size.</p></div>
  ${k.board.map(([h,items])=>`<div class="board-group"><div class="bg-head"><h3>${esc(h)}</h3>${items.length>2?'<div class="ctl"><button type="button" data-s="-1" aria-label="Previous">←</button><button type="button" data-s="1" aria-label="Next">→</button></div>':""}</div><div class="strip">${items.map(figure).join("")}</div></div>`).join("")}
</div></section>`:""}

<section class="sec"><div class="wrap two">
  <div><span class="slate"><b>Behind the shot</b></span><h2 style="font-size:clamp(1.8rem,4vw,3rem);font-weight:600;letter-spacing:-.025em;margin:12px 0 16px">${esc(k.prompt.t)}</h2>
    <p style="color:var(--soft);max-width:46ch">I don’t describe a shot to the AI. I direct it: references, lens, camera height, where the light comes from, what is said, and what must never change.</p>
    <div class="chips" style="margin-top:20px">${k.prompt.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div><p class="slate" style="margin-top:22px"><b>Made with</b></p><div class="chips" style="margin-top:8px">${toolList(k.tools)}</div></div>
  <div class="slatebox"><div class="slatebar"><span></span><span></span><span></span><b>${esc(k.client.split(" · ")[0].toUpperCase())} · DIRECTION</b></div><pre>${esc(k.prompt.text)}</pre></div>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>The finish</h2><p>What happened in the edit and the mix.</p></div>
  <div class="finish">${k.finish.map(([b,p])=>`<div><b>${esc(b)}</b><p>${esc(p)}</p></div>`).join("")}</div>
  <div class="finals" data-project="${k.id}"></div>
  ${svcFor(k.id)?`<p class="svc-rel"><span class="slate">Service</span> <a href="/${pathFor(svcFor(k.id).id)}">${esc(svcFor(k.id).name)} <span aria-hidden="true">→</span></a></p>`:""}
  ${k.id==="orakser"?`<p class="svc-rel"><a href="/ip-trademark-regulatory/">IP &amp; Regulatory — trademark registration <span aria-hidden="true">→</span></a></p>`:""}${k.id==="ultra"?`<p class="svc-rel"><a href="/services/character-lock-kit/">Get the free Character Lock Kit <span aria-hidden="true">→</span></a></p>`:""}${k.id==="ultra"?`<p class="svc-rel"><span class="slate">Guide</span> <a href="/guides/ai-video-ad-vs-ai-ugc/">AI video ad vs AI UGC: which one should you buy? <span aria-hidden="true">→</span></a></p>`:""}
  ${(g=>g?`<p class="svc-rel"><span class="slate">Guide</span> <a href="/guides/${g.id}/">${esc(g.h1)} <span aria-hidden="true">→</span></a></p>`:"")(GUIDES.find(x=>x.id===CASE_GUIDE[k.id]))}
</div></section>

<div class="wrap"><a class="next" href="/${pathFor(nx.id)}"><div><span class="slate">Next case · ${esc(nx.client)}</span><h2>${esc(nx.title)}</h2></div><span class="arrow" aria-hidden="true">→</span></a></div>`;
}



/* ================= SERVICES (SEO landing pages) ================= */
const SERVICES=[
 {id:"ai-ugc-ads",name:"AI UGC ads",kicker:"Service · AI UGC video ads",
  h1:'AI UGC ads that look <span class="hl">filmed</span> on a real phone.',
  t:"AI UGC Ads Agency for Brands | Hafiz Afaq",
  d:"AI UGC ads for TikTok, Reels and Meta: selfie testimonials, founder interviews and family-reaction ads, one consistent face, your real product. No shipping.",
  intro:"UGC-style ads work because they look like a real customer holding a phone. I make that format with AI: an original creator who stays the same person in every clip, your real product in their hands, natural selfie camera work and a hook in the first second.",
  forWho:["D2C and TikTok Shop brands that need more creatives than shoots allow","Brands testing new hooks and angles every week","Founders who want an interview-style ad without sitting on camera"],
  get:[["Creator casting","An original AI creator with an ID card: face, wardrobe, marks and voice, locked across every clip."],["Product lock","Your product built from real packshots, so the label, shape and colour stay right."],["Script and hooks","Hook, story, proof and CTA written for the platform, with alternate hooks to test."],["Edit and sound","Word-by-word captions, cuts on breaths, room tone and a loudness-normalised mix."],["Formats","9:16 first, with 4:5 and 1:1 cut-downs when needed."]],
  cases:["sans","orakser","ggpod","sansdirty"],
  faq:[["Do AI UGC ads look fake?","They can, which is why the work is in the details: one locked face, hands that behave, a real product label, selfie-style camera movement and sound that matches the room. Each case study shows how."],["Can you use my real product?","Yes. I build the product from your own photos and packshots, and composite the label from your real artwork when the AI can’t render it exactly."],["Are the creators real people?","No. They are original AI characters, not lookalikes of real people, and I recommend labelling the ad as AI-generated wherever the platform asks for it."],["Can you fix UGC footage you already have?","Yes. The Sans filter revision is a VFX fix on real 4K creator footage."],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."],["What do you need from me to start?","I need the brief: the product, the audience, the platform, and the feeling you want. Then your product photos and the product page. You do not need to ship the product. Briefs, reviews and delivery all happen online."],["What formats and lengths do I get?","9:16 first at 1080 by 1920, with 4:5 and 1:1 cut-downs for feeds and 16:9 at 1920 by 1080 for landscape placements. Each cut is made to the length its platform needs. Longer form is proven by ULTRA, the 3-minute film on this site."],["Can the video be in my language, or with a different voice?","Yes to both. The video can be made in your language, and the voice can change with it. A different voice means a different voiceover. It does not mean a clone of a real person: a real person's voice is used only with written consent, and voice cloning is not promised. For a real person on camera, see \"Can you use my voice, or put a real person (e.g. our founder) in the video?\" in the FAQ below."],["Can AI do dialogue and lip-sync well?","Yes, for short, front-facing shots with clear audio. It depends on the method: audio-driven mouth replacement on real footage is more reliable than generating a character from a photo. Lip-sync is checked frame by frame here, because a 0.2-second delay cut click-through by 68 percent in one published test. It is not perfect in every shot, and a shot that fails the check is redone, not delivered."],["How many ad variants should I test?","Start with 3 to 5 variants per ad set. Perplexity, Gemini and ChatGPT all gave the same answer when asked. Each variant needs enough spend behind it to judge, so test more of what wins rather than more of everything. Brands testing seriously run 8 to 12 creatives a month. AI UGC is the cheap way to make those variants."],["Can you use my voice, or put a real person (e.g. our founder) in the video?","A real person can appear in the video, with their written consent, and the result is labelled as AI-generated. A real person's face or voice is never faked, and I do not clone a real person's voice. The voice for each ad is designed for the brief."],["Do I have to label the ad as AI, and can it be rejected?","Realistic AI content must be disclosed, and the label depends on the platform: Meta applies its AI info label, TikTok's AI-generated content label is switched on before the ad runs, and YouTube's disclosure is set in YouTube Studio. An unlabelled ad can be rejected or restricted, so disclosure is part of the delivery, not an extra. ULTRA's case page names every AI tool used on the job: Nano Banana Pro, Google Flow with Veo 3.1, CapCut and Claude."],["Are AI UGC ads allowed on Meta (Facebook and Instagram)?","Yes. Meta does not ban AI-generated creative. An AI-made ad is reviewed against the same Advertising Standards as a human-shot ad, and it runs if it complies. Meta may attach an 'AI info' label to it, and that label is a transparency notice, not a penalty."],["Are AI UGC ads allowed on TikTok?","Yes, with a label. TikTok requires creators and advertisers to label AI-generated or significantly edited content that shows realistic-looking people or scenes. For paid ads, the label is switched on in TikTok Ads Manager ('This ad contains AI-generated content'); a clear disclaimer, caption, watermark or sticker of your own also counts. An ad that skips the label can be rejected or restricted."],["What is the difference between AI UGC and real UGC: and why does it matter to a buyer?","Real UGC is filmed by a real customer or creator. AI UGC is generated: the person on screen is synthetic, built to look and sound like a real presenter. The difference that matters is the claim. An AI presenter must never be presented as a real customer giving a real testimonial. In the US that is a misleading endorsement under the FTC's Endorsement Guides, and in the UK the same idea sits in the CAP Code. A fictional presenter selling a product, clearly labelled as AI, is a different thing from a fake review."],["What does the EU AI Act say about labelling AI ads?","Article 50 of the EU AI Act (Regulation (EU) 2024/1689) has applied since 2 August 2026, and it follows the content, not the company. It covers ads shown to people in the EU even if the maker is outside the EU. Article 50(4) says anyone using AI professionally to make a deepfake, an image, audio or video that resembles a real person, place or event and would falsely appear authentic, must disclose that it was artificially generated or manipulated, clearly, at first exposure. The machine-readable marking duty in Article 50(2) sits with the providers of the AI systems, not with the advertiser. Breaches of Article 50 can draw fines of up to 15 million euros or 3 percent of worldwide turnover."],["What does YouTube require for AI video ads?","YouTube requires creators to disclose when a video contains realistic content, something a viewer could easily mistake for a real person, place or event, that was meaningfully altered or generated with AI. The creator sets this with the 'AI use' question in YouTube Studio, and viewers see a 'Made with AI' disclosure in the video's 'How this content was made' section, or on the player for photorealistic content and sensitive topics. YouTube says the label does not limit a video's audience or its eligibility to earn money, and it may apply a label itself if the creator does not. Clearly unrealistic content, such as animation, and minor edits such as colour correction or captions do not need a disclosure."]],
  extraBeforeFaq:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Formats, variants and language</h2><p>What you get in every UGC ad.</p></div>
  <div class="finish"><div><b>Formats</b><p>Every UGC ad is cut 9:16 first, at 1080 by 1920, for TikTok, Reels and Shorts. The same ad comes as 4:5 and 1:1 cut-downs for feeds, and 16:9 at 1920 by 1080 for landscape placements.</p></div><div><b>Lengths</b><p>Each cut is made to the length its platform needs. Short social ads are the core format; longer form is proven on this site by ULTRA, the 3-minute film.</p></div><div><b>Variants</b><p>Start with 3 to 5 variants per ad set. All three AI assistants asked this question gave the same answer, and it matches how testing works: each variant needs enough data to judge, so fewer variants with real spend behind them beat many variants with none. Test more of what wins. Brands testing seriously run 8 to 12 creatives a month. AI UGC is the cheap way to make those variants; a real creator shoot is the expensive way. <a href=\"/guides/what-an-ai-video-ad-costs/\">What a finished AI video ad really costs</a> is explained in the cost guide.</p></div><div><b>Language and voice</b><p>The video can be made in your language, and the voice changes with it. A different voice means a different voiceover, not a clone of a real person. A real person's voice is used only with written consent. Voice cloning is not promised.</p></div><div><b>Dialogue and lip-sync</b><p>AI handles dialogue and lip-sync well for short, front-facing shots with clear audio. Quality depends on the method: audio-driven mouth replacement on real footage is more reliable than full character generation from a photo. It is treated here as a QC item, not a detail, because it moves results: one test found a 0.2-second lip-sync delay cut click-through by 68 percent. Every dialogue shot is checked frame by frame before delivery.</p></div></div>
  <p class="svc-rel"><span class="slate">Guide</span> <a href="/guides/ai-video-ad-vs-ai-ugc/">AI video ad vs AI UGC, explained <span aria-hidden="true">→</span></a></p>
</div></section>`},
 {id:"ai-video-ads",name:"AI video ads & brand films",kicker:"Service · AI video ad production",
  h1:'AI video ad production, <span class="hl">directed</span> like a shoot.',
  t:"AI Video Ad Production for Brands | Hafiz Afaq",
  d:"AI video ad production for brands in the US, UK and worldwide: character story ads, product films and B2B brand films. Single ads from $1,200.",
  intro:"A good ad is a story with one idea in it. I write that idea, cast the characters, build the sets and direct every shot with lens, light and movement written like a shot list. Then I finish it with a real edit, sound design and a platform-ready mix.",
  forWho:["Brands that need a story ad without a production budget","B2B companies whose product is hard to film","Agencies that want a director on their AI production"],
  get:[["Concept and script","One idea, a hook, and a shot list with beat timings."],["Cast and sets","Turnaround sheets for every character, and empty set plates with motivated light."],["Directed shots","Start frames and motion prompts for every shot, with continuity rules."],["Edit and sound","Pacing, captions, sound design, music and a −14 LUFS master."],["Cut-downs","Social and platform versions from the same assets."]],
  cases:["ultra","erased","bunn","walkin","swifter","nhis","swapp","cherat"],
  faq:[["How long is a typical AI video ad?","Anything from a 6-second logo sting to a three-minute story ad. The case studies here run from 0:10 to 3:13."],["Which AI tools do you use?","Google Flow and Veo, Nano Banana, Kling, ElevenLabs, Suno, CapCut and custom Python finishing. The tool is chosen shot by shot."],["Can characters stay the same across a whole film?","Yes. With the <a href=\"/services/character-lock/\">Character Lock method</a>, every character gets a turnaround sheet and identity marks that are attached to every shot, then checked frame by frame in QC."],["Do you work with clients outside Pakistan?","Yes. Clients include brands in the US and the UAE, and everything runs remotely."],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."],["Do AI ads actually convert, or do they lose to real creators?","An AI ad does not convert because it is AI. It converts when the idea, the product shot and the hook are right, like any ad. AI wins on testing volume: many variants made fast, so the best one is found sooner. Where trust closes the sale, a real creator is still the right call, and I will say so."],["Will an AI ad hurt my brand, and will viewers trust us less?","Yes, it can hurt, if viewers feel fooled. The fix is honesty: AI presenters are fictional characters, never presented as real customers, and the product shots stay real. ULTRA proves the point: fictional animals, a real product, and the label composited from the real packshot. The same check applies to legal claims: my ads never promise what a brand can't legally say. The regulatory side of the work is on the <a href=\"/ip-trademark-regulatory/\">IP & Regulatory page</a>. The full answer is in the guide: <a href=\"/guides/do-ai-video-ads-hurt-your-brand/\">Do AI video ads hurt your brand?</a>."],["How long does it take, step by step?","The work runs in four stages: Brief, Cast and lock, Direct, and Edit and QC. You approve the work at each stage before it moves on. The timeline is quoted per brief. <a href=\"/guides/what-an-ai-video-ad-costs/\">What a finished AI video ad really costs</a> is explained in the cost guide."],["Do I have to label the ad as AI, and can it be rejected?","Realistic AI content must be disclosed, and the label depends on the platform: Meta applies its AI info label, TikTok's AI-generated content label is switched on before the ad runs, and YouTube's disclosure is set in YouTube Studio. An unlabelled ad can be rejected or restricted, so disclosure is part of the delivery, not an extra. ULTRA's case page names every AI tool used on the job: Nano Banana Pro, Google Flow with Veo 3.1, CapCut and Claude."],["Are AI UGC ads allowed on Meta (Facebook and Instagram)?","Yes. Meta does not ban AI-generated creative. An AI-made ad is reviewed against the same Advertising Standards as a human-shot ad, and it runs if it complies. Meta may attach an 'AI info' label to it, and that label is a transparency notice, not a penalty."],["Are AI UGC ads allowed on TikTok?","Yes, with a label. TikTok requires creators and advertisers to label AI-generated or significantly edited content that shows realistic-looking people or scenes. For paid ads, the label is switched on in TikTok Ads Manager ('This ad contains AI-generated content'); a clear disclaimer, caption, watermark or sticker of your own also counts. An ad that skips the label can be rejected or restricted."],["What is the difference between AI UGC and real UGC: and why does it matter to a buyer?","Real UGC is filmed by a real customer or creator. AI UGC is generated: the person on screen is synthetic, built to look and sound like a real presenter. The difference that matters is the claim. An AI presenter must never be presented as a real customer giving a real testimonial. In the US that is a misleading endorsement under the FTC's Endorsement Guides, and in the UK the same idea sits in the CAP Code. A fictional presenter selling a product, clearly labelled as AI, is a different thing from a fake review. <a href=\"/guides/ai-video-ad-vs-ai-ugc/\">AI video ad vs AI UGC: which one should you buy?</a>"],["What does the EU AI Act say about labelling AI ads?","Article 50 of the EU AI Act (Regulation (EU) 2024/1689) has applied since 2 August 2026, and it follows the content, not the company. It covers ads shown to people in the EU even if the maker is outside the EU. Article 50(4) says anyone using AI professionally to make a deepfake, an image, audio or video that resembles a real person, place or event and would falsely appear authentic, must disclose that it was artificially generated or manipulated, clearly, at first exposure. The machine-readable marking duty in Article 50(2) sits with the providers of the AI systems, not with the advertiser. Breaches of Article 50 can draw fines of up to 15 million euros or 3 percent of worldwide turnover."],["What does YouTube require for AI video ads?","YouTube requires creators to disclose when a video contains realistic content, something a viewer could easily mistake for a real person, place or event, that was meaningfully altered or generated with AI. The creator sets this with the 'AI use' question in YouTube Studio, and viewers see a 'Made with AI' disclosure in the video's 'How this content was made' section, or on the player for photorealistic content and sensitive topics. YouTube says the label does not limit a video's audience or its eligibility to earn money, and it may apply a label itself if the creator does not. Clearly unrealistic content, such as animation, and minor edits such as colour correction or captions do not need a disclosure."],["How much does an AI video ad cost?","A single AI video ad starts at $1,200. A three-ad testing pack is $2,950, and monthly creative is $4,800 a month for 8 ads. Every ad includes 2 revision rounds and paid-social usage for 12 months. A 50% deposit starts the work."],["Who owns the finished video, and can I run it anywhere?","You own the finished video once it is paid for in full. You can run it anywhere, on any platform, for as long as you want. The working files and character sheets stay with me unless we agree otherwise in writing."],["How many revisions are included, and what counts as one?","Two revision rounds are included. One round is one list of changes from you, sent in one message, against the brief you approved. Revisions happen in the Edit and QC stage. After the two rounds, extra rounds are quoted first and you approve the quote before I start. A change that rewrites the approved brief is a new brief, quoted separately."],["Do you run the ads, or just deliver the files?","I deliver the finished files, ready to run in the formats you need. Media buying and campaign management are not part of the service."]],
  extraAfterGet:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Watch the proof</h2><p>ULTRA: one bear dad and one dog, identical across more than 25 clips in a 3-minute story ad.</p></div>
  <div class="player v"><video controls playsinline preload="none" poster="/media/ultra-s1.webp" src="/media/f/ultra.mp4"></video><span class="lbl chip red">ULTRA · 3:13</span></div>
  <p class="gbody">ULTRA is the proof the method holds across a full film. <a href="/work/ultra/">See the ULTRA case study</a> for the brief, the sheets and the edit.</p>
</div></section>`,
  extraBeforeFaq:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Related formats</h2><p>Same director, different brief.</p></div>
  <p class="svc-rel"><a href="/services/ai-video-ads-ecommerce/">Selling online? See AI video ads for ecommerce. <span aria-hidden="true">→</span></a></p>
  <p class="svc-rel"><a href="/services/same-day-ai-video-ad/">Need it fast? Same-day AI video ads. <span aria-hidden="true">→</span></a></p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Pricing for AI video ads</h2><p>Three ways to work with me. Prices in USD.</p></div>
  <div class="svcs">
    <div class="svc-for"><h3>Single AI video ad</h3><p><strong>$1,200</strong> for one ad</p><ul><li>One directed AI video ad up to 30 seconds</li><li>Character Lock sheet approved before production</li><li>9:16 master plus 4:5 and 1:1 cut-downs</li><li>Captions and sound, AI labelling where the platform requires it</li><li>2 revision rounds included</li><li>Paid-social usage for 12 months included</li></ul></div>
    <div class="svc-for"><h3>Three-ad testing pack</h3><p><strong>$2,950</strong> for three ads, about $983 per ad</p><ul><li>Three ads on one campaign idea, each with a different hook or angle</li><li>One Character Lock built once and reused across all three</li><li>9:16 masters plus 4:5 and 1:1 cut-downs per ad</li><li>Captions and sound, AI labelling where the platform requires it</li><li>2 revision rounds per ad</li><li>Paid-social usage for 12 months included</li></ul></div>
    <div class="svc-for"><h3>Monthly creative</h3><p><strong>$4,800</strong> a month for 8 ads, about $600 per ad</p><ul><li>8 ads a month, planned monthly</li><li>Shared character library that grows over time</li><li>9:16 masters plus 4:5 and 1:1 cut-downs per ad</li><li>Captions and sound, AI labelling where the platform requires it</li><li>2 revision rounds per ad</li><li>Paid-social usage for 12 months included</li><li>3-month minimum, then month to month</li><li>Limited to two clients at a time</li></ul></div>
  </div>
  <p class="gbody">Prices in USD. 50% deposit to start. Rush delivery is +25%, quoted first. Delivery is quoted with the brief. <a href="#contact">Book a 15 minute call to start</a>, or <a href="/tools/ai-video-ad-cost-calculator/">work out your cost with the calculator</a>.</p>
</div></section>`,
},
 {id:"ai-brand-films",name:"AI brand films",kicker:"Service · AI brand films",
  h1:'AI brand films, <span class=\"hl\">directed</span> like a shoot.',
  t:"AI Brand Film Production | Hafiz Afaq",
  d:"AI brand films for B2B brands: a 56-second film for a Karachi digital-signage company and a 3-minute story ad, cast, lit and edited like a real shoot.",
  intro:"A brand film shows what a spec sheet cannot: the feeling of a space, the product in use, the characters a viewer remembers. ERASED turns the rooms a visitor forgets into pencil and rubs them away — the room with the Optimum wall stays. ULTRA keeps one bear dad and one dog identical for three minutes, and the product label always readable. A film is not a longer ad: it is built around one feeling the viewer carries away, and every shot serves that feeling. The product appears when the story earns it, not in the first frame.",
  forWho:["B2B brands whose product is hard to film","Companies that need a film for a launch, a showroom or a sales call","Teams that want one film cut for every platform"],
  get:[["A B2B brand film","One feeling, one story, one character held across every shot, built around what the product has to prove."],["Delivered as a social cut","ERASED was delivered 9:16, 0:56, mixed to −14.9 LUFS."],["Character sheets and identity marks","Attached to every shot, checked frame by frame in QC."]],
  cases:["erased","ultra"],
  faq:[["How long is a typical AI video ad?","A brand film runs longer than an ad: ERASED is 0:56 and ULTRA is 3:13. The length follows the story, not the format."],["Which AI tools do you use?","Google Flow and Veo, Nano Banana, Kling, ElevenLabs, Suno, CapCut and custom Python finishing. The tool is chosen shot by shot."],["Can characters stay the same across a whole film?","Yes. The character sheets and identity marks are attached to every shot, then checked frame by frame in QC. ULTRA holds one bear dad and one dog identical for three minutes."],["Do you work with clients outside Pakistan?","Yes. Clients include brands in the US and the UAE, and everything runs remotely."],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."],["What makes a brand film different from an ad?","An ad sells one thing in seconds. A film shows what a spec sheet cannot: the feeling of a space, the product in use, the characters a viewer remembers."]]},
 {id:"ai-educational-videos",name:"AI kids & educational videos",kicker:"Service · AI educational videos",
  h1:'AI kids and <span class="hl">educational</span> videos parents trust.',
  t:"AI Video for Online Courses and Kids | Hafiz Afaq",
  d:"AI lesson videos and kids rhymes for learning brands: locked characters, correct letters and numbers, original songs and an enrollment call.",
  intro:"Learning videos have two audiences: the child who watches and the parent who decides. I make series that work for both: recurring characters that never drift, letters and numbers set in the edit so they are always correct, original music, and an end card that points to your school.",
  forWho:["Online schools and tutoring brands building a YouTube channel","Kids channels that need the same characters in every episode","Curriculum teams that want lessons visualised"],
  get:[["Series bible","Characters, classroom or playroom, colours and rules, reused in every episode."],["Songs and lessons","Original songs or lesson scripts mapped to the curriculum."],["Correct on screen","Letters, numbers and diagrams designed in the edit, never left to the AI."],["Voices","Fixed character voices across the series."],["Brand","An intro, a watermark and an enrollment end card."]],
  cases:["dlh","dlhabc"],
  faq:[["Why not let the AI draw the letters and numbers?","AI video still misspells and miscounts. Every letter, numeral and diagram is set in the edit, so a lesson is never wrong."],["Can the same characters appear in every episode?","Yes. They are locked on turnaround sheets and reused, which is what makes a channel feel like a series."],["What ages do you make videos for?","So far, toddlers up to age 5 for rhymes, and ages 5 to 13 for classroom lessons."],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."]],
  extraAfterGet:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Which AI tool is best for kids' cartoons and lesson videos?</h2><p>The wrong question is which tool. The right question is what has to stay true.</p></div>
  <p class="gbody">The wrong question is "which tool". The right question is "what has to stay true across every episode?" A kids' video fails on three things, in this order: a character who changes between scenes, a letter or number that is wrong, and a song that sounds like stock music. The tool matters less than the system that stops all three.</p>
  <p class="gbody">LongStories.ai and ClipNova are the two names AI assistants cite for this question, because both publish guides for it. Both sell a tool, not a finished series. LongStories.ai starts at $59 a month (Pro) and caps videos at 15 minutes; ClipNova starts at $49 a month (Starter) and caps videos at 5 minutes. Both publish self-ranked guides that name themselves best for the job. This section does not rank tools, and it does not claim a tool ranking. It answers the buyer intent instead: what a parent, a teacher or a learning brand actually needs, and when a done-for-you film is the better route.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What has to stay true</h2><p>Three things, in order.</p></div>
  <div class="finish"><div><b>1 · The same faces, every episode</b><p>Consistency across scenes is the top criterion buyers name for kids' cartoons. On this site the answer is the same system as the ads: characters are locked on turnaround sheets and reused, which is what makes a channel feel like a series. The DLH channel below shows it working across two different styles at once: 3D cartoons for toddlers and a realistic classroom for Grade 3, with the same faces across dozens of clips.</p></div><div><b>2 · Correct letters and numbers, every time</b><p>A maths lesson cannot afford one wrong number. A counting rhyme cannot afford a letter that changes shape between shots. This is the one requirement where a tool alone is not enough: numbers and letters have to be checked by a person, frame by frame, before the video goes out. The educational-videos page states it plainly: locked characters, correct letters and numbers, original songs and an enrollment call.</p></div><div><b>3 · A sound the channel owns</b><p>Stock music makes every kids' channel sound the same. A channel earns trust when it has a sound and a palette it owns. On DLH that meant an Afrobeat groove from the founder's Ghanaian roots, and the school's navy, lavender and lime on everything from the teacher's blazer to the classroom wall. The signature is small on purpose: a lime pin on Ms. Ada's lapel, the same lime as the school's logo.</p></div></div>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>When a tool is enough, and when it is not</h2><p>Best tool is not the same as best way to get it made.</p></div>
  <p class="gbody">A tool is enough when one person is making short clips for fun, and a changed outfit or a wrong number costs nothing. A done-for-you film is the better route when the video carries a brand, a classroom, or a parent's trust: when the same three children have to say hello the same way in episode 40 as in episode 1, when a fractions lesson has to be right, and when the video has to end on an enrollment call that a parent believes. That is the difference between "best tool" and "best way to get it made".</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The proof: DLH (Dynamic Learning Hub)</h2><p>Two audiences, two styles, one channel.</p></div>
  <p class="gbody">Dynamic Learning Hub runs live online classes for US families and wanted a YouTube channel that earns parents' trust years before their child can enroll. Two audiences, two styles: 3D cartoons for toddlers, a realistic classroom for Grade 3. The channel's proof is two videos:</p>
  <ul class="glist"><li>Video 1: a 3D counting rhyme. Kofi, Leo and Amara say hello, learn the rhyme one number at a time, dance along, count to ten with balloons, sing along slow, celebrate, and end on the school's enrollment card. Planned as a 5-minute structure.</li><li>Video 2: a fractions lesson in the realistic classroom, ending on the same enrollment card.</li></ul>
  <p class="gbody">The ages the service covers, as stated on the site: toddlers up to age 5 for rhymes, and ages 5 to 13 for classroom lessons.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What parents should check before they trust a kids' channel</h2><p>Five questions for any kids' video.</p></div>
  <ol class="glist"><li>Do the same characters look the same in the newest video as in the first?</li><li>Is every letter and number correct, including the ones on screen for two seconds?</li><li>Is the music original, or the same stock track as ten other channels?</li><li>Does the video say who made it, and is it labelled as AI-made?</li><li>Does it end with something real: a school, a teacher, a way to enroll?</li></ol>
</div></section>`},
 {id:"ai-vfx-post-production",name:"AI VFX & post-production",kicker:"Service · AI VFX and finishing",
  h1:'AI VFX that fixes footage <span class=\"hl\">without</span> a reshoot.',
  t:"AI Video Fix and Background Replacement | Hafiz Afaq",
  d:"AI and Python VFX for brand footage: background replacement, product fixes on real UGC, seamless website hero loops and finishing, all without a reshoot.",
  intro:"Sometimes the footage is almost right. I fix it in post: move a creator from a plain wall into a new set, change how a product looks in real 4K footage, or build a seamless loop for a website hero, with custom compositing in Python and OpenCV alongside AI tools. The proof is on this site: four minutes of Stately footage moved into a new study, a Sans fix in 4K at 60 frames, and a 12-second Cherat hero loop at 1.9 MB.",
  forWho:["Brands with creator footage and a client note to fix","Teams that want a premium set without a reshoot","Websites that need a light, seamless hero video"],
  get:[["Background replacement","Four minutes of Stately footage moved from a plain wall into a lamp-lit walnut study, with the light matched."],["Product fixes","A Sans fix in 4K at 60 frames: the product corrected in real footage, without a reshoot."],["Hero loops","A 12-second Cherat hero loop at 1.9 MB as MP4 and 1.4 MB as WebM, seamless and light enough to load fast."],["Finishing","Colour match, grain, upscaling and delivery masters, checked frame by frame before delivery."]],
  cases:["stately","sansdirty","cherat"],
  faq:[["Can you replace the background on long footage?","Yes. The Stately case moved four minutes of creator footage into a new study set."],["Will the fix hold up at 4K?","The Sans revision was done in 4K at 60 frames per second, with the creator’s hands passing over the product."],["How heavy is a website hero video?","The Cherat loop is 1.9 MB as MP4 and 1.4 MB as WebM for 12 seconds."],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."],["Will the fix match the rest of my footage?","Yes. That is the job: the light, colour and grain are matched to the footage around the fix, and the fix is checked frame by frame before delivery."]]},
 {id:"character-lock",name:"Character Lock",kicker:"Service · Character Lock",
  h1:'The Character Lock method: the same <span class="hl">character</span> in every shot.',
  t:"Character Lock: Same Character, Every Shot | Hafiz Afaq",
  d:"Character Lock is a four-stage method for keeping one AI character identical in every shot of an ad, proven on ULTRA, a 3-minute film. Learn the method.",
  intro:"Character Lock is a four-stage method for keeping one AI character identical in every shot of an ad: brief, cast and lock, direct, and edit and QC, with client approval at each stage. The character is defined once, face, outfit and defining features, and that locked reference is carried into every shot, so the same character can hold across a 3-minute brand film, a 60-second cut-down or a week of short clips without drifting. It was proven on ULTRA, a 3-minute AI brand film, and on Ehsaan, a short film in which one actor plays six roles.",
  leadNote:"The method is free to use. The kit is the same worksheet, free to download, proven on ULTRA.",
  forWho:["Brands whose AI characters drift from shot to shot","Series and campaigns that need the same face in every episode","Brands whose product label must stay readable in every frame"],
  get:[["A character sheet first","A locked face, outfit and turnaround — every clip starts from that sheet, never from scratch."],["Locked locations and light","The room and the light are locked with the character, so the person, product and room don’t drift."],["Shot prompts that repeat the locks","Every shot prompt repeats those locks word for word."]],
  cases:["ultra"],
  faq:[["What is Character Lock?","Character Lock is a four-stage method for keeping one AI character identical in every shot of an ad: brief, cast and lock, direct, and edit and QC, with client approval at each stage. The character is defined once, face, outfit and defining features, and that locked reference is carried into every shot, so the same character can hold across a 3-minute brand film, a 60-second cut-down or a week of short clips without drifting. It was proven on ULTRA, a 3-minute AI brand film, and on Ehsaan, a short film in which one actor plays six roles."],["How do you keep the same character in every shot?","I build a character sheet first — Character Lock: a locked face, outfit and turnaround, plus locked locations and light. Every shot prompt repeats those locks word for word, so the person, product and room don’t drift. The full how-to is in the guide: <a href=\\\"/guides/keep-same-character-identical-ai-video/\\\">How to keep the same character identical in every shot</a>"],["Can characters stay the same across a whole film?","Yes. Every character gets a turnaround sheet and identity marks that are attached to every shot, then checked frame by frame in QC."],["What goes on a character sheet?","Turnaround sheets for the character on flat grey, with fixed identity marks — for ULTRA, an ear notch on one set side — and a ban on mascot-suit looks and colour casts."],["Does Character Lock work for products too?","Yes. The ULTRA tin and the old silver tin were locked on sheets, so both props look the same in every hand and on every table — and the label was composited from the real packshot so it is always correct."]],
  extraBeforeFaq:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What Character Lock is</h2><p>A working method, not a button in a tool.</p></div>
  <p class="gbody">Character Lock is a working method for keeping one character identical across every shot of an AI ad. It is a system Hafiz Afaq runs by hand on every job, not a button in a tool and not a filter. The character is cast once, locked with a turnaround sheet and identity marks, and then checked frame by frame through the edit.</p>
  <p class="gbody">One honest note first. The name is not unique. Lovart lists a feature called Character Lock (Lovart), and other tools sell consistency features under similar names. This page does not claim the term. What is different here is the system behind the name and the finished proof that the system works. That is what this page shows.</p>
</div></section>
<section class="sec clfig" style="background:var(--stage-2);border-block:1px solid var(--line)" aria-labelledby="clfig-h"><div class="wrap">
  <style>.clfig .flow{list-style:none;margin:0 0 28px;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;counter-reset:s}.clfig .flow li{background:var(--stage);padding:16px 18px;border-top:2px solid var(--red);counter-increment:s}.clfig .flow li::before{content:"0" counter(s);display:block;font:700 .78rem/1 var(--f-slate,monospace);letter-spacing:.12em;color:var(--red);margin-bottom:8px}.clfig .flow b{display:block;color:var(--paper);margin-bottom:4px}.clfig .flow span{font-size:.92rem;opacity:.78}.clfig .pairs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.clfig .pair h3{margin:0 0 10px;font-size:1rem}.clfig .pair .two{display:grid;grid-template-columns:1fr 1fr;gap:6px}.clfig figure{margin:0}.clfig figure img{width:100%;aspect-ratio:9/16;object-fit:cover;display:block;background:#111;max-height:520px}.clfig figcaption{font-size:.84rem;opacity:.75;margin-top:6px}@media (max-width:900px){.clfig .flow{grid-template-columns:1fr 1fr}.clfig .pairs{grid-template-columns:1fr}}</style>
  <div class="sec-head"><h2 id="clfig-h">How the lock works, shown on a real film</h2><p>Four stages, then the proof: the same two characters from ULTRA in different rooms and different light.</p></div>
  <ol class="flow"><li><b>Brief</b><span>Who the character is, what they wear, what they must never do.</span></li><li><b>Turnaround sheet</b><span>Front, side and back on flat grey, with fixed identity marks.</span></li><li><b>Start frames</b><span>Every shot attaches the same sheets, with lens and light written down.</span></li><li><b>Animate and QC</b><span>Each clip is checked frame by frame against the sheet before it goes in the edit.</span></li></ol>
  <div class="pairs">
    <div class="pair"><h3>Dad: kitchen, then garage</h3><div class="two"><figure><img src="/media/ultra-s1.webp" alt="ULTRA: the grizzly dad in a grey tee in the kitchen, holding the old tin" loading="lazy" width="720" height="1280"><figcaption>Kitchen, morning window light</figcaption></figure><figure><img src="/media/ultra-s3.webp" alt="ULTRA: the same grizzly dad in the same grey tee, now in the garage" loading="lazy" width="720" height="1280"><figcaption>Garage, low golden sun</figcaption></figure></div></div>
    <div class="pair"><h3>Friend: garage, then truck</h3><div class="two"><figure><img src="/media/ultra-s2.webp" alt="ULTRA: the Labrador friend in flannel in the garage" loading="lazy" width="720" height="1280"><figcaption>Garage, sun through the door</figcaption></figure><figure><img src="/media/ultra-s4.webp" alt="ULTRA: the same Labrador friend by the truck, a third location" loading="lazy" width="720" height="1280"><figcaption>Truck, a third location</figcaption></figure></div></div>
  </div>
  <p class="gbody" style="margin-top:22px">Same face, same clothes, new light. That holds across more than 25 clips in the 3:13 film. <a href="/work/ultra/">See the full ULTRA case study <span aria-hidden="true">→</span></a></p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What the method does not promise</h2><p>The system is the promise, not a guarantee.</p></div>
  <p class="gbody">No tool or method can promise a character will be identical in every frame. The models do not allow it, and the tools admit it themselves: when Perplexity was asked how to keep a character identical across every shot, its answer said it is not guaranteed, and it named Luma, Higgsfield and Luhhu instead of any single system. LongStories.ai's own reviews note the same limit on reuse. So this page promises the system, not a guarantee: a turnaround sheet, identity marks, and frame-by-frame QC on every clip. The proof is below. The wider trust question is answered in <a href="/guides/do-ai-video-ads-hurt-your-brand/">the guide on AI ads and brand trust</a>.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The method, step by step</h2><p>The same four stages as every service page, with approval at each one.</p></div>
  <div class="finish"><div><b>1 · Brief</b><p>The brief fixes the character before a single frame is made: who the character is, what they look like, what they wear, how they move, and what they must never do. The product, the audience, the platform and the feeling of the ad are agreed here too. Nothing is generated until the brief is approved.</p></div><div><b>2 · Cast and lock</b><p>The character is cast and then locked. The lock is a turnaround sheet: the same character shown from the front, side and back, with the face, hair, outfit, proportions and colours fixed in writing and in reference images. Identity marks are named in the same document: the small details that make the character recognisable at a glance, such as a specific jacket, a hairstyle, a prop, or a colour. Once the lock is approved, it does not change for the rest of the job. Every later shot is judged against it.</p></div><div><b>3 · Direct</b><p>Each shot is directed against the lock, not against the last shot. That is the difference that matters: tools that only copy the previous frame drift shot by shot, because each copy loses a little of the original. Here every shot goes back to the turnaround sheet and the identity marks. The label and packshot are composited from the real artwork, so the product stays accurate while the character stays locked.</p></div><div><b>4 · Edit and QC</b><p>The edit is checked frame by frame against the lock. Anything that breaks the character is re-made or cut. Approval happens at this stage too. The staged timeline is answered in full in the <a href="/services/ai-video-ads/">FAQ on the AI video ads page</a>.</p></div></div>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Voice consistency</h2><p>A character is not only a face.</p></div>
  <ul class="glist"><li>The voice is chosen with the character in stage 2 and used the same way in every clip.</li><li>A real person's voice or face is used only with that person's written consent, and a real person is never presented as someone they are not. The labelling rules for this are in the <a href="/services/ai-video-ads/">FAQ on the AI video ads page</a>.</li><li>Voice cloning is not promised as part of this method.</li></ul>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>DIY tool vs done-for-you system</h2><p>The tools are real. The gap they leave is the finish.</p></div>
  <table class="cmp"><tr><th></th><th>DIY consistency tool</th><th>Done-for-you Character Lock system</th></tr><tr><td>Who does the work</td><td>You, inside the tool</td><td>Hafiz, end to end</td></tr><tr><td>How the character is kept</td><td>A feature in the app (for example, LongStories.ai keeps a character in a reusable Universe; ClipNova keeps one through Series)</td><td>Turnaround sheet plus identity marks, checked frame by frame by a person</td></tr><tr><td>What you get</td><td>A subscription and credits</td><td>Finished clips, delivered and checked</td></tr><tr><td>Voice</td><td>Tool voices, chosen per clip</td><td>One voice matched to the character across every clip</td></tr><tr><td>Price</td><td>LongStories.ai Pro $59 a month; ClipNova Starter $49 a month. Both are subscriptions, and both <a href="/guides/what-an-ai-video-ad-costs/">charge again for retakes</a>.</td><td>Single ads from $1,200; 3-ad packs from $2,950; monthly from $4,800.</td></tr><tr><td>Best for</td><td>Makers who want to build it themselves and can accept drift</td><td>Brands that need one character to hold across a full ad or film</td></tr></table>
  <p class="gbody">The tools are real and the prices above are their published prices, not Hafiz's. They are good at starting a character. The gap they leave is the finish: nobody inside the tool checks every frame, and every retake costs more credits.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The proof</h2><p>Two finished films, not a demo reel of best frames.</p></div>
  <p class="gbody"><a href="/work/ultra/">ULTRA</a> is a 3-minute film (3 minutes 13 seconds) with one character across 25 clips: a bear dad, the same character in every shot, carrying one story from start to finish. It is public on <a href="https://youtu.be/Jzj5-1Chb-A" target="_blank" rel="noopener">YouTube</a> and Vimeo. It is the proof the method page points to, because it is a finished film, not a demo reel of best frames. The case page names every AI tool used on the job: Nano Banana Pro, Google Flow with Veo 3.1, CapCut and Claude.</p>
  <p class="gbody"><a href="/work/ehsaan/">Ehsaan</a> is the second proof: one actor playing six roles in a single film. Same actor, six different characters, each one held apart from the others. That is the same system run in the other direction: instead of holding one character steady, it holds six characters apart.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The free kit</h2><p>The same system in worksheet form.</p></div>
  <p class="gbody">The Character Lock Kit is a free PDF with the same system in worksheet form: the turnaround sheet, the identity marks checklist, and the QC pass. Free download, no email capture, at the <a href="/services/character-lock-kit/">Character Lock Kit page</a>. The kit is a free download, not a service.</p>
</div></section>`},
 {id:"same-day-ai-video-ad",name:"Same-day AI video ads",kicker:"Service · Same-day AI video ads",
  h1:'Same-day AI video ads, <span class=\"hl\">directed</span> like a shoot.',
  t:"Same-Day AI Video Ads, Delivered in One Day | Hafiz Afaq",
  d:"Same-day AI video ads for brands in the US, UK and worldwide: one person from brief to final file, with no crew to book and no shoot to schedule.",
  intro:"A launch date does not move because a shoot cannot be booked. A same-day ad skips the shoot entirely: the brief sets the idea, the characters come from turnaround sheets, and every shot is directed and finished by one person. No location, no crew, no shoot day. The same Character Lock system behind the longer films keeps the character, the product and the light locked before the first frame is rendered, so nothing is rebuilt between shots.",
  forWho:["Brands with a launch date that will not move","Teams that need a launch ad without booking a shoot","Agencies covering a client deadline with one director"],
  get:[["Brief to script the same day","One idea, a hook, and a shot list with beat timings, written from the brief."],["Cast from sheets, not auditions","Characters come from turnaround sheets, so there is no casting call to schedule."],["Directed shots, finished the same day","Start frames and motion prompts for every shot, then edit, captions, sound and a platform-ready mix."]],
  cases:["ultra","erased"],
  faq:[["How long is a typical AI video ad?","A short ad can be briefed and delivered in a day, and a longer film takes longer. The case studies here run from 0:10 to 3:13."],["Which AI tools do you use?","Google Flow and Veo, Nano Banana, Kling, ElevenLabs, Suno, CapCut and custom Python finishing. The tool is chosen shot by shot."],["Do you work with clients outside Pakistan?","Yes. Clients include brands in the US and the UAE, and everything runs remotely."],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."],["What do you need from me for a same-day ad?","The brief, your product photos and the product page. The brief is the product, the audience, the platform and the one thing the viewer must feel. You do not need to ship the product."],["What if the brief changes during the day?","Tell me at once. A change that rewrites the approved brief is a new brief, quoted separately."]]},
 {id:"ai-video-ads-ecommerce",name:"AI video ads for ecommerce brands",kicker:"Service · AI video ads for ecommerce",
  h1:'AI video ads for <span class="hl">ecommerce</span> brands.',
  t:"AI Video Ads for Shopify and Ecommerce | Hafiz Afaq",
  d:"AI video ads for ecommerce and Shopify brands: PDP loops, product films, UGC-style testimonials and hook variants built from your real product photos.",
  intro:"Your product photos are the truth. I build product films, UGC-style testimonials and hook variants around them — the product never changes shape, colour or label, and every variant is checked frame by frame before delivery.",
  forWho:["Shopify and DTC stores that need a fresh video for every product","Fashion, beauty and home brands whose product has to look the same in every frame","Stores that need new hooks every week, not one ad a quarter"],
  get:[["Product films from your real photos","Your product photos are the starting point. The video is built around them, so the product never changes shape, colour or label."],["Hook variants per product","Problem, result and objection angles for each hero product — cut 9:16 for Reels and TikTok and 1:1 for the feed."],["UGC-style testimonials","Selfie-style presenters talking about your product, with one consistent face and your real product in frame."],["Character Lock for products","The product, the label and the set are locked on sheets, so the same product looks the same in every variant."]],
  cases:["walkin","bunn","swapp"],
  faq:[["Will my product look the same in every ad?","Yes. Your product photos are the starting point, and the product, label and set are locked on sheets — Character Lock — so the same product looks the same in every variant. Every frame is checked before delivery."],["What do you need from my store to start?","Your product photos and the product page. The hero image from your product page is usually the first frame, and the brief is the product, the audience, the platform and the one thing the viewer must feel."],["Can AI video replace real creators?","Not everywhere. AI covers product films, UGC-style testimonials and hook variants. When a product needs a genuine demonstration — a stain lifting, a fit across body types, how food tastes — a real creator is still the right call, and I will say so. <a href=\"/guides/ai-video-ad-vs-ai-ugc/\">AI video ad vs AI UGC: which one should you buy?</a>"],["How quickly can you deliver an ad?","One person takes the ad from brief to final file. Timelines depend on the brief. The portfolio shows the finished work."]]}
];
const GUIDE_LINKS={"ai-video-ad-vs-ai-ugc": {"c": ["ultra", "orakser", "sans", "ggpod"], "s": []}, "what-an-ai-video-ad-costs": {"c": ["bunn", "walkin", "swapp", "dental", "ultra"], "s": [["/tools/ai-video-ad-cost-calculator/", "AI video ad cost calculator"], ["/compare/ai-ugc-tools-vs-done-for-you/", "AI UGC tools vs a done-for-you ad"], ["/services/same-day-ai-video-ad/", "Same-day AI video ads"]]}, "do-ai-video-ads-hurt-your-brand": {"c": ["erased", "cherat", "nhis", "swapp"], "s": [["/services/ai-brand-films/", "AI brand films"]]}, "keep-same-character-identical-ai-video": {"c": ["ultra", "dlh", "dlhabc", "ehsaan"], "s": [["/services/ai-educational-videos/", "AI kids & educational videos"]]}, "how-long-does-an-ai-video-ad-take": {"c": ["ggpod", "stately", "sansdirty", "swifter"], "s": [["/services/ai-vfx-post-production/", "AI VFX & post-production"]]}};
const CASE_GUIDE={"ultra": "keep-same-character-identical-ai-video", "orakser": "ai-video-ad-vs-ai-ugc", "sans": "ai-video-ad-vs-ai-ugc", "ggpod": "how-long-does-an-ai-video-ad-take", "erased": "do-ai-video-ads-hurt-your-brand", "bunn": "what-an-ai-video-ad-costs", "walkin": "what-an-ai-video-ad-costs", "cherat": "do-ai-video-ads-hurt-your-brand", "nhis": "do-ai-video-ads-hurt-your-brand", "swapp": "what-an-ai-video-ad-costs", "dlh": "keep-same-character-identical-ai-video", "dlhabc": "keep-same-character-identical-ai-video", "ehsaan": "keep-same-character-identical-ai-video", "stately": "how-long-does-an-ai-video-ad-take", "sansdirty": "how-long-does-an-ai-video-ad-take", "swifter": "how-long-does-an-ai-video-ad-take", "dental": "what-an-ai-video-ad-costs"};
const GUIDES=[
 {id:"ai-video-ad-vs-ai-ugc",name:"AI video ad vs AI UGC",h1:"AI video ad vs AI UGC: which one should you buy?",t:"AI Video Ad vs AI UGC: Which Should You Buy? | Hafiz Afaq",d:"AI video ad vs AI UGC: what each one is, which parts AI handles, what the platforms require, and which one fits your brand.",
  lede:"AI video ad vs AI UGC: what each one is, which parts AI handles, what the platforms require, and which one fits your brand.",
  body:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The answer first</h2><p>Story or volume: that decides it.</p></div>
  <p class="gbody">Buy an AI video ad when one character or one product has to hold across a whole story: brand films, launches and product ads. Buy AI UGC when you need many short hooks to test fast. Use a real creator when only a real person’s opinion will close the sale. Most brands mix them: AI for volume, a real creator where trust closes the sale. An AI video ad from me starts at $1,200; AI UGC tools charge about $3 to $11 per finished video, before retakes.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What is an AI video ad?</h2><p>A finished ad, directed like a real shoot.</p></div>
  <p class="gbody">An AI video ad is a finished advertisement made with AI tools and finished by a person. It covers the broad formats: brand films, product ads, launch spots, and cut-downs for each platform. The ad is directed like a real shoot (brief, cast, direct, edit and QC) and the product shots are built from the real product. <a href="/work/ultra/">ULTRA</a>, the 3-minute film on this site, is an AI video ad. The method behind it is Character Lock, and <a href=\"/services/character-lock-kit/\">the free Character Lock Kit</a> is the character sheet template for it.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What is AI UGC?</h2><p>One format inside that world.</p></div>
  <p class="gbody">AI UGC is one format inside that world: a synthetic presenter talking to camera in the style of a real customer video. It looks like user-generated content, but no real customer filmed it. The presenter is AI, the script is written for the ad, and the product shots are built from real photos and artwork. The <a href="/services/ai-ugc-ads/">UGC page</a> on this site sells this format. The difference from a real UGC video is the presenter: a real customer in one, a synthetic presenter in the other. The full comparison of AI UGC against real UGC is already in the <a href="/services/ai-video-ads/">AI video ad production</a>; see "How is AI UGC different from real UGC?" there.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Which parts does AI handle, and which need a real person?</h2><p>The split, part by part.</p></div>
  <table class="cmp"><tr><th>Part of the ad</th><th>AI handles it</th><th>Needs a real person</th></tr><tr><td>Script and hook</td><td>Yes: draft, variations, testing angles</td><td>A person writes the angle and checks it is true</td></tr><tr><td>Presenter on camera</td><td>Yes, for AI UGC: a synthetic presenter</td><td>No, for AI UGC. For a real creator shoot, the creator is the presenter</td></tr><tr><td>Product shots</td><td>Partly: AI builds the scene, but the label and packshot are composited from the real artwork</td><td>A person checks the label, logo and colour frame by frame</td></tr><tr><td>Voice</td><td>Yes: matched to the character across clips</td><td>A real person's voice is used only with written consent. Voice cloning is not promised</td></tr><tr><td>Edit, captions, cut-downs</td><td>Yes: 9:16 first, with 4:5 and 1:1 cut-downs</td><td>A person does the final QC and the platform versions</td></tr><tr><td>Trust and honesty</td><td>No: AI cannot judge what is true</td><td>A person decides what the ad claims, and is responsible for it</td></tr><tr><td>Approval</td><td>No</td><td>The buyer approves at each stage: brief, cast and lock, direct, edit and QC</td></tr></table>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Platform label rules</h2><p>Every platform wants a label, each in a different place.</p></div>
  <p class="gbody">Every platform wants AI content labelled, but each one asks for it in a different place. The detail, platform by platform, is in the disclosure FAQ on both service pages. The short version:</p>
  <table class="cmp"><tr><th>Platform</th><th>What the rule asks for</th></tr><tr><td>TikTok</td><td>Switch on the AI-generated content label before the ad runs</td></tr><tr><td>Meta (Facebook and Instagram)</td><td>Meta applies its AI info label to the ad</td></tr><tr><td>YouTube</td><td>The creator sets the disclosure with the "AI use" question in YouTube Studio, and viewers see a "Made with AI" disclosure in the video's "How this content was made" section</td></tr><tr><td>EU (AI Act, Article 50)</td><td>AI-generated content must be disclosed as AI-generated</td></tr></table>
  <p class="gbody">An unlabelled ad can be rejected or restricted, so disclosure is part of the delivery, not an extra. That is the rule on this site too, and it is the same rule Runway's guide states.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The law, in plain words</h2><p>Two rules matter for buyers.</p></div>
  <p class="gbody">Two rules matter for buyers, and both are stated in Runway's AI UGC guide.</p>
  <p class="gbody"><b>FTC testimonial rule.</b> In the US, a review or testimonial must come from a real person who has real experience of the product. An AI presenter must never be shown as a real customer giving a real review. That is not a style choice; it is the rule. AI presenters on this site are fictional characters, never presented as real customers.</p>
  <p class="gbody"><b>New York synthetic performer law.</b> In effect from 9 June 2026, this law requires disclosure for synthetic performers in ads that reach New York audiences. The penalties are $1,000 for a first violation and $5,000 after that. If your ad reaches New York, the synthetic presenter must be disclosed.</p>
  <p class="gbody">The law does not stop at the ad itself. Before the shoot, the brand's own ground has to be legal too: a registered name, and claims the regulator allows. That work is on the <a href="/ip-trademark-regulatory/">IP &amp; Regulatory page</a>.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Three-way comparison: AI video ad vs AI UGC vs real creator shoot</h2><p>The decision tool.</p></div>
  <table class="cmp"><tr><th></th><th>AI video ad (done for you)</th><th>AI UGC (tool or service)</th><th>Real creator shoot</th></tr><tr><td>What it is</td><td>A finished ad, directed end to end</td><td>A synthetic presenter talking to camera in UGC style</td><td>A real person films a real review or demo</td></tr><tr><td>Best for</td><td>Brand films, launches, product ads, anything that needs one character to hold across shots</td><td>Testing many hooks fast, short social clips</td><td>Trust: a real face and a real opinion</td></tr><tr><td>Speed</td><td>One person from brief to final file, no shoot to schedule (see the <a href="/services/ai-video-ads/">FAQ on the AI video ads page</a>)</td><td>Minutes per clip; a week of TikTok clips in one sitting</td><td>1 to 3 weeks to find a creator and ship the sample (source: ugcvid.io)</td></tr><tr><td>Cost shape</td><td>Single ads from $1,200. Market context only: freelancer band $500 to $3,000 per video (source: studiolist.co)</td><td>Tool prices: Arcads about $11 per finished video; Creatify about $2.73 for a 30-second ad on Standard (sources: eesel.ai; novoads.ai). Four hook variations to find one winner costs about $44 on Arcads, not $11, because retakes are charged again</td><td>Creator fee plus product shipping plus usage rights; quoted per creator. No figure is stated here because none was verified</td></tr><tr><td>Trust</td><td>The ad is honest about being AI, and the product shots are real. The trust question is answered in full in the <a href="/services/ai-video-ads/">FAQ on the AI video ads page</a></td><td>Works for testing volume; a synthetic presenter cannot give a real testimonial, and the FTC rule above applies</td><td>Highest trust, because the person is real. That is why the honest answer is a mix: AI for volume, a real creator where trust closes the sale</td></tr><tr><td>Product accuracy</td><td>Label composited from the real artwork, checked frame by frame</td><td>Same method on the UGC page, built from your own photos</td><td>The real product, filmed for real</td></tr><tr><td>Labelling</td><td>Labelled as AI on every platform, per the table above</td><td>Labelled as AI on every platform, per the table above</td><td>No AI label needed, unless AI is used in the edit</td></tr><tr><td>When not to use it</td><td>When only a real person's opinion will close the sale</td><td>When the ad needs a real testimonial, or a real person's face and voice without consent</td><td>When you need many variants fast, or the budget does not cover a shoot</td></tr></table>
  <p class="gbody">One number worth knowing: in a Harris Poll reported by ailately.com, 73 percent of people said suspected AI lowered their trust in the ad. That is the trust gap AI ads have to close, and the way to close it is honesty in the ad itself, not hiding the AI.</p>
  <p class="svc-rel"><span class="slate">Guide</span> <a href="/guides/what-an-ai-video-ad-costs/">What a finished AI video ad really costs <span aria-hidden="true">→</span></a></p>
  <p class="svc-rel"><span class="slate">Also on this site</span> <a href="/services/ai-ugc-ads/">Formats, variants and language on the AI UGC page <span aria-hidden="true">→</span></a></p>
</div></section>`,
  faq:[["Which one should I buy, an AI video ad or AI UGC?","Buy the AI video ad when the job is a brand film, a launch, or a product ad where one character or one look has to hold across every shot. Buy AI UGC when you need many short talking-head clips fast, to test hooks and angles. If you are not sure, the three-way table above is the decision tool. A single AI video ad starts at $1,200. A three-ad testing pack is $2,950, and monthly creative is $4,800 a month for 8 ads."],["Can AI UGC replace a real creator?","Not everywhere. AI UGC replaces the volume work: many variants, fast testing, no shipping, no scheduling. It cannot replace a real testimonial, because the FTC rule above forbids a synthetic presenter from posing as a real customer. The ecommerce page on this site gives the same answer: a real creator is still the right call sometimes, and the honest maker says so. The trust question is answered in full in <a href=\"/guides/do-ai-video-ads-hurt-your-brand/\">the guide on AI ads and brand trust</a>."],["Do I need to ship you my product?","No. The AI route needs no shipping. The ad is built from your product photos and your product page, and the label is composited from your real artwork. What is needed to start is in the FAQ on the AI UGC page: see \"What do you need from me to start?\""]]},
 {id:"what-an-ai-video-ad-costs",name:"What an AI video ad really costs",h1:"What an AI video ad really costs",t:"How Much Does an AI Video Ad Cost? | Hafiz Afaq",d:"Tool clips cost $0.12 to $11, but a finished AI video ad costs more. The retake maths, the done-for-you bands, and what a quote should include.",
  lede:"Tool clips cost $0.12 to $11, but a finished AI video ad costs more. The retake maths, the done-for-you bands, and what a quote should include.",
  body:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The answer first</h2><p>A tool clip costs cents. A finished ad starts at $1,200.</p></div>
  <p class="gbody">An AI tool will render a 30-second clip for $0.12 to about $11, but that is one render, not a usable ad. A single finished AI video ad from me starts at $1,200. A three-ad testing pack is $2,950 (about $983 per ad), and monthly creative is $4,800 a month for 8 ads. Every ad includes 2 revision rounds and paid-social usage for 12 months. The gap between the two prices pays for retakes, direction, human QC and rights.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>A tool will sell you a 30-second clip for $0.12</h2><p>A finished ad is not a clip.</p></div>
  <p class="gbody">That is the whole article in one line. The prices below are real, published tool prices, checked 13 Nov 2026. They are the price of one render, not the price of one usable ad. The difference between the two is retakes, revisions, direction, human QC and rights, and none of that is in the sticker price.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The tool prices, as published</h2><p>Monthly billing, USD, dated 13 Nov 2026.</p></div>
  <p class="gbody">All figures are monthly billing, USD, from the tool's own pricing page or a reviewer who opened the in-app paywall. Prices change often; the reads below are dated 13 Nov 2026.</p>
  <table class="cmp"><tr><th>Tool</th><th>Plan</th><th>What a 30-second clip costs</th><th>Source</th></tr><tr><td>JoggAI</td><td>Starter, $29 a month</td><td>About $0.12 to $0.24</td><td>adtestbench.com/tools/jogg/; prizmad.com/review/jogg-ai</td></tr><tr><td>Synthesia</td><td>Starter, $19 a month</td><td>About $0.31 to $0.43</td><td>synthesia.io/pricing, as read 5 to 10 Nov 2026</td></tr><tr><td>Creatify</td><td>Standard, $15 a month</td><td>About $2.73</td><td>novoads.ai/en/blog/best-creatify-alternatives; camclo3d.com/blog/creatify-pricing</td></tr><tr><td>Runway</td><td>Standard, $15 a month</td><td>Turbo about $3.60; Gen-4.5 about $8.64</td><td>runway.com/pricing, as read Oct 2026</td></tr><tr><td>Arcads</td><td>No public pricing page</td><td>About $11 per video</td><td>In-app paywall as reported by reviewers; arcads.ai/pricing returns a 404. eesel.ai/blog/arcads-ai-pricing</td></tr><tr><td>LongStories.ai</td><td>Pro, $59 a month</td><td>About $12.19 to $12.87 per finished minute at 1080p</td><td>techloy.com/best-ai-tool-for-long-form-video-with-consistent-characters/; longstories.ai/blog/best-ai-kids-story-video-generators</td></tr></table>
  <p class="gbody">Monthly tool subscriptions in this set run $15 to $220 a month. The cheapest clip in the table costs twelve cents. The most expensive costs about $11. Both numbers are true, and both are misleading on their own.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Why the sticker price is not the ad price: the retake maths</h2><p>Every render is charged, including the ones you throw away.</p></div>
  <p class="gbody">A tool charges for every render, including the ones you throw away. That is where the cheap clip gets expensive.</p>
  <ul class="glist"><li>Arcads: four hook variations to find one winner costs about $44, not $11. A 15-second hook costs the same as a 60-second ad, because Arcads rounds every clip up to a full minute. Source: eesel.ai/blog/arcads-ai-pricing.</li><li>Creatify bills revisions at 3 credits per 15 seconds on Starter. A revision is not free; it is another render at the same rate.</li><li>Runway charges credits for warped or unusable generations, with no automatic refund. A failed generation costs the same as a good one. Source: zemith.com/en/learn/runway-review.</li><li>The credit meter is the category's biggest complaint. Trustpilot and G2 reviews for HeyGen, Runway, JoggAI and Creatify repeat the same three lines: credits burn fast, failed renders are still charged, and plans change without notice. HeyGen ended unlimited plans on 15 May 2026. Runway ended Unlimited on 1 Jun 2026. Synthesia cut Starter from $29 to $19 in late Oct 2026.</li></ul>
  <p class="gbody">So the real question is not what one render costs. It is what one usable ad costs, after the retakes. No tool publishes that number, because it depends on how many tries your ad needs.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What the tool price does not include</h2><p>A subscription buys renders. Nothing else on this list.</p></div>
  <p class="gbody">A subscription buys renders. It does not buy any of this:</p>
  <ul class="glist"><li>Strategy and script: what the ad says, and in what order.</li><li>Direction: casting, framing, pacing, and the call to hold one character identical across every shot. See <a href=\"/services/character-lock-kit/\">the free Character Lock Kit</a>, the character-sheet template for that work.</li><li>Human QC: checking the finished ad frame by frame, including lip-sync. One test found a 0.2-second lip-sync delay cut click-through by 68 percent (airbridge.io, Mojo test).</li><li>Product accuracy: compositing the label from your real artwork so the packshot is correct, because no model keeps a label exact on its own.</li><li>Rights clarity: who owns the finished video, and where you can run it.</li><li>Revisions after the first render, platform cut-downs, and labelling the ad as AI where the platform requires it.</li></ul>
  <p class="gbody">Each of those is work a person does. A tool subscription covers none of them.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What done-for-you costs</h2><p>Other providers' published rates, not Hafiz Afaq's prices.</p></div>
  <p class="gbody">These are other providers' published rates, not Hafiz Afaq's prices. They are shown so a buyer can see the range.</p>
  <ul class="glist"><li>AI UGC ads: $50 to $300 per ad (genmagic.co).</li><li>Freelancer band: $500 to $3,000 per video (StudioList rate card, studiolist.co/guides/ai-video-production-cost-2026/).</li><li>Versely: packages from $500; cinematic from $3,500 (versely.studio).</li><li>Gisteo: service page from $1,000; 60-second brand film from $3,000 (gisteo.com/ai-video-production-services/).</li><li>Knowlify: from $5,000 a month (knowlify.com).</li></ul>
  <p class="gbody">A freelancer sits between a $15-a-month tool and a $5,000-a-month agency. That is the lane. My own prices are now published: a single AI video ad is $1,200, a three-ad testing pack is $2,950, and monthly creative is $4,800 a month for 8 ads.</p>
</div></section>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>How to compare two quotes</h2><p>Five questions before you compare any two prices.</p></div>
  <p class="gbody">Ask these five questions before you compare any two prices. The cheapest quote that answers none of them is the most expensive ad you will buy.</p>
  <ol class="glist"><li>How many revisions are included, and what counts as one?</li><li>Who owns the finished video, and where can I run it, for how long?</li><li>What happens when a render fails: who pays for the retake?</li><li>Are platform cut-downs and captions included, or charged extra?</li><li>Is the price per video or per month, and what happens after the first month?</li></ol>
</div></section>`,
  faq:[["Why is a $0.12 tool clip not a $0.12 ad?","Because the clip is one render, and an ad takes several. Retakes are charged at the same rate, revisions are charged again, and the work around the render (script, direction, QC, rights, cut-downs) is not in the subscription. Arcads is the clearest example: four hook variations to find one winner costs about $44, not $11."],["What does a done-for-you AI video ad cost?","Other providers publish $50 to $300 per AI UGC ad, $500 to $3,000 per freelance video, and $1,000 to $5,000 a month for agency packages. A single AI video ad starts at $1,200. A three-ad testing pack is $2,950, and monthly creative is $4,800 a month for 8 ads. <a href=\"/guides/ai-video-ad-vs-ai-ugc/\">AI video ad vs AI UGC: which one should you buy?</a>"],["What should a quote include?","Revisions and what counts as one, ownership and usage rights, who pays for failed renders, platform cut-downs and captions, and whether the price is per video or per month. If a quote answers none of those, it is not comparable with one that does."]]},
 {id:"do-ai-video-ads-hurt-your-brand",name:"Do AI video ads hurt your brand?",h1:"Will an AI ad hurt my brand?",t:"Do AI Video Ads Hurt Your Brand? | Hafiz Afaq",d:"The honest answer: no, not if the ad is disclosed and directed. The three rules on every client film, and when only a real person will do.",
  lede:"No, not if the ad is disclosed and directed. The risk is a bad ad, not an AI ad. What hurts a brand is a viewer who feels fooled, a fake testimonial, or a synthetic presenter posing as a real customer.",
  body:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The answer first</h2><p>No, not if the ad is disclosed and directed.</p></div>
  <p class="gbody">An AI ad does not hurt a brand on its own. What hurts a brand is a viewer who feels fooled: a face that changes mid-sentence, a label that garbles, or a presenter who claims to be a real customer and is not. The risk is a bad ad, not an AI ad. A directed ad with a locked character, a real product shot and an honest label is judged as an ad, not as a trick.</p>
  <h2 class="gsub">What actually hurts a brand</h2>
  <p class="gbody">Three things. First, drift: the character changes between shots, so the viewer stops trusting what they see. Second, fake testimonials: a synthetic presenter who poses as a real customer. The FTC Endorsement Guides treat a fake testimonial as a misleading endorsement, and the platforms can reject the ad. Third, unlabelled synthetic presenters: Meta, TikTok and YouTube all require AI-generated content to be labelled, and the EU AI Act requires the same disclosure. An ad that hides its AI is the ad that gets rejected, or believed for the wrong reason.</p>
  <h2 class="gsub">The three rules on every client film</h2>
  <ul class="glist"><li>Disclosure: the ad is labelled as AI-generated, on the platform and in the ad itself where the platform requires it.</li><li>Consent: a real person's face or voice is used only with written consent. No exceptions.</li><li>No fake person: an AI presenter is a fictional character, never presented as a real customer. The product shots stay real.</li></ul>
  <p class="gbody">The same rules are on <a href="/services/ai-video-ads/">the AI video ads page</a>, where the prices are published too: a single ad from $1,200, a three-ad testing pack $2,950, and monthly creative $4,800 a month for 8 ads.</p>
  <h2 class="gsub">What the proof shows</h2>
  <p class="gbody"><a href="/work/ultra/">ULTRA</a> keeps one bear dad and one dog identical for more than 25 clips across three minutes, and the product label is composited from the real packshot, so it stays readable in every frame. <a href="/work/ehsaan/">Ehsaan</a> is one actor playing six roles in a single film. The viewer follows the story, not the tool, when the character holds and the product is real. That is the whole point of <a href="/services/character-lock-kit/">the free Character Lock Kit</a>: the character sheets and identity marks that keep one character identical across every shot.</p>
  <h2 class="gsub">When only a real person will do</h2>
  <p class="gbody">Testimonials and founder stories. A real customer telling a real story cannot be replaced by a synthetic presenter, and it should not be. If the ad needs a real voice, a real face and a real story, the answer is a real shoot.</p>
  <p class="gbody">Start with <a href="/services/character-lock-kit/">the free Character Lock Kit</a>, or <a href="https://wa.me/923000091881" target="_blank" rel="noopener">book a 15 minute call on WhatsApp</a>.</p>
</div></section>`,
  faq:[["Can an unlabelled AI ad be rejected?","Yes. Meta, TikTok and YouTube all require AI-generated content to be labelled, and an unlabelled ad can be rejected at review. The EU AI Act also requires disclosure, with fines up to 15 million euros or 3 percent of worldwide turnover. Label the ad before it is submitted, not after it is rejected."],["Do AI ads convert?","There is no public number I can quote you, and I will not invent one. No conversion study is cited on this site, because the number would have to come from a study I can show you, and there is none here. What I can show you is the work: ULTRA holds one character for more than 25 clips, and the product stays readable in every frame. If a seller quotes you a conversion rate for AI ads, ask for the study behind it."],["Should I tell viewers the ad is AI?","Yes. Say it in the ad and label it on the platform. Viewers do not punish honesty; they punish being fooled. A label that says the ad is AI-generated costs nothing and protects the brand if a viewer asks."],["Can an AI ad use a real person's face or voice?","Only with that person's written consent. A real person's face or voice is never faked without consent, and voice cloning is not offered. An AI presenter is a fictional character."],["What does the Character Lock method change about trust?","It removes the thing viewers notice first: a character who changes between shots. The character sheets and identity marks are attached to every shot and checked frame by frame, so the viewer follows the story instead of spotting the seams."]]},
 {id:"keep-same-character-identical-ai-video",name:"How to keep the same character identical in every shot",h1:"How to keep the same character identical in every shot",t:"Keep One Character Identical in Every Shot | Hafiz Afaq",d:"The fix is not a better prompt. It is a system: the same words and the same first frame, on every clip. The method behind ULTRA: one bear dad, 25+ clips.",
  lede:"Anchor every clip twice: the same words and the same reference image as the first frame. One good clip proves nothing. The system below is the one behind ULTRA, where one bear dad and one dog hold for more than 25 clips across three minutes.",
  body:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The answer first</h2><p>Anchor every clip twice.</p></div>
  <p class="gbody">A character that drifts is not a prompt problem. It is a system problem. You can write a perfect prompt for one clip and still get a different face in the next, because every clip starts fresh. The model does not remember the last one. So you give it the same two anchors every time: the same words describing the character, and the same reference image as the first frame. The words say who the character is. The image shows it. When both anchors stay the same, the character stays the same. That is the whole system. Everything below is how to run it.</p>
  <h2 class="gsub">One page decides all twenty-five clips</h2>
  <p class="gbody">The character is defined once, before a single clip is made, on one page. The face. The outfit. Three features that mark this character and no other. The palette. One line of voice. ULTRA's bear dad has a notch in one ear. The notch is written on the sheet, so it appears in every frame. A feature left off the sheet will not survive twenty-five clips, because no one will remember to ask for it. A description kept in your head is not a lock. A page is.</p>
  <h2 class="gsub">Direct a still frame first, then animate it</h2>
  <p class="gbody">A reference image does its best work when it becomes the first frame. Google calls the feature Ingredients to Video: Veo 3.1 holds up to three reference images, for a character, a product or a scene, through the generated clip. The way to use that is to direct a still frame first and animate it second. ULTRA was built that way, from eighteen still frames, each one listing which sheets to attach, with lens, camera height and light written like a shot list, each frame then animated in short takes in Google Flow with Veo 3.1. The frame is the lock. The video follows the frame. Note: the Veo 3.1 Preview in the Gemini API was shut down in October 2026, so the workflow in this guide uses Flow, not the API. Kling sits in the same toolbox: I pick the tool per shot, not per habit.</p>
  <h2 class="gsub">Same words first, new action second</h2>
  <p class="gbody">Prompt order matters. The fixed description goes first, then the action, the camera and the setting. Keep the character description word for word the same in every prompt and let only the action change. A new description each time means a new character each time. The product follows the same rule: the ULTRA tin label was composited from the real packshot, so the label stays correct, because a generated label melts.</p>
  <h2 class="gsub">Lock the voice the same way</h2>
  <p class="gbody">The voice is chosen with the character in stage 2 and used the same way in every clip. One voice line goes on the character sheet, and every clip uses it. A voice that changes between clips breaks the character as surely as a face that changes. Voice cloning is not promised as part of this method: the voice is a chosen performance, not a copy of a real person.</p>
  <h2 class="gsub">Lock the room and the light</h2>
  <p class="gbody">A character holds when the world around them holds. ULTRA has three locations, a kitchen, a garage and a driveway, each with one motivated light: morning window light in the kitchen, low golden sun through the garage door. The location plates are locked before any clip is animated. If the room changes colour between clips, the viewer feels it before they can name it.</p>
  <h2 class="gsub">Check every frame against the sheet</h2>
  <p class="gbody">No method can promise a character will be identical in every frame. The models do not allow it. What the system promises is the check: every frame held against the sheet before delivery. On ULTRA, any frame that drifted was made again instead of kept. A drifted frame left in the film is a failed lock. Make it again.</p>
  <h2 class="gsub">When it still drifts</h2>
  <p class="gbody">When a clip drifts, make it again with the same sheet and the same first frame. A drifted frame stays out of the film even if it looks good on its own. Never patch a drift by writing a new description for it. The sheet is the authority. If one shot keeps drifting, change the shot. Never change the character to save a shot.</p>
  <p class="gbody">The same system runs a client ad: a sheet, identity marks, and a frame-by-frame check on every clip, with one person taking the ad from brief to final file. <a href="/work/ultra/">ULTRA</a> is the proof it holds across a full film: one bear dad, one golden Labrador, more than 25 clips, three minutes. The worksheet version of the same system is <a href="/services/character-lock-kit/">the free Character Lock Kit</a>, and the service version is <a href="/services/character-lock/">the Character Lock method</a>.</p>
</div></section>`,
  faq:[["Can a seed keep a character identical?","No. A seed does not guarantee the same output, so it is not the lock. The lock is the sheet and the first frame: the same words and the same reference image on every clip. If a shot drifts, make it again with the same sheet and the same first frame."],["Does this work with any AI video tool?","The system is tool-agnostic: a sheet, a first frame and a check. I pick the tool per shot, not per habit, and the sheet and first frame travel with the shot. The reference-image step in this guide uses Veo 3.1 in Flow, which takes up to three reference images."],["Does the character have to be a person?","No. The same system locks animals, products and rooms. ULTRA locks a bear, a dog and a tin. The tin label is composited from the real packshot, so it stays readable in every product shot."],["How many reference images do I need?","One strong first frame per shot is the minimum. Veo 3.1 Ingredients to Video takes up to three reference images, for a character, a product or a scene. The character sheet carries everything the images do not show."],["Where do I start?","Download the free Character Lock Kit. It is the worksheet version of this system: the character sheet, the identity marks checklist and the QC pass. Or read the Character Lock method, which is the same system run as a service."]]},
 {id:"how-long-does-an-ai-video-ad-take",name:"How long does an AI video ad take?",h1:"How long does it take, and how does hiring work?",t:"How Long Does an AI Video Ad Take? | Hafiz Afaq",d:"Most standard short ads take 1 to 3 days from an approved brief. The four stages, what you approve at each one, and what to send first.",
  lede:"Most standard short ads take 1 to 3 days from an approved brief. Four stages, with your approval at each one, and one person taking the ad from brief to final file.",
  body:`<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>The answer first</h2><p>Most standard short ads take 1 to 3 days from an approved brief.</p></div>
  <p class="gbody">A short ad is four stages: brief, cast and lock, direct, edit and QC. The brief is approved first, and the price and delivery date are fixed then, before work starts. A longer film takes longer, and the delivery date is quoted with the brief. One person takes the ad from brief to final file, so nothing waits on a handoff.</p>
  <h2 class="gsub">Stage 1: Brief</h2>
  <p class="gbody">You send the brief, a reference video you like, and your brand assets. The brief is one message the video must land, plus the format, length and deadline. I confirm the price and the delivery date before work starts. You approve: the brief and the price. Recommended: the brief is agreed the same day.</p>
  <h2 class="gsub">Stage 2: Cast and lock</h2>
  <p class="gbody">The character goes on a sheet: face, outfit, three signature features, palette, one line of voice. Locations and light are locked on plates before any clip is animated. You approve: the cast and the look. Recommended: cast and lock within 1 day.</p>
  <h2 class="gsub">Stage 3: Direct</h2>
  <p class="gbody">Start frames are directed first, each one listing which sheets to attach, with lens, camera height and light written like a shot list. Each frame is then animated in short takes. You approve: the start frames, before the full animation runs. Recommended: direct in 1 day.</p>
  <h2 class="gsub">Stage 4: Edit and QC</h2>
  <p class="gbody">Edit, captions, sound and a frame-by-frame check before delivery. Every frame is held against the character sheet, and a drifted frame is made again, not kept. You approve: the final file before delivery. Recommended: edit and QC in 1 day.</p>
  <h2 class="gsub">What to send first</h2>
  <ul class="glist"><li>The brief: the one message the video must land.</li><li>A reference video you like.</li><li>Your brand assets: logo, colours, product photos, website.</li><li>The format, length and deadline.</li></ul>
  <h2 class="gsub">Formats you get</h2>
  <p class="gbody">9:16 first, for reels and Shorts, then 4:5, 1:1 and 16:9 cut-downs from the same edit. The price is quoted with the brief, and the prices are published on <a href="/services/ai-video-ads/">the AI video ads page</a>: a single ad from $1,200, a three-ad testing pack $2,950, and monthly creative $4,800 a month for 8 ads.</p>
  <h2 class="gsub">Revisions</h2>
  <p class="gbody">Two revision rounds, one consolidated list per round against the approved brief. Extra rounds are quoted first. A rewritten brief is a new brief, quoted again.</p>
  <h2 class="gsub">Payment and rights</h2>
  <p class="gbody">50% deposit to start, the balance on delivery. Rush delivery costs 25% more. You own the finished video once paid in full, and you can run it anywhere, forever. The working files stay with me.</p>
  <h2 class="gsub">What you do not get</h2>
  <p class="gbody">Media buying is not offered. Voice cloning is not offered. You get the finished video files, ready to run on the platforms you choose.</p>
  <p class="gbody">Start with <a href="/services/character-lock-kit/">the free Character Lock Kit</a>, or <a href="https://wa.me/923000091881" target="_blank" rel="noopener">book a 15 minute call on WhatsApp</a>.</p>
</div></section>`,
  faq:[["How fast can I get a single ad?","Most standard short ads take 1 to 3 days from an approved brief. A short ad can be briefed and delivered in a day. The delivery date is quoted with the brief, before work starts."],["What slows a project down?","A rewritten brief, missing assets, or a late approval. The brief is approved first, and the price and delivery date are fixed then. A rewritten brief is a new brief, quoted again."],["How many revision rounds do I get?","Two, one consolidated list per round against the approved brief. Extra rounds are quoted first."],["When do I pay?","50% deposit to start, the balance on delivery. You own the finished video once paid in full."],["Do you buy the media?","No. Media buying is not offered. You get the finished video files, ready to run on the platforms you choose."]]}
];

const SVC_PARENT={"ehsaan":"ai-brand-films","dental":"ai-video-ads","bunn":"ai-video-ads-ecommerce","swapp":"ai-video-ads-ecommerce"};const svcFor=id=>SERVICES.find(s=>s.id===SVC_PARENT[id])||SERVICES.find(s=>s.cases.includes(id));
function caseCard(k){return `<a class="film" href="/${pathFor(k.id)}"><div class="media"><img src="${M(k.previewImg&&!k.preview?k.previewImg:k.preview?k.previewPoster:k.poster)}" alt="${esc(k.client.split(" · ")[0]+": "+k.title)}" loading="lazy"${wh(k.previewImg&&!k.preview?k.previewImg:k.preview?k.previewPoster:k.poster)}></div><span class="n">${k.num}</span><div class="shade"></div><div class="info"><span class="slate"><b>${esc(k.client.split(" · ")[0])}</b> · ${esc(k.kind)}</span><h3>${esc(k.title)}</h3><span class="go">View case study <i>→</i></span></div></a>`}
function svcPage(sv){
  const cs=sv.cases.map(id=>CASES.find(c=>c.id===id)).filter(Boolean);
  const others=SERVICES.filter(x=>x.id!==sv.id);
  return `
<div class="wrap cp-top">${crumbsHTML([["/","Home"],["/services/","Services"]],sv.name)}<a class="back" href="/services/">← All services</a></div>
<header class="wrap ip-hero">
  <div class="reveal">
    <span class="cp-num">${esc(sv.kicker)}</span>
    <h\x31>${sv.h1}</h\x31>
    <p class="logline">${esc(sv.intro)}</p>${sv.leadNote?`
    <p class="logline">${esc(sv.leadNote)}</p>`:""}
    <div class="ctas"><a class="btn btn-red" href="#contact">Start a project <span aria-hidden="true">→</span></a><a class="btn btn-ghost" href="#svc-work">See the work</a>${sv.id==="character-lock"?'<a class="btn btn-ghost" href="/services/character-lock-kit/">Download the free kit <span aria-hidden="true">↓</span></a>':sv.id==="ai-video-ads"?'<a class="btn btn-ghost" href="/services/character-lock-kit/">Keep one character identical — free Character Lock Kit <span aria-hidden="true">↓</span></a>':""}</div>
  </div>
  <div class="svc-for reveal" style="animation-delay:.12s"><span class="slate"><b>Best for</b></span><ul>${sv.forWho.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
</header>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What you get</h2><p>Every project is cast, lit, edited and mixed like a real shoot, with the same person from brief to final file.</p></div>
  <div class="finish">${sv.get.map(([b,p])=>`<div><b>${esc(b)}</b><p>${esc(p)}</p></div>`).join("")}</div>
</div></section>${sv.extraAfterGet||""}
<section class="sec" id="svc-work" style="background:var(--stage-2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Case studies</h2><p>Real projects in this format. Each one shows the brief, the assets, the prompts and the edit.</p></div>
  <div class="films svc-films">${cs.map(caseCard).join("")}</div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head"><h2>How it works</h2><p>Four stages, with your approval at each one.</p></div>
  <div class="finish">${[["1 · Brief","Your product, audience, platform and the one thing the viewer must feel."],["2 · Cast and lock","Characters, product and sets locked on sheets before any video is made."],["3 · Direct","Every shot directed with references, lens, light and continuity rules."],["4 · Edit and QC","Edit, captions, sound and a frame-by-frame check before delivery."]].map(([b,p])=>`<div><b>${b}</b><p>${p}</p></div>`).join("")}</div>
</div></section>
${sv.extraBeforeFaq||""}<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Questions about ${esc(sv.name)}</h2></div>
  <div class="faq">${sv.faq.map(([q,a])=>`<details><summary><h3>${esc(q)}</h3><span aria-hidden="true">+</span></summary><p>${faqA(a)}</p></details>`).join("")}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Other services</h2></div>
  <div class="svcs">${others.map(x=>`<a href="/${pathFor(x.id)}"><span class="slate">${esc(x.kicker.replace("Service · ",""))}</span><b>${esc(x.name)}</b><i aria-hidden="true">→</i></a>`).join("")}</div>
</div></section>`;
}

function guidePage(g){
  return `
<div class="wrap cp-top">${crumbsHTML([["/","Home"]],g.name)}<a class="back" href="/services/ai-video-ads/">← AI video ads</a></div>
<header class="wrap ip-hero">
  <div class="reveal">
    <span class="cp-num">Guide</span>
    <h\x31>${esc(g.h1)}</h\x31>
    <p class="logline">${esc(g.lede)}</p>
    <p class="byline" style="color:var(--mute);font-size:.95rem;margin-top:10px">By Hafiz Afaq, AI filmmaker and creative director, Karachi · Updated <time datetime="2026-11-26">26 November 2026</time></p>
    <div class="ctas"><a class="btn btn-red" href="#contact">Start a project <span aria-hidden="true">→</span></a><a class="btn btn-ghost" href="/services/ai-video-ads/">See the AI video ads service</a></div>
  </div>
</header>
${g.body}
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Questions</h2></div>
  <div class="faq">${g.faq.map(([q,a])=>`<details><summary><h3>${esc(q)}</h3><span aria-hidden="true">+</span></summary><p>${faqA(a)}</p></details>`).join("")}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>More on this site</h2></div>
  <p class="svc-rel"><span class="slate">Service</span> <a href="/services/ai-video-ads/">AI video ads <span aria-hidden="true">→</span></a></p>
  <p class="svc-rel"><span class="slate">Service</span> <a href="/services/ai-ugc-ads/">AI UGC ads <span aria-hidden="true">→</span></a></p>
  <p class="svc-rel"><span class="slate">Method</span> <a href="/services/character-lock/">Character Lock method <span aria-hidden="true">→</span></a></p>
  ${GUIDES.filter(x=>x.id!==g.id).map(x=>`<p class="svc-rel"><span class="slate">Guide</span> <a href="/guides/${x.id}/">${esc(x.name)} <span aria-hidden="true">→</span></a></p>`).join("")}
  ${(GUIDE_LINKS[g.id]?.s||[]).map(([h,n])=>`<p class="svc-rel"><span class="slate">Service</span> <a href="${h}">${esc(n)} <span aria-hidden="true">→</span></a></p>`).join("")}${(GUIDE_LINKS[g.id]?.c||[]).map(id=>{const c=CASES.find(x=>x.id===id);return c?`<p class="svc-rel"><span class="slate">Case study</span> <a href="/work/${c.id}/">${esc(c.client)} · ${esc(c.kind)} <span aria-hidden="true">→</span></a></p>`:""}).join("")}<p class="svc-rel"><span class="slate">Work</span> <a href="/work/">All case studies <span aria-hidden="true">→</span></a></p>
  <p class="svc-rel"><span class="slate">Guides</span> <a href="/guides/">All guides <span aria-hidden="true">→</span></a></p>
</div></section>`;
}


function kitPage(){
  return `
<div class="wrap cp-top">${crumbsHTML([["/","Home"],["/services/","Services"]],"Character Lock Kit")}<a class="back" href="#services">← All services</a></div>
<header class="wrap ip-hero">
  <div class="reveal">
    <span class="cp-num">Character Lock · Free kit</span>
    <h\x31>Character Lock Kit: the <span class="hl">free</span> PDF.</h\x31>
    <p class="logline">Keep one character identical in every shot of an AI video ad. The same method behind ULTRA, free to download.</p>
    <p class="logline">Free PDF, no email needed. The same worksheet used to lock ULTRA's bear across more than 25 clips in a 3-minute film.</p>
    <div class="ctas"><a class="btn btn-red" href="/media/character-lock-kit.pdf" download>Download the free Character Lock Kit (PDF, 4 pages) <span aria-hidden="true">↓</span></a><a class="btn btn-ghost" href="/services/character-lock/">See the method</a></div>
  </div>
  <div class="svc-for reveal" style="animation-delay:.12s"><span class="slate"><b>The kit</b></span><ul><li>PDF, 4 pages — print it, or type straight into the boxes</li><li>10 fillable fields on the character sheet</li><li>No email needed. Free to share.</li></ul></div>
</header>
<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Why this kit exists</h2><p>The kit is the working method, not a theory. The full how-to is in the guide: <a href="/guides/keep-same-character-identical-ai-video/">How to keep the same character identical in every shot</a>.</p></div>
  <div class="finish"><div><b>The problem</b><p>AI video has one problem that kills story ads. Characters drift. A face changes between shots. A shirt changes colour. A product label melts into nonsense. One clip looks fine on its own. Across more than twenty-five clips, the drift adds up to a different person by the end, and the viewer stops believing the story.</p></div><div><b>The method</b><p>Character Lock fixes it before the first frame. I lock the character before I make a single clip — one face, one outfit, one turnaround, with locked locations and light — and every shot prompt repeats those locks word for word. Nothing is animated until the locks exist. That order is what makes the method work.</p></div><div><b>The proof</b><p>ULTRA is the proof: a 3-minute story ad (3:13) with a bear dad and a golden Labrador who stay the same animals across more than 25 clips, in a kitchen, a garage and a truck. Turnaround sheets for both animals, sheets for the ULTRA tin and the old silver tin, and location plates with one motivated light each. The same method sits behind a 56-second brand film (ERASED) and a 37-second UGC testimonial ad (ORAKSER).</p></div><div><b>What you get</b><p>The kit is the working method, not a theory. Use it on your own next ad — or write to me and I will run it for you, with your approval at each stage: brief, cast and lock, direct, edit and QC.</p></div></div>
</div></section>
<section class="sec" style="background:var(--stage-2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>What’s inside the kit</h2><p>Three parts. Print the sheet, or type straight into the boxes.</p></div>
  <div class="finish"><div><b>The Character Sheet</b><p>The fill-in template. Face locks, outfit locks, turnaround reference, identity marks, props, locations and light, voice and style, and negative locks: what must never change. Print it, or type straight into the boxes.</p></div><div><b>The Prompt-Lock Checklist</b><p>The method step by step: the four stages with approval at each one, and the seven golden rules, including the one that matters most — repeat the locks word for word in every shot prompt.</p></div><div><b>Worked example: ULTRA</b><p>What was locked, the story in seven beats, and what happened behind the eighteen start frames.</p></div></div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head"><h2>Download the kit</h2><p>No email needed. Free to share.</p></div>
  <div class="ctas"><a class="btn btn-red" href="/media/character-lock-kit.pdf" download>Download the free Character Lock Kit (PDF, 4 pages) <span aria-hidden="true">↓</span></a></div>
  <p style="margin-top:12px">Also free: the <a href="/media/ai-video-quote-checklist.pdf" download>AI video quote checklist (PDF)</a>: 5 things your quote must include.</p>
  <p style="color:var(--soft);margin-top:16px">Made by Hafiz Afaq, AI filmmaker &amp; creative director in Karachi, working remotely for brands in the US, UK, Canada, Australia and the UAE. Portfolio: <a href="https://hafiz-afaq-portfolio.vercel.app/">hafiz-afaq-portfolio.vercel.app</a> · Write to me: <a href="mailto:afaqn4286@gmail.com">afaqn4286@gmail.com</a></p>
</div></section>`;
}

/* ================= IP & REGULATORY PAGE ================= */
function ipPage(){
  const areas=[
   ["01","Trademark, patent & brand protection",["Trademark search, filing and registration","Copyright, patent and design registration","Cease-and-desist notices under the Trade Marks Ordinance 2001","Service and distribution agreements","Brand-protection monitoring"],"Drafted a court-ready notice for a food brand whose name was being copied: infringement, passing off and unfair competition, seven demands and a seven-day deadline."],
   ["02","DRAP regulatory",["Establishment licences for importers and manufacturers","Product registration and enlistment dossiers","Deficiency and clarification responses","Label, claim and packaging review","Free Sale and CoPP export documents"],"Built a 189-page establishment-licence dossier ordered exactly to DRAP’s official checklist, with every page cross-linked."],
   ["03","Import, export & trade",["Import licence files and documentation","Pakistan Single Window filings","Notary and embassy attestation of foreign papers","Halal, ISO and PCSIR support","Trade-body and market research"],"Mapped which documents from a Korean principal needed notarisation and Pakistan Embassy countersignature before a DRAP filing."],
   ["04","Deep research & OSINT",["Company, founder and ownership background","Regulatory footprint from public DRAP records","Decision-maker mapping, each lead marked verified or not","Competitor and market scans","Research turned into a client-ready brief"],"Researched a manufacturer’s 2,084-product catalogue, its DRAP records and committee filings, and turned it into a three-page proposal."]];
  const cases=[
   {tag:"DRAP · Establishment licence",title:"A 189-page licence dossier, built to the checklist.",client:"Veterinary health importer with a Korean principal · name withheld",
    problem:"Documents were scattered across two countries. Some were missing, some had errors, and the foreign papers needed attestation before DRAP would accept them.",
    did:["Read the governing SRO and DRAP’s official Form-2 checklist line by line","Ordered dossier Tabs 1–12 to match checklist items 01–12, with a compliance matrix at Tab 0","Drafted 11 missing instruments, including a revised agency agreement with DRAP clauses, letters to the principal and applications to local authorities","Built a slot register showing which page is replaced by which document, who brings it and by when","Wrote a signing guide: 14 signatures, 6 initials and the notary pages on stamp paper","Issued a QC certificate that records every remaining risk in plain words"],
    stats:[["189","pages, Rev. 4"],["53","bookmarks"],["126","internal links"],["11","drafts in the action pack"]]},
   {tag:"DRAP · Advisory proposal",title:"A regulatory proposal that could only be for one company.",client:"Long-established homoeopathic manufacturer · name withheld",
    problem:"Generic DRAP pitches get ignored. The proposal had to prove we understood this company’s portfolio before asking for anything.",
    did:["Mapped a catalogue of 2,084 products across 28 product families","Read the company’s DRAP manufacturer record and its entries in a DRAP committee meeting","Tracked the April 2025 move of export certificates to Pakistan Single Window and new 2026 guidelines for homoeopathic combinations","Recommended one first step, a 4–6 week Portfolio Regulatory Health Check, instead of a long service list","Left out anything unverified: no claimed registrations, no fault-finding"],
    stats:[["2,084","products mapped"],["28","product families"],["3","page proposal"],["1","clear first step"]]},
   {tag:"Trademark · Enforcement",title:"Stopping a copied brand name in seven days.",client:"Food brand · names withheld",
    problem:"Another trader was selling the same kind of product under the client’s brand name, confusing customers and borrowing the client’s goodwill.",
    did:["Set out the client’s rights and the well-known-mark protection available","Listed each infringing act against the relevant sections of the Trade Marks Ordinance 2001","Made seven specific demands with a seven-day compliance deadline","Spelled out the civil and criminal consequences of ignoring it","Marked it without prejudice and formatted it for courier, email or WhatsApp service"],
    stats:[["7","demands"],["7","day deadline"],["2001","Trade Marks Ordinance"],["1","notice, court-ready"]]},
   {tag:"Trademark · Cross-border partnership",title:"A partner pack for a foreign IP agency.",client:"Trademark agency in China · name withheld",
    problem:"A new overseas partner wanted to send Pakistan filings, but first asked detailed questions on cost to certificate, documents, notarisation and timeline.",
    did:["Answered every question in one package: power of attorney template, application instruction form and a draft cooperation agreement","Set the full cost through to the certificate, paid in two stages tied to the official fees","Explained what notarisation the Registry accepts and what it doesn’t need","Rebuilt the final offer as a 9-page proposal in a law-firm layout with a 12–15 month timeline","Held company documents back until terms are agreed"],
    stats:[["9","page proposal"],["12–15","months to certificate"],["3","documents in the partner pack"],["1","all-in quote"]]}];
  const services=["Trademark registration","Copyright","Patent","Design registration","Company & NTN registration","Domain registration","DRAP registration","FDA registration","Pakistan Single Window","Halal certification","ISO certification","PCSIR"];
  const faqs=[["Which DRAP form is the establishment licence?","Form-1 for a manufacturer and Form-2 for an importer. The licence comes before any product filing: no product is filed until the establishment licence is in place. It is valid for five years. An importer also needs a provincial Drug Sale Licence."],["How are medical devices filed with DRAP?","Class A devices are enlisted: Form-6 for a local device and Form-6A for an imported one. Class B to Class D devices are registered: Form-7 for a local device and Form-7A for an imported one."],["What is different about homoeopathic and herbal products?","Under SRO 412(I)/2014, homoeopathic, herbal, Unani and traditional products are enlisted, not registered. Firms file Form-1 or Form-2, and products file Form-3 for general and traditional products, Form-4 for therapeutic products, and Form-5 for imported products."],["Where do medical device import filings go now?","Through the Pakistan Single Window, since DRAP's letter of 16 October 2026. The old OIES route is only a fallback for filings where the DRAP data is incomplete."],["How long does a trademark take to certificate?","In the partner-pack matter on this page, twelve to fifteen months from filing to certificate. The cost through to the certificate is set in advance, in two stages tied to the official fees."],["Who handles the IP and regulatory work?","The matters are handled through ORAKSER (Orakzai Services), an IP and regulatory practice in DHA, Karachi. The same person also makes the AI video ads, so the claims in an ad are checked against what the brand can prove before the script is written."]];
  return `
<div class="wrap cp-top">${crumbsHTML([["/","Home"]],"IP & Regulatory")}<a class="back" href="#about">← About</a></div>
<header class="wrap ip-hero">
  <div class="reveal">
    <span class="cp-num">IP &amp; Regulatory · with ORAKSER (Orakzai Services), Karachi</span>
    <h\x31>Protect the brand <span class="hl">before</span> you promote it.</h\x31>
    <p class="logline">Before I made films, I worked on the files that keep a business legal: trademarks, DRAP licences and product registrations, import and export papers, and the research behind them. I still do. It’s why my ads never promise what a brand can’t legally say.</p>
    <div class="ctas"><a class="btn btn-red" href="#contact">Discuss a matter <span aria-hidden="true">→</span></a><a class="btn btn-ghost" href="#ip-cases">See the work</a></div>
  </div>
  <div class="ip-stats reveal" style="animation-delay:.12s">
    <div><b>189</b><span>page DRAP dossier, ordered to the official checklist</span></div>
    <div><b>2,084</b><span>products mapped in one regulatory research file</span></div>
    <div><b>11</b><span>legal instruments drafted for a single filing</span></div>
    <div><b>7</b><span>day deadline in a trademark enforcement notice</span></div>
  </div>
</header>

<section class="sec" style="border-top:1px solid var(--line)"><div class="wrap ipvid">
  <div><span class="slate"><b>Brand videos for ORAKSER</b></span><h2 style="font-size:clamp(1.8rem,4vw,3rem);font-weight:600;letter-spacing:-.025em;margin:12px 0 16px">Where the two worlds meet.</h2>
    <p style="color:var(--soft);max-width:44ch">I made these AI-assisted Urdu reels for ORAKSER’s social channels. Each one tells a business owner, in under twenty seconds, why a brand with no registered trademark can be lost to someone else.</p>
    <p style="color:var(--soft);max-width:44ch;margin-top:12px">Same method as my client films: a story first, a clear hook, bold captions, and one action at the end: protect your brand.</p>
    <p style="color:var(--soft);max-width:44ch;margin-top:12px">See the film: <a href="/work/orakser/">ORAKSER — One ® on a signboard →</a></p></div>
  <figure class="ipv"><div class="player sq"><video controls playsinline preload="none" poster="${M("ip/orakser-reel-1.jpg")}" src="${M("ip/orakser-reel-1.mp4")}"></video></div><figcaption class="slate"><b>Reel 01</b> · “Apna brand” · 0:18 · Urdu</figcaption></figure>
  <figure class="ipv"><div class="player v"><video controls playsinline preload="none" poster="${M("ip/orakser-reel-2.jpg")}" src="${M("ip/orakser-reel-2.mp4")}"></video></div><figcaption class="slate"><b>Reel 02</b> · “Apna brand bachao” · 0:18 · Urdu</figcaption></figure>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Four areas I work in</h2><p>Each one comes with a real example. Client names are withheld; the work is not.</p></div>
  <div class="areas">${areas.map(([n,h,list,proof])=>`<div class="area"><span class="slate"><b>${n}</b></span><h3>${esc(h)}</h3><ul>${list.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="proof"><span class="slate">Done</span>${esc(proof)}</p></div>`).join("")}</div>
</div></section>

<section class="sec" id="ip-cases" style="background:var(--stage-2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><h2>Case files</h2><p>What the client faced, what I did step by step, and what was delivered.</p></div>
  <div class="files">${cases.map((c,i)=>`<article class="file">
    <div class="file-top"><span class="chip red">${esc(c.tag)}</span><span class="slate">File 0${i+1}</span></div>
    <h3>${esc(c.title)}</h3><p class="slate" style="margin-top:6px">${esc(c.client)}</p>
    <div class="two" style="margin-top:22px;gap:28px">
      <div><span class="slate"><b>The problem</b></span><p style="color:var(--soft);margin-top:8px">${esc(c.problem)}</p>
        <div class="fstats">${c.stats.map(([b,t])=>`<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join("")}</div></div>
      <div><span class="slate"><b>What I did</b></span><ol class="did">${c.did.map(d=>`<li>${esc(d)}</li>`).join("")}</ol></div>
    </div></article>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap two">
  <div><span class="slate"><b>Why it matters for your ads</b></span><h2 style="font-size:clamp(1.8rem,4vw,3rem);font-weight:600;letter-spacing:-.025em;margin-top:12px">The same person checks the claim and shoots the ad.</h2></div>
  <div class="finish" style="grid-template-columns:1fr">
    <div><b>Claims checked before the script</b><p>Health, safety and performance claims are tested against what the brand can prove and what the regulator allows.</p></div>
    <div><b>Labels and marks exact</b><p>Product names, logos and registered marks appear exactly as registered, in every frame.</p></div>
    <div><b>Proof that holds up</b><p>Ratings, reviews and numbers come from the brand’s own verifiable sources, never invented.</p></div>
  </div>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Services through ORAKSER</h2><p>ORAKSER (Orakzai Services) is an IP and regulatory practice in DHA, Karachi. These are the matters I work on with the team.</p></div>
  <div class="chips svc">${services.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
  <p style="color:var(--soft);margin-top:16px">I also make the AI video ads themselves — <a href="/services/ai-video-ads/">see the AI video services →</a></p>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>Questions about the regulatory work</h2><p>Forms, filings and timelines, in plain words.</p></div>
  <div class="faq">${faqs.map(([q,a])=>`<details><summary><h3>${esc(q)}</h3><span aria-hidden="true">+</span></summary><p>${faqA(a)}</p></details>`).join("")}</div>
</div></section>

<div class="wrap"><a class="next" href="#work"><div><span class="slate">Back to the creative work</span><h2>See the films</h2></div><span class="arrow" aria-hidden="true">→</span></a></div>`;
}
/* ================= ROUTER ================= */
let current=null;
/* ---- SEO: clean URLs on the public site (GitHub/Vercel build adds <meta name="clean-urls">) ---- */
const CLEAN=!!document.querySelector('meta[name="clean-urls"]');
const SITE="https://hafiz-afaq-portfolio.vercel.app/";
const ROOT=CLEAN?new URL(document.querySelector("base")?.getAttribute("href")||"./",location.href).pathname:"";
const isSvc=id=>SERVICES.some(s=>s.id===id);
const isRoute=id=>id==="ip"||id==="character-lock-kit"||isSvc(id)||CASES.some(c=>c.id===id)||GUIDES.some(g=>g.id===id);
const pathFor=id=>id==="ip"?"ip-trademark-regulatory/":id==="character-lock-kit"?"services/character-lock-kit/":isSvc(id)?`services/${id}/`:CASES.some(c=>c.id===id)?`work/${id}/`:GUIDES.some(g=>g.id===id)?`guides/${id}/`:"";
function routeFromPath(){const rel=location.pathname.slice(ROOT.length);const m=rel.match(/^work\/([\w-]+)\/?$/);if(m&&CASES.some(c=>c.id===m[1]))return m[1];if(/^ip-trademark-regulatory\/?$/.test(rel))return"ip";const sm=rel.match(/^services\/([\w-]+)\/?$/);if(sm&&(sm[1]==="character-lock-kit"||isSvc(sm[1])))return sm[1];const gm=rel.match(/^guides\/([\w-]+)\/?$/);if(gm&&GUIDES.some(g=>g.id===gm[1]))return gm[1];return null}
const SEO_T={ultra:"AI Character Story Ad for ULTRA – Case Study | Hafiz Afaq",erased:"AI Brand Film for Optimum Vision – Case Study | Hafiz Afaq",ggpod:"AI Founder Interview Video - Case Study | Hafiz Afaq",orakser:"AI UGC Testimonial Ad for ORAKSER | Hafiz Afaq",stately:"AI Set Replacement Video for Stately | Hafiz Afaq",walkin:"AI Fashion B-Roll Ad for Stately – Case Study | Hafiz Afaq",dlh:"AI Kids Educational Video Series – Case Study | Hafiz Afaq",nhis:"AI Brand Film & Logo Animation Pitch | Hafiz Afaq",sansdirty:"AI VFX Fix on Real UGC Footage – Case Study | Hafiz Afaq",sans:"AI UGC TikTok Shop Ad – Case Study | Hafiz Afaq",bunn:"AI Coffee Product Film for BUNN – Case Study | Hafiz Afaq",swifter:"AI Streetwear Spec Ad (SWIFTER) | Hafiz Afaq",dlhabc:"AI Kids Alphabet Song Video (3D) – Case Study | Hafiz Afaq",cherat:"AI Website Hero Video Loop for Cherat | Hafiz Afaq",swapp:"AI Car Rental Reel for Swapp UAE | Hafiz Afaq",ehsaan:"AI Short Film: One Actor, Six Roles | Hafiz Afaq",dental:"AI Dental Clinic Video Concept | Hafiz Afaq"};
const SEO_D={ultra:"ULTRA: one bear dad and one dog, identical across 25 clips in a 3-minute AI story ad. The brief, the Character Lock method, the tools, the result.",ggpod:"A 1:47 AI founder interview ad for an ultrasonic retainer cleaner: one face held in close-up, the product locked, cut like founder ads.",stately:"Four minutes of creator footage moved from a plain wall into a lamp-lit walnut study with AI and Python compositing, without a reshoot. Full VFX workflow.",bunn:"A 30-second AI product film for the BUNN Speed Brew Elite coffee maker, built from a real review: rush, brew, one calm sip. Cast, sets and edit inside.",sans:"A 44-second AI UGC TikTok Shop ad for the Sans Air Purifier Mini: a family-reaction story with the proof, a dusty filter, in the very first frame.",ehsaan:"Ehsaan: one actor, six roles, one face. A 2:40 AI short film that keeps every role in the family without ever standing in front of a camera.",cherat:"A 12-second seamless loop behind Cherat Packaging's new homepage: four processes, three seconds each, ending in the plant hall."};
const SEO_HOME={t:"AI Video Production Agency for Brands | Hafiz Afaq",d:"AI filmmaker making AI video ads, UGC ads, brand films and lesson series for brands in the US, UK and worldwide. 17 case studies. Single ads from $1,200."};
function seoMeta(key){
  const k=CASES.find(c=>c.id===key);
  if(k)return{t:SEO_T[k.id]||`${k.client.split(" · ")[0]} – Case Study | Hafiz Afaq`,d:SEO_D[k.id]||k.logline};
  {const sv=SERVICES.find(x=>x.id===key);if(sv)return{t:sv.t,d:sv.d}}
  {const gd=GUIDES.find(x=>x.id===key);if(gd)return{t:gd.t,d:gd.d}}
  if(key==="ip")return{t:"Trademark, DRAP & IP Research Services | Hafiz Afaq",d:"Trademark registration and brand protection, DRAP dossiers, establishment licences, import/export research and OSINT, through ORAKSER in Karachi."};
  if(key==="character-lock-kit")return{t:"Character Lock Kit — Free PDF Download | Hafiz Afaq",d:"The free Character Lock Kit: the character sheet template, the prompt-lock checklist and the ULTRA worked example. Download the PDF — no email needed."};
  return SEO_HOME;
}
function linkify(scope){
  if(!CLEAN)return;
  scope.querySelectorAll('a[href^="#"]:not(.skip)').forEach(a=>{const id=a.getAttribute("href").slice(1);if(!id)return;a.dataset.r=id;a.setAttribute("href",isRoute(id)?ROOT+pathFor(id):ROOT+"#"+id)});
  scope.querySelectorAll('a[href^="/"]').forEach(a=>{const id=routeFromHref(a.getAttribute("href"));if(id)a.dataset.r=id});
}
function routeFromHref(h){const m=h.match(/^\/(services|work|guides)\/([\w-]+)\/$/);if(m&&isRoute(m[2]))return m[2];if(h==="/ip-trademark-regulatory/")return"ip";return null}
function nav(id){
  if(isRoute(id)){if(location.pathname!==ROOT+pathFor(id))history.pushState({},"",ROOT+pathFor(id))}
  else if(current!=="home"||location.pathname!==ROOT){history.pushState({},"",ROOT)}
  go("#"+id);
}
if(CLEAN){
  document.addEventListener("click",e=>{const a=e.target.closest("a[data-r]");if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;e.preventDefault();document.getElementById("projMenu").open=false;nav(a.dataset.r)});
  addEventListener("popstate",()=>{const r=routeFromPath();go("#"+(r||""))});
}
function render(target,scrollTo){
  const firstLoad=(current===null);
  const k=CASES.find(c=>c.id===target);const isIp=target==="ip";const isKit=target==="character-lock-kit";const sv=SERVICES.find(x=>x.id===target);const gd=GUIDES.find(x=>x.id===target);
  const key=k?k.id:isIp?"ip":isKit?"character-lock-kit":sv?sv.id:gd?gd.id:"home";
  if(key!==current){
    app.innerHTML=k?casePage(k):isIp?ipPage():isKit?kitPage():sv?svcPage(sv):gd?guidePage(gd):home();
    current=key;
    const sm=seoMeta(key);document.title=sm.t;
    {const d=document.querySelector('meta[name="description"]');if(d)d.setAttribute("content",sm.d);const c=document.querySelector('link[rel="canonical"]');if(c&&CLEAN)c.setAttribute("href",SITE+pathFor(key==="home"?"":key))}
    linkify(app);
    wireVideos(app);wireLightbox(app);renderFinals();
    if(!firstLoad&&window.gtag){try{gtag("config","G-YTMJ5F7VR3",{page_path:ROOT+pathFor(key==="home"?"":key),page_title:sm.t})}catch(e){}}
    app.querySelectorAll("[data-s]").forEach(b=>b.addEventListener("click",()=>{const s=b.closest(".board-group").querySelector(".strip");s.scrollBy({left:Number(b.dataset.s)*s.clientWidth*.8,behavior:reduce?"auto":"smooth"})}));
    if(!k&&!reduce)parallax();
  }
  if(k||isIp||isKit||sv||gd){scrollTo0()}else if(scrollTo){const el=document.getElementById(scrollTo);el?el.scrollIntoView():scrollTo0()}
}
function scrollTo0(){window.scrollTo({top:0,behavior:"auto"})}
const wipe=document.getElementById("wipe"),wipeTxt=document.getElementById("wipeTxt");
function go(hash){
  const id=hash.replace(/^#/,"");
  const isCase=isRoute(id);
  const changing=(isCase?id:"home")!==current;
  if(!changing||reduce){render(isCase?id:null,isCase?null:id);return}
  wipeTxt.textContent=id==="ip"?"IP & Regulatory":id==="character-lock-kit"?"Character Lock Kit":isSvc(id)?SERVICES.find(x=>x.id===id).name:GUIDES.some(g=>g.id===id)?GUIDES.find(x=>x.id===id).name:isCase?CASES.find(c=>c.id===id).client:"Hafiz Afaq";
  wipe.className="in";
  setTimeout(()=>{render(isCase?id:null,isCase?null:id);wipe.className="out";setTimeout(()=>wipe.className="",520)},430);
}
addEventListener("hashchange",()=>{document.getElementById("projMenu").open=false;const h=location.hash.slice(1);if(CLEAN&&isRoute(h)){history.replaceState({},"",ROOT+pathFor(h))}go("#"+h)});
(()=>{const b=document.getElementById("menuBtn"),m=document.getElementById("mnav");
  const set=o=>{m.classList.toggle("open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.classList.toggle("menu-open",o)};
  b.addEventListener("click",()=>set(!m.classList.contains("open")));
  m.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
  addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  {const mq=matchMedia("(min-width:901px)"),h=e=>{if(e.matches)set(false)};mq.addEventListener?mq.addEventListener("change",h):mq.addListener&&mq.addListener(h)}
  document.getElementById("mProj").innerHTML=CASES.map(c=>`<a href="/${pathFor(c.id)}" data-r="${c.id}"><span>${c.num}</span>${esc(c.client.split(" · ")[0])}<small>${esc(c.kind)}</small></a>`).join("");
})();
document.getElementById("projList").innerHTML=CASES.map(c=>`<a href="/${pathFor(c.id)}" data-r="${c.id}"><span>${c.num}</span>${esc(c.client.split(" · ")[0])}<small>${esc(c.kind)}</small></a>`).join("");
let pxBound=false;
function parallax(){if(pxBound)return;pxBound=true;let t=0;addEventListener("scroll",()=>{if(t||current!=="home")return;t=requestAnimationFrame(()=>{t=0;const y=scrollY;if(y>900)return;document.querySelectorAll(".phone").forEach((p,i)=>p.style.translate=`0 ${-y*(i===1?.12:.06)}px`)})},{passive:true})}
{const h=location.hash.replace(/^#/,"");const isCase=isRoute(h);const pr=CLEAN?routeFromPath():null;if(CLEAN&&isCase){history.replaceState({},"",ROOT+pathFor(h))}render(isCase?h:pr,isCase||pr?null:h||null)}


/* brief builder */
(()=>{const f=document.getElementById("brief");if(!f)return;
  const O={need:["Story ad","UGC / TikTok ad","Founder interview","Product film","Lesson series","Brand protection"],fmt:["9:16","16:9","1:1","Not sure"],when:["This week","Within 2 weeks","Flexible"]};
  const D={need:0,fmt:0,when:1};
  f.querySelectorAll(".opts").forEach(box=>{const n=box.dataset.name;O[n].forEach((o,i)=>{const l=document.createElement("label");l.innerHTML=`<input type="radio" name="${n}"${i===D[n]?" checked":""}><span></span>`;l.querySelector("input").value=o;l.querySelector("span").textContent=o;box.appendChild(l)})});
  const out=document.getElementById("bOut"),mail=document.getElementById("bMail"),cp=document.getElementById("bCopy");
  const text=()=>{const v=n=>(f.elements[n].value||"").trim();const brand=v("brand")||"[your brand]",ref=v("ref");
    const need=v("need"),fmt=v("fmt"),when=v("when");
    const lines=[`Hi Hafiz, I'd like a ${need.toLowerCase()} for ${brand}.`,`Format: ${fmt}. Timing: ${when.toLowerCase()}.`];
    if(ref)lines.push(`Reference: ${ref}`);lines.push("Can you send a shot plan and the characters you'd lock first?");
    return {subject:`${need} for ${brand}`,body:lines.join("\n")}};
  const upd=()=>{const t=text();out.textContent=t.body;mail.href=`mailto:afaqn4286@gmail.com?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`};
  f.addEventListener("input",upd);f.addEventListener("change",upd);upd();
  mail.target="_blank";mail.rel="noopener";
  cp.addEventListener("click",()=>{const t=text().body;const done=m=>{cp.textContent=m;setTimeout(()=>cp.textContent="Copy for LinkedIn",1800)};
    const open=()=>window.open("https://www.linkedin.com/in/hafizafaqnasir/","_blank","noopener");
    if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(()=>{done("Copied. Opening LinkedIn…");open()}).catch(()=>{const r=document.createRange();r.selectNodeContents(out);const g=getSelection();g.removeAllRanges();g.addRange(r);done("Selected. Copy it")});
    else{const r=document.createRange();r.selectNodeContents(out);const g=getSelection();g.removeAllRanges();g.addRange(r);done("Selected. Copy it")}});
})();

/* hero theater: click a phone, it grows to centre, the page blurs */
(()=>{const th=document.getElementById("theater"),fr=document.getElementById("thFrame"),v=document.getElementById("thVid"),
  tt=document.getElementById("thT"),go=document.getElementById("thGo"),x=document.getElementById("thX");let from=null,paused=[];
  const fromT=()=>{const a=from.getBoundingClientRect(),b=fr.getBoundingClientRect();return `translate(${a.left+a.width/2-(b.left+b.width/2)}px,${a.top+a.height/2-(b.top+b.height/2)}px) scale(${a.width/b.width})`};
  function open(ph){from=ph;const d=ph.dataset;
    paused=[...document.querySelectorAll("video")].filter(e=>e!==v&&!e.paused);paused.forEach(e=>e.pause());
    v.poster=M(d.pp);v.src=M(d.play);v.muted=!("sound" in d);v.loop=!("sound" in d);tt.textContent=d.t;go.textContent=d.gol+" →";go.href=d.go;if(CLEAN){go.dataset.r=d.go.slice(1);go.href=isRoute(go.dataset.r)?ROOT+pathFor(go.dataset.r):ROOT+d.go}
    th.hidden=false;document.body.classList.add("th-open");requestAnimationFrame(()=>th.classList.add("on"));
    if(!reduce&&fr.getBoundingClientRect().width)fr.animate([{transform:fromT()},{transform:"none"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"});
    v.play().catch(()=>{});x.focus({preventScroll:true})}
  function close(){if(th.hidden)return;v.pause();th.classList.remove("on");document.body.classList.remove("th-open");
    const done=()=>{th.hidden=true;v.removeAttribute("src");v.load();paused.forEach(e=>e.play().catch(()=>{}));from&&from.focus({preventScroll:true})};
    if(reduce||!from||!from.isConnected){done();return}
    fr.animate([{transform:"none"},{transform:fromT()}],{duration:380,easing:"cubic-bezier(.4,0,.2,1)"}).onfinish=done}
  document.addEventListener("click",e=>{const ph=e.target.closest(".phone[data-play]");if(ph){e.preventDefault();open(ph)}});
  th.addEventListener("click",e=>{if(!e.target.closest(".th-box")&&e.target!==x)close()});
  x.addEventListener("click",close);go.addEventListener("click",close);
  addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  addEventListener("hashchange",close);
})();
/* sticky mobile CTA */
(()=>{const b=document.getElementById("mcta"),c=document.getElementById("contact");let inC=false;
  new IntersectionObserver(e=>{inC=e[0].isIntersecting;tick()},{threshold:.05}).observe(c);
  const tick=()=>b.classList.toggle("show",scrollY>560&&!inC);
  addEventListener("scroll",tick,{passive:true});tick();
})();
/* contact */
const reach=document.getElementById("reach");
[["LinkedIn","linkedin.com/in/hafizafaqnasir","https://www.linkedin.com/in/hafizafaqnasir/"],["Email","afaqn4286@gmail.com","afaqn4286@gmail.com"]].forEach(([k,v,cp],i)=>{const r=document.createElement("div");r.className="row";r.innerHTML=`<span class="slate">${k}</span><span class="val" id="rv${i}"></span>`;r.querySelector(".val").textContent=v;const b=document.createElement("button");b.className="copy-btn";b.type="button";b.id="rc"+i;b.textContent="Copy";b.addEventListener("click",()=>{const ok=()=>{b.textContent="Copied";setTimeout(()=>b.textContent="Copy",1500)};const sel=()=>{const s=getSelection(),g=document.createRange();g.selectNodeContents(document.getElementById("rv"+i));s.removeAllRanges();s.addRange(g);b.textContent="Selected"};navigator.clipboard?.writeText?navigator.clipboard.writeText(cp).then(ok).catch(sel):sel()});r.appendChild(b);reach.appendChild(r)});

/* ================= BACKEND: Studio (db + assets) ================= */
const safeUrl=u=>{try{if(u.startsWith("/_blob/"))return u;const x=new URL(u);return /^https?:$/.test(x.protocol)?u:""}catch{return ""}};
function renderFinals(){
  document.querySelectorAll(".finals").forEach(box=>{
    const mine=items.filter(it=>it.project===box.dataset.project);box.innerHTML="";
    if(mine.length)box.insertAdjacentHTML("beforebegin","");
    mine.forEach(it=>{const src=safeUrl(it.url||"");if(!src)return;const el=document.createElement("div");el.className="final";
      el.innerHTML=it.kind==="video"?`<video controls playsinline preload="none" src="${esc(src)}"></video>`:it.kind==="image"?`<img src="${esc(src)}" alt="${esc(it.title)}" loading="lazy">`:`<a class="watch" href="${esc(src)}" target="_blank" rel="noopener">▶ Watch: ${esc(it.title)}</a>`;
      el.insertAdjacentHTML("beforeend",`<div class="meta"><span class="slate"><b>More from this project</b> · ${esc(it.title)}</span></div>`);box.appendChild(el)})});
  renderStudioList();
}
function renderStudioList(){
  if(!canEdit)return;const list=document.getElementById("studioList");
  list.innerHTML=items.length?'<span class="slate"><b>Published</b></span>':'<span class="slate">Nothing added yet.</span>';
  items.forEach(it=>{const row=document.createElement("div");row.className="item";row.innerHTML=`<span>${esc(it.project)} · ${esc(it.title)}</span>`;
    const del=document.createElement("button");del.type="button";del.textContent="Remove";
    del.addEventListener("click",async()=>{if(!del.classList.contains("sure")){del.classList.add("sure");del.textContent="Confirm";setTimeout(()=>{del.classList.remove("sure");del.textContent="Remove"},3000);return}
      del.disabled=true;try{await db.doc("reels/"+it.id).delete();if(it.assetId&&assets)await assets.delete(it.assetId).catch(()=>{})}catch{del.disabled=false;del.textContent="Failed"}});
    row.appendChild(del);list.appendChild(row)});
}
(async()=>{
  if(!window.claude?.use)return;
  db=await claude.use("db");
  if(db)db.collection("reels").orderBy("createdAt","asc").onSnapshot(s=>{items=s.docs.map(d=>({id:d.id,...d.data()}));renderFinals()},()=>{});
  const user=await claude.use("user");canEdit=(await user?.canEdit())??false;
  if(!canEdit||!db)return;
  assets=await claude.use("assets");
  const sel=document.getElementById("fProject");CASES.forEach(c=>{const o=document.createElement("option");o.value=c.id;o.textContent=c.num+" · "+c.client;sel.appendChild(o)});
  const btn=document.getElementById("studioBtn"),panel=document.getElementById("studio");btn.hidden=false;panel.hidden=false;
  btn.addEventListener("click",()=>{const k=CASES.find(c=>c.id===current);if(k)sel.value=k.id;panel.classList.add("open")});
  document.getElementById("studioClose").addEventListener("click",()=>panel.classList.remove("open"));
  if(!assets)document.getElementById("fFile").disabled=true;
  renderStudioList();
  document.getElementById("addForm").addEventListener("submit",async e=>{e.preventDefault();
    const st=document.getElementById("fStatus"),sub=document.getElementById("fSubmit");
    const project=sel.value,title=document.getElementById("fTitle").value.trim(),file=document.getElementById("fFile").files[0],link=document.getElementById("fUrl").value.trim();
    if(!file&&!link){st.textContent="Choose a file or paste a link.";return}
    if(file&&file.size>20*1024*1024){st.textContent="That file is over 20 MB. Compress it, or paste a link instead.";return}
    sub.disabled=true;
    try{let doc={project,title,createdAt:Date.now()};
      if(file){st.textContent="Uploading…";const r=await assets.upload(file);doc={...doc,kind:file.type.startsWith("video")?"video":"image",url:r.url,assetId:r.id}}
      else{if(!safeUrl(link))throw new Error("bad link");doc={...doc,kind:"link",url:link}}
      await db.collection("reels").add(doc);st.textContent="Added. It’s live on the case page.";e.target.reset();sel.value=project;
    }catch(err){st.textContent=err?.message==="bad link"?"That link should start with https://":"Couldn’t save it ("+(err?.code||"error")+"). Try again in a moment."}
    sub.disabled=false});
})();
linkify(document);
