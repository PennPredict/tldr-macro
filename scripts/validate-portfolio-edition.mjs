import fs from "node:fs";
import edition from "../content/portfolio-edition.json" with {type:"json"};

const fail=message=>{console.error(`Portfolio edition failed: ${message}`);process.exitCode=1};
const required=["edition_date","published_at","cutoff","headline","summary","markets","developments","connections","notable","calendar","bottom_line","verification"];
for(const field of required)if(!edition[field])fail(`missing ${field}`);
if(edition.edition_date!=="2026-12-04")fail("sample date must remain fixed at 2026-12-04");
if(edition.label!=="Sample Edition")fail("historical homepage must be labeled Sample Edition");
if(edition.markets.length!==6)fail("exactly six primary markets are required");
if(edition.developments.length!==4||edition.notable.length!==4)fail("four primary and four secondary stories are required");
if(edition.connections.length<4||edition.connections.length>5)fail("connections must contain four or five stages");
if(edition.calendar.length<3||edition.calendar.length>4)fail("calendar must contain three or four events");
if(edition.summary.length<3||edition.summary.length>4)fail("hero summary must contain three or four sentences");
for(const market of edition.markets){
  if(market.points.length!==market.dates.length||market.points.length<5)fail(`${market.name}: dates and observations must align`);
  if(market.dates.some(date=>new Date(`${date}T12:00:00Z`).getUTCDay()%6===0))fail(`${market.name}: weekend observation present`);
  if(market.value!==market.points.at(-1))fail(`${market.name}: displayed value differs from final observation`);
  const prior=market.points.at(-2),computed=market.unit==="yield"?(market.value-prior)*100:((market.value/prior)-1)*100;
  if(Math.abs(computed-market.change)>.02)fail(`${market.name}: displayed move ${market.change} differs from computed ${computed.toFixed(2)}`);
  if(Math.sign(computed)!==Math.sign(market.change))fail(`${market.name}: direction mismatch`);
  if(!/^https:\/\//.test(market.href))fail(`${market.name}: source must be HTTPS`);
}
for(const group of [edition.developments,edition.notable,edition.calendar])for(const item of group)if(!/^https:\/\//.test(item.href))fail(`non-HTTPS source: ${item.href}`);
if(!fs.existsSync(new URL(`../public${edition.hero_image.src}`,import.meta.url)))fail("local hero image is missing");
if(edition.verification.status!=="verified historical sample")fail("verification status is not explicit");
if(!process.exitCode)console.log(`Portfolio edition passed: ${edition.edition_date}; 6 markets, 4 developments, ${edition.connections.length} connections, 4 secondary updates, and ${edition.calendar.length} future events verified.`);
