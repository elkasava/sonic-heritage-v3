import CatalogGrid from '../components/Catalog/CatalogGrid';

export default function ReleasesPage() {
  return (
    <section className="catalog-section" style={{ paddingTop: '8rem' }}>
      <div className="section-header">
        <p className="section-eyebrow">Het volledige archief</p>
        <h1 className="section-title">Catalogus</h1>
      </div>
      <CatalogGrid />
    </section>
  );
}
