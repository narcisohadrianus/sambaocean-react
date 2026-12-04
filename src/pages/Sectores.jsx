import usePageMeta from '../hooks/usePageMeta';
import { meta, sectors, coverage, images } from '../data/site';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import AngolaMap from '../components/AngolaMap';
import CtaBand from '../components/CtaBand';
import { DecorTruck } from '../components/Decor';
import { MainTitle, SectorCards } from '../components/Sections';

export default function Sectores() {
  usePageMeta(meta.sectores);

  return (
    <>
      <PageBanner title="Sectores" image={images.bannerIndustria} position="center 72%" crumbs={[{ label: 'Sectores' }]} />

      <section className="section" aria-labelledby="sectores-title">
        <div className="container">
          <MainTitle id="sectores-title" title={sectors.title} intro={sectors.intro} />
          <SectorCards detailed />
        </div>
      </section>

      <section className="grey-band band-pad where is-grey" id="cobertura" aria-labelledby="cobertura-title">
        <DecorTruck className="decor-tr" />
        <div className="container where-grid">
          <div className="where-copy">
            <MainTitle id="cobertura-title" title={coverage.title} />
            <Reveal>
              <p className="big-label">{coverage.label}</p>
              <p className="lead">{coverage.text}</p>
              <p>{coverage.follow}</p>
            </Reveal>
          </div>
          <Reveal className="where-map" delay={100}>
            <AngolaMap />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
