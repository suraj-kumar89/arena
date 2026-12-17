import './landing.css';
import LandingScripts from '../../../components/LandingScripts';

export const metadata = {
  title: 'Video Editing Course in Ahmedabad | Arena Animation',
  description: 'Video editing course in Ahmedabad at Arena Animation. Learn editing and motion graphics hands on, build your portfolio and get placement assistance. Book free career counselling.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arena-animation.in/lp/video-editing-course-ahmedabad/' },
};

export default function VideoEditingCourseAhmedabad() {
  return (
    <div className="lp-page">
      <div>
        <header>
          <div className="wrap">
            <a href="/" aria-label="Arena Animation Home">
              <img
                src="/arena-logo.png"
                alt="Arena Animation Naranpura, Satellite, Bopal"
                width={238}
                height={73}
              />
            </a>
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
            <span className="tag" style={{ top: 46, right: '47%', transform: 'rotate(-8deg)' }}>Premiere Pro</span>
            <div className="wrap">
              <div>
                <span className="pill"><svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#E1372D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg><b>Admissions open</b></span>
                <h1>Video Editing Course in Ahmedabad</h1>
                <p className="sub">Learn video editing and motion graphics hands on, on real projects. Build a portfolio that gets you hired, with placement assistance from Arena Animation.</p>
                <ul className="checks">
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>100% practical training</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Placement assistance</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Start after 10th or 12th</li>
                </ul>
                <div className="timeline" aria-hidden="true">
                  <div className="tl-top"><div className="tl-dots"><b /><b /><b /></div><span>student_project_final.prproj</span><span>00:01:24:12</span></div>
                  <div className="track"><span className="lbl">T1</span><span className="gap" style={{ width: '18%' }} /><span className="t1" style={{ width: '22%' }} /><span className="gap" style={{ width: '52%' }} /></div>
                  <div className="track"><span className="lbl">V2</span><span className="gap" style={{ width: '8%' }} /><span className="v2" style={{ width: '30%' }} /><span className="gap" style={{ width: '14%' }} /><span className="v2" style={{ width: '36%' }} /></div>
                  <div className="track"><span className="lbl">V1</span><span className="v1" style={{ width: '24%' }} /><span className="v3" style={{ width: '20%' }} /><span className="v1" style={{ width: '28%' }} /><span className="v3" style={{ width: '20%' }} /></div>
                  <div className="track"><span className="lbl">A1</span><span className="a1 wave" style={{ width: '58%' }} /><span className="a2 wave" style={{ width: '34%' }} /></div>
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
                    <select id="c1" name="course" defaultValue="Video Editing"><option>Video Editing</option><option>Motion Graphics</option><option>Graphic Design</option><option>UI UX Design</option><option>Animation</option><option>VFX</option></select></div>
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
                  <img src="/lp/logos/bot.webp" alt="Bot" style={{ '--h': '52px' }} width={76} height={96} loading="lazy" />

                  {/* Duplicate logos for seamless marquee animation */}
                  <span aria-hidden="true" style={{ display: 'contents' }}>
                    <img src="/lp/logos/amazon.webp" alt="" style={{ '--h': '44px' }} width={319} height={96} loading="lazy" />
                    <img src="/lp/logos/lt.webp" alt="" style={{ '--h': '52px' }} width={96} height={96} loading="lazy" />
                    <img src="/lp/logos/network18.webp" alt="" style={{ '--h': '37px' }} width={418} height={96} loading="lazy" />
                    <img src="/lp/logos/byjus.webp" alt="" style={{ '--h': '44px' }} width={331} height={96} loading="lazy" />
                    <img src="/lp/logos/technicolor.webp" alt="" style={{ '--h': '44px' }} width={253} height={96} loading="lazy" />
                    <img src="/lp/logos/prime-focus.webp" alt="" style={{ '--h': '44px' }} width={331} height={96} loading="lazy" />
                    <img src="/lp/logos/phantomfx.webp" alt="" style={{ '--h': '44px' }} width={292} height={96} loading="lazy" />
                    <img src="/lp/logos/boult.webp" alt="" style={{ '--h': '52px' }} width={129} height={96} loading="lazy" />
                    <img src="/lp/logos/cimpress.webp" alt="" style={{ '--h': '26px' }} width={221} height={36} loading="lazy" />
                    <img src="/lp/logos/spyne.webp" alt="" style={{ '--h': '39px' }} width={393} height={96} loading="lazy" />
                    <img src="/lp/logos/prana.webp" alt="" style={{ '--h': '44px' }} width={221} height={96} loading="lazy" />
                    <img src="/lp/logos/lakshya.webp" alt="" style={{ '--h': '44px' }} width={276} height={96} loading="lazy" />
                    <img src="/lp/logos/tatvic.webp" alt="" style={{ '--h': '44px' }} width={317} height={96} loading="lazy" />
                    <img src="/lp/logos/affinityx.webp" alt="" style={{ '--h': '34px' }} width={455} height={96} loading="lazy" />
                    <img src="/lp/logos/bayport.webp" alt="" style={{ '--h': '44px' }} width={343} height={96} loading="lazy" />
                    <img src="/lp/logos/singarajan.webp" alt="" style={{ '--h': '44px' }} width={291} height={96} loading="lazy" />
                    <img src="/lp/logos/prismart.webp" alt="" style={{ '--h': '44px' }} width={341} height={96} loading="lazy" />
                    <img src="/lp/logos/mayabious.webp" alt="" style={{ '--h': '42px' }} width={368} height={96} loading="lazy" />
                    <img src="/lp/logos/folks.webp" alt="" style={{ '--h': '52px' }} width={137} height={96} loading="lazy" />
                    <img src="/lp/logos/vibgyor.webp" alt="" style={{ '--h': '44px' }} width={335} height={92} loading="lazy" />
                    <img src="/lp/logos/s-films.webp" alt="" style={{ '--h': '52px' }} width={132} height={96} loading="lazy" />
                    <img src="/lp/logos/zvky.webp" alt="" style={{ '--h': '44px' }} width={255} height={96} loading="lazy" />
                    <img src="/lp/logos/srv-media.webp" alt="" style={{ '--h': '44px' }} width={229} height={96} loading="lazy" />
                    <img src="/lp/logos/uniplay.webp" alt="" style={{ '--h': '44px' }} width={277} height={94} loading="lazy" />
                    <img src="/lp/logos/airvision.webp" alt="" style={{ '--h': '23px' }} width={670} height={96} loading="lazy" />
                    <img src="/lp/logos/todquest.webp" alt="" style={{ '--h': '42px' }} width={366} height={96} loading="lazy" />
                    <img src="/lp/logos/redefine.webp" alt="" style={{ '--h': '44px' }} width={332} height={96} loading="lazy" />
                    <img src="/lp/logos/sparrow.webp" alt="" style={{ '--h': '41px' }} width={375} height={96} loading="lazy" />
                    <img src="/lp/logos/bot.webp" alt="" style={{ '--h': '52px' }} width={76} height={96} loading="lazy" />
                  </span>
                </div>
              </div>

            </div>
          </section>
          <section style={{ paddingTop: 20 }}>
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow">What you will learn</span><h2>Inside the video editing course</h2></div>
                <p className="lead">From your first cut to a finished film. Every module ends with a project for your portfolio.</p>
              </div>
              <ol className="mods">
                <li><span className="num">01</span><div><h3>Editing fundamentals</h3><p>Cuts, pacing, continuity and how editors tell a story.</p></div></li>
                <li><span className="num">02</span><div><h3>Editing in Premiere Pro</h3><p>Timeline, trimming, multicam and a clean project workflow.</p></div></li>
                <li><span className="num">03</span><div><h3>Colour correction and grading</h3><p>Fix footage and give every video a consistent look.</p></div></li>
                <li><span className="num">04</span><div><h3>Sound editing</h3><p>Clean dialogue, music, effects and a balanced final mix.</p></div></li>
                <li><span className="num">05</span><div><h3>Motion graphics</h3><p>Animated titles, lower thirds and logo reveals in After Effects.</p></div></li>
                <li><span className="num">06</span><div><h3>Reels and YouTube editing</h3><p>Vertical edits, captions and hooks for social media.</p></div></li>
                <li><span className="num">07</span><div><h3>AI video workflows</h3><p>AI tools for captions, clean up and faster editing.</p></div></li>
                <li><span className="num">08</span><div><h3>Portfolio and showreel</h3><p>Put your best work together into a showreel for interviews.</p></div></li>
              </ol>
              <div className="soft">
                <div className="soft-head"><h3>Software you will use</h3><p>The same industry standard tools that studios, agencies and creators edit with.</p></div>
                <div className="soft-grid">
                  <div className="sw"><span className="ic pr">Pr</span><div><b>Premiere Pro</b><small>Editing and timelines</small></div></div>
                  <div className="sw"><span className="ic ae">Ae</span><div><b>After Effects</b><small>Motion graphics and titles</small></div></div>
                  <div className="sw"><span className="ic au">Au</span><div><b>Audition</b><small>Sound and final mix</small></div></div>
                  <div className="sw"><span className="ic ps">Ps</span><div><b>Photoshop</b><small>Thumbnails and graphics</small></div></div>
                  <div className="sw wide"><span className="ic ai">AI</span><div><b>AI video tools</b><small>Captions, clean up and faster edits</small></div></div>
                </div>
              </div>
            </div>
          </section>
          <section className="who">
            <div className="wrap">
              <div className="center" style={{ marginBottom: 40 }}><span className="eyebrow">Who this course is for</span><h2>No prior experience needed</h2><p className="lead">If you love videos and want to make them for a living, you can start here.</p></div>
              <div className="grid g4">
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg></div><h3>Students after 10th or 12th</h3><p>Start a creative career early with a skill that is in demand.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><circle cx={12} cy={8} r={4} /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></div><h3>Graduates</h3><p>Turn your degree into a job ready creative profile.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><rect x={3} y={7} width={18} height={13} rx={2} /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg></div><h3>Working professionals</h3><p>Upskill or switch to editing and motion graphics.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><rect x={2} y={5} width={15} height={14} rx={2} /><path d="M17 10l5-3v10l-5-3" /></svg></div><h3>Creators</h3><p>Edit your own reels and YouTube videos like a professional.</p></div>
              </div>
            </div>
          </section>
          <section>
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow">Career paths</span><h2>Jobs this course prepares you for</h2></div>
                <p className="lead">Every brand, agency, studio and creator now needs video. Editors are needed everywhere.</p>
              </div>
              <div className="jobs">
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={6} cy={6} r={3} /><circle cx={6} cy={18} r={3} /><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12" /></svg></span><h3>Video Editor</h3><p>Edits films, ads, interviews and corporate videos.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l10 5-10 5L2 7z" /><path d="M2 12l10 5 10-5M2 17l10 5 10-5" /></svg></span><h3>Motion Graphics Artist</h3><p>Creates animated titles, explainers and brand graphics.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={6} y={2} width={12} height={20} rx={3} /><path d="M10.5 9.5v5l4-2.5z" /></svg></span><h3>Social Media Video Editor</h3><p>Makes reels and shorts for brands and agencies.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={5} width={20} height={14} rx={4} /><path d="M10 9v6l5-3z" /></svg></span><h3>YouTube Editor</h3><p>Edits long form videos for channels and creators.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22z" /><circle cx="7.5" cy={11} r="1.2" /><circle cx={11} cy={7} r="1.2" /><circle cx={16} cy="8.5" r="1.2" /></svg></span><h3>Colourist</h3><p>Grades footage for films, ads and music videos.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg></span><h3>Freelance Editor</h3><p>Works with clients of your own, in India or abroad.</p></div>
              </div>
            </div>
          </section>
          <section style={{ paddingTop: 0 }}>
            <div className="wrap">
              <div className="center" style={{ marginBottom: 40 }}><span className="eyebrow">Your portfolio</span><h2>Projects you will create</h2><p className="lead">You leave the course with real work to show, not just a certificate.</p></div>
              <div className="projs">
                <div className="pj"><div className="pj-top"><span className="pj-shape v" aria-hidden="true" /><span className="pj-fmt">Reel, 9:16</span></div><h3>Brand reel</h3><p>Cut a short reel for a local brand, with captions, music and a strong opening.</p><ul><li>A hook in the first 3 seconds</li><li>Animated captions</li><li>Cutting to the beat</li></ul><div className="pj-tools"><small>Made in</small><span className="ic pr">Pr</span><span className="ic ae">Ae</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">YouTube, 16:9</span></div><h3>YouTube video</h3><p>Edit a long form video from raw footage, with b roll, graphics and a thumbnail.</p><ul><li>B roll and multicam edits</li><li>Titles and lower thirds</li><li>Thumbnail design</li></ul><div className="pj-tools"><small>Made in</small><span className="ic pr">Pr</span><span className="ic ps">Ps</span><span className="ic au">Au</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Ad, 16:9</span></div><h3>Product ad film</h3><p>Turn product shots into a short ad, then grade and mix it like a studio would.</p><ul><li>Colour grading</li><li>Sound design and final mix</li><li>Motion graphics end card</li></ul><div className="pj-tools"><small>Made in</small><span className="ic pr">Pr</span><span className="ic ae">Ae</span><span className="ic au">Au</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Showreel, 16:9</span></div><h3>Your showreel</h3><p>Put your best work into one video to send with every job application.</p><ul><li>Choosing your best shots</li><li>Pacing and music</li><li>Exporting for every platform</li></ul><div className="pj-tools"><small>Made in</small><span className="ic pr">Pr</span><span className="ic ae">Ae</span></div></div>
              </div>
            </div>
          </section>
          <section className="place">
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow" style={{ color: 'var(--yellow)' }}>Placement assistance</span><h2>From classroom to first job</h2></div>
                <p className="lead">Our placement team works with you until you are ready for interviews.</p>
              </div>
              <div className="grid g3 steps">
                <div className="step"><b>1</b><h3>Build your portfolio</h3><p>Finish real projects and put together a showreel.</p></div>
                <div className="step"><b>2</b><h3>Prepare for interviews</h3><p>Mock interviews, editing tests and portfolio reviews.</p></div>
                <div className="step"><b>3</b><h3>Get placement support</h3><p>Interview opportunities with studios, agencies and brands.</p></div>
              </div>
              <div className="logos">
                <div><h3>Ask how placement works for you</h3><p>In your free counselling session, a counsellor walks you through portfolio reviews, interview preparation and the companies our students have worked with.</p></div>
                <div className="acts"><a className="btn" href="#enquire">Book Free Counselling</a><button className="btn dark" type="button" data-call>Call a centre</button></div>
                <div className="row">
                  <img src="data:image/webp;base64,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" alt="Technicolor" loading="lazy" data-hide-broken={1} />
                  <img src="data:image/webp;base64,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" alt="Prana Studios" loading="lazy" data-hide-broken={1} />
                  <img src="data:image/webp;base64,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" alt="Byju's" loading="lazy" data-hide-broken={1} />
                  <img src="data:image/webp;base64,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" alt="Lakshya Digital" loading="lazy" data-hide-broken={1} />
                  <img src="data:image/webp;base64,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" alt="L&T" loading="lazy" data-hide-broken={1} />
                  <img src="data:image/webp;base64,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" alt="Amazon" loading="lazy" data-hide-broken={1} />
                </div>
              </div>
            </div>
          </section>

          <section id="stories">
            <div className="wrap">
              <div className="center" style={{ marginBottom: 40 }}>
                <span className="eyebrow">Student stories</span>
                <h2>Hear it from our students</h2>
                <p className="lead">
                  Arena students on what they learned and where it took them.
                </p>
              </div>

              <div className="vids" id="vids">
                <a
                  className="vcard"
                  data-yt="4ze6I6SeC5s"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  href="https://www.youtube.com/shorts/4ze6I6SeC5s"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="yt ph">
                    <img
                      src="https://i.ytimg.com/vi/4ze6I6SeC5s/oardefault.jpg"
                      alt=""
                      loading="lazy"
                      data-hide-broken={1}
                    />
                    <span className="play">
                      <svg width={26} height={26} viewBox="0 0 24 24">
                        <path d="M7 4l13 8-13 8z" fill="#fff" />
                      </svg>
                    </span>
                  </div>
                  <div className="vmeta">
                    <h3>Student testimonial</h3>
                    <p>Watch on YouTube</p>
                  </div>
                </a>

                <a
                  className="vcard"
                  data-yt="d6ZwkKpLOX8"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  href="https://www.youtube.com/shorts/d6ZwkKpLOX8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="yt ph">
                    <img
                      src="https://i.ytimg.com/vi/d6ZwkKpLOX8/oardefault.jpg"
                      alt=""
                      loading="lazy"
                      data-hide-broken={1}
                    />
                    <span className="play">
                      <svg width={26} height={26} viewBox="0 0 24 24">
                        <path d="M7 4l13 8-13 8z" fill="#fff" />
                      </svg>
                    </span>
                  </div>
                  <div className="vmeta">
                    <h3>Student testimonial</h3>
                    <p>Watch on YouTube</p>
                  </div>
                </a>

                <a
                  className="vcard"
                  data-yt="4OPFFXc29hk"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  href="https://www.youtube.com/shorts/4OPFFXc29hk"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="yt ph">
                    <img
                      src="https://i.ytimg.com/vi/4OPFFXc29hk/oardefault.jpg"
                      alt=""
                      loading="lazy"
                      data-hide-broken={1}
                    />
                    <span className="play">
                      <svg width={26} height={26} viewBox="0 0 24 24">
                        <path d="M7 4l13 8-13 8z" fill="#fff" />
                      </svg>
                    </span>
                  </div>
                  <div className="vmeta">
                    <h3>Student testimonial</h3>
                    <p>Watch on YouTube</p>
                  </div>
                </a>

                <a
                  className="vcard"
                  data-yt="zR_Cqxzvl2E"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  href="https://www.youtube.com/shorts/zR_Cqxzvl2E"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="yt ph">
                    <img
                      src="https://i.ytimg.com/vi/zR_Cqxzvl2E/oardefault.jpg"
                      alt=""
                      loading="lazy"
                      data-hide-broken={1}
                    />
                    <span className="play">
                      <svg width={26} height={26} viewBox="0 0 24 24">
                        <path d="M7 4l13 8-13 8z" fill="#fff" />
                      </svg>
                    </span>
                  </div>
                  <div className="vmeta">
                    <h3>Student testimonial</h3>
                    <p>Watch on YouTube</p>
                  </div>
                </a>
              </div>
            </div>
          </section>

          <section className="exp">
            <div className="wrap">
              <div className="center" style={{ marginBottom: 40 }}><span className="eyebrow">Why Arena Animation</span><h2>How you learn at Arena</h2></div>
              <div className="why">
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round"><rect x={2} y={4} width={20} height={13} rx={2} /><path d="M8 21h8M12 17v4" /></svg></span><h3>Hands on in the lab</h3><p>Most of your time is spent editing, not listening to lectures.</p></div>
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><circle cx={12} cy={8} r={4} /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></span><h3>Industry expert faculty</h3><p>Learn from people who edit for a living.</p></div>
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round"><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" /><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4" /></svg></span><h3>Workshops and masterclasses</h3><p>Sessions with industry experts to see how studios work.</p></div>
                <div><span className="ic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg></span><h3>AI integrated curriculum</h3><p>Use the AI tools editors now work with every day.</p></div>
              </div>
            </div>
          </section>
          <section className="fees" style={{ paddingTop: 88 }}>
            <div className="wrap">
              <div className="band">
                <div>
                  <h2>Video editing course fees</h2>
                  <p style={{ fontSize: 18 }}>Fees, batch timings and payment options are explained in your free counselling session.</p>
                  <ul>
                    <li><svg width={20} height={20} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Student loan options to finance your course</li>
                    <li><svg width={20} height={20} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Free career counselling before you enrol</li>
                  </ul>
                </div>
                <div className="cta"><a className="btn dark" href="#enquire">Get Fees and Batch Details</a></div>
              </div>
            </div>
          </section>
          <section style={{ paddingTop: 0 }}>
            <div className="wrap">
              <div className="center" style={{ marginBottom: 24 }}><span className="eyebrow">FAQs</span><h2>Questions students ask</h2></div>
              <div className="faq">
                <details open><summary>Do I need any experience to join the video editing course?</summary><p>No. The course starts from the basics. A love for videos and a willingness to practise is enough.</p></details>
                <details><summary>Can I join after 10th or 12th?</summary><p>Yes. Students can join after 10th or 12th, and graduates and working professionals are welcome too.</p></details>
                <details><summary>What is the course duration and batch timing?</summary><p>Duration depends on the programme you choose. Your counsellor will share the options that suit you.</p></details>
                <details><summary>Is there placement support?</summary><p>Yes. You get portfolio building, interview preparation and placement assistance with studios, agencies and brands.</p></details>
                <details><summary>Are the classes online or offline?</summary><p>Classes are held in our Ahmedabad centres, with hands on practice in the lab.</p></details>
                <details><summary>Which centre is nearest to me?</summary><p>We have centres in Naranpura, Satellite and Bopal. Choose the most convenient one when you book your counselling session.</p></details>
              </div>
            </div>
          </section>
          <section style={{ paddingTop: 0 }}>
            <div className="wrap">
              <div className="center" style={{ marginBottom: 40 }}><span className="eyebrow">Visit us</span><h2>3 centres in Ahmedabad</h2></div>
              <div className="grid g3">
                <div className="loc"><h3>Naranpura</h3><p>306, 3rd Floor, Aarambh Complex, Ankur Cross Road, Naranpura, Ahmedabad 380013</p>
                  <div className="acts"><a href="tel:+917600090003">Call</a><a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20video%20editing%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Naranpura+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Satellite</h3><p>401, 4th Floor, Titanium City Centre Mall, 100ft Shyamal Anand Nagar Road, Satellite, Ahmedabad 380015</p>
                  <div className="acts"><a href="tel:+919824061100">Call</a><a className="wa" href="https://wa.me/919824061100?text=Hi%2C%20I%20want%20to%20know%20about%20the%20video%20editing%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Satellite+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Bopal</h3><p>4007/4008, B Wing, The Retail Park (TRP Mall), Ambli Bopal Road, Bopal, Ahmedabad 380058</p>
                  <div className="acts"><a href="tel:+917575002888">Call</a><a className="wa" href="https://wa.me/917575002888?text=Hi%2C%20I%20want%20to%20know%20about%20the%20video%20editing%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Bopal+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
              </div>
              <div className="final">
                <div>
                  <h2>Start your video editing career this month</h2>
                  <p className="lead">Book a free counselling session. Get course details, fees and batch timings, and visit the centre nearest to you.</p>
                </div>
                <div className="form-card">
                  <form className="lead-form" noValidate>
                    <div className="f"><label htmlFor="n2">Full name</label><input id="n2" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                    <div className="f"><label htmlFor="p2">Mobile number</label><div className="phone"><span>+91</span><input id="p2" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                    <input type="hidden" name="course" defaultValue="Video Editing" />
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
          <a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20video%20editing%20course">WhatsApp</a>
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
