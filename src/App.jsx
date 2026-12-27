import { useState, useEffect, useRef } from "react";
import { Map, Layers, BookX, BarChart3, Library, Volume2, Turtle, Flame, Gem, Heart, Lock, Check, Star, Eye, X, Upload, Search } from "lucide-react";

// id顺序即关卡顺序：单词|音标|词性|释义|同义词|例句|例句中文|听力句|干扰项
const RAW = [
["Unit 1 租房与住宿", `deposit|dɪˈpɒz.ɪt|n./v.|押金；定金|security bond,down payment|The landlord requires a two-month deposit before you sign the lease.|房东要求你在签租约前支付两个月的押金。|Please pay the refundable deposit by bank transfer.|租金账单,水电费,维修费
lease|liːs|n./v.|租约；租借|tenancy agreement,rental contract|Most student apartments offer a twelve-month lease.|大多数学生公寓提供为期十二个月的租约。|Read the lease carefully before moving in.|房产证,搬家清单,物业费
utilities|juːˈtɪl.ə.tiz|n.|水电煤等公用事业费|bills,public services|Monthly rent excludes utilities such as electricity and gas.|月租不包含电费和燃气费等公用事业费。|Are utilities included in the weekly rent?|家具配置,停车位,中介费
furnished|ˈfɜː.nɪʃt|adj.|配备家具的|equipped,fitted out|The studio is fully furnished with a desk and wardrobe.|这间单间公寓配齐了书桌和衣柜等家具。|We prefer a furnished flat near the campus.|隔音的,临街的,合租的
landlord|ˈlænd.lɔːd|n.|房东|property owner,lessor|You should report the broken heater to the landlord immediately.|暖气坏了你应该立刻向房东报修。|The landlord will visit tomorrow morning to fix the tap.|室友,租客,中介
sublet|ˌsʌbˈlet|v./n.|转租|sublease,re-rent|She plans to sublet her room during the summer internship.|她打算在暑假实习期间把房间转租出去。|Check whether your contract allows you to sublet.|续租,退租,买断
commute|kəˈmjuːt|v./n.|通勤；上下班路程|travel to work,daily journey|A shorter commute saves her nearly an hour every day.|更短的通勤时间让她每天省下近一小时。|The commute from this suburb takes forty minutes by train.|搬迁,旅游,合租
maintenance|ˈmeɪn.tən.əns|n.|维修；保养|upkeep,servicing|Routine maintenance is handled by the building management team.|日常维修由大楼管理团队负责。|Submit a maintenance request through the resident portal.|装修,扩建,估价
evict|ɪˈvɪkt|v.|驱逐（租客）|expel,dispossess|Tenants cannot be evicted without proper legal notice.|没有合法通知，租客不能被驱逐。|The notice warned that late rent could lead to eviction.|续约,登记,补贴
vacancy|ˈveɪ.kən.si|n.|空房；空缺|availability,empty room|Demand peaks in September, leaving very few vacancies.|九月是租房高峰，空房非常少。|Do you have any single-room vacancies for October?|押金,违约金,入住率`],
["Unit 2 校园图书馆", `overdue|ˌəʊ.vəˈdjuː|adj.|逾期未还的|late,past due|Overdue library books incur a small daily fine.|逾期未还的图书会产生少量滞纳金。|Your borrowed journal is two days overdue.|已预约,已归档,绝版的
renew|rɪˈnjuː|v.|续借；更新|extend,reissue|You can renew your loan online unless another student reserved it.|除非有其他同学预约，否则你可以在线续借。|Remember to renew your books before midnight.|赔偿,销毁,捐赠
reference|ˈref.ər.əns|n./adj.|参考书目；查阅|citation,consultation|Reference books must stay inside the reading room.|参考书必须留在阅览室内。|Check the reference list at the end of the chapter.|期刊目录,借书卡,复印机
periodical|ˌpɪə.riˈɒd.ɪ.kəl|n.|期刊；定期刊物|journal,magazine|Current periodicals are displayed on the ground floor.|现刊陈列在一楼。|Back issues of periodicals are stored in the basement.|词典,地图集,学位论文
archive|ˈɑː.kaɪv|n./v.|档案馆；归档|repository,record|Researchers can access historical newspapers in the digital archive.|研究者可以在数字档案馆查阅历史报纸。|Old lecture recordings are kept in the archive.|书架,阅览桌,检索台
catalogue|ˈkæt.əl.ɒɡ|n./v.|目录；编目|index,directory|Search the online catalogue using the call number.|使用索书号检索在线目录。|Every new acquisition is catalogued within a week.|书签,封面,摘要
interlibrary|ˌɪn.təˈlaɪ.brər.i|adj.|馆际的|cross-campus,shared-network|An interlibrary loan can bring rare monographs from partner universities.|馆际互借可以从合作高校调取稀有专著。|Interlibrary requests usually take three to five working days.|自习室的,电子版的,免押金的
reserve|rɪˈzɜːv|v./n.|预约；保留借阅|hold,book|Course textbooks on reserve can only be borrowed for three hours.|保留借阅的课程教材只能借三个小时。|I have placed a reserve on that statistics handbook.|退订,核销,装订
plagiarism|ˈpleɪ.dʒər.ɪ.zəm|n.|剽窃；抄袭|piracy,unattributed copying|The library workshop teaches students how to avoid plagiarism.|图书馆工作坊教学生如何避免抄袭。|Proper paraphrasing helps prevent accidental plagiarism.|引用,校对,润色
database|ˈdeɪ.tə.beɪs|n.|数据库|repository,data bank|Students can log in remotely to search academic databases.|学生可以远程登录检索学术数据库。|Use the university database to download full-text articles.|复印卡,书评,自习区`],
["Unit 3 环保与生态", `emissions|iˈmɪʃ.ənz|n.|废气排放|discharges,outflow|Cities are introducing low-emission zones to curb air pollution.|各大城市正在推行低排放区以遏制空气污染。|Carbon emissions must fall sharply over the next decade.|可再生能源,植被覆盖,水土流失
biodiversity|ˌbaɪ.əʊ.daɪˈvɜː.sə.ti|n.|生物多样性|species richness,ecological variety|Deforestation poses a severe threat to local biodiversity.|毁林对当地生物多样性构成严重威胁。|Wetlands play a vital role in protecting biodiversity.|气候变暖,能源消耗,城市扩张
sustainable|səˈsteɪ.nə.bəl|adj.|可持续的|viable,eco-friendly|Sustainable agriculture balances crop yields with soil health.|可持续农业在作物产量与土壤健康之间取得平衡。|We need sustainable packaging to cut plastic waste.|一次性的,高耗能的,不可逆的
deforestation|diːˌfɒr.ɪˈsteɪ.ʃən|n.|毁林；森林砍伐|forest clearance,logging|Illegal deforestation accelerates soil erosion on steep slopes.|非法砍伐会加速陡坡上的水土流失。|Satellite images track deforestation in tropical basins.|植树造林,退耕还林,生态修复
renewable|rɪˈnjuː.ə.bəl|adj.|可再生的|replenishable,clean|Solar and wind are the fastest-growing renewable energy sources.|太阳能和风能是增长最快的可再生能源。|Grid storage helps balance intermittent renewable power.|化石燃料,核废料,有限储备
conservation|ˌkɒn.səˈveɪ.ʃən|n.|保护；节约|preservation,protection|Water conservation campaigns are crucial in drought-prone regions.|节水宣传在易旱地区至关重要。|Marine conservation requires international cooperation.|开采,污染,开发
biodegradable|ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl|adj.|可生物降解的|compostable,decomposable|Switching to biodegradable utensils reduces landfill pressure.|改用可生物降解餐具能减轻填埋场压力。|Make sure the bags are certified as biodegradable.|难降解的,有毒的,合成的
footprint|ˈfʊt.prɪnt|n.|（碳/生态）足迹|environmental impact,trace|Eating less red meat can lower an individual's carbon footprint.|少吃红肉可以降低个人的碳足迹。|Public transit helps shrink your daily carbon footprint.|回收率,排放限额,生态廊道
mitigate|ˈmɪt.ɪ.ɡeɪt|v.|减轻；缓解|alleviate,lessen|Urban green roofs help mitigate the heat island effect.|城市屋顶绿化有助于缓解热岛效应。|Early warnings mitigate flood damage in coastal towns.|加剧,掩盖,复制
contamination|kənˌtæm.ɪˈneɪ.ʃən|n.|污染；沾染|pollution,adulteration|Improper sorting causes contamination in recycling batches.|分类不当会导致回收批次受到污染。|Groundwater contamination threatens nearby farmland.|净化,过滤,监测`],
];

