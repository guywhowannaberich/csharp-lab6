// Жишээ бүрийг ажиллуулж, код + үр дүн + тайлбарыг index.html болгон үүсгэнэ.
// Ажиллуулах: node tools/build-site.js   (эхлээд dotnet build хийсэн байх)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const sections = [
  {
    id: 'delegate', title: '1. Функц заагч (Delegate)',
    theory: `<p><b>Delegate</b> нь функцийн хаягийг хадгалдаг, төрөл нь шалгагддаг (type-safe) <i>функц заагч</i> юм.
      C/C++-ийн функц заагчаас ялгаатай нь delegate нь сигнатур (буцаах төрөл, параметрийн төрлүүд)-ыг хөрвүүлэлтийн үед шалгадаг.
      Delegate-ийг <code>delegate int Operation(int a, int b);</code> гэж зарлаад, ижил сигнатуртай дурын функцийг оноож болно.
      Delegate нь <code>System.MulticastDelegate</code> классаас удамшдаг тул нэг delegate-д олон функц бүртгэж (<code>+=</code>, <code>-=</code>) болно.
      .NET-д бэлэн <code>Func&lt;...&gt;</code>, <code>Action&lt;...&gt;</code>, <code>Predicate&lt;T&gt;</code> гэсэн generic delegate-ууд байдаг.
      <b>Event</b> нь delegate дээр суурилсан бөгөөд гаднаас зөвхөн захиалах/цуцлах боломж олгож, дуудах эрхийг класс дотор үлдээдэг.</p>`,
    examples: [
      ['Ex01_SimpleDelegate', 'Энгийн delegate', `<code>Operation</code> delegate төрлийг зарлаж, <code>Add</code>, <code>Multiply</code> функцийг ээлжлэн оноов.
        <code>op(6,3)</code> гэж дуудахад тухайн үед заагдсан функц ажиллана. <code>op.Invoke()</code> нь шууд дуудлагатай адил,
        <code>op.Method.Name</code> нь заагдсан функцийн нэрийг буцаана.`],
      ['Ex02_Callback', 'Delegate-ийг параметрээр дамжуулах (callback)', `<code>Map</code> функц нь массив болон <code>Transformer</code> delegate авч,
        элемент бүрт дамжуулсан функцийг хэрэглэнэ. Ингэснээр нэг <code>Map</code> функц ямар ч хувиргалт хийх боломжтой болсон — энэ нь callback буюу
        «функцийг өгөгдөл шиг дамжуулах» зарчим.`],
      ['Ex03_Multicast', 'Multicast delegate', `<code>+=</code> оператороор <code>Notify</code> delegate-д гурван функц бүртгэж, нэг дуудлагаар бүгдийг нь
        бүртгэсэн дарааллаар ажиллуулав. <code>-=</code> нь функцийг жагсаалтаас хасна. <code>GetInvocationList()</code> нь бүртгэлтэй функцуудын жагсаалтыг өгнө.`],
      ['Ex04_Lambda', 'Anonymous method, lambda, Func/Action/Predicate', `<code>delegate(...) { }</code> бичиглэлээр нэргүй функц, <code>(a, b) =&gt; ...</code>
        бичиглэлээр lambda илэрхийлэл үүсгэв. <code>Func</code> утга буцаадаг, <code>Action</code> утга буцаахгүй, <code>Predicate</code> <code>bool</code> буцаадаг.
        Lambda нь гадаад <code>counter</code> хувьсагчийг барьж аваад (closure) өөрчилж чадаж байгааг харуулав. <code>FindAll</code> нь Predicate хүлээн авдаг.`],
      ['Ex05_Event', 'Event', `<code>Thermometer</code> класс <code>TooHot</code> event-тэй. Гаднаас хоёр lambda захиалсан бөгөөд температур 30-аас дээш болоход
        <code>TooHot?.Invoke(t)</code> бүх захиалагчийг дуудна. <code>?.</code> нь захиалагч байхгүй үед <code>NullReferenceException</code>-ээс сэргийлнэ.`],
    ],
  },
  {
    id: 'exception', title: '2. Программын алдаа (Exception)',
    theory: `<p>Программын алдаа гурван төрөл байна: <b>синтаксийн</b> (хөрвүүлэгч илрүүлнэ), <b>логикийн</b> (програм ажиллах боловч буруу үр дүн гаргана),
      <b>ажиллах үеийн</b> (runtime) алдаа. C# нь ажиллах үеийн алдааг <b>exception</b> объектоор илэрхийлдэг — бүгд <code>System.Exception</code>-ээс удамшина.
      <code>try</code> блок дотор алдаа гарч болзошгүй кодыг бичиж, <code>catch</code> блокоор барьж авна. Олон <code>catch</code> байвал тусгай төрлөөс ерөнхий рүү
      дараалуулна. <code>finally</code> блок алдаа гарсан эсэхээс үл хамааран үргэлж ажилладаг тул нөөц чөлөөлөхөд хэрэглэнэ.
      <code>throw</code> түлхүүр үгээр exception шидэж, <code>Exception</code>-ээс удамшуулж өөрийн exception класс үүсгэж болно.
      <code>checked</code> нь бүхэл тооны хэтрэлтийг илрүүлж <code>OverflowException</code> шиднэ, <code>when</code> нь exception filter.</p>`,
    examples: [
      ['Ex06_TryCatch', 'try-catch', `<code>int.Parse</code> болон хуваах үйлдлийг <code>try</code> дотор хийв. "0"-д хуваахад <code>DivideByZeroException</code>,
        "abc"-г тоо болгоход <code>FormatException</code> гарсан ч <code>catch</code> барьж аваад програм зогсолгүй үргэлжилсэн.
        <code>ex.GetType().Name</code> алдааны төрлийг, <code>ex.Message</code> тайлбарыг өгнө.`],
      ['Ex07_MultiCatchFinally', 'Олон catch ба finally', `Алдааны төрөл бүрт тусдаа <code>catch</code> бичсэн: массивын хязгаараас гарвал
        <code>IndexOutOfRangeException</code>, null массив бол <code>NullReferenceException</code>. Ерөнхий <code>catch (Exception)</code> хамгийн сүүлд байна.
        Үр дүнгээс <code>finally</code> блок гурван тохиолдолд бүгдэд нь ажилласныг харж болно.`],
      ['Ex08_CustomException', 'throw ба өөрийн Exception', `<code>InsufficientFundsException</code> классыг <code>Exception</code>-ээс удамшуулж,
        нэмэлт <code>Shortage</code> property-тэй болгов. <code>Withdraw</code> функц буруу дүнд <code>ArgumentOutOfRangeException</code>,
        үлдэгдэл хүрэлцэхгүй үед өөрийн exception-ийг <code>throw</code> хийнэ. Дуудагч тал төрөл бүрийг тусад нь барьж авав.`],
      ['Ex09_CheckedFilter', 'checked ба exception filter', `<code>unchecked</code> үед <code>int.MaxValue + 1</code> нь сөрөг тоо болж «эргэж» байхад
        <code>checked</code> үед <code>OverflowException</code> шидэгдэв. <code>catch ... when (e.Code == 404)</code> нь зөвхөн нөхцөл үнэн үед барьдаг;
        500 кодтой алдааг дотоод catch алгасаж, гадна талын catch барьсан.`],
    ],
  },
  {
    id: 'indexer', title: '3. Индекс (Indexer)',
    theory: `<p><b>Индексатор</b> нь объектод массив шиг <code>obj[i]</code> бичиглэлээр хандах боломж олгодог тусгай гишүүн юм.
      <code>public T this[int index] { get { } set { } }</code> хэлбэрээр зарлана. Property-тэй адил <code>get</code>/<code>set</code> хандагчтай, харин нэр нь
      үргэлж <code>this</code> байна. Индексийн төрөл нь заавал <code>int</code> байх албагүй — <code>string</code> ба бусад төрөл, мөн олон хэмжээст
      (<code>this[int r, int c]</code>) байж болно, overload хийж болно. Индексатор нь доторх өгөгдлийг нууж (encapsulation), хандалтын үед шалгалт хийх боломж олгодог.</p>`,
    examples: [
      ['Ex10_Indexer', 'Энгийн индексатор', `<code>WeekTemperatures</code> класс доторх хувийн <code>temps</code> массивт <code>w[i]</code> бичиглэлээр хандана.
        <code>get</code>/<code>set</code> хоёулаа индексийн хязгаарыг шалгаж, буруу үед <code>IndexOutOfRangeException</code> шиднэ — <code>w[9]</code> гэхэд алдааг барьсан.`],
      ['Ex11_Indexer2', 'string ба 2 хэмжээст индексатор', `<code>Gradebook</code> нь <code>string</code> индекстэй — оюутны нэрээр оноо авна, байхгүй нэрд -1 буцаана.
        <code>Matrix</code> нь <code>this[int r, int c]</code> хоёр хэмжээст индексатортой бөгөөд <code>m[i, j]</code> бичиглэлээр үржвэрийн хүснэгт бөглөж хэвлэв.`],
    ],
  },
  {
    id: 'param', title: '4. Parameter тохируулах',
    theory: `<p>C#-д параметрийг дараах байдлаар дамжуулна:
      <b>утгаар</b> (анхдагч) — хувьсагчийн хуулбар дамжих тул функц доторх өөрчлөлт гадна нөлөөлөхгүй;
      <b><code>ref</code></b> — хувьсагчийн хаяг дамжина, эх утга өөрчлөгдөнө, дуудахаас өмнө утга оноосон байх ёстой;
      <b><code>out</code></b> — функц заавал утга оноож буцаана, олон утга буцаахад тохиромжтой (жишээ нь <code>TryParse</code>);
      <b><code>in</code></b> — reference-ээр дамжих боловч зөвхөн уншина.
      <b><code>params</code></b> нь хувьсах тооны аргументыг массив болгон хүлээн авна (зөвхөн сүүлийн параметр).
      <b>Optional</b> параметр нь анхдагч утгатай тул орхиж болно; <b>named</b> аргументаар <code>name: value</code> хэлбэрээр дарааллаас үл хамааран дамжуулна.</p>`,
    examples: [
      ['Ex12_RefOut', 'Утга, ref, out, in параметр', `<code>ByValue</code> дотор <code>x</code>-г өөрчилсөн ч <code>n</code> 5 хэвээр, <code>ByRef</code> дараа 50 болов.
        <code>Swap</code> нь <code>ref</code> ашиглан хоёр хувьсагчийг солив. <code>MinMax</code> нь <code>out</code>-аар хоёр утга буцаав.
        <code>int.TryParse</code> нь <code>out</code>-ын бэлэн жишээ, <code>out _</code> нь утгыг хаях (discard). <code>in</code> параметр зөвхөн уншигдана.`],
      ['Ex13_Params', 'params параметр', `<code>Sum(params int[] numbers)</code> нь 0, 1, 5 ширхэг аргумент эсвэл бэлэн массив хүлээн авч чадаж байна.
        <code>params object[]</code> нь өөр өөр төрлийн утгуудыг нэг дор авав.`],
      ['Ex14_OptionalNamed', 'Optional ба named параметр', `<code>Order</code> функцийн <code>quantity</code>, <code>delivery</code>, <code>note</code> нь анхдагч утгатай.
        Зөвхөн <code>product</code> дамжуулахад бусад нь анхдагч утгаа авав. <code>delivery: true</code> гэж нэрлэн дамжуулснаар <code>quantity</code>-г алгасаж,
        сүүлийн дуудлагад аргументуудын дарааллыг сольсон ч зөв ажиллав.`],
    ],
  },
];

