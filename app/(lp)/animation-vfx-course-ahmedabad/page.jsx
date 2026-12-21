import './landing.css';
import LandingScripts from '../../../components/LandingScripts';

export const metadata = {
  title: "Animation and VFX Course in Ahmedabad | Arena Animation",
  description: "Animation and VFX course in Ahmedabad at Arena Animation. Learn 3D modelling, animation and visual effects hands on, build your showreel and get placement assistance. Book free career counselling.",
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arenanaranpura.com/animation-vfx-course-ahmedabad/' },
};

export default function AnimationVfxCourseAhmedabad() {
  return (
    <div className="lp-page lp-av">
      <div>
        <header>
          <div className="wrap">
            <img src="/arena-logo.png" alt="Arena Animation Naranpura, Satellite, Bopal" width={238} height={73} />
            <div className="hcall">
              <button className="ph" type="button" data-call>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
                Call us
              </button>
              <a className="btn" href="#enquire">Book Free Counselling</a>
            </div>
          </div>
        </header>
        <main>
          <section className="hero" id="enquire">
            <span className="tag" style={{top: 46, right: '47%', transform: 'rotate(-8deg)'}}>Maya</span>
            <div className="wrap">
              <div>
                <span className="pill"><svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#E1372D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg><b>Admissions open</b></span>
                <h1 className="long">Animation and VFX Course in Ahmedabad</h1>
                <p className="sub">Learn 3D animation and visual effects hands on, the way studios work. Build a showreel that gets you hired, with placement assistance from Arena Animation.</p>
                <ul className="checks">
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>100% practical training</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Placement assistance</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Start after 10th or 12th</li>
                </ul>
                <div className="timeline" aria-hidden="true">
                  <div className="tl-top"><div className="tl-dots"><b /><b /><b /></div><span>shot_010_animation.ma</span><span>Frame 0124</span></div>
                  <div className="track"><span className="lbl">CAM</span><span className="gap" style={{width: '10%'}} /><span className="t1" style={{width: '40%'}} /><span className="gap" style={{width: '8%'}} /><span className="t1" style={{width: '34%'}} /></div>
                  <div className="track"><span className="lbl">CHR</span><span className="v2" style={{width: '30%'}} /><span className="v2" style={{width: '22%'}} /><span className="v2" style={{width: '40%'}} /></div>
                  <div className="track"><span className="lbl">FX</span><span className="gap" style={{width: '36%'}} /><span className="v3" style={{width: '26%'}} /><span className="gap" style={{width: '30%'}} /></div>
                  <div className="track"><span className="lbl">LGT</span><span className="v1" style={{width: '62%'}} /><span className="v1" style={{width: '30%'}} /></div>
                  <div className="playhead" />
                </div>
              </div>
              <div className="form-card" id="form-top">
                <form className="lead-form" noValidate>
                  <h3>Book Free Career Counselling</h3>
                  <p className="s">Get course details, fees and batch timings from a counsellor.</p>
                  <div className="f"><label htmlFor="n1">Full name</label><input id="n1" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                  <div className="f"><label htmlFor="p1">Mobile number</label><div className="phone"><span>+91</span><input id="p1" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                  <div className="f"><label htmlFor="c1">Course</label>
                    <select id="c1" name="course" defaultValue="Animation and VFX"><option>Video Editing</option><option>Graphic Design</option><option>Animation and VFX</option><option>UI UX Design</option><option>Game Development</option><option>Website Development</option><option>Motion Graphics</option></select></div>
                  <div className="f"><label>Preferred centre</label>
                    <div className="centres">
                      <input type="radio" name="centre" id="a1" value="Naranpura" /><label htmlFor="a1">Naranpura</label>
                      <input type="radio" name="centre" id="b1" value="Satellite" /><label htmlFor="b1">Satellite</label>
                      <input type="radio" name="centre" id="d1" value="Bopal" /><label htmlFor="d1">Bopal</label>
                    </div><div className="err">Please choose a centre.</div></div>
                  <button className="btn block" type="submit">Book Free Career Counselling</button>
                  <p className="fine">A counsellor will call you shortly. No spam.</p>
                </form>
                <div className="done"><div className="tick"><svg width={30} height={30} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" /></svg></div><h3>Thank you!</h3><p className="s">Our counsellor will call you shortly.</p></div>
              </div>
            </div>
          </section>
          <section className="trust">
            <div className="wrap">
              <div className="bar">
                <div className="it"><b>25+</b><span>Years of excellence</span></div>
                <div className="it"><b>450K+</b><span>Students worldwide</span></div>
                <div className="it"><b>20+</b><span>Countries</span></div>
                <div className="it"><b>3</b><span>Centres in Ahmedabad</span></div>
              </div>
            </div>
          </section>
          <section className="brands">
            <div className="wrap">
              <p>Our students have had opportunities with leading companies</p>
              <div className="marquee">
                <div className="ltrack">
                  <img src="/lp/logos/amazon.webp" alt="Amazon" style={{ '--h': '44px' }} width={319} height={96} loading="lazy" />
                  <img src="/lp/logos/lt.webp" alt="L&T" style={{ '--h': '52px' }} width={96} height={96} loading="lazy" />
                  <img src="/lp/logos/network18.webp" alt="Network18" style={{ '--h': '37px' }} width={418} height={96} loading="lazy" />
                  <img src="/lp/logos/byjus.webp" alt="Byju's" style={{ '--h': '44px' }} width={331} height={96} loading="lazy" />
                  <img src="/lp/logos/technicolor.webp" alt="Technicolor" style={{ '--h': '44px' }} width={253} height={96} loading="lazy" />
                  <img src="/lp/logos/prime-focus.webp" alt="Prime Focus Technologies" style={{ '--h': '44px' }} width={331} height={96} loading="lazy" />
                  <img src="/lp/logos/phantomfx.webp" alt="PhantomFX" style={{ '--h': '44px' }} width={292} height={96} loading="lazy" />
                  <img src="/lp/logos/boult.webp" alt="Boult Audio" style={{ '--h': '52px' }} width={129} height={96} loading="lazy" />
                  <img src="/lp/logos/cimpress.webp" alt="Cimpress" style={{ '--h': '26px' }} width={221} height={36} loading="lazy" />
                  <img src="/lp/logos/spyne.webp" alt="Spyne" style={{ '--h': '39px' }} width={393} height={96} loading="lazy" />
                  <img src="/lp/logos/prana.webp" alt="Prana Studios" style={{ '--h': '44px' }} width={221} height={96} loading="lazy" />
                  <img src="/lp/logos/lakshya.webp" alt="Lakshya Digital" style={{ '--h': '44px' }} width={276} height={96} loading="lazy" />
                  <img src="/lp/logos/tatvic.webp" alt="Tatvic" style={{ '--h': '44px' }} width={317} height={96} loading="lazy" />
                  <img src="/lp/logos/affinityx.webp" alt="AffinityX" style={{ '--h': '34px' }} width={455} height={96} loading="lazy" />
                  <img src="/lp/logos/bayport.webp" alt="Group Bayport" style={{ '--h': '44px' }} width={343} height={96} loading="lazy" />
                  <img src="/lp/logos/singarajan.webp" alt="Singarajan VFX" style={{ '--h': '44px' }} width={291} height={96} loading="lazy" />
                  <img src="/lp/logos/prismart.webp" alt="Prismart Productions" style={{ '--h': '44px' }} width={341} height={96} loading="lazy" />
                  <img src="/lp/logos/mayabious.webp" alt="Mayabious Art" style={{ '--h': '42px' }} width={368} height={96} loading="lazy" />
                  <img src="/lp/logos/folks.webp" alt="Folks VFX" style={{ '--h': '52px' }} width={137} height={96} loading="lazy" />
                  <img src="/lp/logos/vibgyor.webp" alt="Vibgyor Studios" style={{ '--h': '44px' }} width={335} height={92} loading="lazy" />
                  <img src="/lp/logos/s-films.webp" alt="S Films" style={{ '--h': '52px' }} width={132} height={96} loading="lazy" />
                  <img src="/lp/logos/zvky.webp" alt="ZVKY Design" style={{ '--h': '44px' }} width={255} height={96} loading="lazy" />
                  <img src="/lp/logos/srv-media.webp" alt="SRV Media" style={{ '--h': '44px' }} width={229} height={96} loading="lazy" />
                  <img src="/lp/logos/uniplay.webp" alt="Uniplay Digital" style={{ '--h': '44px' }} width={277} height={94} loading="lazy" />
                  <img src="/lp/logos/airvision.webp" alt="Airvision" style={{ '--h': '23px' }} width={670} height={96} loading="lazy" />
                  <img src="/lp/logos/todquest.webp" alt="Todquest Enterprises" style={{ '--h': '42px' }} width={366} height={96} loading="lazy" />
                  <img src="/lp/logos/redefine.webp" alt="Redefine" style={{ '--h': '44px' }} width={332} height={96} loading="lazy" />
                  <img src="/lp/logos/sparrow.webp" alt="Sparrow" style={{ '--h': '41px' }} width={375} height={96} loading="lazy" />
                  <img src="/lp/logos/bot.webp" alt="bot" style={{ '--h': '52px' }} width={76} height={96} loading="lazy" />
                  <span aria-hidden="true" style={{display: 'contents'}}>
                    <img src="/lp/logos/amazon.webp" alt="Amazon" style={{ '--h': '44px' }} width={319} height={96} loading="lazy" />
                    <img src="/lp/logos/lt.webp" alt="LT" style={{ '--h': '52px' }} width={96} height={96} loading="lazy" />
                    <img src="/lp/logos/network18.webp" alt="Network18" style={{ '--h': '37px' }} width={418} height={96} loading="lazy" />
                    <img src="/lp/logos/byjus.webp" alt="Byjus" style={{ '--h': '44px' }} width={331} height={96} loading="lazy" />
                    <img src="/lp/logos/technicolor.webp" alt="Technicolor" style={{ '--h': '44px' }} width={253} height={96} loading="lazy" />
                    <img src="/lp/logos/prime-focus.webp" alt="Prime Focus" style={{ '--h': '44px' }} width={331} height={96} loading="lazy" />
                    <img src="/lp/logos/phantomfx.webp" alt="PhantomFX" style={{ '--h': '44px' }} width={292} height={96} loading="lazy" />
                    <img src="/lp/logos/boult.webp" alt="Boult" style={{ '--h': '52px' }} width={129} height={96} loading="lazy" />
                    <img src="/lp/logos/cimpress.webp" alt="Cimpress" style={{ '--h': '26px' }} width={221} height={36} loading="lazy" />
                    <img src="/lp/logos/spyne.webp" alt="Spyne" style={{ '--h': '39px' }} width={393} height={96} loading="lazy" />
                    <img src="/lp/logos/prana.webp" alt="Prana" style={{ '--h': '44px' }} width={221} height={96} loading="lazy" />
                    <img src="/lp/logos/lakshya.webp" alt="Lakshya" style={{ '--h': '44px' }} width={276} height={96} loading="lazy" />
                    <img src="/lp/logos/tatvic.webp" alt="Tatvic" style={{ '--h': '44px' }} width={317} height={96} loading="lazy" />
                    <img src="/lp/logos/affinityx.webp" alt="AffinityX" style={{ '--h': '34px' }} width={455} height={96} loading="lazy" />
                    <img src="/lp/logos/bayport.webp" alt="Bayport" style={{ '--h': '44px' }} width={343} height={96} loading="lazy" />
                    <img src="/lp/logos/singarajan.webp" alt="Singarajan" style={{ '--h': '44px' }} width={291} height={96} loading="lazy" />
                    <img src="/lp/logos/prismart.webp" alt="Prismart" style={{ '--h': '44px' }} width={341} height={96} loading="lazy" />
                    <img src="/lp/logos/mayabious.webp" alt="Mayabious" style={{ '--h': '42px' }} width={368} height={96} loading="lazy" />
                    <img src="/lp/logos/folks.webp" alt="Folks" style={{ '--h': '52px' }} width={137} height={96} loading="lazy" />
                    <img src="/lp/logos/vibgyor.webp" alt="Vibgyor" style={{ '--h': '44px' }} width={335} height={92} loading="lazy" />
                    <img src="/lp/logos/s-films.webp" alt="S-Films" style={{ '--h': '52px' }} width={132} height={96} loading="lazy" />
                    <img src="/lp/logos/zvky.webp" alt="Zvky" style={{ '--h': '44px' }} width={255} height={96} loading="lazy" />
                    <img src="/lp/logos/srv-media.webp" alt="SRV Media" style={{ '--h': '44px' }} width={229} height={96} loading="lazy" />
                    <img src="/lp/logos/uniplay.webp" alt="Uniplay" style={{ '--h': '44px' }} width={277} height={94} loading="lazy" />
                    <img src="/lp/logos/airvision.webp" alt="Airvision" style={{ '--h': '23px' }} width={670} height={96} loading="lazy" />
                    <img src="/lp/logos/todquest.webp" alt="Todquest" style={{ '--h': '42px' }} width={366} height={96} loading="lazy" />
                    <img src="/lp/logos/redefine.webp" alt="Redefine" style={{ '--h': '44px' }} width={332} height={96} loading="lazy" />
                    <img src="/lp/logos/sparrow.webp" alt="Sparrow" style={{ '--h': '41px' }} width={375} height={96} loading="lazy" />
                    <img src="/lp/logos/bot.webp" alt="Bot" style={{ '--h': '52px' }} width={76} height={96} loading="lazy" />
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section style={{paddingTop: 20}}>
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow">What you will learn</span><h2>Inside the animation and VFX course</h2></div>
                <p className="lead">From your first drawing to a finished shot. Every module ends with a project for your showreel.</p>
              </div>
              <ol className="mods">
                <li><span className="num">01</span><div><h3>Drawing and animation basics</h3><p>Sketching, storyboards and the principles of animation.</p></div></li>
                <li><span className="num">02</span><div><h3>3D modelling</h3><p>Characters, props and environments in Maya.</p></div></li>
                <li><span className="num">03</span><div><h3>Texturing and lighting</h3><p>Materials, textures and lights that look real.</p></div></li>
                <li><span className="num">04</span><div><h3>Rigging</h3><p>Skeletons and controls that make characters move.</p></div></li>
                <li><span className="num">05</span><div><h3>Character animation</h3><p>Walk cycles, acting and lip sync.</p></div></li>
                <li><span className="num">06</span><div><h3>Visual effects</h3><p>Fire, smoke, water and destruction effects.</p></div></li>
                <li><span className="num">07</span><div><h3>Compositing</h3><p>Green screen, roto and blending CG with live footage.</p></div></li>
                <li><span className="num">08</span><div><h3>Showreel</h3><p>Your best shots in one reel for studio interviews.</p></div></li>
              </ol>
              <div className="soft">
                <div className="soft-head"><h3>Software you will use</h3><p>The same industry standard tools that professionals use every day.</p></div>
                <div className="soft-grid">
                  <div className="sw"><span className="ic mx">Ma</span><div><b>Maya</b><small>3D modelling and animation</small></div></div>
                  <div className="sw"><span className="ic zb">Zb</span><div><b>ZBrush</b><small>Sculpting characters</small></div></div>
                  <div className="sw"><span className="ic hn">Hn</span><div><b>Houdini</b><small>Simulations and effects</small></div></div>
                  <div className="sw"><span className="ic nk">Nk</span><div><b>Nuke</b><small>Compositing</small></div></div>
                  <div className="sw wide"><span className="ic ai">AI</span><div><b>AI tools</b><small>AI in the animation pipeline</small></div></div>
                </div>
              </div>
            </div>
          </section>
          <section className="who">
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Who this course is for</span><h2>No prior experience needed</h2><p className="lead">If you love cartoons, films or games and want to make them for a living, you can start here.</p></div>
              <div className="grid g4">
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg></div><h3>Students after 10th or 12th</h3><p>Start a creative career early with a skill that is in demand.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><circle cx={12} cy={8} r={4} /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></div><h3>Graduates</h3><p>Turn your degree into a job ready creative profile.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><rect x={3} y={7} width={18} height={13} rx={2} /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg></div><h3>Working professionals</h3><p>Upskill or switch to animation and VFX.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r={1} /><circle cx="17.5" cy="10.5" r={1} /><circle cx="8.5" cy="7.5" r={1} /><circle cx="6.5" cy="12.5" r={1} /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.8 1.6-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2C19.6 16.4 22 14 22 11c0-5-4.5-9-10-9z" /></svg></div><h3>Artists</h3><p>Turn your drawing and art into a studio career.</p></div>
              </div>
            </div>
          </section>
          <section>
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow">Career paths</span><h2>Jobs this course prepares you for</h2></div>
                <p className="lead">Films, OTT shows, ads and games all need animators and VFX artists.</p>
              </div>
              <div className="jobs">
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={14} cy={4} r={2} /><path d="M7 21l3-5 3 2 1 5M6 12l3-3 4 1 3 4 3 1M10 16l-1-6" /></svg></span><h3>3D Animator</h3><p>Brings characters and objects to life.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" /><path d="M3.3 7L12 12l8.7-5M12 22V12" /></svg></span><h3>3D Modeller</h3><p>Builds characters, props and sets.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c4 0 7-3 7-7 0-5-5-8-5-13-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 9 0 4 3 7 7 7z" /></svg></span><h3>VFX Artist</h3><p>Creates fire, smoke, explosions and magic.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={3} width={20} height={18} rx={2} /><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5" /></svg></span><h3>Compositor</h3><p>Blends CG and live action into one shot.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={4} /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg></span><h3>Lighting Artist</h3><p>Lights 3D scenes so they look real.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={5} cy={12} r="2.5" /><circle cx={19} cy={6} r="2.5" /><circle cx={19} cy={18} r="2.5" /><path d="M7.3 11l9.4-4M7.3 13l9.4 4" /></svg></span><h3>Rigging Artist</h3><p>Builds the controls animators use.</p></div>
              </div>
            </div>
          </section>
          <section style={{paddingTop: 0}}>
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Your portfolio</span><h2>Projects you will create</h2><p className="lead">You leave the course with real work to show, not just a certificate.</p></div>
              <div className="projs">
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Short film, 16:9</span></div><h3>Animated short</h3><p>Animate a short scene with a character, from blocking to final render.</p><ul><li>Walk cycle and acting</li><li>Camera and timing</li><li>Final render</li></ul><div className="pj-tools"><small>Made in</small><span className="ic mx">Ma</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape s" aria-hidden="true" /><span className="pj-fmt">Turntable</span></div><h3>3D character</h3><p>Model, texture and present a 3D character.</p><ul><li>Sculpting and modelling</li><li>Textures and materials</li><li>A turntable render</li></ul><div className="pj-tools"><small>Made in</small><span className="ic zb">Zb</span><span className="ic mx">Ma</span><span className="ic ps">Ps</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">VFX, 16:9</span></div><h3>VFX shot</h3><p>Add a CG effect to live footage so it looks real.</p><ul><li>Camera tracking</li><li>Simulations</li><li>Compositing</li></ul><div className="pj-tools"><small>Made in</small><span className="ic hn">Hn</span><span className="ic nk">Nk</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Showreel, 16:9</span></div><h3>Your showreel</h3><p>Your best shots in one reel to send to studios.</p><ul><li>Choosing your best shots</li><li>Shot breakdowns</li><li>Exporting for studios</li></ul><div className="pj-tools"><small>Made in</small><span className="ic nk">Nk</span><span className="ic mx">Ma</span></div></div>
              </div>
            </div>
          </section>
          <section className="place">
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow" style={{color: 'var(--yellow)'}}>Placement assistance</span><h2>From classroom to first job</h2></div>
                <p className="lead">Our placement team works with you until you are ready for interviews.</p>
              </div>
              <div className="grid g3 steps">
                <div className="step"><b>1</b><h3>Build your portfolio</h3><p>Finish real shots and build your showreel.</p></div>
                <div className="step"><b>2</b><h3>Prepare for interviews</h3><p>Mock interviews, art tests and showreel reviews.</p></div>
                <div className="step"><b>3</b><h3>Get placement support</h3><p>Interview opportunities with animation and VFX studios.</p></div>
              </div>
              <div className="logos">
                <div><h3>Ask how placement works for you</h3><p>In your free counselling session, a counsellor walks you through portfolio reviews, interview preparation and the companies our students have worked with.</p></div>
                <div className="acts"><a className="btn" href="#enquire">Book Free Counselling</a><button className="btn dark" type="button" data-call>Call a centre</button></div>
              </div>
            </div>
          </section>
          <section id="stories">
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Student stories</span><h2>Hear it from our students</h2><p className="lead">Arena students on what they learned and where it took them.</p></div>
              <div className="vids" id="vids">
                <a className="vcard" data-yt="4ze6I6SeC5s" style={{textDecoration: 'none', color: 'inherit'}} href="https://www.youtube.com/shorts/4ze6I6SeC5s" target="_blank" rel="noopener"><div className="yt ph"><img src="https://i.ytimg.com/vi/4ze6I6SeC5s/oardefault.jpg" alt="" loading="lazy" data-hide-broken={1} /><span className="play"><svg width={26} height={26} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff" /></svg></span></div><div className="vmeta"><h3>Student testimonial</h3><p>Watch on YouTube</p></div></a>
                <a className="vcard" data-yt="d6ZwkKpLOX8" style={{textDecoration: 'none', color: 'inherit'}} href="https://www.youtube.com/shorts/d6ZwkKpLOX8" target="_blank" rel="noopener"><div className="yt ph"><img src="https://i.ytimg.com/vi/d6ZwkKpLOX8/oardefault.jpg" alt="" loading="lazy" data-hide-broken={1} /><span className="play"><svg width={26} height={26} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff" /></svg></span></div><div className="vmeta"><h3>Student testimonial</h3><p>Watch on YouTube</p></div></a>
                <a className="vcard" data-yt="4OPFFXc29hk" style={{textDecoration: 'none', color: 'inherit'}} href="https://www.youtube.com/shorts/4OPFFXc29hk" target="_blank" rel="noopener"><div className="yt ph"><img src="https://i.ytimg.com/vi/4OPFFXc29hk/oardefault.jpg" alt="" loading="lazy" data-hide-broken={1} /><span className="play"><svg width={26} height={26} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff" /></svg></span></div><div className="vmeta"><h3>Student testimonial</h3><p>Watch on YouTube</p></div></a>
                <a className="vcard" data-yt="zR_Cqxzvl2E" style={{textDecoration: 'none', color: 'inherit'}} href="https://www.youtube.com/shorts/zR_Cqxzvl2E" target="_blank" rel="noopener"><div className="yt ph"><img src="https://i.ytimg.com/vi/zR_Cqxzvl2E/oardefault.jpg" alt="" loading="lazy" data-hide-broken={1} /><span className="play"><svg width={26} height={26} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff" /></svg></span></div><div className="vmeta"><h3>Student testimonial</h3><p>Watch on YouTube</p></div></a>
              </div>
            </div>
          </section>
          <section className="exp">
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Why Arena Animation</span><h2>How you learn at Arena</h2></div>
              <div className="why">
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round"><rect x={2} y={4} width={20} height={13} rx={2} /><path d="M8 21h8M12 17v4" /></svg></span><h3>Hands on in the lab</h3><p>Most of your time is spent practising, not listening to lectures.</p></div>
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><circle cx={12} cy={8} r={4} /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></span><h3>Industry expert faculty</h3><p>Learn from people who work in the industry.</p></div>
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round"><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" /><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4" /></svg></span><h3>Workshops and masterclasses</h3><p>Sessions with industry experts to see how studios work.</p></div>
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg></span><h3>AI integrated curriculum</h3><p>Use the AI tools professionals now work with every day.</p></div>
              </div>
            </div>
          </section>
          <section className="fees" style={{paddingTop: 88}}>
            <div className="wrap">
              <div className="band">
                <div>
                  <h2>Animation and VFX course fees</h2>
                  <p style={{fontSize: 18}}>Fees, batch timings and payment options are explained in your free counselling session.</p>
                  <ul>
                    <li><svg width={20} height={20} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Student loan options to finance your course</li>
                    <li><svg width={20} height={20} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Free career counselling before you enrol</li>
                  </ul>
                </div>
                <div className="cta"><a className="btn dark" href="#enquire">Get Fees and Batch Details</a></div>
              </div>
            </div>
          </section>
          <section style={{paddingTop: 0}}>
            <div className="wrap">
              <div className="center" style={{marginBottom: 24}}><span className="eyebrow">FAQs</span><h2>Questions students ask</h2></div>
              <div className="faq">
                <details open><summary>Do I need to be good at drawing to join the animation and VFX course?</summary><p>No. Drawing helps, but the course starts from the basics and you build the skill step by step.</p></details>
                <details><summary>Can I join after 10th or 12th?</summary><p>Yes. Students can join after 10th or 12th, and graduates and working professionals are welcome too.</p></details>
                <details><summary>What is the course duration and batch timing?</summary><p>Duration depends on the programme you choose. Your counsellor will share the options that suit you.</p></details>
                <details><summary>Is there placement support?</summary><p>Yes. You get portfolio building, interview preparation and placement assistance with studios, agencies and brands.</p></details>
                <details><summary>Are the classes online or offline?</summary><p>Classes are held in our Ahmedabad centres, with hands on practice in the lab.</p></details>
                <details><summary>Which centre is nearest to me?</summary><p>We have centres in Naranpura, Satellite and Bopal. Choose the most convenient one when you book your counselling session.</p></details>
              </div>
            </div>
          </section>
          <section style={{paddingTop: 0}}>
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Visit us</span><h2>3 centres in Ahmedabad</h2></div>
              <div className="grid g3">
                <div className="loc"><h3>Naranpura</h3><p>306, 3rd Floor, Aarambh Complex, Ankur Cross Road, Naranpura, Ahmedabad 380013</p>
                  <div className="acts"><a href="tel:+917600090003">Call</a><a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20animation%20and%20VFX%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Naranpura+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Satellite</h3><p>401, 4th Floor, Titanium City Centre Mall, 100ft Shyamal Anand Nagar Road, Satellite, Ahmedabad 380015</p>
                  <div className="acts"><a href="tel:+919824061100">Call</a><a className="wa" href="https://wa.me/919824061100?text=Hi%2C%20I%20want%20to%20know%20about%20the%20animation%20and%20VFX%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Satellite+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Bopal</h3><p>4007/4008, B Wing, The Retail Park (TRP Mall), Ambli Bopal Road, Bopal, Ahmedabad 380058</p>
                  <div className="acts"><a href="tel:+917575002888">Call</a><a className="wa" href="https://wa.me/917575002888?text=Hi%2C%20I%20want%20to%20know%20about%20the%20animation%20and%20VFX%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Bopal+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
              </div>
              <div className="final">
                <div>
                  <h2>Start your animation and VFX career this month</h2>
                  <p className="lead">Book a free counselling session. Get course details, fees and batch timings, and visit the centre nearest to you.</p>
                </div>
                <div className="form-card">
                  <form className="lead-form" noValidate>
                    <div className="f"><label htmlFor="n2">Full name</label><input id="n2" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                    <div className="f"><label htmlFor="p2">Mobile number</label><div className="phone"><span>+91</span><input id="p2" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                    <input type="hidden" name="course" defaultValue="Animation and VFX" />
                    <div className="f"><label>Preferred centre</label>
                      <div className="centres">
                        <input type="radio" name="centre" id="a2" value="Naranpura" /><label htmlFor="a2">Naranpura</label>
                        <input type="radio" name="centre" id="b2" value="Satellite" /><label htmlFor="b2">Satellite</label>
                        <input type="radio" name="centre" id="d2" value="Bopal" /><label htmlFor="d2">Bopal</label>
                      </div><div className="err">Please choose a centre.</div></div>
                    <button className="btn block" type="submit">Book Free Career Counselling</button>
                  </form>
                  <div className="done"><div className="tick"><svg width={30} height={30} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" /></svg></div><h3>Thank you!</h3><p className="s">Our counsellor will call you shortly.</p></div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer><div className="wrap"><span>© 2026 Arena Animation Ahmedabad. All rights reserved.</span><a href="https://arena-animation.in/privacy-policy/" target="_blank" rel="noopener">Privacy Policy</a></div></footer>
        <div className="mbar">
          <button type="button" data-call>Call</button>
          <a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20animation%20and%20VFX%20course">WhatsApp</a>
          <a className="go" href="#enquire">Book Counselling</a>
        </div>
        <div className="sheet" id="sheet" role="dialog" aria-label="Call a centre">
          <div className="box">
            <h3>Call your nearest centre</h3>
            <a href="tel:+917600090003">Naranpura <span>+91 76000 90003</span></a>
            <a href="tel:+919824061100">Satellite <span>+91 98240 61100</span></a>
            <a href="tel:+917575002888">Bopal <span>+91 75750 02888</span></a>
            <button className="x" type="button" data-close>Close</button>
          </div>
        </div>
      </div>
      <LandingScripts />
    </div>
  );
}
