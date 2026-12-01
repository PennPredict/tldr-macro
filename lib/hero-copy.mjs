import config from "../config/hero.json" with {type:"json"};
import summaryConfig from "../config/edition-summary.json" with {type:"json"};

const wordCount=text=>(text.match(/[A-Za-z0-9%]+/g)||[]).length;
const bucket=(change,limits)=>{const size=Math.abs(change);if(size<limits[0])return "flat";if(size<limits[1])return change>0?"small_up":"small_down";if(size<limits[2])return change>0?"medium_up":"medium_down";return change>0?"large_up":"large_down";};
const cleanTime=value=>value?.replace(/^0/,"")||"";
const agreeWithStocks=value=>value.replace(/^holds\b/,"hold").replace(/^edges\b/,"edge").replace(/^rises\b/,"rise").replace(/^falls\b/,"fall").replace(/^jumps\b/,"jump").replace(/^drops\b/,"drop").replace(/^slips\b/,"slip");
const overlapStop=new Set(["before","after","with","from","into","early","trading"]);
const contentWords=text=>new Set((text.toLowerCase().match(/[a-z]+/g)||[]).filter(word=>word.length>3&&!overlapStop.has(word)));
export const sharedHeroContentWords=(headline,summary)=>[...contentWords(headline)].filter(word=>contentWords(summary).has(word));

export function generateHeroCopy(edition){
  if(edition.hero?.headline&&edition.hero?.summary){
    const headline=edition.hero.headline,summary=edition.hero.summary,errors=[],warnings=[];
    if(wordCount(headline)>config.headline_max_words)errors.push(`Hero headline exceeds ${config.headline_max_words} words`);
    if(wordCount(summary)>config.summary_max_words)errors.push(`Hero summary exceeds ${config.summary_max_words} words`);
    if(sharedHeroContentWords(headline,summary).length>=2)warnings.push("Hero summary repeats two or more headline content words");
    return {headline,summary,lead_asset:edition.hero.lead_asset||"S&P 500",lead_bucket:edition.hero.lead_bucket||"flat",claims:edition.hero.claims||[],words:{headline:wordCount(headline),summary:wordCount(summary)},errors,warnings};
  }
  const oil=edition.markets.find(item=>item.name==="Brent crude oil");
  const stocks=edition.markets.find(item=>item.name==="S&P 500");
  const nextEvent=edition.calendar.find(item=>item.start_at&&new Date(item.start_at)>new Date(edition.updated_at));
  if(!oil||!stocks)throw new Error("Hero requires the Brent and S&P 500 registry entries");
  const oilBucket=bucket(oil.change_percent,summaryConfig.thresholds.oil_percent);
  const stockBucket=bucket(stocks.change_percent,summaryConfig.thresholds.stocks_percent);
  const stockDirection=agreeWithStocks(config.directions[stockBucket]);
  const eventIsFed=/Federal Reserve/i.test(nextEvent?.title||"");
  const headline=eventIsFed?`Oil ${config.directions[oilBucket]} before Fed decision`:`Oil ${config.directions[oilBucket]}; stocks ${stockDirection}`;
  const oilVerb=oil.change_percent>0?"gained":oil.change_percent<0?"lost":"held steady";
  const first=`Brent ${oilVerb} ${Math.abs(oil.change_percent).toFixed(2)}%.`;
  const second=eventIsFed?`The Fed decision followed at ${cleanTime(nextEvent.time)}.`:`Technology shares led broader indexes.`;
  const summary=`${first} ${second}`;
  const errors=[];
  if(wordCount(headline)>config.headline_max_words)errors.push(`Hero headline exceeds ${config.headline_max_words} words`);
  if(wordCount(summary)>config.summary_max_words)errors.push(`Hero summary exceeds ${config.summary_max_words} words`);
  const warnings=[];if(sharedHeroContentWords(headline,summary).length>=2)warnings.push("Hero summary repeats two or more headline content words");
  if(/\b(positive|negative|because|driven by|signals?|shows that)\b/i.test(`${headline} ${summary}`))errors.push("Hero contains banned causal or directional judgment wording");
  return {headline,summary,lead_asset:oil.name,lead_bucket:oilBucket,words:{headline:wordCount(headline),summary:wordCount(summary)},claims:[{sentence:first,source_urls:oil.sources.map(source=>source.href)},{sentence:second,source_urls:eventIsFed?[nextEvent?.href].filter(Boolean):stocks.sources.map(source=>source.href)}],errors,warnings};
}