// Жишээнүүдийг дугаараар нь ажиллуулна
let num = 0;
const run = n => execFileSync('dotnet', ['run', '--no-build', '--', String(n)], { cwd: root, encoding: 'utf8' });

const runAt = new Date();
let body = '';
let toc = '';
for (const s of sections) {
  toc += `<li><a href="#${s.id}">${s.title}</a><ul>`;
  let ex = '';
  for (const [file, title, explain] of s.examples) {
    num++;
    const code = fs.readFileSync(path.join(root, 'Examples', file + '.cs'), 'utf8').replace(/^﻿/, '');
    const out = run(num).replace(/\s+$/, '');
    const id = 'ex' + String(num).padStart(2, '0');
    toc += `<li><a href="#${id}">Жишээ ${num}. ${title}</a></li>`;
    ex += `
    <article class="example" id="${id}">
      <h3>Жишээ ${num}. ${title}</h3>
      <div class="file">Examples/${file}.cs</div>
      <pre class="code"><code class="language-csharp">${esc(code)}</code></pre>
      <div class="out-label">Үр дүн <span>dotnet run -- ${num}</span></div>
      <pre class="output">${esc(out)}</pre>
      <div class="explain"><b>Кодын тайлбар.</b> ${explain}</div>
    </article>`;
  }
  toc += '</ul></li>';
  body += `
  <section id="${s.id}">
    <h2>${s.title}</h2>
    <div class="theory"><h4>Онолын товч</h4>${s.theory}</div>
    ${ex}
  </section>`;
}

