import { useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getOlimp, OLIMPIADE } from '../data/olimpiade';
import { getMateriale, countMateriale } from '../data/index';
import { Material, TipMaterial } from '../types';
import Topbar from '../components/Topbar';
import Footer from '../components/Footer';
import Modal from '../components/Modal';

const TIP_LABELS: { tip: TipMaterial; icon: string; label: string }[] = [
  { tip: 'subiect', icon: '📄', label: 'Subiecte' },
  { tip: 'barem', icon: '✅', label: 'Bareme' },
  { tip: 'material', icon: '📚', label: 'Materiale' },
  { tip: 'rezumat', icon: '📝', label: 'Rezumate' },
];

function tipIcon(tip: string) {
  return tip === 'subiect' ? '📄' : tip === 'barem' ? '✅' : tip === 'material' ? '📚' : '📝';
}

export default function MateriePage() {
  const { id } = useParams<{ id: string }>();
  const olimpiada = getOlimp(id ?? '');

  const [clasa, setClasa] = useState<string>('');
  const [tip, setTip] = useState<TipMaterial>('subiect');
  const [faza, setFaza] = useState('toate');
  const [modal, setModal] = useState<Material | null>(null);

  if (!olimpiada) return <Navigate to="/" replace />;

  const activeClasa = clasa || olimpiada.clase[0];

  const items = useMemo(
    () => getMateriale(olimpiada.id, activeClasa, tip, faza),
    [olimpiada.id, activeClasa, tip, faza]
  );

  const counts = useMemo(
    () => ({
      subiect: countMateriale(olimpiada.id, activeClasa, 'subiect'),
      barem: countMateriale(olimpiada.id, activeClasa, 'barem'),
      material: countMateriale(olimpiada.id, activeClasa, 'material'),
      rezumat: countMateriale(olimpiada.id, activeClasa, 'rezumat'),
    }),
    [olimpiada.id, activeClasa]
  );

  return (
    <>
      <Topbar />
      <div className="page-wrap" style={{ '--accent': olimpiada.culoare } as React.CSSProperties}>
        {/* MAIN */}
        <div>
          <div className="main-title">Olimpiada de {olimpiada.nume}</div>
          <div className="main-sub">
            Cls. {olimpiada.clase[0]}–{olimpiada.clase[olimpiada.clase.length - 1]} ·
            Faza județeană &amp; națională · 2020–2024
          </div>

          {/* CLASE */}
          <div className="blabel">Clasa</div>
          <div className="clase-row">
            {olimpiada.clase.map(c => (
              <button
                key={c}
                className={`cbtn ${activeClasa === c ? 'active' : ''}`}
                onClick={() => setClasa(c)}
              >
                Clasa {c}
              </button>
            ))}
          </div>

          {/* TABS */}
          <div className="tabs">
            {TIP_LABELS.map(({ tip: t, icon, label }) => (
              <button
                key={t}
                className={`tab ${tip === t ? 'active' : ''}`}
                onClick={() => setTip(t)}
              >
                {icon} {label} <span className="tcnt">{counts[t]}</span>
              </button>
            ))}
          </div>

          {/* FAZA */}
          <div className="faza-row">
            <div className="fbtns">
              {['toate', 'Județeană', 'Națională'].map(f => (
                <button
                  key={f}
                  className={`fbtn ${faza === f ? 'active' : ''}`}
                  onClick={() => setFaza(f)}
                >
                  {f === 'toate' ? 'Toate fazele' : f}
                </button>
              ))}
            </div>
            <div className="rcnt">{items.length} fișiere</div>
          </div>

          {/* ITEMS */}
          <div className="items">
            {items.length === 0 ? (
              <div className="empty">
                <strong>Niciun fișier disponibil</strong>
                Nu avem materiale pentru această selecție momentan.
              </div>
            ) : (
              items.map((m, i) => (
                <div
                  key={m.id}
                  className="item fu"
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className="item-ico">{tipIcon(m.tip)}</div>
                  <div className="item-body">
                    <div className="item-title">{m.titlu}</div>
                    <div className="item-tags">
                      {m.an && <span className="badge by">{m.an}</span>}
                      {m.faza === 'Județeană' && <span className="badge bj">Județeană</span>}
                      {m.faza === 'Națională' && <span className="badge bn">Națională</span>}
                    </div>
                  </div>
                  <div className="item-btns">
                    <button className="btn-v" onClick={() => setModal(m)}>Vizualizează</button>
                    <button
                      className="btn-d"
                      title="Descarcă"
                      onClick={() => {
                        setModal(m);
                        setTimeout(() => {
                          const btn = document.querySelector<HTMLButtonElement>('.mbtn.pr');
                          btn?.click();
                        }, 100);
                      }}
                    >⬇</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sbox">
            <div className="sbox-head"><h3>Olimpiade</h3></div>
            <div className="sbox-body">
              {OLIMPIADE.map(o => (
                <Link
                  key={o.id}
                  to={`/${o.id}`}
                  className={`slink ${o.id === olimpiada.id ? 'active' : ''}`}
                >
                  <span className="slink-ico">{o.icon}</span>
                  {o.nume}
                </Link>
              ))}
            </div>
          </div>

          <div className="sbox">
            <div className="sbox-head"><h3>Informații</h3></div>
            <div className="sbox-body">
              <div className="sinfo">📅 Timp de lucru: 3 ore</div>
              <div className="sinfo">🏆 Punctaj total: 100p</div>
              <div className="sinfo">📋 3 subiecte obligatorii</div>
              <div className="sinfo">✏️ 10p din oficiu</div>
              <div className="sdiv" />
              <a className="slink" href="https://www.edu.ro" target="_blank" rel="noopener noreferrer">
                <span className="slink-ico">🔗</span>edu.ro
              </a>
              <a className="slink" href="https://olimpiade.edu.ro" target="_blank" rel="noopener noreferrer">
                <span className="slink-ico">🔗</span>olimpiade.edu.ro
              </a>
            </div>
          </div>
        </aside>
      </div>

      <Footer />

      <Modal
        material={modal}
        accentColor={olimpiada.culoare}
        onClose={() => setModal(null)}
      />
    </>
  );
}
