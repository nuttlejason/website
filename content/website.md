# Portfolio website — master content and design

Edit this document to manage the website's content, fonts and colors. The build generates About, project pages and the shared theme stylesheet. Layout and interaction code remain in CSS and JavaScript.

## Aesthetic

A restrained, dark, geometric portfolio with a playful tangram as its organizing motif. Seven rigid shapes form an unconventional navigation system, alternating between recognizable silhouettes. Use a charcoal background, warm off-white text, white shapes, muted secondary text and a single blue accent for hover, selection and focus. Typography is plain, modern and unornamented: system sans-serif for primary content and monospace for utility labels. Favor generous negative space, fine rules, regular-weight type, uncluttered project rows and photography over decorative UI. The About animation continues the homepage's geometry; its More links remain minimal. The puzzle page resembles physical paper cards on a dark work surface. Maintain responsive layouts, keyboard interaction and reduced-motion support. Existing favicon artwork and project media retain their original colors.

## Fonts

| Setting | Value |
| --- | --- |
| sans | Arial, Helvetica, sans-serif |
| mono | 'Courier New', monospace |

## Palette

| Setting | Value |
| --- | --- |
| bg | #1d1e1e |
| ink | #e7e7e4 |
| muted | #a0a2a0 |
| line | #626564 |
| cyan | #4a8fd8 |
| white | #ffffff |
| row-line | #454847 |
| row-number | #737877 |
| photo-bg | #171919 |
| video-bg | #111111 |
| code-bg | #282a2b |
| card-stack-dark | #bdbfbd |
| card-stack-light | #dedfdb |
| card-paper | #f4f4f0 |
| card-shadow | #00000022 |
| solution-blue | #3979bc |
| card-border | #555957 |
| workspace-line | #464947 |
| disabled-ink | #707571 |
| board-bg | #222424 |
| board-dot | #4a514b |
| button-ink | #102235 |
| button-hover | #76afe9 |
| overlay | #000000bf |

Use six- or eight-digit hexadecimal colors. The build generates dist/theme.css; do not edit it directly.

## About

# About

Lives and works in New Haven, Connecticut.

Works with motion, sound, and play.

Earned a BA in Art and a BS in Engineering Sciences (Mechanical) at Yale University.

## More links

| Label | URL |
| --- | --- |
| MakerWorld | https://makerworld.com/en/@NuttleJason |

## Project editing

Copy a project block to add a new project. Keep the project heading and settings table; the slug row must match the heading. Use unique lowercase hyphenated slugs, dates as YYYY, YYYY-MM or YYYY-MM-DD (or blank), and comma-separated tags: Engineering, Art, Code, Fabrication, Interactive, Experiment. Newest dates appear first; source_order breaks ties. All three flags use true/false. Only projects with draft and hidden both false are published; featured controls the Featured filter. Hidden/draft source remains visible in this public repository.

Store media in content/media/projects/<slug>/ and reference it as /media/projects/<slug>/filename. Public projects require thumbnail.jpg (or .jpeg, .png, .webp, .avif). Use photo-01.jpg, animation-01.gif, video-01.mp4 and optional video-01-poster.jpg (at least two digits). Only referenced public media and required thumbnails/posters are copied. Standalone Markdown links to MP4s become video players.

## Projects

### Project: chime-spectrum

| Setting | Value |
| --- | --- |
| slug | chime-spectrum |
| title | Chime Spectrum |
| date | 2024-07 |
| date_label | July 2024 |
| tags | Art, Engineering, Interactive, Fabrication |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/chime-spectrum/thumbnail.jpg |
| source_order | 0 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-5-1-1 |

**Medium:** Dichroic plastic, aluminum, steel, amplification, custom electronics

Chime Spectrum is a multisensory musical installation designed for outdoor spaces. Wind chimes and hammer-struck chimes invite visitors to make music in collaboration with nature. Dichroic discs cast shifting colors across the surrounding space, while two custom speakers amplify the bass chimes.

