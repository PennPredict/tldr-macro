import Link from "next/link";
import edition from "../content/portfolio-edition.json";

type Market=(typeof edition.markets)[number];

function Sparkline({market}:{market:Market}){
  const width=160,height=42,pad=3,min=Math.min(...market.points),max=Math.max(...market.points),spread=max-min||1;
  const path=market.points.map((point,index)=>`${index?"L":"M"} ${(pad+index*((width-pad*2)/(market.points.length-1))).toFixed(1)} ${(pad+(max-point)/spread*(height-pad*2)).toFixed(1)}`).join(" ");
  return <svg className="portfolio-spark" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${market.name}, five trading-day trend`}><path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx={width-pad} cy={pad+(max-market.points.at(-1)!)/spread*(height-pad*2)} r="2.5" fill="currentColor"/></svg>
}

export default function PortfolioEdition(){
  const date=new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric",timeZone:"America/New_York"}).format(new Date(edition.published_at));
  return <main className="portfolio" id="top">
    <header className="portfolio-header">
      <Link href="#top" aria-label="TL;DR Macro home" className="portfolio-brand"><img src="/tldr-macro-logo-wide.png" alt="TL;DR Macro"/></Link>
      <div className="portfolio-edition"><span>{edition.label}</span><time dateTime={edition.published_at}>{date}</time></div>
    </header>

    <section className="portfolio-hero" aria-labelledby="portfolio-title">
      <div className="portfolio-hero-copy"><p className="portfolio-kicker">Today&apos;s brief</p><h1 id="portfolio-title">{edition.headline}</h1><div className="portfolio-summary">{edition.summary.map(sentence=><p key={sentence}>{sentence}</p>)}</div></div>
      <figure className="portfolio-photo"><img src={edition.hero_image.src} alt={edition.hero_image.alt}/><time dateTime={edition.edition_date}>DEC 4<br/>2026</time><figcaption><a href={edition.hero_image.href} target="_blank" rel="noreferrer">{edition.hero_image.credit}</a></figcaption></figure>
    </section>

    <section className="portfolio-market" aria-labelledby="markets-title"><div className="portfolio-section-head"><h2 id="markets-title">Market Snapshot</h2><p>Friday close · five trading days</p></div><div className="portfolio-market-grid">{edition.markets.map(market=><a className="portfolio-market-card" href={market.href} target="_blank" rel="noreferrer" key={market.name}><span>{market.name}</span><div><strong>{market.display_value}</strong><b data-direction={market.change>0?"up":market.change<0?"down":"flat"}>{market.change>0?"▲":"▼"} {market.display_change}</b></div><Sparkline market={market}/><small>{market.unit}</small></a>)}</div></section>

    <section className="portfolio-section" aria-labelledby="developments-title"><div className="portfolio-section-head"><h2 id="developments-title">Key Developments</h2><p>Ranked by economic significance</p></div><div className="portfolio-development-grid">{edition.developments.map((story,index)=><article className={`portfolio-development accent-${story.accent}`} key={story.headline}><div className="portfolio-story-heading"><span>{index+1}</span><h3>{story.headline}</h3></div><p>{story.what}</p><aside><strong>Why it matters</strong><p>{story.why}</p></aside><p className="portfolio-bigger"><b>Bigger picture:</b> {story.bigger}</p><a href={story.href} target="_blank" rel="noreferrer">{story.source}</a></article>)}</div></section>

    <section className="portfolio-section portfolio-connect" aria-labelledby="connect-title"><div className="portfolio-section-head"><h2 id="connect-title">How Today&apos;s Stories Connect</h2><p>Observed moves and conditional links</p></div><ol>{edition.connections.map((step,index)=><li key={step.title}><span aria-hidden="true">{step.icon}</span><div><h3>{step.title}</h3><p>{step.text}</p></div>{index<edition.connections.length-1?<b aria-hidden="true">→</b>:null}</li>)}</ol></section>

    <section className="portfolio-section" aria-labelledby="notable-title"><div className="portfolio-section-head"><h2 id="notable-title">Other Notable Updates</h2></div><div className="portfolio-notable-grid">{edition.notable.map(item=><article key={item.headline}><span aria-hidden="true">{item.icon}</span><div><h3>{item.headline}</h3><p>{item.text}</p><a href={item.href} target="_blank" rel="noreferrer">{item.source}</a></div></article>)}</div></section>

    <section className="portfolio-closing"><div className="portfolio-section portfolio-watch" aria-labelledby="watch-title"><div className="portfolio-section-head"><h2 id="watch-title">What to Watch Next</h2></div><div>{edition.calendar.map(event=><article key={event.date}><time>{event.date}</time><div><h3>{event.title}</h3><p>{event.text}</p><small>{event.paths}</small></div><a href={event.href} target="_blank" rel="noreferrer" aria-label={`Source for ${event.title}`}>↗</a></article>)}</div></div><aside className="portfolio-section portfolio-bottom" aria-labelledby="bottom-title"><div className="portfolio-section-head"><h2 id="bottom-title">Bottom Line</h2></div><h3>{edition.bottom_line.headline}</h3><p>{edition.bottom_line.text}</p><h4>Key takeaways</h4><ul>{edition.bottom_line.takeaways.map(item=><li key={item}>{item}</li>)}</ul></aside></section>

    <footer className="portfolio-footer"><p><strong>TL;DR Macro</strong> · Market intelligence, for everyone.</p><p>Historical sample edition · Educational context only; not investment advice.</p><p>{edition.verification.notes}</p></footer>
  </main>
}