const EXTRA = `deposit|de(下)+posit(放)：先“放下”的一笔钱|pay a deposit 支付押金|可退押金是 security deposit；down payment 指分期购物的首付，两者不能随意互换。
lease|源自“松开、放手”：把房子放给别人用|sign a lease 签租约|lease 多指书面的定期租约；rent 常指租金或日常租用。
utilities|util(使用)：日常要“用”的水电煤|utility bills 水电煤账单|单数 utility 在学术文章中常指“实用性”。
furnished|联想 furniture(家具)：配好了家具|fully furnished 家具齐全的|反义 unfurnished；furnish sb with sth 表示向某人提供某物。
landlord|land(土地)+lord(主人)|a private landlord 私人房东|租客是 tenant；女房东可称 landlady。
sublet|sub(次一级)+let(出租)：二次出租|sublet a room 转租房间|过去式和过去分词都是 sublet。
commute|com+mut(变换)：每天在两地间来回切换|a daily commute 每日通勤|多指固定往返上班上学，不用于旅游出行。
maintenance|maintain(维持)+ance|maintenance costs 维护费用|动词 maintain 在阅读中还常表示“坚称”。
evict|e(出)+vict(征服)：强行赶出去|evict a tenant 驱逐租客|易混 evacuate：为安全而疏散。
vacancy|vac(空)+ancy|a job vacancy 职位空缺|易混 vacation(假期)；形容词是 vacant。
overdue|over(超过)+due(到期)|an overdue book 逾期图书|long overdue 表示“早就该做了”。
renew|re(再)+new(新)：让期限重新开始|renew a loan 续借|名词 renewal；也可用于续签证件、合同。
reference|refer(查阅、提及)+ence|a reference list 参考文献列表|听力场景中还常指“推荐信、推荐人”。
periodical|period(周期)：按周期出版|an academic periodical 学术期刊|journal 偏学术，magazine 偏大众读物。
archive|联想：ar-chive 读作“阿kai夫”，阿凯夫管旧档案|a digital archive 数字档案库|ch 读 /k/；复数 archives 常指档案馆藏。
catalogue|cata(向下)+logue(说)：逐条往下列|an online catalogue 在线目录|美式拼写 catalog；a catalogue of errors 指一连串错误。
interlibrary|inter(之间)+library|an interlibrary loan 馆际互借|inter- 表示“之间”，intra- 表示“内部”。
reserve|re(回)+serve(保存)：先留着|reserve a seat 预订座位|别与 preserve(保护)混淆；nature reserve 是自然保护区。
plagiarism|源自拉丁语“绑架者”：绑走别人的文字|commit plagiarism 剽窃|不可数名词；动词 plagiarise。
database|data(数据)+base(基地)|search a database 检索数据库|学术写作中 data 常按复数处理：data show。
emissions|e(出)+miss(送)：向外送出|carbon emissions 碳排放|易混 omission(遗漏)；动词 emit。
biodiversity|bio(生命)+diversity(多样)|loss of biodiversity 生物多样性丧失|通常不可数；形容词 diverse。
sustainable|sus(从下)+tain(撑住)+able|sustainable development 可持续发展|写作高频；名词 sustainability。
deforestation|de(去除)+forest(森林)+ation|halt deforestation 遏止毁林|反向概念：reforestation 再造林，afforestation 造林。
renewable|re(再)+new(新)+able|renewable energy 可再生能源|renewables 可作名词，指可再生能源。
conservation|con+serv(保存)+ation|wildlife conservation 野生动物保护|拼写易混 conversation(对话)。
biodegradable|bio(生物)+degrade(分解)+able|biodegradable packaging 可降解包装|compostable(可堆肥)要求更严，并非完全同义。
footprint|foot(脚)+print(印)：留下的影响|a carbon footprint 碳足迹|常与 reduce 或 shrink 搭配。
mitigate|miti(温和)：让情况变温和|mitigate the impact 减轻影响|易混 militate against(不利于)。
contamination|con+tamin(接触)：脏东西接触混入|water contamination 水污染|强调混入有害物质；动词 contaminate。`;

const NOTES = Object.fromEntries(EXTRA.split("\n").map(l => { const [w, memory_tip, collocation, usage_note] = l.split("|"); return [w, { memory_tip, collocation, usage_note }]; }));
const BASE = RAW.flatMap(([, text], u) => text.split("\n").map((line, i) => {
  const [word, ipa, pos, meaning, syn, ex, cn, listen, dis] = line.split("|");
  return { id: `${u}-${i}`, u, word, ipa, pos, meaning, syn: syn.split(","), ex, cn, listen, dis: dis.split(","), ...NOTES[word] };
}));
const BASE_LEVELS = RAW.flatMap((_, u) => { const l = BASE.filter(w => w.u === u); return [l.slice(0, 5), l.slice(5)]; });