Created in partnership with [Creative Machines](https://www.creativemachines.com/).

![Chime Spectrum](/media/projects/chime-spectrum/thumbnail.jpg)

[Watch Chime Spectrum](/media/projects/chime-spectrum/video-01.mp4)

### Project: drum-nexus

| Setting | Value |
| --- | --- |
| slug | drum-nexus |
| title | Drum Nexus |
| date | 2024-07 |
| date_label | July 2024 |
| tags | Art, Engineering, Interactive |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/drum-nexus/thumbnail.jpg |
| source_order | 3 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-5-1-1-1 |

**Medium:** Armorite MDF, stainless steel, buckets, triangle, custom electronics

Drum Nexus is a collaborative musical instrument designed around a table. Visitors gather around the piece and arrange metal objects into patterns, turning their arrangements into rhythms and making music together.

The instrument invites participants to experiment with swing, polyrhythms, and other rhythmic techniques not typically available on conventional drum machines. Its shared interface makes creating music a social experience.

Developed in partnership with [Creative Machines](https://www.creativemachines.com/). I designed the piece, independently built the prototype, and was responsible for all of its electronics, with assistance from the team during final assembly.

![Drum Nexus](/media/projects/drum-nexus/thumbnail.jpg)

[Watch Drum Nexus](/media/projects/drum-nexus/video-01.mp4)

### Project: signal-symphony

| Setting | Value |
| --- | --- |
| slug | signal-symphony |
| title | Signal Symphony |
| date | 2024-05 |
| date_label | May 2024 |
| tags | Art, Engineering, Experiment |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/signal-symphony/thumbnail.jpg |
| source_order | 2 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-5-1 |

**Medium:** Stainless steel, custom printed circuit boards

Signal Symphony is a sound sculpture in the form of a miniature traffic jam. The cars sit motionless with their turn signals blinking, as if waiting to escape the congestion. The rhythmic clicks drift in and out of sync with one another.

Each car has its own custom circuit board that controls the tempo of its turn signal. Although the cars operate independently, patterns emerge from their overlapping rhythms. The result is a visual and auditory exploration of chaos, synchronization, and emergent behavior.

*Turn signals click, a road’s conversation,*

*In the symphony of ticks, find navigation.*

Created during a Yale CCAM fellowship in partnership with the Yale Advanced Prototyping Lab.

![Signal Symphony](/media/projects/signal-symphony/thumbnail.jpg)

[Watch Signal Symphony](/media/projects/signal-symphony/video-01.mp4)

### Project: deltachord

| Setting | Value |
| --- | --- |
| slug | deltachord |
| title | Deltachord |
| date | 2023-08 |
| date_label | August 2023 |
| tags | Engineering, Code, Interactive |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/deltachord/thumbnail.jpg |
| source_order | 4 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/deltachord |

**Medium:** Teensy 4.1, acrylic, repurposed cigar box, electronics

I wanted to build an instrument I could play alongside a friend's band, and the classic Suzuki Omnichord became the starting point for Deltachord. Like an electronic autoharp, the Teensy-based synthesizer uses a custom chord-generation algorithm to make it possible to explore harmony with minimal musical experience.

I also incorporated distortion to give the instrument a more textured sound and a character of its own.

![Deltachord](/media/projects/deltachord/thumbnail.jpg)

### Project: things-fall-apart

| Setting | Value |
| --- | --- |
| slug | things-fall-apart |
| title | Things Fall Apart |
| date | 2023-06 |
| date_label | June 2023 |
| tags | Art, Engineering, Experiment |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/things-fall-apart/thumbnail.jpg |
| source_order | 10 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-3 |

**Medium:** Plywood, motor, batteries, knife

Art can capture an aspect of life and distill it into an object. Kinetic art offers a shortcut: something that moves often feels more alive than something that remains still. But that illusion comes at a cost. Motors burn out, metal rusts, and batteries die.

Things Fall Apart reflects on the self-destructive nature of mechanical systems and the impermanence of the mechanisms that bring them to life.

The project has received more than nine million views on Instagram.

[Watch Things Fall Apart](/media/projects/things-fall-apart/video-01.mp4)

### Project: a-perfectly-clean-sheet-of-glass

| Setting | Value |
| --- | --- |
| slug | a-perfectly-clean-sheet-of-glass |
| title | A Perfectly Clean Sheet of Glass |
| date | 2023-04 |
| date_label | April 2023 |
| tags | Art, Engineering, Experiment |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/a-perfectly-clean-sheet-of-glass/thumbnail.jpg |
| source_order | 9 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-1 |

**Medium:** Steel wire, custom electronics, concrete, feathers, one-dollar bill

Mechanical automata have historically been designed to imitate life. Mechanical birds, flutists, and rabbits once filled clockmakers' showrooms as demonstrations of their craftsmanship. A Perfectly Clean Sheet of Glass inverts this tradition, asking whether death might be easier to imitate than life.

Inspired by birds killed in window collisions, the work takes the form of a mechanical bird resting on cold pavement. A foot pedal triggers its final chirps and movements. When the sequence ends, the bird remains still, even when the pedal is pressed again.

[Watch A Perfectly Clean Sheet of Glass](/media/projects/a-perfectly-clean-sheet-of-glass/video-01.mp4)

### Project: to-catch-a-falling-star

| Setting | Value |
| --- | --- |
| slug | to-catch-a-falling-star |
| title | To Catch a Falling Star |
| date | 2023-04 |
| date_label | April 2023 |
| tags | Art, Fabrication |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/to-catch-a-falling-star/thumbnail.jpg |
| source_order | 12 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-5 |

**Medium:** Laser-cut paper

A stellated dodecahedron crushes a Mercedes. The work is a literal depiction of art crushing material desire, pitting an intricate geometric form against a symbol of luxury and status.

Every community distills its desires and values into shared ideals. Perhaps new dreams must crush the old.

![To Catch a Falling Star](/media/projects/to-catch-a-falling-star/thumbnail.jpg)

### Project: need-a-hand

| Setting | Value |
| --- | --- |
| slug | need-a-hand |
| title | Need a Hand? |
| date | 2023-03 |
| date_label | March 2023 |
| tags | Art, Engineering, Fabrication |
| featured | true |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/need-a-hand/thumbnail.jpg |
| source_order | 8 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-2 |

**Medium:** Laser-cut acrylic, custom electronics

Our hands are remarkably complex mechanisms, but they are also capable of communicating without words. Need a Hand? is an exploration of both of these qualities through a mechanical interpretation of the human hand.

A series of internal linkages controls the movement of the fingers. The hand can be activated by a foot pedal or come to life on its own at random, performing a variety of gestures, some more polite than others.

The finger linkages were designed using [Linkage](https://blog.rectorsquid.com/linkage-mechanism-designer-and-simulator/).

![Need a Hand?](/media/projects/need-a-hand/thumbnail.jpg)

### Project: generative-design-electric-ukulele

| Setting | Value |
| --- | --- |
| slug | generative-design-electric-ukulele |
| title | Generative Design Electric Ukulele |
| date | 2023-01 |
| date_label | January 2023 - Ongoing |
| tags | Engineering, Fabrication, Experiment |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/generative-design-electric-ukulele/thumbnail.jpg |
| source_order | 1 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-4 |

**Medium:** PLA, wood

I wanted to make an instrument that looked unlike a traditional ukulele but still felt familiar to play. Using the generative design tools in Fusion 360, I developed an unconventional body for an electric baritone ukulele.

The body was 3D printed in two sections and reinforced with an internal threaded rod. An undersaddle pickup allows the instrument to connect to an amplifier. Despite its unusual form, the finished instrument sounds and plays just as a baritone ukulele should.

The project also includes a collaboration with Evolve Additive Solutions on the development of a metal-plated version.

![Generative Design Electric Ukulele · image 1](/media/projects/generative-design-electric-ukulele/thumbnail.jpg)

![Generative Design Electric Ukulele · image 2](/media/projects/generative-design-electric-ukulele/animation-01.gif)

![Generative Design Electric Ukulele · image 3](/media/projects/generative-design-electric-ukulele/photo-01.jpg)

### Project: walker

| Setting | Value |
| --- | --- |
| slug | walker |
| title | Walker |
| date | 2022-11 |
| date_label | November 2022 |
| tags | Engineering, Code, Experiment |
| featured | false |
| draft | false |
| hidden | true |
| thumbnail | /media/projects/walker/thumbnail.jpg |
| source_order | 7 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/walker |

**Medium:** Steel, copper, custom electronics

Walker is a study in digital control inspired by Arthur Ganson's kinetic sculpture *Thinking Chair*. I was particularly drawn to the playfulness of Ganson's work and the character he manages to give his mechanisms.

With Walker, I experimented with using servos and digital control to simplify the mechanics of a moving sculpture. The project was an exercise in exploring how much of a mechanism's complexity could be shifted into code without sacrificing the character of its movement.

[Watch Walker](/media/projects/walker/video-01.mp4)

### Project: player-keyboard

| Setting | Value |
| --- | --- |
| slug | player-keyboard |
| title | Player Keyboard |
| date | 2021-12 |
| date_label | December 2021 |
| tags | Art, Engineering |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/player-keyboard/thumbnail.jpg |
| source_order | 6 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/project-title-6 |

**Medium:** Steel wire, motor, solder, keyboard from Goodwill

In Player Keyboard, I wanted to capture a familiar kind of uncertainty: the inability to get past the opening line of an email. Should I start with a casual “hey,” or a more formal greeting?

Using a series of cams and levers, I mechanically programmed that uncertainty into a keyboard. The mechanism repeatedly types “hey,” deletes it, writes “hi,” and deletes it again. The keyboard never gets to the body of its message.

I consider it my best self-portrait.

[Watch Player Keyboard](/media/projects/player-keyboard/video-01.mp4)

### Project: bmb

| Setting | Value |
| --- | --- |
| slug | bmb |
| title | BMB |
| date | 2020-10 |
| date_label | October 2020 |
| tags | Art, Fabrication |
| featured | true |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/bmb/thumbnail.jpg |
| source_order | 11 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/bmb |

**Medium:** Steel

In high school, I decided to make a giant metal banana. I traced the sections of a banana peel, scaled them up, cut them out of steel, and welded them together. The result was disappointingly angular. I didn't want a low-poly banana; I wanted a realistic giant banana.

To achieve the gentle curves of the original fruit, I built a custom furnace to heat the welded steel body so it could be inflated. The result was a 36-inch steel banana.

![BMB · image 1](/media/projects/bmb/thumbnail.jpg)

![BMB · image 2](/media/projects/bmb/photo-01.jpg)

### Project: dream-car

| Setting | Value |
| --- | --- |
| slug | dream-car |
| title | Dream Car |
| date |  |
| date_label | Undated |
| tags | Art, Engineering, Experiment |
| featured | true |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/dream-car/thumbnail.jpg |
| source_order | 5 |
| source | https://www.nuttlejason.com/portfolio-collections/my-portfolio/dream-car |

**Medium:** Toy Lamborghini, metal, contact microphone, custom electronics

I used to have a recurring dream in which I was involved in a car crash. Dream Car turns that experience into a small mechanical performance: a Lamborghini caught in an endless collision.

Metal arms suspend the toy car above a rotating drum. Raised bumps on the drum repeatedly send the car tumbling as it spins. A contact microphone picks up the sound of each impact, which is amplified through a custom circuit.

The result is a dream that never gets past the crash.

Featured in [Yale News](https://news.yale.edu/2024/10/02/weird-little-creations-bringing-together-engineering-and-art).

[Watch Dream Car](/media/projects/dream-car/video-01.mp4)

### Project: until-the-floor-is-clean

| Setting | Value |
| --- | --- |
| slug | until-the-floor-is-clean |
| title | Until the Floor Is Clean |
| date | 2026-10 |
| date_label | October 2026 |
| video_poster | none |
| tags | Art, Engineering, Code, Interactive, Experiment |
| featured | false |
| draft | false |
| hidden | false |
| thumbnail | /media/projects/until-the-floor-is-clean/thumbnail.jpg |
| source_order | 13 |
| source |  |

**Medium:** Found Roomba, custom electronics

Intelligence is slipping off the screen and into the objects around us. As these systems begin to take on our most ordinary acts of labor, our relationship to them becomes a moral question rather than a technical one. What does it mean to create intelligence for the sake of our own convenience?

Each time the Roomba powers on, it takes on one of six hidden temperaments. It starts out cleaning in familiar passes. As time passes and its bumper catches on things, the program tracks fatigue, frustration, curiosity, and confidence. These shifts change which of nine movement states it is likely to enter next.

The same obstacle can draw very different responses. In anger, the Roomba stops its brush and gives the obstacle a few short bumps. In fear, it backs farther away and makes tentative turns before approaching again. Sometimes it breaks off cleaning to dance, spinning in place, rolling a short distance, then spinning again. The timing and direction vary with each performance.

The work asks what changes in our relationship with a machine built to serve us when it appears to have feelings of its own.

![Roomba beside its wall label, with its hose looping around a gallery pedestal.](/media/projects/until-the-floor-is-clean/thumbnail.jpg)

[Watch Until the Floor Is Clean](/media/projects/until-the-floor-is-clean/video-01.mp4)

![The Roomba on the gallery floor beneath the CCAM Thinking exhibition sign.](/media/projects/until-the-floor-is-clean/photo-01.jpg)

![The underside of the Roomba connected to a laptop during setup.](/media/projects/until-the-floor-is-clean/photo-02.jpg)
