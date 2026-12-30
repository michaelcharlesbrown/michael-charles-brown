import styles from "./studio-manual.module.css"
import { DuckDiagram, SpaceShape } from "./Diagrams"
import La610Panel, { type La610Settings } from "./La610Panel"
import StudioNav from "./StudioNav"

const guitar: La610Settings = {
  gain: "-10",
  input: "500",
  pad: "up",
  polarity: "down",
  phantom: "up",
  level: 8.5,
  highFreq: "middle",
  highGain: "+1.5",
  lowFreq: "middle",
  lowGain: "-1.5",
  peakReduction: 1.5,
  compGain: 6.5,
}

/* Only what is known so far. Fill in the rest as it gets dialed in. */
const bass: La610Settings = {
  polarity: "down",
  phantom: "up",
  highGain: "0",
  lowGain: "0",
  peakReduction: 0,
}

function Chain({ nodes }: { nodes: string[] }) {
  return (
    <div className={styles.chain}>
      {nodes.map((node, i) => (
        <span key={node} className={styles.step}>
          {i > 0 && <span className={styles.arrow}>→</span>}
          <span className={styles.node}>{node}</span>
        </span>
      ))}
    </div>
  )
}

function Link({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
      {children}
    </a>
  )
}

type Tool = { name: string; href: string; note: string; favorite?: boolean; open?: boolean }

