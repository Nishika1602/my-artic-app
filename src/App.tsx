// src/App.tsx
import { useEffect, useMemo, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { fetchArtworks } from './api';
import type { ArtWork } from './types';
import SelectionPanel from './components/SelectionPanel';

const DEFAULT_ROWS = 12;

export default function App() {
  const [data, setData] = useState<ArtWork[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [rows] = useState(DEFAULT_ROWS);
  const [totalRecords, setTotalRecords] = useState(0);

  const [selectedMap, setSelectedMap] = useState<Map<number, { title?: string }>>(new Map());
  const selectedIds = useMemo(() => new Set<number>(Array.from(selectedMap.keys())), [selectedMap]);

  // fetch
  async function loadPage(p: number) {
    setLoading(true);
    try {
      const { artworks, total } = await fetchArtworks(p, rows);
      setData(artworks);
      setTotalRecords(total);
    } catch (err) {
      console.error('fetch error', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPage(page); }, [page]);

  // current page selection array (DataTable expects row objects)
  const currentPageSelection = useMemo(() => {
    if (!data || data.length === 0) return [];
    return data.filter((d) => selectedIds.has(d.id));
  }, [data, selectedIds]);

  // column body templates
  const titleBody = (row: ArtWork) => <div className="truncate" title={row.title}>{row.title}</div>;
  const artistBody = (row: ArtWork) => <div className="truncate" title={row.artist_display}>{row.artist_display}</div>;
  const originBody = (row: ArtWork) => <div className="truncate" title={row.place_of_origin}>{row.place_of_origin}</div>;
  const inscriptionsBody = (row: ArtWork) => <div className="truncate" title={row.inscriptions ?? undefined}>{row.inscriptions ?? ''}</div>;
  const dateBody = (row: ArtWork) => {
    const s = row.date_start ?? '';
    const e = row.date_end ?? '';
    return <div>{s}{s && e ? ' — ' : ''}{e}</div>;
  };

  // selection changes (visible page)
  const onSelectionChange = (e: any) => {
    const pageIds = data.map((d) => d.id);
    const selectedRows: ArtWork[] = Array.isArray(e.value) ? e.value : [];
    const selectedOnPage = new Set<number>(selectedRows.map((r) => r.id));
    const newMap = new Map(selectedMap);
    for (const id of pageIds) {
      if (selectedOnPage.has(id)) {
        if (!newMap.has(id)) newMap.set(id, { title: data.find(x => x.id === id)?.title });
      } else {
        if (newMap.has(id)) newMap.delete(id);
      }
    }
    setSelectedMap(newMap);
  };

  const onPage = (e: any) => { const nextPage = Math.floor(e.first / e.rows) + 1; setPage(nextPage); };

  const onDeselect = (id: number) => { const newMap = new Map(selectedMap); newMap.delete(id); setSelectedMap(newMap); };
  const clearAll = () => setSelectedMap(new Map());

  return (
    <div className="app-container">
      <div className="header">
        <div>
          <h2 className="page-title">Art Institute — Artworks</h2>
          <div className="page-sub">Server-side pagination · selection persists across pages</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {/* Add buttons or search here later */}
        </div>
      </div>

      <div className="card">
        <SelectionPanel selectedDetails={selectedMap} onDeselect={onDeselect} clearAll={clearAll} />

        <DataTable
          value={data}
          dataKey="id"
          lazy
          paginator
          rows={rows}
          rowsPerPageOptions={[6, 12, 24]}
          totalRecords={totalRecords}
          loading={loading}
          first={(page - 1) * rows}
          onPage={onPage}
          selectionMode="checkbox"
          selection={currentPageSelection}
          onSelectionChange={onSelectionChange}
          selectionPageOnly
          showGridlines
          stripedRows
          tableStyle={{ minWidth: '60rem' }}
        >
          <Column selectionMode="multiple" headerStyle={{ width: '3em' }} />
          <Column field="title" header="Title" body={titleBody} style={{ minWidth: '220px' }} />
          <Column field="place_of_origin" header="Origin" body={originBody} style={{ minWidth: '180px' }} />
          <Column field="artist_display" header="Artist" body={artistBody} style={{ minWidth: '200px' }} />
          <Column field="inscriptions" header="Inscriptions" body={inscriptionsBody} style={{ minWidth: '240px' }} />
          <Column field="date_start" header="Date" body={dateBody} style={{ width: '120px' }} />
        </DataTable>
      </div>
    </div>
  );
}
