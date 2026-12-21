import './landing.css';
import LandingScripts from '../../../components/LandingScripts';

export const metadata = {
  title: "UI UX Design Course in Ahmedabad | Arena Animation",
  description: "UI UX design course in Ahmedabad at Arena Animation. Learn user research, wireframes, Figma and prototyping hands on, build your portfolio and get placement assistance. Book free career counselling.",
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arenanaranpura.com/ui-ux-design-course-ahmedabad/' },
};

export default function UiUxDesignCourseAhmedabad() {
  return (
    <div className="lp-page lp-ux">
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
            <span className="tag" style={{top: 46, right: '47%', transform: 'rotate(-8deg)'}}>Figma</span>
            <div className="wrap">
              <div>
                <span className="pill"><svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#E1372D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg><b>Admissions open</b></span>
                <h1>UI UX Design Course in Ahmedabad</h1>
                <p className="sub">Learn UI UX design hands on, from user research to app and website screens. Build a portfolio that gets you hired, with placement assistance from Arena Animation.</p>
                <ul className="checks">
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>100% practical training</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Placement assistance</li>
                  <li><svg width={22} height={22} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill="#fff" /><path d="M7 12.5l3.2 3L17 8.8" stroke="#E1372D" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>Start after 10th or 12th</li>
                </ul>
                <div className="timeline" aria-hidden="true">
                  <div className="tl-top"><div className="tl-dots"><b /><b /><b /></div><span>food_app_v3.fig</span><span>Prototype</span></div>
                  <div className="vbody"><div className="ux-row"><div className="ux-ph"><i style={{width: '60%'}} /><i className="b" /><i /><i style={{width: '70%'}} /><i className="c" /></div><span className="ux-ar" /><div className="ux-ph on"><i style={{width: '40%'}} /><i className="b" /><i className="b" /><i style={{width: '80%'}} /><i className="c" /></div><span className="ux-ar" /><div className="ux-ph"><i style={{width: '50%'}} /><i className="b" style={{height: 44}} /><i style={{width: '60%'}} /><i className="c" /></div></div></div>
                </div>
              </div>
              <div className="form-card" id="form-top">
                <form className="lead-form" noValidate>
                  <h3>Book Free Career Counselling</h3>
                  <p className="s">Get course details, fees and batch timings from a counsellor.</p>
                  <div className="f"><label htmlFor="n1">Full name</label><input id="n1" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                  <div className="f"><label htmlFor="p1">Mobile number</label><div className="phone"><span>+91</span><input id="p1" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                  <div className="f"><label htmlFor="c1">Course</label>
                    <select id="c1" name="course" defaultValue="UI UX Design"><option>Video Editing</option><option>Graphic Design</option><option>Animation and VFX</option><option>UI UX Design</option><option>Game Development</option><option>Website Development</option><option>Motion Graphics</option></select></div>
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
                <div><span className="eyebrow">What you will learn</span><h2>Inside the UI UX design course</h2></div>
                <p className="lead">From a user problem to a finished app. Every module ends with a project for your portfolio.</p>
              </div>
              <ol className="mods">
                <li><span className="num">01</span><div><h3>Design thinking</h3><p>How to understand users and the problem first.</p></div></li>
                <li><span className="num">02</span><div><h3>User research</h3><p>Interviews, personas and user journeys.</p></div></li>
                <li><span className="num">03</span><div><h3>Wireframes and user flows</h3><p>Plan screens and how people move between them.</p></div></li>
                <li><span className="num">04</span><div><h3>Visual design</h3><p>Colour, type, spacing and layout for screens.</p></div></li>
                <li><span className="num">05</span><div><h3>Figma</h3><p>Components, auto layout and design systems.</p></div></li>
                <li><span className="num">06</span><div><h3>Prototyping</h3><p>Clickable prototypes you can test with users.</p></div></li>
                <li><span className="num">07</span><div><h3>Designing for the web</h3><p>HTML, CSS and how designs get built.</p></div></li>
                <li><span className="num">08</span><div><h3>Portfolio and case studies</h3><p>Turn your projects into case studies for interviews.</p></div></li>
              </ol>
              <div className="soft">
                <div className="soft-head"><h3>Software you will use</h3><p>The same industry standard tools that professionals use every day.</p></div>
                <div className="soft-grid">
                  <div className="sw"><span className="ic fg">Fg</span><div><b>Figma</b><small>Screens, components and prototypes</small></div></div>
                  <div className="sw"><span className="ic ps">Ps</span><div><b>Photoshop</b><small>Images and mockups</small></div></div>
                  <div className="sw"><span className="ic il">Ai</span><div><b>Illustrator</b><small>Icons and illustrations</small></div></div>
                  <div className="sw"><span className="ic ht">&lt;/&gt;</span><div><b>HTML and CSS</b><small>How designs get built</small></div></div>
                  <div className="sw wide"><span className="ic ai">AI</span><div><b>AI design tools</b><small>Research, copy and faster design</small></div></div>
                </div>
              </div>
            </div>
          </section>
          <section className="who">
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Who this course is for</span><h2>No prior experience needed</h2><p className="lead">If you use apps every day and want to design them for a living, you can start here.</p></div>
              <div className="grid g4">
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg></div><h3>Students after 10th or 12th</h3><p>Start a creative career early with a skill that is in demand.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><circle cx={12} cy={8} r={4} /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></div><h3>Graduates</h3><p>Turn your degree into a job ready creative profile.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><rect x={3} y={7} width={18} height={13} rx={2} /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg></div><h3>Working professionals</h3><p>Upskill or switch to a career in product design.</p></div>
                <div className="card"><div className="ico"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={3} width={18} height={18} rx={2} /><path d="M3 9h18M9 21V9" /></svg></div><h3>Designers and developers</h3><p>Add UX skills and move into product roles.</p></div>
              </div>
            </div>
          </section>
          <section>
            <div className="wrap">
              <div className="head">
                <div><span className="eyebrow">Career paths</span><h2>Jobs this course prepares you for</h2></div>
                <p className="lead">Every app, website and software product needs designers who understand users.</p>
              </div>
              <div className="jobs">
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={3} width={18} height={18} rx={2} /><path d="M3 9h18M9 21V9" /></svg></span><h3>UI Designer</h3><p>Designs app and website screens.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={9} cy={8} r={4} /><path d="M2 21c1-4 4-6 7-6s6 2 7 6" /><path d="M16 4a4 4 0 0 1 0 8M22 21c-.5-3-2-5-4-5.5" /></svg></span><h3>UX Designer</h3><p>Researches users and plans the experience.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" /><path d="M3.3 7L12 12l8.7-5M12 22V12" /></svg></span><h3>Product Designer</h3><p>Shapes digital products from idea to launch.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={11} cy={11} r={7} /><path d="M21 21l-4.3-4.3" /></svg></span><h3>UX Researcher</h3><p>Talks to users and turns findings into decisions.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l7 17 2.5-7.5L21 11z" /></svg></span><h3>Interaction Designer</h3><p>Designs how screens move and respond.</p></div>
                <div className="job"><span className="jic"><svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg></span><h3>Freelance UI UX Designer</h3><p>Works with clients of your own, in India or abroad.</p></div>
              </div>
            </div>
          </section>
          <section style={{paddingTop: 0}}>
            <div className="wrap">
              <div className="center" style={{marginBottom: 40}}><span className="eyebrow">Your portfolio</span><h2>Projects you will create</h2><p className="lead">You leave the course with real work to show, not just a certificate.</p></div>
              <div className="projs">
                <div className="pj"><div className="pj-top"><span className="pj-shape v" aria-hidden="true" /><span className="pj-fmt">App, mobile</span></div><h3>Mobile app</h3><p>Design a mobile app from research to clickable prototype.</p><ul><li>User research and personas</li><li>Wireframes and user flows</li><li>Clickable prototype</li></ul><div className="pj-tools"><small>Made in</small><span className="ic fg">Fg</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Website, desktop</span></div><h3>Website redesign</h3><p>Redesign a real website so it is easier to use.</p><ul><li>UX review of the old site</li><li>New layout and visual design</li><li>Screens for every device</li></ul><div className="pj-tools"><small>Made in</small><span className="ic fg">Fg</span><span className="ic ps">Ps</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape s" aria-hidden="true" /><span className="pj-fmt">System</span></div><h3>Design system</h3><p>Build a small design system of colours, type and components.</p><ul><li>Colour and type styles</li><li>Reusable components</li><li>Simple documentation</li></ul><div className="pj-tools"><small>Made in</small><span className="ic fg">Fg</span><span className="ic il">Ai</span></div></div>
                <div className="pj"><div className="pj-top"><span className="pj-shape h" aria-hidden="true" /><span className="pj-fmt">Portfolio</span></div><h3>Case study</h3><p>Write up your best project as a case study for interviews.</p><ul><li>Problem and process</li><li>Before and after</li><li>Presenting your work</li></ul><div className="pj-tools"><small>Made in</small><span className="ic fg">Fg</span></div></div>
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
                <div className="step"><b>1</b><h3>Build your portfolio</h3><p>Finish real projects and write them up as case studies.</p></div>
                <div className="step"><b>2</b><h3>Prepare for interviews</h3><p>Mock interviews, design tasks and portfolio reviews.</p></div>
                <div className="step"><b>3</b><h3>Get placement support</h3><p>Interview opportunities with product companies, agencies and startups.</p></div>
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
                  <h2>UI UX design course fees</h2>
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
                <details open><summary>Do I need coding to join the UI UX design course?</summary><p>No. You learn how designs are built with HTML and CSS, but you do not need to code before you join.</p></details>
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
                  <div className="acts"><a href="tel:+917600090003">Call</a><a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20UI%20UX%20design%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Naranpura+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Satellite</h3><p>401, 4th Floor, Titanium City Centre Mall, 100ft Shyamal Anand Nagar Road, Satellite, Ahmedabad 380015</p>
                  <div className="acts"><a href="tel:+919824061100">Call</a><a className="wa" href="https://wa.me/919824061100?text=Hi%2C%20I%20want%20to%20know%20about%20the%20UI%20UX%20design%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Satellite+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc"><h3>Bopal</h3><p>4007/4008, B Wing, The Retail Park (TRP Mall), Ambli Bopal Road, Bopal, Ahmedabad 380058</p>
                  <div className="acts"><a href="tel:+917575002888">Call</a><a className="wa" href="https://wa.me/917575002888?text=Hi%2C%20I%20want%20to%20know%20about%20the%20UI%20UX%20design%20course">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Bopal+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
              </div>
              <div className="final">
                <div>
                  <h2>Start your UI UX design career this month</h2>
                  <p className="lead">Book a free counselling session. Get course details, fees and batch timings, and visit the centre nearest to you.</p>
                </div>
                <div className="form-card">
                  <form className="lead-form" noValidate>
                    <div className="f"><label htmlFor="n2">Full name</label><input id="n2" name="name" autoComplete="name" placeholder="Your name" /><div className="err">Please enter your name.</div></div>
                    <div className="f"><label htmlFor="p2">Mobile number</label><div className="phone"><span>+91</span><input id="p2" name="phone" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10 digit mobile number" /></div><div className="err">Please enter a valid 10 digit mobile number.</div></div>
                    <input type="hidden" name="course" defaultValue="UI UX Design" />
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
          <a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20want%20to%20know%20about%20the%20UI%20UX%20design%20course">WhatsApp</a>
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
