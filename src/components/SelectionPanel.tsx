// src/components/SelectionPanel.tsx
import React from 'react';

interface Props {
  selectedDetails: Map<number, { title?: string }>;
  onDeselect: (id: number) => void;
  clearAll: () => void;
}

export default function SelectionPanel({ selectedDetails, onDeselect, clearAll }: Props) {
  const arr = Array.from(selectedDetails.entries());
  return (
    <div className="selection-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h4 className="selection-title">Selected ({arr.length})</h4>
          <div className="selection-muted">Items selected across pages</div>
        </div>
        <div>
          <button
            onClick={clearAll}
            className="p-button p-button-text"
            style={{ cursor: 'pointer', color: '#fff' }}
          >
            Clear All
          </button>
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        {arr.length === 0 ? (
          <div className="selection-muted">No rows selected.</div>
        ) : (
          <ul style={{ paddingLeft: 18, marginTop: 8 }}>
            {arr.map(([id, info]) => (
              <li key={id} style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ maxWidth: 420 }} className="truncate" title={info.title}>{info.title}</div>
                <button className="p-button p-button-text" onClick={() => onDeselect(id)} style={{ marginLeft: 12 }}>
                  Deselect
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
