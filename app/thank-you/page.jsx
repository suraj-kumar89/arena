import './thank-you.css';
import ThankYouScripts from '../../components/ThankYouScripts';
export const metadata = {
  title: 'Thank You | Arena Animation Ahmedabad',
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <div className="ty-page">
      <div>
        <header><div className="wrap"><a href="/" aria-label="Arena Animation Home">
          <img
            src="/arena-logo.png"
            alt="Arena Animation Naranpura, Satellite, Bopal"
            width={238}
            height={73}
          />
        </a></div></header>
        <main>
          <section className="hero">
            <div className="wrap">
              <div className="tick"><svg width={40} height={40} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#E1372D" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <h1 id="ty-title">Thank you!</h1>
              <p id="ty-text">Your request for free career counselling has been received. A counsellor from Arena Animation will call you shortly.</p>
            </div>
          </section>
          <section className="next">
            <div className="wrap">
              <div className="steps">
                <div className="step"><b>1</b><h3>We call you</h3><p>A counsellor calls you to understand your goals and answer your questions.</p></div>
                <div className="step"><b>2</b><h3>Visit the centre</h3><p>Come in for your free counselling session, see the lab and meet the faculty.</p></div>
                <div className="step"><b>3</b><h3>Pick your batch</h3><p>Get the fees, payment options and batch timings, and choose what suits you.</p></div>
              </div>
            </div>
          </section>
          <section className="talk">
            <div className="wrap">
              <div className="head"><h2>Want to talk now?</h2><p>Call or WhatsApp your nearest centre.</p></div>
              <div className="locs" id="locs">
                <div className="loc" data-centre="Naranpura"><span className="tag">Your chosen centre</span><h3>Naranpura</h3><p>306, 3rd Floor, Aarambh Complex, Ankur Cross Road, Naranpura, Ahmedabad 380013</p><p className="ph">+91 76000 90003</p>
                  <div className="acts"><a href="tel:+917600090003">Call</a><a className="wa" href="https://wa.me/917600090003?text=Hi%2C%20I%20just%20booked%20free%20career%20counselling%20for%20the%20video%20editing%20course" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Naranpura+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc" data-centre="Satellite"><span className="tag">Your chosen centre</span><h3>Satellite</h3><p>401, 4th Floor, Titanium City Centre Mall, 100ft Shyamal Anand Nagar Road, Satellite, Ahmedabad 380015</p><p className="ph">+91 98240 61100</p>
                  <div className="acts"><a href="tel:+919824061100">Call</a><a className="wa" href="https://wa.me/919824061100?text=Hi%2C%20I%20just%20booked%20free%20career%20counselling%20for%20the%20video%20editing%20course" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Satellite+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
                <div className="loc" data-centre="Bopal"><span className="tag">Your chosen centre</span><h3>Bopal</h3><p>4007/4008, B Wing, The Retail Park (TRP Mall), Ambli Bopal Road, Bopal, Ahmedabad 380058</p><p className="ph">+91 75750 02888</p>
                  <div className="acts"><a href="tel:+917575002888">Call</a><a className="wa" href="https://wa.me/917575002888?text=Hi%2C%20I%20just%20booked%20free%20career%20counselling%20for%20the%20video%20editing%20course" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=Arena+Animation+Bopal+Ahmedabad" target="_blank" rel="noopener">Directions</a></div></div>
              </div>
            </div>
          </section>
        </main>
        <footer><div className="wrap"><span>© 2026 Arena Animation Ahmedabad. All rights reserved.</span><a href="https://arena-animation.in/privacy-policy/" target="_blank" rel="noopener">Privacy Policy</a></div></footer>
      </div>
      <ThankYouScripts />
    </div>
  );
}
