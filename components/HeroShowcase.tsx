export default function HeroShowcase() {
  return <figure className="mw-showcase">
    <a className="mw-showcase-preview" href="#projetos" aria-label="Conhecer os exemplos de sites para arquitetura e engenharia">
      <div className="mw-showcase-bar" aria-hidden="true"><span /><span /><span /><p>Portfólio de arquitetura</p></div>
      <img src="/projects/nina-valenca-800.webp" srcSet="/projects/nina-valenca-480.webp 480w, /projects/nina-valenca-800.webp 800w, /projects/nina-valenca.webp 1440w" sizes="(max-width: 800px) calc(100vw - 36px), (max-width: 1224px) 46vw, 548px" width="800" height="385" fetchPriority="high" alt="Exemplo de site Nina Valença Arquitetura, com projetos em destaque e apresentação do escritório" />
    </a>
    <figcaption><div><span className="mw-showcase-label">PROJETO CONCEITUAL</span><p>Nina Valença Arquitetura</p></div><a href="#projetos" className="rv-text-link">Ver exemplos <span aria-hidden="true">↗</span></a></figcaption>
  </figure>;
}