let WORDS = [...BASE], byId = Object.fromEntries(BASE.map(w => [w.id, w])), LEVELS = [...BASE_LEVELS], synced;
function sync(custom = []) {
  if (synced === custom) return;
  synced = custom;
  WORDS = [...BASE, ...custom];
  byId = Object.fromEntries(WORDS.map(w => [w.id, w]));
  LEVELS = [...BASE_LEVELS];
  [...new Set(custom.map(w => w.batch))].forEach(b => {
    const l = custom.filter(w => w.batch === b);
    for (let i = 0; i < l.length; i += 5) LEVELS.push(l.slice(i, i + 5));
  });
}

const norm = v => String(v ?? "").trim().toLowerCase();
const esc = v => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const blankRe = w => new RegExp(`(?<![a-z])(${esc(w.word)}(ed|d|s)?${w.word === "vacancy" ? "|vacancies" : ""}${w.word === "emissions" ? "|emission" : ""})(?![a-z])`, "i");

function parseCSV(text) {
  const rows = [[]]; let cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && !cell) quoted = true;
    else if (c === ",") { rows.at(-1).push(cell); cell = ""; }
    else if (c === "\n") { rows.at(-1).push(cell); cell = ""; rows.push([]); }
    else if (c !== "\r") cell += c;
  }
  if (quoted) throw new Error("CSV 格式有误：有未闭合的引号");
  rows.at(-1).push(cell);
  const [head, ...body] = rows.filter(r => r.some(x => x.trim()));
  const keys = (head || []).map(norm);
  if (!keys.includes("word") || !keys.includes("meaning")) throw new Error("CSV 第一行必须是表头，且包含 word 和 meaning 两列");
  return body.map((r, i) => {
    if (r.length > keys.length) throw new Error(`CSV 第 ${i + 2} 行的列数多于表头，含逗号的内容请用英文双引号括起来`);
    return Object.fromEntries(keys.map((k, j) => [k, r[j] ?? ""]));
  });
}

function parseJSON(text) {
  let data;
  try { data = JSON.parse(text); }
  catch (e) { throw new Error(`JSON 格式有误，请检查逗号、引号和括号（${e.message}）`); }
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.words)) return data.words;
  if (Array.isArray(data?.units)) return data.units.flatMap(u => {
    if (!Array.isArray(u?.words)) throw new Error("JSON 中每个 units 项都需要 words 数组");
    return u.words.map(w => w && typeof w === "object" ? { unit: u.id, ...w } : w);
  });
  throw new Error("JSON 结构无法识别：需要单词数组，或包含 words / units 字段的对象");
}

const str = v => typeof v === "string" || typeof v === "number" ? String(v).trim() : "";
const list = v => (Array.isArray(v) ? v : str(v).split(/[;；|]/)).map(str).filter(Boolean);
const UNIT_IDS = ["unit_housing", "unit_library", "unit_environment"];

function importWords(text, isCSV, custom, batchLabel = "auto") {
  text = text.replace(/^\uFEFF/, "").trim();
  if (!text) throw new Error("内容为空，请选择文件或粘贴 JSON");
  const rows = isCSV ? parseCSV(text) : parseJSON(text);
  if (!rows.length) throw new Error("没有找到任何单词");
  const bad = rows.flatMap((r, i) => r && typeof r.word === "string" && r.word.trim() && str(r.meaning) ? [] : [i + 1]);
  if (bad.length) throw new Error(`第 ${bad.slice(0, 8).join("、")} 条${bad.length > 8 ? "等" : ""}缺少必填字段 word 或 meaning，本次未导入任何单词`);
  const seen = new Set([...BASE, ...custom].map(w => norm(w.word)));
  const batch = batchLabel, added = [];
  rows.forEach(r => {
    const key = norm(r.word);
    if (seen.has(key)) return;
    seen.add(key);
    const unit = str(r.unit);
    const u = [0, 1, 2].find(i => unit === UNIT_IDS[i] || unit === RAW[i][0]) ?? 3;
    added.push({
      id: `c-${key}`, u, batch, word: r.word.trim(), meaning: str(r.meaning),
      ipa: str(r.ipa).replace(/^\/|\/$/g, ""), pos: str(r.pos), syn: list(r.synonyms || r.syn),
      ex: str(r.example || r.ex), cn: str(r.example_cn || r.cn), listen: str(r.listening_prompt || r.listen), dis: list(r.distractors || r.dis),
      memory_tip: str(r.memory_tip), collocation: str(r.collocation), usage_note: str(r.usage_note),
    });
  });
  return { added, skipped: rows.length - added.length };
}

const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const dayKey = (n = 0) => new Date(Date.now() - n * 864e5).toDateString();
function speak(text, rate = 1, onDone) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const s = new SpeechSynthesisUtterance(text);
  const vs = speechSynthesis.getVoices();
  s.voice = vs.find(v => v.lang === "en-GB") || vs.find(v => v.lang === "en-US") || null;
  s.lang = s.voice?.lang || "en-GB"; s.rate = rate;
  if (onDone) { s.onend = s.onerror = () => { s.onend = s.onerror = null; onDone(); }; window.__utterance = s; } // 保留引用，避免部分浏览器不触发 onend
  speechSynthesis.speak(s);
}

const KEY = "ielts-quest-v1";
const store = {
  async load() {
    if (window.storage) {
      try { return JSON.parse((await window.storage.get(KEY, false)).value); }
      catch (e) { if (e.code === "read_failed") throw e; return null; }
    }
    try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
  },
  async save(v) {
    try {
      if (window.storage) await window.storage.set(KEY, JSON.stringify(v), false);
      else localStorage.setItem(KEY, JSON.stringify(v));
    } catch (e) { console.error(e); }
  },
};
const INIT = { xp: 0, gems: 60, hearts: 5, streak: 0, last: "", freeze: 0, goal: 50, day: "", dayXp: 0, done: 0, words: {}, mist: {}, beaten: 0, custom: [] };