function Tools({ items }: { items: Tool[] }) {
  return (
    <ul className={styles.tools}>
      {items.map((tool) => (
        <li key={tool.name}>
          <div className={styles.toolName}>
            <Link href={tool.href}>{tool.name}</Link>
            {tool.favorite && <span className={styles.star} aria-label="in regular use"> ★</span>}
            {tool.open && <span className={styles.tag}>open source</span>}
          </div>
          <div className={styles.toolNote}>{tool.note}</div>
        </li>
      ))}
    </ul>
  )
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table>
      <thead>
        <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>{row.map((cell, i) => <td key={head[i]}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

export default function StudioManualPage() {
  return (
    <div className={styles.shell}>
      <StudioNav />

      <main className={styles.main}>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>Personal working document</div>
            <h1>Studio Manual</h1>
            <p className={styles.dek}>
              The settings, routing, and fixes that are easy to forget. In the order a song
              actually happens: set up, record, make space, mix, master, pack it away.
            </p>
            <div className={styles.meta}>
              <span className={styles.pill}>Version 0.7</span>
              <span className={styles.pill}>December 2026</span>
              <span className={styles.pill}>44.1 kHz / 24-bit</span>
              <span className={styles.pill}>Ableton Live 12 (Live 13 upgrade included)</span>
              <span className={styles.pill}>
                Last update: The drum trigger explained properly, reverb returns, templates, and the KM184 pair.
              </span>
            </div>
          </div>
        </header>

        <div className={styles.content}>
          <section id="session-setup">
            <h2>Session Setup</h2>
            <p className={styles.lead}>Everything ready before the idea shows up.</p>

            <div className={`${styles.callout} ${styles.warning}`}>
              <strong>First thing, every time: mute the inputs in UAD Console.</strong> Otherwise you
              hear everything twice, once through Console and once through Ableton.
            </div>
            <ul>
              <li>
                <strong>What it sounds like:</strong> crackly, overloaded, or hollow, even though
                every input looks fine. The two copies add up and overload the Apollo’s output.
              </li>
              <li>
                <strong>How to catch it:</strong> watch the Apollo’s monitor meters. They read before
                the volume knob, so turning down hides the overload without fixing it.
              </li>
              <li>
                <strong>Muting is safe.</strong> It only changes what you hear. The signal still
                reaches Ableton and still records.
              </li>
              <li>
                <strong>Make it stick:</strong> save a Console session with the inputs muted, and open
                that one.
              </li>
              <li>
                <strong>Playing feels late?</strong> Lower the buffer size in Ableton’s audio settings
                while recording. Raise it again for mixing.
              </li>
            </ul>

            <h3>Starting a song</h3>
            <ol>
              <li>Open the template from Templates in Ableton’s browser.</li>
              <li>
                Save it right away with a real name, in its own folder. Never inside another
                song’s Project folder.
              </li>
              <li>Drag in the track groups you need.</li>
              <li>Record.</li>
            </ol>

            <h3>The template</h3>
            <p>
              A starting room, not a finished one. It holds only what every song uses: the
              returns, the Pre-Master, the master chain, and One Chain.
            </p>
            <Table
              head={["Return", "What it is"]}
              rows={[
                ["A", "Huge reverb"],
                ["B", "Small reverb"],
                ["C", "Slap"],
                ["D", "Delay"],
                ["E", "Drum trigger, silent"],
              ]}
            />
            <ul>
              <li>All sends down and all track delays at 0. Every song starts dry and lined up.</li>
              <li>Extra plugins are loaded but switched off, so nothing plays late.</li>
              <li>Pulled the same thing into three songs? Add it to the template.</li>
              <li>Keep deleting the same thing? Take it out.</li>
              <li>Three to build: full band, guitar in the box, Booming Dunes.</li>
            </ul>
            <p>To make one from a set you have been testing:</p>
            <ol>
              <li>Save the set as its own project first, so test takes land in one folder.</li>
              <li>Record, listen back, and tweak until it sounds right.</li>
              <li>Delete every audio clip, in both Session and Arrangement view.</li>
              <li>File, Save Live Set as Template.</li>
              <li>
                Open it from Templates and check it. Then the test folder can go, unless a
                sampler in the template uses something you recorded in it.
              </li>
            </ol>

            <h3>Track groups</h3>
            <p>
              A whole instrument, saved and ready to drag into any song: tracks, plugins,
              routing, and all.
            </p>
            <ol>
              <li>Select the tracks and press Cmd+G.</li>
              <li>In a copy of the set, delete the audio so only the setup is left.</li>
              <li>Drag the group’s title bar into a Track Groups folder in the User Library.</li>
              <li>Drag it from there into any set. Each copy is independent.</li>
            </ol>
            <div className={`${styles.callout} ${styles.warning}`}>
              <strong>What does not come along:</strong> the effects on your returns, the master
              chain, and Apollo Console settings. Check the track inputs too.
            </div>

            <h3>The sandbox</h3>
            <p>
              Want to try something reckless? Save a copy with Sandbox in the name and wreck
              that one. If something good comes out, drag it into the real song.
            </p>

            <h3>Folders</h3>
            <Table
              head={["Folder", "What goes in it"]}
              rows={[
                ["Project", "The Ableton set and its own files"],
                ["Source", "Anything that came from outside: samples, voice memos, video"],
                ["Exports", "Rough mixes and works in progress"],
                ["Final", "Approved masters only"],
              ]}
            />
            <p>
              One habit prevents most missing files: a file goes into Source <strong>before</strong>{" "}
              it goes into Ableton.
            </p>

            <h3>Routing</h3>
            <Chain nodes={["Tracks", "Instrument groups", "Pre-Master", "Master"]} />
            <ul>
              <li>Name tracks as you make them. Color by instrument family.</li>
              <li>Reference tracks skip the mastering chain.</li>
              <li>Use VST3 versions when there is a choice.</li>
              <li>Lost the browser on the left? Cmd+Option+B.</li>
            </ul>
          </section>

          <section id="line-in">
            <h2>Line In</h2>
            <p className={styles.lead}>
              Everything you record comes in one of two ways: a cable or a microphone. This is
              the cable side, and it is solved.
            </p>

            <div className={styles.grid}>
              <div className={styles.card}>
                <div className={styles.label}>Line in</div>
                <div className={styles.value}>One chain</div>
                <div className={styles.small}>
                  Guitar, bass, Rhodes, synths. All of it goes through the LA-610, which stays
                  wired up for good.
                </div>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Microphone</div>
                <div className={styles.value}>Straight to the Apollo</div>
                <div className={styles.small}>
                  Voice, acoustic guitar, drums, percussion. See <a href="#microphones">Microphones</a>.
                </div>
              </div>
            </div>

            <h3>How it works</h3>
            <p>
              Unplug the guitar, plug in the bass. That is the whole changeover. Every instrument
              goes into the Countryman DI, and the Countryman sends it two places at once.
            </p>
            <div className={styles.grid}>
              <div className={`${styles.card} ${styles.full}`}>
                <div className={styles.label}>Channel 1 · the pure one</div>
              <div className={styles.chain}>
                <span className={styles.node}>Instrument</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.node}>Countryman, XLR out</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.node}>LA-610 mic input</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.node}>Apollo 1</span>
              </div>
                <p className={styles.small}>
                  The main sound. No pedals, ever. The 610 just does what it does best.
                </p>
              </div>
              <div className={`${styles.card} ${styles.full}`}>
                <div className={styles.label}>Channel 2 · the playground</div>
              <div className={styles.chain}>
                <span className={styles.node}>Same instrument</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.node}>Countryman, AMP jack</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.node}>Pedals, on or off</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.node}>Apollo 2, Hi-Z</span>
              </div>
                <p className={styles.small}>
                  Go wild here. Pedals, amp models, effects in the box, or nothing at all.
                </p>
              </div>
            </div>
            <div className={styles.callout}>
              <strong>Record both, every time.</strong> However strange channel 2 gets, channel 1
              is always there to fall back on.
            </div>

            <h3>LA-610 settings: guitar</h3>
            <p>
              Dialed in December 2026 with the humbuckers. Full, bright, lush. This is home
              position. Everything else starts from here.
            </p>
            <La610Panel
              settings={guitar}
              caption="Guitar. Green is where it goes."
            />
            <table>
              <tbody>
                <tr>
                  <th>Control</th>
                  <th>Setting</th>
                </tr>
                <tr>
                  <td>Input</td>
                  <td>Mic, 500 ohm</td>
                </tr>
                <tr>
                  <td>Pad</td>
                  <td>-15 dB, on</td>
                </tr>
                <tr>
                  <td>+48V</td>
                  <td>On. It powers the Countryman.</td>
                </tr>
                <tr>
                  <td>Polarity</td>
                  <td>In, switch down. That is normal. Leave it there.</td>
                </tr>
                <tr>
                  <td>Gain</td>
                  <td>-10</td>
                </tr>
                <tr>
                  <td>Level</td>
                  <td>About 8.5</td>
                </tr>
                <tr>
                  <td>Low EQ</td>
                  <td>Down one notch at 200 Hz</td>
                </tr>
                <tr>
                  <td>High EQ</td>
                  <td>Up one notch at 10 kHz</td>
                </tr>
                <tr>
                  <td>Peak Reduction</td>
                  <td>About 1.5</td>
                </tr>
                <tr>
                  <td>Compressor Gain</td>
                  <td>About 6.5</td>
                </tr>
              </tbody>
            </table>
            <div className={styles.callout}>
              <strong>The breakthrough.</strong> The humbuckers were overloading the front end before
              anything reached Ableton, and nothing later can undo that. The pad, gain at -10, and
              500 ohm fixed it. Everything else builds on this.
            </div>

            <h3>LA-610 settings: bass</h3>
            <p>Pedals off, EQ flat, no compression.</p>
            <La610Panel
              settings={bass}
              caption="Bass, so far. Dashed still needs its numbers."
            />

            <h3>LA-610 settings: everything else</h3>
            <table>
              <tbody>
                <tr>
                  <th>Instrument</th>
                  <th>Starting point</th>
                  <th>Exact settings</th>
                </tr>
                <tr>
                  <td>Rhodes</td>
                  <td>Guitar settings, small tweaks.</td>
                  <td>To log</td>
                </tr>
                <tr>
                  <td>Synths</td>
                  <td>Guitar settings, synth volume low. Bring it up slowly.</td>
                  <td>To log</td>
                </tr>
              </tbody>
            </table>

            <h3>Checking levels</h3>
            <p>
              Same routine for every instrument. The Meter and Mode knobs are only for this, so they
              are not on the sheets.
            </p>
            <ol>
              <li>Mode on BYP, meter on PREAMP. Get the preamp level right by itself.</li>
              <li>Mode on COMP, meter on OUTPUT. Check what is leaving the box.</li>
              <li>Record, with the compressor in.</li>
            </ol>

            <h3>Amps for channel 2</h3>
            <p>
              The free TONE3000 plugin plays captures of real amps, silently. Three to try first, picked from research and not tested here yet:
            </p>
            <ul>
              <li><Link href="https://www.tone3000.com/tones/princeton-reverb-1970s-24524">1970s Fender Princeton Reverb</Link>: warm, just starting to break up</li>
              <li><Link href="https://www.tone3000.com/tones/mojotone-5f1-style-champ-70819">Mojotone Tweed Champ</Link>: small amp, cranked</li>
              <li><Link href="https://www.tone3000.com/tones/tweed-deluxe-5e3-full-rig-93424">Tweed Deluxe</Link>: loose vintage rock</li>
            </ul>
            <p>
              “Full rig” means the speaker and mic are already in there, so do not add a cabinet. Amp
              too dirty? Turn down the plugin’s input, not the 610.
            </p>

            <h3>In Ableton</h3>
            <p>
              Build it once as a track group called One Chain, with two mono tracks: 610 (input 1)
              and Playground (input 2). Save it to the Track Groups folder. Starting anything is
              then two moves: drag in the group, plug in the instrument.
            </p>

            <h3>If something sounds off</h3>
            <ul>
              <li>
                <strong>Thin when both channels are up:</strong> a pedal may be flipping or
                delaying the signal. Flip the polarity on channel 2, or nudge it into line.
              </li>
              <li>
                <strong>Channel 1 gets dull when a fuzz is plugged in:</strong> put a buffered
                pedal first in line, like a tuner. Some fuzzes drag down the pickups.
              </li>
              <li>
                <strong>Bass loses its low end:</strong> keep both channels centered. Do not pan
                them apart like a guitar.
              </li>
              <li>
                <strong>Hum:</strong> try the ground switch on the Countryman.
              </li>
              <li>
                <strong>Distortion from a synth:</strong> turn the synth down before touching the 610.
              </li>
            </ul>

            <h3>The exceptions</h3>
            <ul>
              <li>
                <strong>The Supro:</strong> for crunchy leads. Its line out goes straight to the
                Apollo, so it is silent too. It always has some grit, so use the 610 when you want
                none. Never run it without its speaker connected.
              </li>
              <li>
                <strong>Stereo:</strong> this chain is mono. To keep the OP-1 in stereo, run it
                straight into two Apollo line inputs.
              </li>
              <li>
                <strong>A pedal through the 610:</strong> put it before the Countryman. It gets
                recorded on both channels, so you are committed.
              </li>
            </ul>
          </section>

          <section id="microphones">
            <h2>Microphones</h2>
            <p className={styles.lead}>The other side of the coin. Mics go straight into the Apollo.</p>

            <h3>What is set up</h3>
            <Table
              head={["Mic", "For", "Remember"]}
              rows={[
                ["KM184 pair", "Steel string, percussion", "Always up. Apollo 3 and 4, same gain on both. See below."],
                ["Sphere L22", "Vocals", "Apollo 7 and 8, same gain on both. See below."],
                ["TLM-102", "Vocals", "Was sounding harsh through the LA-610."],
                ["Royer R-10", "Toms", "Boomy up close. Back it off."],
                ["P-170", "Cymbals", "Overhead."],
                ["Kick mic, SM57 snare", "Drums", "Tascam 388 preamps. More forgiving headroom."],
              ]}
            />

            <h3>The KM184 pair</h3>
            <ul>
              <li>One stereo track, input 3/4, pan in the center. Left and right are already baked in.</li>
              <li>Before a real take, put Utility on it and hit Mono. If the guitar goes thin or hollow, move one mic a few inches.</li>
              <li>In a full band, bring Utility’s Width down so the guitar does not take over.</li>
              <li>Two strummed parts, one on each side? Use one mic from each take.</li>
              <li>With Console muted, Monitor has to be on Auto to hear these mics in the headphones.</li>
            </ul>

            <h3>The Sphere</h3>
            <ul>
              <li>It uses two channels, even for one voice. Record both to one stereo track.</li>
              <li>Put the Sphere plugin first on that track. Without it, you are not hearing the mic model.</li>
              <li>Mic model, pattern, and close-up bass can all be changed after the take.</li>
              <li>The pad on the mic itself cannot. Decide that one first.</li>
            </ul>

            <div className={styles.callout}>
              <strong>Muddy is a distance problem, not a level problem.</strong> Mics add bass up
              close. On Red Moon Apostles, close-miked guitar, vocal, bass, and Rhodes piled up in
              the low mids. Backing the mics off fixed it at the source.
            </div>

            <details>
              <summary>All the hardware</summary>
              <Table
                head={["Category", "Current equipment"]}
                rows={[
                  ["Interfaces", "UA Apollo x8p, with Apollo Twin Duo via ADAT for extra channels"],
                  ["Monitoring", "Focal Alpha Twin Evo, Sub One"],
                  ["Outboard", "Universal Audio LA-610 MkII, Countryman DI, Supro ’64 Reverb"],
                  ["Instruments", "Yamaha upright, Rhodes, P-Bass, Moog Mother-32, Korg MS-20, OP-1 Field"],
                  ["Tape", "Tascam 388"],
                ]}
              />
            </details>
          </section>

          <section id="gain-staging">
            <h2>Gain Staging</h2>
            <p className={styles.lead}>Turn it down. Loud comes last.</p>
            <Table
              head={["Stage", "Aim for", "Why"]}
              rows={[
                ["Recording", "Peaks between -12 and -6 dBFS", "Hotter does not sound better, and clipping here is permanent."],
                ["Mixing", "Whatever balances", "Too hot? Turn down the clip or a Utility, before the plugins."],
                ["Before mastering", "Pre-Master peaks around -6 dBFS", "Lower the whole mix at the Pre-Master, never fader by fader."],
                ["Mastering", "-1.0 dBTP ceiling", "The limiter makes it loud. Nothing before it has to."],
              ]}
            />
            <p>
              Ableton tracks and groups cannot clip inside the mix. Only what you record, the master
              output, and exported files can. So -6 is a good habit, not a law.
            </p>
          </section>

          <section id="drums">
            <h2>Drums</h2>
            <p className={styles.lead}>
              Top to bottom: record them, line them up, glue them, crush them, then make room for them in
              the bass.
            </p>

            <h3>1. Pick the approach</h3>
            <div className={styles.grid}>
              <div className={styles.card}>
                <div className={styles.label}>Right now · small room</div>
                <div className={styles.value}>Build it in layers</div>
                <ul>
                  <li>Quiet kick and snare first. Brushes work.</li>
                  <li>Toms on their own pass, into the Royer.</li>
                  <li>Cymbals on their own pass, under the P-170.</li>
                  <li>To try: kick drum on its side, played with a mallet. Or one tom doing all the work, Velvet Underground style.</li>
                </ul>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Someday · big room</div>
                <div className={styles.value}>One great mic, then help</div>
                <ul>
                  <li>Find one overhead that already sounds like the whole kit.</li>
                  <li>Add kick, snare, and toms underneath, one at a time.</li>
                  <li>Each one only reinforces. If it does not help, leave it out.</li>
                </ul>
              </div>
            </div>
            <details>
              <summary>What we learned in the old garage, January 2026</summary>
              <ul>
                <li>P-170 about 12 inches above the kick, pointing down, beat laying it horizontal. Horizontal made the kick flat and flappy.</li>
                <li>KM184s sat about 8 inches over the toms.</li>
                <li>Cutting the lows hard on the overheads made the kick flap worse, not better.</li>
                <li>The one-mic idea never fully worked there, because of the kick drum itself.</li>
              </ul>
            </details>

            <h3>2. Line them up</h3>
            <ul>
              <li>Listen in mono. Add one mic at a time and pay attention to the low end.</li>
              <li>Gets thinner when a mic comes in? Flip its polarity with Utility and keep whichever is fuller.</li>
              <li>Still not right? Nudge it with Track Delay, 0.05 to 0.10 ms at a time. Leave the main mic at 0. This made the garage kit noticeably fuller.</li>
              <li>Do not line up everything perfectly. The small delays are what a room sounds like.</li>
            </ul>

            <h3>3. Glue them</h3>
            <Table
              head={["Drum group compressor", "Starting point"]}
              rows={[
                ["Ratio", "2:1"],
                ["Attack", "20 to 30 ms, so the hits get through"],
                ["Release", "Auto, or 100 to 200 ms"],
                ["Gain reduction", "1 to 2 dB"],
              ]}
            />
            <p>
              If the supporting mics get boomy, trim their lows gently: toms below 60 to 80 Hz,
              overheads below 80 to 120, room mics below 150. Fix phase first.
            </p>

            <h3>4. Crush a copy</h3>
            <p>
              Keep the normal drums. Slam a second copy until it sounds ridiculous, then sneak it in
              underneath. You should not notice it until it is gone.
            </p>
            <ol>
              <li>Make an audio track called Crush. Audio From: the Drums group. Monitor: In.</li>
              <li>EQ first. Cut some highs so the cymbals do not turn into hiss.</li>
              <li>Compressor: 10:1, fastest attack, fast release, 15 to 20 dB of gain reduction.</li>
              <li>Saturator if you want it nastier.</li>
              <li>Fader all the way down. Bring it up until you miss it when it is muted.</li>
            </ol>
            <p>
              Push it up front instead of underneath and it becomes the washed-out 60s drum sound.
            </p>
            <details>
              <summary>Crushing through the LA-610</summary>
              <Chain nodes={["Apollo line out", "LA-610 line input, on the back", "Apollo 1"]} />
              <ul>
                <li>The Countryman can stay in the mic input. The Input knob picks which one you hear.</li>
                <li>Nothing plugged into the front Hi-Z jack while you do this.</li>
                <li>Input on Line, Mode on LIMIT, Peak Reduction way up. Comp Gain sets the level coming back.</li>
                <li>The x8p’s line outputs are on a DB25 connector, so it takes a DB25 to XLR breakout cable.</li>
                <li>In Ableton, use External Audio Effect. Mute Apollo 1 in Console so you do not hear it twice.</li>
                <li>Start with the speakers down. Afterward, the guitar sheet gets you home.</li>
              </ul>
            </details>
            <details>
              <summary>Crushing through the Tascam 388</summary>
              <ul>
                <li>To blend it underneath, do not roll tape. Push the drums into its inputs and record its output. Tape drifts, and drifting drums sound hollow together.</li>
                <li>Recording to tape is great when the tape version is the only drums.</li>
                <li>Never send the track you are recording back into the 388. It will howl.</li>
              </ul>
            </details>

            <h3>5. Make room in the bass</h3>
            <p>
              It is a normal sidechain, with one twist. Usually only the kick ducks the bass. Here
              the toms matter just as much, so you mix your own trigger: some kick, some tom, a
              little snare. The bass makes room for whichever hits carry the song.
            </p>
            <p>
              <strong>When you need it:</strong> a drum sounds big alone and shrinks when the bass
              comes in. Mute the bass. If the drum gets big again, this is the fix. If not, skip it.
            </p>
            <DuckDiagram />
            <Chain nodes={["Drum tracks, Send E", "Return E: EQ Eight", "Compressor on the bass group"]} />
            <div className={styles.callout}>
              <strong>You never hear Return E.</strong> It is a motion sensor. It only tells the bass
              when to duck. The drums you hear still go to the drum group, untouched.
            </div>
            <ol>
              <li>Name Return E “Drum Trigger” and set its Audio To to Sends Only.</li>
              <li>Turn up Send E on the drums that matter. Kick and toms high, overhead low. More send means that drum pushes the bass harder.</li>
              <li>Put EQ Eight on Return E, so it reacts to the thump and ignores cymbals and rumble.</li>
              <li>On the bass group, add Ableton’s Compressor. Turn on Sidechain, choose Return E, Post FX.</li>
              <li>Lower the threshold until the needle dips 1 to 2 dB on real hits.</li>
            </ol>
            <Table
              head={["Setting", "Starting point"]}
              rows={[
                ["EQ Eight, cut the highs", "918 Hz, from the December song"],
                ["EQ Eight, cut the lows", "Below about 45 Hz"],
                ["Compressor ratio", "2:1"],
                ["Compressor attack", "8 to 15 ms"],
                ["Compressor release", "80 to 150 ms, timed to the groove"],
                ["Gain reduction", "1 to 2 dB"],
              ]}
            />
            <details>
              <summary>More surgical: duck one frequency with TDR Nova</summary>
              <p>
                Same trigger, same bass group. The Compressor dips the whole bass. Nova dips only
                the low note that clashes. Try it when the bass sounds smaller on every hit.
              </p>
              <ol>
                <li>Solo the kick or tom and find its biggest low hump in EQ Eight. That is your frequency, say 80 Hz.</li>
                <li>Put Nova on the bass group. Open the sidechain section in its title bar and choose Return E, Post FX.</li>
                <li>In Nova, switch Int SC to external.</li>
                <li>Set one band to that frequency, turn on its Threshold, and lower it until the band dips about 2 dB.</li>
              </ol>
              <p>Running both? Nova first, then the Compressor, and go lighter on each.</p>
            </details>
            <details>
              <summary>Ducking other things</summary>
              <p>
                Anything can listen to Return E: a thick Rhodes, a synth pad, the huge reverb. Start
                with the bass and only add another if the drums are still getting lost.
              </p>
            </details>
            <details>
              <summary>If it is not working</summary>
              <ul>
                <li><strong>Nothing dips:</strong> check the Send E levels, then Post FX, then the threshold.</li>
                <li><strong>You can hear the pumping:</strong> raise the threshold or lengthen the attack.</li>
                <li><strong>Cymbals set it off:</strong> bring the high cut down.</li>
                <li><strong>The drums change when you move Send E:</strong> it is leaking into the mix. Check Sends Only.</li>
                <li><strong>Fader moves change the ducking:</strong> switch the send to Pre.</li>
                <li><strong>Older songs:</strong> this lives on Return C there. Leave those as they are.</li>
              </ul>
            </details>
          </section>

          <section id="space">
            <h2>Space</h2>
            <p className={styles.lead}>
              Record everything dry. Then put it all in the same few rooms.
            </p>
            <div className={styles.grid}>
              <div className={styles.card}>
                <div className={styles.label}>Return A</div>
                <div className={styles.value}>Huge</div>
                <SpaceShape shape="huge" />
                <p className={styles.small}>The cathedral. One or two things live here, not the whole band.</p>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Return B</div>
                <div className={styles.value}>Small</div>
                <SpaceShape shape="small" />
                <p className={styles.small}>The room everyone is standing in. A little of almost everything.</p>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Return C</div>
                <div className={styles.value}>Slap</div>
                <SpaceShape shape="slap" />
                <p className={styles.small}>One quick echo. Size and attitude without the wash.</p>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Return D</div>
                <div className={styles.value}>Delay</div>
                <SpaceShape shape="delay" />
                <p className={styles.small}>Repeats in time with the song. Ping-pong goes here, never on the track itself.</p>
              </div>
            </div>

            <div className={styles.callout}>
              <strong>EQ every return.</strong> This is the one that matters most. Reverb on low mids
              is where the mud comes from. EQ goes first, then the reverb. Set the low cut with the
              whole song playing, because it will sound too thin in solo.
            </div>

            <h3>Starting points</h3>
            <p>None of these are proven yet. Adjust by ear and write down what wins.</p>
            <Table
              head={["Return", "Length", "Gap before it starts", "Cut lows below", "Cut highs above"]}
              rows={[
                ["A Huge", "5 s or more", "60 to 100 ms", "400 to 600 Hz", "6 to 8 kHz"],
                ["B Small", "0.3 to 0.6 s", "0 to 10 ms", "200 Hz", "10 kHz"],
                ["C Slap", "One echo", "80 to 140 ms", "200 Hz", "5 kHz"],
                ["D Delay", "In time, 2 to 4 repeats", "Synced", "200 Hz", "5 kHz"],
              ]}
            />
            <p>
              The Abbey Road trick is the same idea, pushed further: cut everything below 600 Hz and
              above 10 kHz. Want a plate? Try 1.5 to 2.5 seconds on B with a 20 to 40 ms gap.
            </p>

            <h3>What goes on each one</h3>
            <p>Use the reverbs you already know. Just give each one a single job.</p>
            <ul>
              <li>
                <strong>A Huge:</strong> EQ Eight, Ableton Delay, Valhalla Supermassive. The Delay is
                only the gap, since Supermassive has none: Sync off, 80 ms, no feedback, 100% wet.
                Start on Gemini or Centaurus.
              </li>
              <li><strong>B Small:</strong> EQ Eight, then a small room in Hybrid Reverb, or a plate.</li>
              <li><strong>C Slap:</strong> EQ Eight, then Echo. Recipe below.</li>
              <li><strong>D Delay:</strong> EQ Eight, then Echo. Sync on, Ping Pong, dotted eighth, feedback around 35%.</li>
            </ul>

            <h3>The slap</h3>
            <p>All one device, Ableton’s Echo.</p>
            <Table
              head={["Echo", "Starting point"]}
              rows={[
                ["Time", "Sync off, left and right linked, 110 ms. Nearer 80 is rockabilly, nearer 140 is Lennon."],
                ["Feedback", "0 to 10%"],
                ["Input", "D button on, pushed until it gets gritty"],
                ["Wobble", "A touch, for old tape"],
                ["Reverb", "15 to 20%, short"],
                ["Dry/Wet", "100%"],
              ]}
            />
            <p>Want it trashier? Saturator after it.</p>

            <h3>Tricks</h3>
            <ul>
              <li>Returns are 100% wet. The dry sound comes from the track.</li>
              <li><strong>Keep the vocal clear in a huge reverb:</strong> put a compressor after the reverb on A, triggered by the vocal. It ducks while you sing and blooms when you stop.</li>
              <li><strong>More gap, more clarity.</strong> A longer gap keeps the voice up front even with a lot of reverb.</li>
              <li><strong>Pan the reverb opposite the sound.</strong> Guitar left, its room on the right.</li>
              <li><strong>Automate the send,</strong> not the reverb. Throw one word into A and leave the rest dry.</li>
            </ul>
          </section>

          <section id="mixing">
            <h2>Mixing</h2>
            <p className={styles.lead}>It should feel like the record before the limiter goes on.</p>

            <h3>The order</h3>
            <Chain nodes={["Edit", "Balance in mono", "Pan", "Fix with EQ", "Compress if needed", "Space", "Automate", "Compare"]} />

            <h3>The low mids</h3>
            <p>
              The usual fight: voice, steel string, drums, Rhodes, bass, and synth all crowding 200
              to 500 Hz. Work down this list and stop when it opens up.
            </p>
            <ol>
              <li><strong>Mute the doubles.</strong> Stacked parts smear the low mids faster than anything.</li>
              <li><strong>Pick one owner per section.</strong> One instrument gets the low mids. Everyone else gives them up.</li>
              <li><strong>Pan harder.</strong> Before any EQ.</li>
              <li><strong>Check the reverb returns.</strong> See Space.</li>
              <li><strong>Cut what is left.</strong> TDR Nova on the Rhodes or guitars, triggered by the vocal, so 200 to 500 Hz only dips while you sing.</li>
            </ol>

            <h3>Mono and stereo</h3>
            <p>
              Most tracks should be mono. Save real stereo for one or two features. Kick, snare,
              bass, and lead vocal stay in the center.
            </p>
            <p>Ableton’s meter always shows two bars, so do not trust it. Look at the waveform:</p>
            <Table
              head={["Waveform", "What you have"]}
              rows={[
                ["One", "Mono"],
                ["Two, identical", "Mono pretending to be stereo"],
                ["Two, different", "Real stereo"],
                ["One plus a flat line", "Input set to 1/2 with one cable. Set it to 1 or 2."],
              ]}
            />
            <ul>
              <li>Two separate takes, left and right, are wider than any plugin.</li>
              <li>Panning a stereo track? Right-click the pan knob and choose Split Stereo Pan Mode.</li>
              <li>Utility at 0% width makes anything mono. Handy for checking.</li>
              <li>After panning, check in mono again. Hard-panned parts get a little quieter there.</li>
            </ul>

            <h3>EQ, compression, automation</h3>
            <ul>
              <li>Problem on every note? Use a normal EQ cut. Only on some notes? Use TDR Nova.</li>
              <li>Compress for movement or consistency, not because you are supposed to.</li>
              <li>Ride the vocal, bass, and reverb by hand before reaching for more compression.</li>
            </ul>
          </section>

          <section id="mastering">
            <h2>Mastering</h2>
            <p className={styles.lead}>It makes a finished mix better. It does not rescue one.</p>

            <h3>Before you start</h3>
            <ul className={styles.checklist}>
              <li>Edits and crossfades done</li>
              <li>Balance and automation feel finished</li>
              <li>Drums and bass hold up in mono</li>
              <li>Return E is silent</li>
              <li>Compared with references at the same volume</li>
              <li>Pre-Master peaks around -6 dBFS</li>
            </ul>

            <h3>The chain</h3>
            <Chain nodes={["ATR-102, optional", "Gentle EQ, if needed", "Ableton Limiter", "Youlean Loudness Meter"]} />
            <Table
              head={["Ableton Limiter", "Setting"]}
              rows={[
                ["Version", "Live 12.1 or later"],
                ["Mode", "True Peak"],
                ["Ceiling", "-1.0 dBTP"],
                ["Lookahead", "6 ms"],
                ["Release", "Auto"],
                ["Gain reduction", "2 to 4 dB, only at the loudest parts"],
              ]}
            />
            <ul>
              <li>One limiter, one chain for the whole album. Per song, change only how hard you push into the limiter.</li>
              <li>ATR-102 adds a little tape glue. If you cannot hear it helping, take it off.</li>
              <li>UAD Precision Limiter is retired. It misses true peaks: Swan Song read -1.0 dBFS but really hit +0.4 dBTP.</li>
            </ul>
            <p>
              <strong>True peak</strong> is how high the sound really goes once it is played back or
              turned into an MP3. It can be higher than the meter says. Pick attacks and string snaps
              are the usual cause.
            </p>

            <h3>How loud</h3>
            <ul>
              <li>Use your ears first. Youlean only confirms it.</li>
              <li>Switch Youlean off its Default preset, which is for broadcast. Reset it and play the whole song.</li>
              <li>Match songs by their <strong>loudest sections</strong>, not their overall number. Quiet songs always measure lower.</li>
              <li>BADGER ran from -12.6 to -15.8 LUFS overall, but the loudest parts of tracks 1 to 6 were within half a dB. That is why it holds together.</li>
              <li>References skip the mastering chain and get matched in volume before you compare.</li>
            </ul>

            <h3>Streaming</h3>
            <p className={styles.small}>Spotify, checked November 2026. Check again before each release.</p>
            <ul>
              <li>Everything plays back at about -14 LUFS. Going louder gains nothing.</li>
              <li>Keep true peak below -1 dBTP. If the master is louder than -14, Spotify suggests -2.</li>
              <li>Quiet masters are only turned up as far as their peaks allow.</li>
              <li>Albums are adjusted as a whole, so the levels between songs survive.</li>
            </ul>
            <p className={styles.small}>
              <a
                href="https://support.spotify.com/artists/article/loudness-normalization/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Spotify’s loudness page →
              </a>
            </p>

            <h3>Sign-off</h3>
            <ul className={styles.checklist}>
              <li>Youlean true peak at or below -1.0 dBTP, whole song</li>
              <li>No pumping, no flattened hits</li>
              <li>Checked quiet, loud, on headphones, and in the car</li>
              <li>Measured again after every new bounce. Open once went out with a -2.5 ceiling left on.</li>
              <li>Songs from another session use the same master settings. Devils and Bones came out 1.5 dB low.</li>
              <li>Endings fade naturally. Silence at the start and end is on purpose.</li>
            </ul>
          </section>

          <section id="export">
            <h2>Export &amp; Archive</h2>
            <p className={styles.lead}>Get it out the door, then make sure it still opens in ten years.</p>
            <div className={styles.grid}>
              <div className={styles.card}>
                <div className={styles.label}>Album masters</div>
                <ul>
                  <li>WAV, 44.1 kHz, 24-bit</li>
                  <li>Normalize off, no dither</li>
                  <li>Plus an MP3 for reference</li>
                  <li>16-bit only if someone asks. Export it fresh from the session with triangular dither.</li>
                </ul>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Film score</div>
                <ul>
                  <li>Stereo WAV per cue, 44.1 kHz, 24-bit</li>
                  <li>About 2 seconds of silence before and after</li>
                  <li>Matching start times when needed</li>
                  <li>Stems: strings, bass and lows, drones, lead, FX</li>
                </ul>
              </div>
            </div>

            <h3>When the song is done</h3>
            <ol>
              <li>In Ableton: File, Collect All and Save. It pulls every sample into the Project folder.</li>
              <li>
                It cannot save your plugins. So also export every track as plain audio, effects
                included. Those will open anywhere, forever.
              </li>
              <li>Put the approved master in Final.</li>
              <li>Copy the whole folder to two drives.</li>
              <li>Open it once on the laptop. If it plays there, it is really saved.</li>
            </ol>
          </section>

          <section id="resources">
            <h2>Resources</h2>
            <p className={styles.lead}>
              The best free plugins out there. No demos, nothing that expires.
            </p>
            <p className={styles.small}>
              ★ in regular use here. The rest are picks to try. Checked December 2026.
            </p>

            <h3>Guitar amps and pedals</h3>
            <Tools
              items={[
                { name: "TONE3000", href: "https://www.tone3000.com/plugin", note: "Real amps and pedals, captured. A huge free library, built on the open source Neural Amp Modeler." },
                { name: "Chow Centaur", href: "https://chowdsp.com/products.html", note: "Klon-style overdrive. Put it before the amp.", open: true },
              ]}
            />

            <h3>Reverb and echo</h3>
            <Tools
              items={[
                { name: "Valhalla Supermassive", href: "https://valhalladsp.com/shop/reverb/valhalla-supermassive/", note: "Enormous reverbs and delays. Nothing else free comes close.", favorite: true },
                { name: "Valhalla Freq Echo", href: "https://valhalladsp.com/shop/delay/valhalla-freq-echo/", note: "Dubby analog-style echo that drifts out of tune." },
                { name: "VREV-666", href: "https://www.pluginboutique.com/products/13534-VREV-666-Free-Spring-Reverb", note: "1960s spring reverb, first built for the BBC. Great on guitar." },
                { name: "Tape Echo 2", href: "https://duskaudio.com/plugins/tape-echo-2/", note: "Space Echo-style tape delay with a spring. New, and built with AI help.", open: true },
              ]}
            />

            <h3>EQ and compression</h3>
            <Tools
              items={[
                { name: "TDR Nova", href: "https://www.tokyodawn.net/tdr-nova/", note: "EQ that only cuts when the problem shows up. The first one to get.", favorite: true },
                { name: "TDR SlickEQ", href: "https://www.tokyodawn.net/tdr-vos-slickeq/", note: "Broad, musical tone moves." },
                { name: "TDR Kotelnikov", href: "https://www.tokyodawn.net/tdr-kotelnikov/", note: "Invisible compressor for a group or the master. Go easy." },
                { name: "Klanghelm DC1A", href: "https://klanghelm.com/", note: "Two knobs, lots of character." },
                { name: "Klanghelm MJUC jr.", href: "https://klanghelm.com/MJUC", note: "Slow, warm tube-style compressor." },
              ]}
            />

            <h3>Tape, color, and movement</h3>
            <Tools
              items={[
                { name: "Chow Tape Model", href: "https://chowdsp.com/products.html", note: "Reel-to-reel tape, from subtle to wrecked.", open: true },
                { name: "Airwindows Consolidated", href: "https://airwindows.com/", note: "Hundreds of small, odd, great-sounding tools in one plugin.", open: true },
                { name: "TAL-Chorus-LX", href: "https://tal-software.com/products/tal-chorus-lx", note: "The Juno-60 chorus. Lovely on guitar, Rhodes, and synths." },
              ]}
            />

            <h3>Synths</h3>
            <Tools
              items={[
                { name: "Surge XT", href: "https://surge-synthesizer.github.io", note: "Deep synth that covers almost everything.", favorite: true, open: true },
                { name: "VCV Rack 2", href: "https://vcvrack.com/Rack", note: "A whole modular rig on screen. The free version runs on its own, not as a plugin.", favorite: true, open: true },
                { name: "OB-Xf", href: "https://surge-synth-team.org", note: "Big, warm Oberheim-style pads and brass.", open: true },
                { name: "Dexed", href: "https://asb2m10.github.io/dexed/", note: "Yamaha DX7. Loads the original patches.", open: true },
              ]}
            />

            <h3>Meters</h3>
            <Tools
              items={[
                { name: "Youlean Loudness Meter", href: "https://youlean.co/youlean-loudness-meter/", note: "Loudness and true peak for mastering.", favorite: true },
                { name: "Voxengo SPAN", href: "https://www.voxengo.com/product/span", note: "See the low-mid pileup, and compare with a reference." },
              ]}
            />

            <h3>If you ever want to pay</h3>
            <p className={styles.small}>Prices are from December 2026 where listed. Most go on sale.</p>
            <Table
              head={["Plugin", "Why people buy it", "Free first"]}
              rows={[
                ["FabFilter Pro-Q 4, $179", "The EQ most engineers would keep if they could keep one", "TDR Nova"],
                ["FabFilter Pro-L 2, $199", "The standard mastering limiter", "Ableton Limiter"],
                ["Oeksound Soothe3, $249", "Takes harshness off voices and cymbals by itself", "TDR Nova"],
                ["Valhalla VintageVerb, $50", "The reverb on everything. Best value here.", "Supermassive"],
                ["Soundtoys EchoBoy", "The delay. Slap, tape, and everything between", "Ableton Echo"],
                ["Soundtoys Decapitator", "Saturation with real attitude", "Airwindows"],
                ["iZotope RX", "Removes hum, clicks, and noise from a take you love", "None as good"],
              ]}
            />
            <div className={styles.callout}>
              <strong>The rule for buying:</strong> it has to beat what you own, at the same volume,
              without knowing which is which, on a real song.
            </div>
          </section>

          <section id="open-questions">
            <h2>Open Questions</h2>
            <p className={styles.lead}>Things to find out by working, not by guessing.</p>
            <ul>
              <li>Exact LA-610 settings for bass, Rhodes, and synths</li>
              <li>Which reverb settings win on A, B, and C</li>
              <li>The real bass compressor settings in the December song</li>
              <li>Best loudness range and low end for the Red Moon Apostles record</li>
              <li>Whether ATR-102 stays in the master chain</li>
              <li>The go-to list of reference tracks</li>
              <li>Ableton Limiter against Pro-L 2, compared blind</li>
            </ul>
          </section>

          <footer className={styles.footer}>
            A working document. Things earn their place by working on a real song.
          </footer>
        </div>
      </main>
    </div>
  )
}
