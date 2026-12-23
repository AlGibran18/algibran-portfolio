import { useEffect, useRef, useState } from 'react';
import { charts } from './data/charts.js';
import './charts.css';

const format = (value, decimals, signed) => {
  const text = Math.abs(value).toFixed(decimals);
  if (!signed || Number(text) === 0) return text;
  return (value < 0 ? '−' : '+') + text;
};

export function ChartThumbnail({ name }) {
  const chart = charts[name];
  const max = Math.max(...chart.rows.map(row => row.value));
  return <span className="chart-thumbnail">
    {chart.rows.slice(0, 5).map(row => <span key={row.label} className={row.quiet ? 'is-quiet' : ''} style={{ width: row.value / max * 100 + '%' }} />)}
  </span>;
}

export default function EvidenceChart({ name, titleAs: Title = 'strong' }) {
  const chart = charts[name];
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [viewIndex, setViewIndex] = useState(0);
  const [active, setActive] = useState(null);
  const view = chart.views?.[viewIndex];
  const rows = view ? chart.labels.map((label, index) => ({ label, value: view.values[index] })) : chart.rows;
  const [low, high] = chart.domain || [0, Math.max(...rows.map(row => row.value))];
  const position = value => (value - low) / (high - low) * 100;

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries[entries.length - 1].isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: .3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const activeRow = active === null ? null : rows[active];
  const readout = activeRow?.note
    ? activeRow.note + (activeRow.measured ? ' Value read from the published chart.' : '')
    : view ? view.note : chart.footnote;

  return <div ref={ref} className={'evidence-chart' + (visible ? ' is-visible' : '') + (view ? ' is-diverging' : '')}>
    <div className="chart-heading"><Title className="chart-title">{chart.title}</Title><p>{chart.subtitle}</p></div>
    {view && <div className="chart-controls">
      <div className="chart-views" role="group" aria-label="Prediction example">
        {chart.views.map((item, index) => <button type="button" key={item.label} aria-pressed={index === viewIndex} onClick={() => setViewIndex(index)}>{item.label}</button>)}
      </div>
      <p className="chart-legend"><span><i className="is-positive" aria-hidden="true" />{chart.legend.positive}</span><span><i className="is-negative" aria-hidden="true" />{chart.legend.negative}</span></p>
    </div>}
    <table className="chart-rows" role="table" onPointerLeave={() => setActive(null)}>
      <caption className="sr-only">{chart.title}. {chart.subtitle}</caption>
      <thead className="sr-only"><tr><th scope="col">Item</th><th scope="col">Value</th><th scope="col">Detail</th></tr></thead>
      <tbody>
        {rows.map((row, index) => {
          const start = position(Math.min(0, row.value));
          const size = position(Math.max(0, row.value)) - start;
          return <tr key={row.label} role="row" className={active === index ? 'is-active' : ''} style={{ '--row': index }}
            onPointerEnter={() => setActive(index)} onPointerDown={() => setActive(index)}>
            <th scope="row" role="rowheader">{row.label}</th>
            <td className="chart-value" role="cell">{format(row.value, chart.decimals, Boolean(view))}{chart.unit}</td>
            <td className="chart-plot" role="cell">
              {view && <span className="chart-zero" style={{ left: position(0) + '%' }} aria-hidden="true" />}
              <span className={'chart-bar' + (row.quiet ? ' is-quiet' : '') + (view ? row.value < 0 ? ' is-negative' : ' is-positive' : '')}
                style={{ left: start + '%', width: size + '%' }} aria-hidden="true" />
              {row.note && <span className="sr-only">{row.note}</span>}
            </td>
          </tr>;
        })}
      </tbody>
    </table>
    <p className="chart-readout">{readout}</p>
    {view && <p className="chart-footnote">{chart.footnote}</p>}
  </div>;
}
