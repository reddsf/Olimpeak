import { useEffect } from 'react';
import { Material } from '../types';

interface Props {
  material: Material | null;
  accentColor: string;
  onClose: () => void;
}

function tipIcon(tip: string) {
  return tip === 'subiect' ? '📄' : tip === 'barem' ? '✅' : tip === 'material' ? '📚' : '📝';
}

function downloadDoc(material: Material) {
  const html = `<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="UTF-8">
<title>${material.titlu}</title>
<style>
body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto;font-size:14px;line-height:1.7;color:#111;padding:0 20px}
.doc-header{text-align:center;border-bottom:2px solid #111;padding-bottom:16px;margin-bottom:24px}
.ministry{font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#777;margin-bottom:4px}
.olimp-title{font-size:16px;font-weight:800;margin-bottom:4px}
.doc-meta{font-size:12px;color:#555}
h2{font-size:13px;font-weight:800;text-transform:uppercase;margin:22px 0 12px;padding:7px 12px;background:#f5f5f3;border-left:3px solid #1B4FD8}
h3{font-size:13px;font-weight:700;margin:14px 0 8px}
ol,ul{padding-left:20px;margin-bottom:12px}
li{margin-bottom:6px}
table{width:100%;border-collapse:collapse;margin:12px 0}
th{background:#111;color:#fff;padding:7px 10px;text-align:left;font-size:12px}
td{padding:7px 10px;border-bottom:1px solid #e5e5e3}
tr:nth-child(even) td{background:#f9f9f7}
.note{background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:10px 14px;font-size:13px;color:#92600a;margin:14px 0}
.score-total{text-align:right;font-size:13px;font-weight:700;border-top:2px solid #111;margin-top:16px;padding-top:12px}
pre{background:#1a1a18;color:#e8e6df;padding:14px;border-radius:6px;font-size:12px;overflow-x:auto}
.pct{font-size:11px;font-weight:700;color:#1B4FD8;float:right;background:#ebf2ff;padding:2px 7px;border-radius:3px}
</style>
</head>
<body>
${material.continut}
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = material.titlu.replace(/[^a-zA-Z0-9\s\-]/g, '').trim() + '.html';
  a.click();
  URL.revokeObjectURL(url);
}

function printDoc(material: Material) {
  const win = window.open('', '_blank');
  if (!win) return;
  win.document.write(`<!DOCTYPE html>
<html lang="ro"><head><meta charset="UTF-8"><title>${material.titlu}</title>
<style>
body{font-family:Arial,sans-serif;max-width:800px;margin:30px auto;font-size:13px;line-height:1.7;color:#111}
.doc-header{text-align:center;border-bottom:2px solid #111;padding-bottom:14px;margin-bottom:22px}
.ministry{font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#777;margin-bottom:4px}
.olimp-title{font-size:15px;font-weight:800;margin-bottom:4px}
h2{font-size:13px;font-weight:800;text-transform:uppercase;margin:20px 0 10px;padding:6px 10px;background:#f5f5f3;border-left:3px solid #1B4FD8}
h3{font-size:12px;font-weight:700;margin:12px 0 6px}
ol,ul{padding-left:18px}li{margin-bottom:5px}
table{width:100%;border-collapse:collapse;margin:10px 0}
th{background:#111;color:#fff;padding:6px 9px;text-align:left;font-size:11px}
td{padding:6px 9px;border-bottom:1px solid #e5e5e3}
.note{background:#fffbeb;border:1px solid #fde68a;padding:8px 12px;font-size:12px;color:#92600a}
.score-total{text-align:right;font-size:12px;font-weight:700;border-top:2px solid #111;margin-top:14px;padding-top:10px}
pre{background:#1a1a18;color:#e8e6df;padding:12px;font-size:11px;overflow-x:auto}
.pct{font-size:10px;font-weight:700;color:#1B4FD8;float:right;background:#ebf2ff;padding:2px 6px}
@media print{body{margin:10px}}
</style></head><body>
${material.continut}
</body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 600);
}

export default function Modal({ material, accentColor, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = material ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [material]);

  if (!material) return null;

  return (
    <div className={`overlay ${material ? 'open' : ''}`} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="mhead">
          <div className="mhead-l">
            <div className="mtitle">{tipIcon(material.tip)} {material.titlu}</div>
            <div className="mmeta">
              {material.olimpiada} · Clasa {material.clasa}
              {material.an ? ` · ${material.an}` : ''}
              {material.faza ? ` · ${material.faza}` : ''}
            </div>
          </div>
          <div className="mhead-r">
            <button className="mbtn" onClick={() => printDoc(material)}>🖨 Tipărește</button>
            <button
              className="mbtn pr"
              style={{ background: accentColor }}
              onClick={() => downloadDoc(material)}
            >
              ⬇ Descarcă
            </button>
            <button className="mclose" onClick={onClose}>✕</button>
          </div>
        </div>
        <div
          className="mbody"
          style={{ '--accent': accentColor } as React.CSSProperties}
          dangerouslySetInnerHTML={{ __html: material.continut }}
        />
      </div>
    </div>
  );
}