const CSS = `
.g{--c:#58CC02;--s:#46a302}.b{--c:#1CB0F6;--s:#1487bd}.r{--c:#FF4B4B;--s:#cc3333}.y{--c:#FFC800;--s:#d19f00}.n{--c:#afafaf;--s:#8a8a8a}
.btn{background:var(--c);color:#fff;border:0 solid var(--s);border-bottom-width:4px;border-radius:16px;font-weight:800;padding:10px 16px}
.opt{background:#fff;border:2px solid #e5e5e5;border-bottom-width:4px;border-radius:16px;font-weight:700;padding:12px;color:#3c3c3c}
.btn:active:not(:disabled),.opt:active:not(:disabled){transform:translateY(3px);border-bottom-width:1px}
.opt.sel{border-color:#1CB0F6;background:#ddf4ff}.opt.good{border-color:#58CC02;background:#d7ffb8}.opt.bad{border-color:#FF4B4B;background:#ffdfe0}
.face{grid-area:1/1;min-height:0;overflow:hidden;background:#fff;color:#3c3c3c;border:2px solid #e5e5e5;border-bottom-width:4px;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.scroll{overflow-y:auto;min-height:0;scroll-behavior:smooth;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;overflow-wrap:anywhere}
.pulse{animation:p 1.4s infinite}@keyframes p{50%{box-shadow:0 0 0 14px rgba(88,204,2,.2)}}
.up{animation:u .25s}@keyframes u{from{transform:translateY(100%)}}
.node{width:76px;height:68px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:var(--c);border:0 solid var(--s);border-bottom-width:8px}
.node:active{transform:translateY(5px);border-bottom-width:3px}
.lock{--c:#e5e5e5;--s:#b7b7b7;color:#afafaf}
.ring{padding:8px;border:6px solid #e5e5e5;border-radius:50%}
.bubble{position:relative;margin-bottom:12px;padding:6px 16px;background:#fff;border:2px solid #e5e5e5;border-radius:12px;font-weight:800;color:#58CC02;animation:bob 1.2s ease-in-out infinite}
.bubble::after{content:"";position:absolute;left:50%;bottom:-7px;width:10px;height:10px;margin-left:-5px;background:#fff;border:solid #e5e5e5;border-width:0 2px 2px 0;transform:rotate(45deg)}
@keyframes bob{50%{transform:translateY(-6px)}}
.conf{position:fixed;top:-20px;animation:f 2.5s forwards;pointer-events:none}@keyframes f{to{transform:translateY(105vh) rotate(720deg)}}`;

const Audio = ({ text }) => (
  <div className="flex justify-center gap-3">
    <button className="btn b" aria-label="常速播放" onClick={() => speak(text)}><Volume2 /></button>
    <button className="btn b" aria-label="0.8倍慢速" onClick={() => speak(text, 0.8)}><Turtle /></button>
  </div>
);
const Bar = ({ v }) => <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden"><div className="h-full" style={{ width: `${Math.min(100, v)}%`, background: "#58CC02" }} /></div>;

function makeQ(type, w) {
  const others = mix(WORDS.filter(x => x.id !== w.id));
  const uniq = (answer, pool) => mix([answer, ...[...new Set(pool)].filter(x => x !== answer).slice(0, 3)]);
  if (type === "spell") return { type, w, title: `听单词并拼写（${w.meaning}）`, audio: w.word, answer: w.word };
  if (type === "cloze" && blankRe(w).test(w.ex)) return { type, w, title: "语境选词填空", text: w.ex.replace(blankRe(w), "_____"), answer: w.word, options: uniq(w.word, others.map(x => x.word)) };
  if ((type === "syn" || type === "card") && w.syn.length) return { type: "syn", w, title: `“${w.word}” 的同义替换是？`, answer: w.syn[0], options: uniq(w.syn[0], others.filter(x => x.syn.length && !w.syn.includes(x.syn[0])).map(x => x.syn[0])) };
  return { type: "listen", w, title: w.listen ? "听句子，选出关键词的意思" : "听发音，选出中文意思", audio: w.listen || w.word, answer: w.meaning, options: uniq(w.meaning, [...w.dis, ...others.map(x => x.meaning)]) };
}

function Match({ q, onMiss, onDone }) {
  const [right] = useState(() => mix(q.pairs));
  const [sel, setSel] = useState(null), [ok, setOk] = useState([]), [bad, setBad] = useState(null);
  const pick = w => {
    if (!sel) return;
    if (w.syn[0] === sel.syn[0]) { const n = [...ok, sel.id, w.id]; setOk(n); setBad(null); if (new Set(n).size === q.pairs.length) onDone(); }
    else { setBad(w.id); onMiss(sel, w.syn[0]); }
    setSel(null);
  };
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="flex flex-col gap-3">{q.pairs.map(w => <button key={w.id} disabled={ok.includes(w.id)} onClick={() => { setSel(w); speak(w.word); }} className={`opt ${ok.includes(w.id) ? "good opacity-50" : sel?.id === w.id ? "sel" : ""}`}>{w.word}</button>)}</div>
      <div className="flex flex-col gap-3">{right.map(w => <button key={w.id} disabled={ok.includes(w.id)} onClick={() => pick(w)} className={`opt ${ok.includes(w.id) ? "good opacity-50" : bad === w.id ? "bad" : ""}`}>{w.syn[0]}</button>)}</div>
    </div>
  );
}

