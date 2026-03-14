import { Link } from 'react-router-dom';
import { OLIMPIADE } from '../data/olimpiade';
import Topbar from '../components/Topbar';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Topbar />
      <div className="home-wrap">
        <h1 className="fu">Resurse pentru olimpiade școlare</h1>
        <p className="fu d1">
          Subiecte din ultimii 5 ani, bareme oficiale, materiale de studiu și rezumate — pentru toate clasele, complet gratuit.
        </p>
        <div className="olimpiade-grid">
          {OLIMPIADE.map((o, i) => (
            <Link
              key={o.id}
              to={`/${o.id}`}
              className={`ocard fu d${i + 1}`}
              style={{ '--c': o.culoare } as React.CSSProperties}
            >
              <div className="ocard-top">
                <div className="ocard-icon" style={{ background: o.dim }}>{o.icon}</div>
                <span className="ocard-tag">
                  {o.clase[0]}–{o.clase[o.clase.length - 1]}
                </span>
              </div>
              <div className="ocard-name">{o.nume}</div>
              <div className="ocard-desc">{o.descriere}</div>
              <div className="ocard-foot">
                <span className="ocard-cls">Jud. · Național · {o.fisiere} fișiere</span>
                <span className="ocard-arr" style={{ color: o.culoare }}>↗</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