const html = `<!DOCTYPE html>
<html lang="mn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Лаборатори 6 — C#: Функц заагч, Программын алдаа, Индекс, Parameter</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css">
<style>
  :root { --fg:#1f2328; --muted:#59636e; --line:#d1d9e0; --bg:#fff; --soft:#f6f8fa; --accent:#5b3cc4; }
  * { box-sizing: border-box; }
  body { margin:0; font: 16px/1.6 "Segoe UI", system-ui, sans-serif; color:var(--fg); background:var(--bg); }
  .wrap { max-width: 980px; margin: 0 auto; padding: 32px 20px 80px; }
  header h1 { font-size: 28px; line-height:1.25; margin: 0 0 8px; }
  header p { color: var(--muted); margin: 4px 0; }
  nav { background: var(--soft); border:1px solid var(--line); border-radius:8px; padding: 12px 20px; margin: 24px 0; }
  nav ul { margin: 4px 0; padding-left: 20px; } nav a { color: var(--accent); text-decoration:none; } nav a:hover { text-decoration:underline; }
  h2 { font-size: 24px; border-bottom: 2px solid var(--accent); padding-bottom: 6px; margin-top: 48px; }
  h3 { font-size: 19px; margin: 0 0 8px; }
  h4 { margin: 0 0 6px; font-size: 15px; color: var(--accent); text-transform: uppercase; letter-spacing: .04em; }
  .theory { background:#f4f1fd; border-left:4px solid var(--accent); padding: 12px 18px; border-radius: 4px; }
  .theory p { margin: 0; }
  .example { border:1px solid var(--line); border-radius: 8px; padding: 18px; margin: 24px 0; }
  .file { font: 13px Consolas, monospace; color: var(--muted); margin-bottom: 4px; }
  pre { margin: 0; overflow-x: auto; border-radius: 6px; font: 14px/1.5 Consolas, "Cascadia Mono", monospace; }
  pre.code code { display: block; padding: 14px 16px; border-radius: 6px; }
  pre.code { background:#0d1117; color:#e6edf3; }
  .out-label { margin: 14px 0 4px; font-weight: 600; font-size: 14px; }
  .out-label span { font: 12px Consolas, monospace; color: var(--muted); font-weight: 400; margin-left: 8px; }
  pre.output { background:#0c0c0c; color:#cccccc; padding: 12px 16px; border-left: 4px solid #3fb950; }
  .explain { margin-top: 12px; }
  code { font-family: Consolas, monospace; font-size: .92em; }
  :not(pre) > code { background: var(--soft); padding: 1px 5px; border-radius: 4px; }
  .conclusion { background: var(--soft); border:1px solid var(--line); border-radius: 8px; padding: 6px 22px 14px; }
  footer { color: var(--muted); font-size: 14px; margin-top: 40px; border-top:1px solid var(--line); padding-top: 12px; }
</style>
</head>
<body>
<div class="wrap">
<header>
  <h1>Лабораторийн ажил №6</h1>
  <p><b>Сэдэв:</b> Программчлалын C# хэл — Функц заагч, Программын алдаа, Индекс, Parameter тохируулах</p>
  <p><b>Оюутан:</b> swe2461078</p>
  <p><b>Орчин:</b> .NET SDK ${esc(execFileSync('dotnet', ['--version'], { encoding: 'utf8' }).trim())}, C# console application</p>
  <p><b>Ажиллуулсан огноо:</b> ${runAt.toLocaleString('en-CA', { hour12: false })}</p>
</header>

<nav><b>Агуулга</b><ul>${toc}<li><a href="#conclusion">5. Дүгнэлт</a></li></ul></nav>

${body}

<section id="conclusion">
  <h2>5. Дүгнэлт</h2>
  <div class="conclusion">
    <p><b>Функц заагч (delegate).</b> Delegate нь функцийг хувьсагч шиг хадгалж, параметрээр дамжуулж, олон функцийг нэг дор дуудах боломж олгодог.
    Энэ нь callback, event, LINQ зэрэг C#-ийн олон боломжийн суурь болдог. Lambda илэрхийлэл болон <code>Func</code>/<code>Action</code> ашиглахад
    код богино, уншигдахуйц болж байгааг туршлагаар харлаа.</p>
    <p><b>Программын алдаа.</b> Exception механизм нь алдааг програмын хэвийн урсгалаас тусгаарлаж, програмыг гэнэт зогсохоос хамгаална.
    Тусгай төрлийн <code>catch</code>-ийг ерөнхийгөөс өмнө бичих, нөөц чөлөөлөхөд <code>finally</code> ашиглах, бизнес логикийн алдаанд өөрийн exception
    класс үүсгэх нь зөв дадал юм. <code>checked</code> нь тооны хэтрэлт шиг чимээгүй логикийн алдааг илрүүлэхэд тустай.</p>
    <p><b>Индекс.</b> Индексатор нь объектыг массив шиг хэрэглэх боломж олгохын зэрэгцээ доторх өгөгдлийг нууж, хандалт бүрт шалгалт хийх боломжтой.
    Индекс нь <code>int</code>-ээс гадна <code>string</code> болон олон хэмжээст байж болдгийг туршив.</p>
    <p><b>Parameter.</b> Утгаар дамжуулах нь аюулгүй, <code>ref</code>/<code>out</code> нь эх хувьсагчийг өөрчлөх эсвэл олон утга буцаахад, <code>in</code> нь том
    бүтцийг хуулбарлахгүй уншихад, <code>params</code> нь хувьсах тооны аргументад, optional/named параметр нь overload-ын тоог багасгаж дуудлагыг
    ойлгомжтой болгоход хэрэглэгдэнэ.</p>
    <p>Нийт 14 жишээг бичиж ажиллуулахад бүгд алдаагүй хөрвүүлэгдэж, хүлээсэн үр дүнг гаргалаа.</p>
  </div>
</section>

<footer>Эх код: <code>Examples/*.cs</code>. Ажиллуулах: <code>dotnet run</code> (бүгд) эсвэл <code>dotnet run -- 5</code> (5-р жишээ).</footer>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/csharp.min.js"></script>
<script>if (window.hljs) hljs.highlightAll();</script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html үүслээ, жишээ:', num);