function Quiz({ init, practice, hearts, onRight, onWrong, onExit, onFinish }) {
  const [queue, setQueue] = useState(init), [res, setRes] = useState(null), [typed, setTyped] = useState("");
  const [n, setN] = useState(0), [combo, setCombo] = useState(0), [turn, setTurn] = useState(0);
  const [pick, setPick] = useState("");
  const q = queue[0];
  useEffect(() => { if (q?.audio) speak(q.audio); }, [turn]);
  const check = val => {
    if (res || !val.trim()) return;
    const good = val.trim().toLowerCase() === q.answer.toLowerCase();
    if (good) { onRight(combo); setCombo(combo + 1); setN(n + 1); }
    else { onWrong(q.type, q.w, val, q.answer); setCombo(0); }
    setRes({ good, val });
  };
  const next = () => {
    if (!practice && hearts <= 0) return onExit();
    const rest = res.good ? queue.slice(1) : [...queue.slice(1), q];
    if (!rest.length) return onFinish();
    setQueue(rest); setRes(null); setTyped(""); setPick(""); setTurn(turn + 1);
  };
  return (
    <div className="max-w-xl mx-auto p-4 pb-64">
      <div className="flex items-center gap-3 mb-6">
        <button aria-label="退出" onClick={onExit}><X /></button><Bar v={(n / init.length) * 100} />
        <span className="flex items-center gap-1 font-bold text-red-500"><Heart fill="currentColor" />{hearts}</span>
      </div>
      {combo > 1 && <p className="text-center font-extrabold text-yellow-500">连击 ×{combo}</p>}
      <h2 className="text-xl font-extrabold mb-4">{q.title}</h2>
      {q.audio && <div className="mb-5"><Audio text={q.audio} /></div>}
      {q.text && <p className="text-lg mb-5">{q.text}</p>}
      {q.type === "match" ? (
        <Match key={turn} q={q} onMiss={(w, val) => { onWrong("syn", w, val, w.syn[0]); setCombo(0); if (!practice && hearts <= 1) setRes({ good: false, val }); }} onDone={() => { onRight(combo); setN(n + 1); setRes({ good: true }); }} />
      ) : q.type === "spell" ? (
        <div className="flex flex-col gap-3">
          <input className="opt text-center" value={typed} disabled={!!res} aria-label="拼写单词" autoCapitalize="off" spellCheck={false} onChange={e => setTyped(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.nativeEvent.isComposing && check(typed)} />
        </div>
      ) : (
        <div className="grid gap-3">{q.options.map(o => <button key={o} disabled={!!res} className={`opt ${res && o === q.answer ? "good" : res?.val === o ? "bad" : !res && pick === o ? "sel" : ""}`} onClick={() => setPick(o)}>{o}</button>)}</div>
      )}
      {!res && q.type !== "match" && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t-2 border-gray-200 z-30">
          <div className="max-w-xl mx-auto">
            <button className={`btn w-full ${(q.type === "spell" ? typed.trim() : pick) ? "g" : "n"}`} disabled={!(q.type === "spell" ? typed.trim() : pick)} onClick={() => check(q.type === "spell" ? typed : pick)}>检查</button>
          </div>
        </div>
      )}
      {res && (
        <div className="up fixed bottom-0 left-0 right-0 p-4 z-30" style={{ background: res.good ? "#d7ffb8" : "#ffdfe0" }}>
          <div className="max-w-xl mx-auto">
            <p className="font-extrabold text-lg">{res.good ? "太棒了！" : `正确答案：${q.answer || "配对未完成"}`}</p>
            {q.w && <p className="text-sm mb-3">{q.w.word}：{q.w.meaning}。{q.w.cn}</p>}
            <button className={`btn w-full ${res.good ? "g" : "r"}`} onClick={next}>{!practice && hearts <= 0 ? "红心用完，返回" : "继续"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function LearnPath({ done, onStart }) {
  const [open, setOpen] = useState(null);
  const sections = RAW.map(([title], u) => ({ title, ids: [u * 2, u * 2 + 1] }));
  if (LEVELS.length > 6) sections.push({ title: "自动 / 导入词汇", ids: LEVELS.slice(6).map((_, i) => i + 6) });
  return (
    <div className="max-w-md mx-auto">
      {sections.map(({ title, ids }, u) => {
        const tone = ["g", "b", "y", "r"][u];
        const cleared = ids.every(i => i < done);
        return (
          <section key={title} className="mb-6">
            <div className={`btn ${tone}`}>
              <p className="text-xs opacity-80">第 {u + 1} 单元</p>
              <h2 className="text-lg font-extrabold">{title.replace(/^Unit \d+ /, "")}</h2>
            </div>
            <div className="flex flex-col items-center gap-5 py-10">
              {ids.map(i => {
                const passed = i < done, cur = i === done, locked = i > done;
                const x = [0, 44, 70, 44, 0, -44, -70, -44][i % 8];
                return (
                  <div key={i} className="flex flex-col items-center w-full">
                    <div className="relative flex flex-col items-center" style={{ transform: `translateX(${x}px)` }}>
                      {cur && open !== i && <span className="bubble">开始</span>}
                      <div className={cur ? "ring" : ""}>
                        <button aria-label={`第 ${i + 1} 关`} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className={`node ${passed ? "y" : cur ? tone : "lock"}`}>
                          {passed ? <Check size={34} strokeWidth={4} /> : cur ? <Star size={34} fill="currentColor" /> : <Lock size={28} />}
                        </button>
                      </div>
                    </div>
                    {open === i && (
                      <div className={`btn ${locked ? "n" : tone} w-64 mt-4 text-center`}>
                        <p>第 {i + 1} 关 · {LEVELS[i].length} 个词</p>
                        {locked ? <p className="text-sm">完成前面的关卡即可解锁</p> :
                          <button className="opt w-full mt-2" onClick={() => onStart(i)}>{passed ? "再练一次" : "开始学习"}</button>}
                      </div>
                    )}
                  </div>
                );
              })}
              <span className="text-5xl" role="img" aria-label={cleared ? "单元完成" : "单元未完成"} style={{ filter: cleared ? "none" : "grayscale(1)", opacity: cleared ? 1 : 0.45 }}>{cleared ? "🏆" : "🎁"}</span>
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Cards({ s, mark }) {
  const [unit, setUnit] = useState(-1);
  const build = u => WORDS.filter(w => (u < 0 || w.u === u) && s.words[w.id] !== "known").map(w => w.id);
  const [queue, setQueue] = useState(() => build(-1)), [flip, setFlip] = useState(false), [show, setShow] = useState(false);
  const [playing, setPlaying] = useState(false), [shuffled, setShuffled] = useState(false);
  const [times, setTimes] = useState(2), [gap, setGap] = useState(2), [tick, setTick] = useState(0);
  const list = WORDS.filter(w => unit < 0 || w.u === unit);
  const known = list.filter(w => s.words[w.id] === "known").length;
  const w = byId[queue[0]];
  const choose = u => { setUnit(u); setQueue(shuffled ? mix(build(u)) : build(u)); setFlip(false); setShow(false); };
  const toggleShuffle = () => { setQueue(shuffled ? build(unit) : mix(build(unit))); setShuffled(!shuffled); setShow(false); };
  // 循环播放：读完当前词后把它移到队尾，不改变掌握状态
  useEffect(() => {
    if (!playing || !w) return;
    let count = 0, timer, stopped = false;
    const play = () => speak(w.word, 1, () => {
      if (stopped) return;
      if (++count < times) timer = setTimeout(play, 700);
      else timer = setTimeout(() => { setQueue(q => [...q.slice(1), q[0]]); setTick(t => t + 1); }, gap * 1000);
    });
    play();
    return () => { stopped = true; clearTimeout(timer); window.speechSynthesis?.cancel(); };
  }, [playing, w?.id, times, gap, tick]);
  const rate = r => {
    mark(w, r);
    const rest = queue.slice(1);
    if (r === "again") rest.splice(2, 0, w.id);
    if (r === "fuzzy") rest.push(w.id);
    setQueue(rest); setFlip(false); setShow(false);
  };
  const face = on => ({ pointerEvents: on ? "auto" : "none", visibility: on ? "visible" : "hidden", transition: "visibility .25s" });
  return (
    <div className="max-w-md mx-auto">
      <div className="flex flex-wrap gap-2 mb-3">{[["全部", -1], ["租房", 0], ["图书馆", 1], ["环保", 2], ["自动/导入", 3]].filter(([, u]) => u !== 3 || WORDS.some(w => w.u === 3)).map(([t, u]) => <button key={t} className={`opt ${unit === u ? "sel" : ""}`} onClick={() => choose(u)}>{t}</button>)}</div>
      <Bar v={list.length ? (known / list.length) * 100 : 0} /><p className="text-sm text-gray-500 my-2">已掌握 {known}/{list.length}</p>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <button className={`btn ${playing ? "r" : "g"}`} disabled={!w} onClick={() => setPlaying(!playing)}>{playing ? "⏸ 暂停播放" : "🔁 循环播放"}</button>
        <button className={`opt ${shuffled ? "sel" : ""}`} aria-pressed={shuffled} onClick={toggleShuffle}>🔀 打乱{shuffled ? "：开" : "：关"}</button>
      </div>
      <div className="flex justify-center gap-4 mb-3 text-sm">
        <label>每词 <select value={times} onChange={e => setTimes(+e.target.value)}>{[1, 2, 3].map(n => <option key={n} value={n}>{n} 遍</option>)}</select></label>
        <label>间隔 <select value={gap} onChange={e => setGap(+e.target.value)}>{[1, 2, 3, 5].map(n => <option key={n} value={n}>{n} 秒</option>)}</select></label>
      </div>
      {!w ? <div className="text-center py-10"><p className="text-xl font-bold mb-3">这一组全部斩完了！</p><p className="text-gray-500">换一个单元继续。</p></div> : <>
        <div style={{ perspective: 1000 }}>
          <div key={w.id} className="grid" style={{ height: "min(32rem, 62vh)", minHeight: "21rem", gridTemplateRows: "100%", gridTemplateColumns: "100%", transformStyle: "preserve-3d", transition: "transform .5s", transform: flip ? "rotateY(180deg)" : "none" }}>
            <div className="face flex flex-col" style={{ ...face(!flip), transform: "rotateY(0deg) translateZ(1px)" }}>
              <div className="scroll flex-1 p-3">
                <div className="min-h-full flex flex-col items-center justify-center gap-5">
                  <p className="text-2xl text-gray-500">{w.ipa ? `/${w.ipa}/` : "听音辨词"}</p><Audio text={w.word} />
                  <button className="flex items-center gap-2 text-blue-500" onClick={() => setShow(!show)}><Eye />{show ? w.word : "显示拼写"}</button>
                  <button className="btn b" onClick={() => setFlip(true)}>翻转卡片</button>
                </div>
              </div>
            </div>
            <div className="face flex flex-col" style={{ ...face(flip), transform: "rotateY(180deg) translateZ(1px)" }}>
              <div className="scroll flex-1 p-4">
                <p className="text-3xl font-extrabold text-center">{w.word}</p>
                {w.ipa && <p className="text-center text-gray-500">/{w.ipa}/</p>}
                <p className="text-center font-bold">{w.pos} {w.meaning}</p>
                {w.syn.length > 0 && <p className="text-center text-blue-500 mb-3">≈ {w.syn.join(" / ")}</p>}
                {w.ex && <button className="w-full text-left mb-3" onClick={() => speak(w.ex)}>🔊 {w.ex}<br /><span className="text-gray-500">{w.cn}</span></button>}
                {[["💡 记忆法", w.memory_tip, "#fff6d1"], ["🔗 高频搭配", w.collocation, "#ddf4ff"], ["⚠️ 考点/易混解析", w.usage_note, "#ffe8e8"]].filter(x => x[1]).map(([label, text, bg]) => (
                  <div key={label} className="rounded-xl p-3 mb-2 text-sm" style={{ background: bg }}>
                    <p className="font-extrabold">{label}</p><p>{text}</p>
                  </div>
                ))}
              </div>
              <button className="border-t-2 border-gray-200 py-2 text-blue-500 font-bold" onClick={() => setFlip(false)}>翻回正面</button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4">
          <button className="btn r" onClick={() => rate("again")}>不认识</button>
          <button className="btn y" onClick={() => rate("fuzzy")}>模糊</button>
          <button className="btn g" onClick={() => rate("known")}>已掌握</button>
        </div>
      </>}
    </div>
  );
}

function Lexicon({ s, toggleKnown }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all"); // all | known | unknown
  const [unit, setUnit] = useState(-1);
  const [expanded, setExpanded] = useState(null);

  const knownCount = WORDS.filter(w => s.words[w.id] === "known").length;
  const filtered = WORDS.filter(w => {
    const isKnown = s.words[w.id] === "known";
    if (status === "known" && !isKnown) return false;
    if (status === "unknown" && isKnown) return false;
    if (unit >= 0 && w.u !== unit) return false;
    if (q.trim()) {
      const k = q.trim().toLowerCase();
      return w.word.toLowerCase().includes(k) || w.meaning.toLowerCase().includes(k) || w.syn.some(x => x.toLowerCase().includes(k));
    }
    return true;
  });

  const unitLabel = u => ["租房", "图书馆", "环保", "自动/导入"][u] ?? "词库";

  return (
    <div className="max-w-2xl mx-auto space-y-3">
      <div className="opt flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-extrabold text-base">全部词库（共 {WORDS.length} 词）</p>
          <p className="text-xs text-gray-500">已掌握 {knownCount} · 未掌握 {WORDS.length - knownCount}</p>
        </div>
        <div className="w-32"><Bar v={WORDS.length ? (knownCount / WORDS.length) * 100 : 0} /></div>
      </div>

      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          className="opt w-full pl-10 font-normal text-sm"
          placeholder="搜索单词、中文释义或同义词…"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {[["all", "全部"], ["unknown", "未掌握"], ["known", "已掌握"]].map(([k, t]) => (
          <button key={k} className={`opt text-sm py-2 ${status === k ? "sel" : ""}`} onClick={() => setStatus(k)}>{t}</button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {[["全部单元", -1], ["租房", 0], ["图书馆", 1], ["环保", 2], ["自动/导入", 3]]
          .filter(([, u]) => u !== 3 || WORDS.some(w => w.u === 3))
          .map(([t, u]) => <button key={t} className={`opt text-xs py-1.5 px-3 ${unit === u ? "sel" : ""}`} onClick={() => setUnit(u)}>{t}</button>)}
      </div>

      <p className="text-xs text-gray-500">显示 {filtered.length} 个词（点单词可听发音，点“详情”看例句）</p>

      <div className="space-y-2">
        {filtered.map(w => {
          const isKnown = s.words[w.id] === "known";
          const isFuzzy = s.words[w.id] === "fuzzy";
          const open = expanded === w.id;
          return (
            <div key={w.id} className="opt text-left">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button className="font-extrabold text-lg text-gray-900" onClick={() => speak(w.word)}>{w.word}</button>
                    {w.ipa && <span className="text-xs text-gray-400">/{w.ipa}/</span>}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{unitLabel(w.u)}</span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-extrabold"
                      style={{
                        background: isKnown ? "#d7ffb8" : isFuzzy ? "#fff6d1" : "#f3f4f6",
                        color: isKnown ? "#2e7d00" : isFuzzy ? "#9a6700" : "#4b5563"
                      }}
                    >
                      {isKnown ? "已掌握" : isFuzzy ? "模糊" : "未掌握"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{w.pos ? `${w.pos} ` : ""}{w.meaning}</p>
                </div>
                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    className={`btn text-xs py-1.5 px-3 ${isKnown ? "n" : "g"}`}
                    onClick={() => toggleKnown(w)}
                  >
                    {isKnown ? "标为未掌握" : "标为已掌握"}
                  </button>
                  <button className="text-xs text-blue-500 font-bold" onClick={() => setExpanded(open ? null : w.id)}>
                    {open ? "收起" : "详情"}
                  </button>
                </div>
              </div>
              {open && (
                <div className="mt-3 pt-3 border-t border-gray-200 text-sm space-y-1.5">
                  {w.syn.length > 0 && <p className="text-blue-600">同义替换：{w.syn.join(" / ")}</p>}
                  {w.ex && <button className="block text-left" onClick={() => speak(w.ex)}>🔊 {w.ex}<br /><span className="text-gray-500">{w.cn}</span></button>}
                  {w.memory_tip && <p className="text-xs text-amber-800 bg-amber-50 p-2 rounded-lg">💡 {w.memory_tip}</p>}
                </div>
              )}
            </div>
          );
        })}
        {!filtered.length && <p className="text-center text-gray-400 py-8">没有匹配的单词</p>}
      </div>
    </div>
  );
}

function ImportPanel({ custom, onDone, onClose }) {
  const [text, setText] = useState(""), [file, setFile] = useState(null), [error, setError] = useState("");
  const pick = async e => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    setError("");
    try {
      if (!/\.(json|csv)$/i.test(f.name)) throw new Error("只支持 .json 或 .csv 文件");
      if (f.size > 1e6) throw new Error("文件超过 1 MB，请拆分后导入");
      const buf = await f.arrayBuffer();
      let content;
      try { content = new TextDecoder("utf-8", { fatal: true }).decode(buf); }
      catch { content = new TextDecoder("gbk").decode(buf); }
      setFile({ name: f.name, content }); setText("");
    } catch (err) { setError(err.message); }
  };
  const run = () => {
    try { onDone(importWords(file ? file.content : text, !!file && /\.csv$/i.test(file.name), custom, `manual-${Date.now()}`)); }
    catch (err) { setError(err.message); }
  };
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,.45)" }}>
      <div role="dialog" aria-label="导入词库" className="bg-white rounded-2xl p-4 w-full max-w-md overflow-y-auto" style={{ maxHeight: "90vh" }}>
        <div className="flex justify-between mb-3"><h2 className="text-xl font-extrabold">导入词库</h2><button aria-label="关闭" onClick={onClose}><X /></button></div>
        <label className="opt block text-center cursor-pointer mb-2">{file ? file.name : "选择 .json / .csv 文件"}<input type="file" accept=".json,.csv" className="hidden" onChange={pick} /></label>
        <textarea className="opt w-full h-36 font-normal text-sm" aria-label="粘贴 JSON" placeholder={'或直接粘贴 JSON：\n[{"word": "tenant", "meaning": "租客"}]'} value={text} onChange={e => { setText(e.target.value); setFile(null); setError(""); }} />
        <p className="text-xs text-gray-500 my-2">必填 word、meaning。CSV 首行为表头，多个同义词用分号隔开。</p>
        {error && <p role="alert" className="rounded-xl p-3 mb-2 text-sm font-bold text-red-500" style={{ background: "#ffdfe0" }}>{error}</p>}
        <button className="btn g w-full" onClick={run}>开始导入</button>
      </div>
    </div>
  );
}

export default function App() {
  const [importing, setImporting] = useState(false);
  const [s, setS] = useState(null), [tab, setTab] = useState(0), [quiz, setQuiz] = useState(null);
  const [toast, setToast] = useState(""), [party, setParty] = useState(false), [filter, setFilter] = useState("all"), [sure, setSure] = useState(false);
  const canSave = useRef(true);

  useEffect(() => {
    (async () => {
      try {
        const saved = await store.load();
        const baseState = { ...INIT, ...saved };
        const res = await fetch(`/data/vocabulary.json?t=${Date.now()}`);
        if (res.ok) {
          const remote = await res.json();
          const remoteWords = Array.isArray(remote?.words) ? remote.words : [];
          if (remoteWords.length) {
            const { added } = importWords(JSON.stringify(remoteWords), false, baseState.custom || [], remote.updatedAt || "remote");
            if (added.length) baseState.custom = [...(baseState.custom || []), ...added];
          }
        }
        setS(baseState);
      } catch {
        canSave.current = false;
        setS(INIT);
        setToast("读取存档失败，本次进度不会保存");
      }
    })();
  }, []);

  useEffect(() => { if (s && canSave.current) store.save(s); }, [s]);
  if (!s) return <p className="p-8 text-center">加载中…</p>;

  sync(s.custom);
  const today = s.day === dayKey() ? s.dayXp : 0;
  const streak = s.last === dayKey() || s.last === dayKey(1) || (s.last === dayKey(2) && s.freeze) ? s.streak : 0;
  const addMist = (p, type, w, wrong, answer) => ({ ...p.mist, [`${type}:${w.id}`]: { type, id: w.id, wrong, answer } });
  const onWrong = (type, w, wrong, answer) => setS(p => ({ ...p, hearts: quiz?.practice ? p.hearts : Math.max(0, p.hearts - 1), mist: addMist(p, type, w, wrong, answer) }));
  const onRight = combo => { const gain = 5 + Math.min(combo, 5); setS(p => ({ ...p, xp: p.xp + gain, dayXp: (p.day === dayKey() ? p.dayXp : 0) + gain, day: dayKey() })); };
  const finish = () => {
    setS(p => {
      const n = { ...p, gems: p.gems + 10 };
      if (quiz.practice) n.hearts = Math.min(5, p.hearts + 1);
      else if (quiz.level === p.done) n.done = p.done + 1;
      if (p.last !== dayKey()) {
        const frozen = p.last === dayKey(2) && p.freeze > 0;
        n.streak = p.last === dayKey(1) || frozen ? p.streak + 1 : 1;
        if (frozen) n.freeze = p.freeze - 1;
        n.last = dayKey();
      }
      return n;
    });
    setToast(quiz.practice ? "练习完成：+10 宝石，+1 红心" : "过关！+10 宝石");
    setQuiz(null); setParty(true); setTimeout(() => setParty(false), 2600);
  };
  const start = level => {
    if (!s.hearts) return setToast("红心不足：去商店补满，或重练错题恢复");
    const ws = mix(LEVELS[level] || BASE_LEVELS[0]);
    const qs = ws.map((w, i) => makeQ(["listen", "cloze", "spell"][i % 3], w));
    const pairs = ws.filter((w, i) => w.syn.length && ws.findIndex(x => x.syn[0] === w.syn[0]) === i).slice(0, 4);
    if (pairs.length > 1) qs.push({ type: "match", title: "同义替换配对", pairs });
    setToast(""); setQuiz({ level, qs });
  };
  if (quiz) return <><style>{CSS}</style><Quiz init={quiz.qs} practice={quiz.practice} hearts={s.hearts} onRight={onRight} onWrong={onWrong} onExit={() => setQuiz(null)} onFinish={finish} /></>;

  const mark = (w, r) => setS(p => ({ ...p, words: { ...p.words, [w.id]: r }, mist: r === "again" ? addMist(p, "card", w, "不认识", w.meaning) : p.mist }));
  const toggleKnown = w => setS(p => ({
    ...p,
    words: { ...p.words, [w.id]: p.words[w.id] === "known" ? "again" : "known" }
  }));

  const groups = { all: ["全部"], listen: ["听力", "listen", "spell"], syn: ["词汇同义替换", "syn", "card"], cloze: ["语境填空", "cloze"] };
  const mistakes = Object.entries(s.mist).filter(([, m]) => filter === "all" || groups[filter].includes(m.type));
  const total = Object.keys(s.mist).length + s.beaten;
  const buy = (cost, patch, msg) => { if (s.gems < cost) return setToast("宝石不够，先去闯关吧"); setS({ ...s, ...patch, gems: s.gems - cost }); setToast(msg); };
  const tabs = [[Map, "闯关"], [Layers, "单词卡"], [Library, "词库"], [BookX, "错题本"], [BarChart3, "我的"]];

  return (
    <div className="min-h-screen bg-white text-gray-700 md:pl-44 pb-24">
      <style>{CSS}</style>
      {party && Array.from({ length: 30 }, (_, i) => <span key={i} className="conf z-50" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) / 10}s` }}>{["🎉", "⭐", "💎"][i % 3]}</span>)}
      <nav className="fixed bottom-0 left-0 right-0 md:right-auto md:top-0 md:w-44 bg-white border-t-2 md:border-r-2 border-gray-200 flex md:flex-col gap-1 p-2 z-20">
        {tabs.map(([Icon, t], i) => <button key={t} onClick={() => { setTab(i); setToast(""); }} className={`opt flex-1 md:flex-none flex flex-col md:flex-row items-center gap-1 text-xs md:text-sm ${tab === i ? "sel" : ""}`}><Icon size={20} />{t}</button>)}
      </nav>
      <header className="sticky top-0 bg-white border-b-2 border-gray-200 p-3 z-10">
        <div className="flex justify-around font-extrabold mb-2">
          <span className="flex gap-1 text-orange-500"><Flame />{streak}</span>
          <span className="flex gap-1 text-blue-500"><Gem />{s.gems}</span>
          <span className="flex gap-1 text-red-500"><Heart fill="currentColor" />{s.hearts}</span>
          <span className="flex gap-1 text-green-600"><Star fill="currentColor" />{s.xp} XP</span>
        </div>
        <div className="max-w-md mx-auto"><Bar v={(today / s.goal) * 100} /></div>
      </header>
      <main className="p-4">
        {toast && <div className="max-w-md mx-auto mb-3 p-3 rounded-xl bg-blue-50 text-blue-700 font-bold text-sm text-center">{toast}</div>}

        {tab === 0 && <LearnPath done={s.done} onStart={start} />}

        {tab === 1 && <Cards s={s} mark={mark} />}

        {tab === 2 && <Lexicon s={s} toggleKnown={toggleKnown} />}

        {tab === 3 && (
          <div className="max-w-md mx-auto space-y-3">
            <div className="flex flex-wrap gap-2">
              {Object.entries(groups).map(([k, [label]]) => <button key={k} className={`opt text-sm ${filter === k ? "sel" : ""}`} onClick={() => setFilter(k)}>{label}</button>)}
            </div>
            {mistakes.length > 0 && (
              <button className="btn b w-full" onClick={() => {
                const qs = mistakes.slice(0, 10).map(([, m]) => makeQ(m.type, byId[m.id] || WORDS[0]));
                setQuiz({ level: -1, practice: true, qs });
              }}>重练错题（回血 +1）</button>
            )}
            {mistakes.map(([k, m]) => {
              const w = byId[m.id];
              return (
                <div key={k} className="opt text-left">
                  <p className="font-extrabold">{w?.word || m.id} <span className="text-xs text-gray-400">({m.type})</span></p>
                  <p className="text-sm text-red-500">你的作答：{m.wrong}</p>
                  <p className="text-sm text-green-700">正确答案：{m.answer}</p>
                </div>
              );
            })}
            {!mistakes.length && <p className="text-center text-gray-400 py-8">当前分类没有错题！</p>}
          </div>
        )}

        {tab === 4 && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="opt space-y-1">
              <p className="font-extrabold text-lg">学习统计</p>
              <p className="text-sm">总词库：{WORDS.length} 词（已掌握 {WORDS.filter(w => s.words[w.id] === "known").length}）</p>
              <p className="text-sm">累计 XP：{s.xp} · 今日 XP：{today}/{s.goal}</p>
              <p className="text-sm">错题处理：{s.beaten}/{total || 0}</p>
            </div>
            <div className="opt space-y-2">
              <p className="font-extrabold">商店</p>
              <button className="btn r w-full" onClick={() => buy(20, { hearts: 5 }, "红心已补满")}>补满红心（20 宝石）</button>
              <button className="btn b w-full" onClick={() => buy(30, { freeze: s.freeze + 1 }, "已购买连胜保护")}>连胜保护 ×1（现有 {s.freeze}，30 宝石）</button>
            </div>
            <div className="opt space-y-2">
              <p className="font-extrabold">词库管理</p>
              <button className="btn g w-full flex items-center justify-center gap-2" onClick={() => setImporting(true)}><Upload size={18} />手动导入 JSON / CSV</button>
            </div>
            <div className="opt space-y-2">
              {!sure ? (
                <button className="btn n w-full" onClick={() => setSure(true)}>清空本地进度</button>
              ) : (
                <div className="flex gap-2">
                  <button className="btn r flex-1" onClick={() => { localStorage.removeItem(KEY); setS(INIT); setSure(false); setToast("已重置本地进度"); }}>确认清空</button>
                  <button className="opt flex-1" onClick={() => setSure(false)}>取消</button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      {importing && (
        <ImportPanel
          custom={s.custom}
          onClose={() => setImporting(false)}
          onDone={({ added, skipped }) => {
            setS(p => ({ ...p, custom: [...(p.custom || []), ...added] }));
            setImporting(false);
            setToast(`导入完成：新增 ${added.length} 词，跳过重复 ${skipped} 词`);
          }}
        />
      )}
    </div>
  );
}
