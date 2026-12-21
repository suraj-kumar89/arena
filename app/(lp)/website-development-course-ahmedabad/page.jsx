import './landing.css';
import LandingScripts from '../../../components/LandingScripts';

export const metadata = {
  title: "Website Development Course in Ahmedabad | Arena Animation",
  description: "Website development course in Ahmedabad at Arena Animation. Learn web design, HTML, CSS, JavaScript and WordPress hands on, build live websites and get placement assistance. Book free career counselling.",
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arenanaranpura.com/website-development-course-ahmedabad/' },
};

export default function WebsiteDevelopmentCourseAhmedabad() {
  return (
    <div className="lp-page lp-wd">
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
            <span className="tag" style={{top: 46, right: '47%', transform: 'rotate(-8deg)'}}>HTML and CSS</span>
            <div className="wrap">
              <div>
                <span className="pill"><svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#E1372D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg><b>Admissions open</b></span>
                <h1 className="long">Website Development Course in Ahmedabad</h1>
                <p className="sub">Learn website design and development hands on, from your first page to a live website. Build a portfolio that gets you hired, with placement assistance from Arena Animation.</p>
                <ul className="checks">
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>100% practical training</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Placement assistance</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Start after 10th or 12th</li>
                </ul>
                <div className="timeline" aria-hidden="true">
                  <div className="tl-top"><div className="tl-dots"><b /><b /><b /></div><span>index.html</span><span>Live preview</span></div>
                  <div className="vbody"><div className="wb-code"><i style={{width: '30%', background: '#F16529', marginLeft: 0}} /><i style={{width: '55%', background: '#3C9BEA', marginLeft: 8}} /><i style={{width: '70%', background: '#9a9a9a', marginLeft: 16}} /><i style={{width: '45%', background: '#F7DF1E', marginLeft: 0}} /><i style={{width: '62%', background: '#3C9BEA', marginLeft: 8}} /><i style={{width: '50%', background: '#9a9a9a', marginLeft: 16}} /><i style={{width: '34%', background: '#F16529', marginLeft: 0}} /><i style={{width: '58%', background: '#22B573', marginLeft: 8}} /></div>
                    <div className="wb-prev"><div className="nav"><i style={{width: 18, background: 'var(--red)'}} /><i style={{width: 14, marginLeft: 'auto'}} /><i style={{width: 14}} /><i style={{width: 14}} /></div><div className="wb-hero"><i style={{width: '80%'}} /><i style={{width: '55%'}} /><i style={{width: '34%', height: 10, background: '#111'}} /></div><div className="cards"><i /><i /><i /></div></div></div>
                </div>
              </div>
              <div className="form-card" id="form-top">
                <form className="lead-form" noValidate>
                  <h3>Book Free Career Counselling</h3>
                  <p className="s">Get course details, fees and batch timings from a counsellor.</p>
                  <div className="f"><label htmlFor="n1">Full name</label><input id="n1" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                  <div className="f"><label htmlFor="p1">Mobile number</label><div className="phone"><span>+91</span><input id="p1" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                  <div className="f"><label htmlFor="c1">Course</label>
                    <select id="c1" name="course" defaultValue="Website Development"><option>Video Editing</option><option>Graphic Design</option><option>Animation and VFX</option><option>UI UX Design</option><option>Game Development</option><option>Website Development</option><option>Motion Graphics</option></select></div>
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
                <div><span className="eyebrow">What you will learn</span><h2>Inside the website development course</h2></div>
                <p className="lead">From your first page to a live website. Every module ends with a project for your portfolio.</p>
              </div>
              <ol className="mods">
                <li><span className="num">01</span><div><h3>Web design basics</h3><p>Layout, colour, type and how good websites work.</p></div></li>
                <li><span className="num">02</span><div><h3>Designing pages</h3><p>Plan and design pages in Figma and Photoshop before you build.</p></div></li>
                <li><span className="num">03</span><div><h3>HTML5</h3><p>The structure of every web page.</p></div></li>
                <li><span className="num">04</span><div><h3>CSS3</h3><p>Styling, layouts and animation.</p></div></li>
                <li><span className="num">05</span><div><h3>Responsive design</h3><p>Websites that work on phones, tablets and desktops.</p></div></li>
                <li><span className="num">06</span><div><h3>JavaScript</h3><p>Menus, sliders, forms and interactive pages.</p></div></li>
                <li><span className="num">07</span><div><h3>WordPress</h3><p>Build and manage real websites quickly.</p></div></li>
                <li><span className="num">08</span><div><h3>Portfolio and live website</h3><p>Put your best websites online for interviews.</p></div></li>
              </ol>
              <div className="soft">
                <div className="soft-head"><h3>Software you will use</h3><p>The same industry standard tools that professionals use every day.</p></div>
                <div className="soft-grid">
                  <div className="sw"><span className="ic h5">H5</span><div><b>HTML5</b><small>Structure of every page</small></div></div>
                  <div className="sw"><span className="ic cs">CSS</span><div><b>CSS3</b><small>Styling and layout</small></div></div>
                  <div className="sw"><span className="ic js">JS</span><div><b>JavaScript</b><small>Interactive features</small></div></div>
                  <div className="sw"><span className="ic wpc">W</span><div><b>WordPress</b><small>Real websites, fast</small></div></div>
                  <div className="sw wide"><span className="ic ai">AI</span><div><b>AI tools</b><small>AI for code and content</small></div></div>
                </div>
              </div>
            </div>
          </section>
          <section className="who">
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Who this course is for</span><h2>No prior experience needed</h2><p className="lead">If you like technology and design and want to build websites for a living, you can start here.</p></div>
              <div className="grid g4">
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg></div><h3>Students after 10th or 12th</h3><p>Start a creative career early with a skill that is in demand.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><circle cx={12} cy={8} r={4} /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></div><h3>Graduates</h3><p>Turn your degree into a job ready creative profile.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><rect x={3} y={7} width={18} height={13} rx={2} /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg></div><h3>Working professionals</h3><p>Upskill or switch to a career in web development.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg></div><h3>Business owners</h3><p>Build and manage your own business website.</p></div>
              </div>
            </div>
          </section>
          <section>
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow">Career paths</span><h2>Jobs this course prepares you for</h2></div>
                <p className="lead">Every business needs a website, and someone to design, build and run it.</p>
              </div>
              <div className="jobs">
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={3} width={18} height={18} rx={2} /><path d="M3 9h18M9 21V9" /></svg></span><h3>Web Designer</h3><p>Designs website pages and layouts.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg></span><h3>Front End Developer</h3><p>Builds websites with HTML, CSS and JavaScript.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M5 8l4 11 3-8 3 8 4-11M4 8h3M10 8h4M17 8h3" /></svg></span><h3>WordPress Developer</h3><p>Builds and manages WordPress websites.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={4} width={20} height={13} rx={2} /><path d="M8 21h8M12 17v4" /></svg></span><h3>UI Designer</h3><p>Designs screens for websites and apps.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={4} width={20} height={16} rx={2} /><path d="M22 6l-10 7L2 6" /></svg></span><h3>Landing Page Developer</h3><p>Builds pages and emails for marketing teams.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg></span><h3>Freelance Web Developer</h3><p>Works with clients of your own, in India or abroad.</p></div>
              </div>
            </div>
          </section>
          <section style={{paddingTop: 0}}>
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Your portfolio</span><h2>Projects you will create</h2><p className="lead">You leave the course with real work to show, not just a certificate.</p></div>
              <div className="projs">
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Website, 5 pages</span></div><h3>Business website</h3><p>Design and build a full website for a local business.</p><ul><li>Page planning</li><li>Layouts for every screen</li><li>Contact form</li></ul><div className="pj-tools"><small>Made in</small><span className="ic h5">H5</span><span className="ic cs">CSS</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Landing page</span></div><h3>Product landing page</h3><p>Build a landing page for a product launch.</p><ul><li>Clear headline and layout</li><li>Animations</li><li>Fast loading</li></ul><div className="pj-tools"><small>Made in</small><span className="ic h5">H5</span><span className="ic cs">CSS</span><span className="ic js">JS</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">WordPress</span></div><h3>WordPress site</h3><p>Build a blog or online store with WordPress.</p><ul><li>Themes and plugins</li><li>Pages and menus</li><li>Going live</li></ul><div className="pj-tools"><small>Made in</small><span className="ic wpc">W</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Portfolio</span></div><h3>Portfolio website</h3><p>Build your own portfolio site and put it online.</p><ul><li>Personal branding</li><li>Project pages</li><li>Publishing your site</li></ul><div className="pj-tools"><small>Made in</small><span className="ic h5">H5</span><span className="ic cs">CSS</span><span className="ic js">JS</span></div></div>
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
                <div className="step"><b>1</b><h3>Build your portfolio</h3><p>Finish real projects and put your websites online.</p></div>
                <div className="step"><b>2</b><h3>Prepare for interviews</h3><p>Mock interviews, coding tests and portfolio reviews.</p></div>
                <div className="step"><b>3</b><h3>Get placement support</h3><p>Interview opportunities with agencies, startups and companies.</p></div>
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
                  <h2>Website development course fees</h2>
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
                <details open><summary>Do I need coding experience to join the website development course?</summary><p>No. The course starts from the basics of HTML and builds up step by step.</p></details>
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
                  <div className="acts"><a href="tel:+917600090003">Call</a><a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20website%20development%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Naranpura+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Satellite</h3><p>401, 4th Floor, Titanium City Centre Mall, 100ft Shyamal Anand Nagar Road, Satellite, Ahmedabad 380015</p>
                  <div className="acts"><a href="tel:+919824061100">Call</a><a className="wa" href="https://wa.me/919824061100?text=Hi%2C%20I%20want%20to%20know%20about%20the%20website%20development%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Satellite+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Bopal</h3><p>4007/4008, B Wing, The Retail Park (TRP Mall), Ambli Bopal Road, Bopal, Ahmedabad 380058</p>
                  <div className="acts"><a href="tel:+917575002888">Call</a><a className="wa" href="https://wa.me/917575002888?text=Hi%2C%20I%20want%20to%20know%20about%20the%20website%20development%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Bopal+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
              </div>
              <div className="final">
                <div>
                  <h2>Start your website development career this month</h2>
                  <p className="lead">Book a free counselling session. Get course details, fees and batch timings, and visit the centre nearest to you.</p>
                </div>
                <div className="form-card">
                  <form className="lead-form" noValidate>
                    <div className="f"><label htmlFor="n2">Full name</label><input id="n2" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                    <div className="f"><label htmlFor="p2">Mobile number</label><div className="phone"><span>+91</span><input id="p2" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                    <input type="hidden" name="course" defaultValue="Website Development" />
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
          <a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20website%20development%20course">WhatsApp</a>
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
