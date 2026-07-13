import { useState, useRef, useEffect, createContext, useContext } from "react";

const THEMES = {
  neon: {
    id:"neon", name:"Neon Blue",
    bg:"#080b10", panel:"#0c1018", surface:"#101520", border:"#1a2235", borderHi:"#1e3a5f",
    accent:"#0ea5e9", accentDim:"#0369a1", accentGlow:"rgba(14,165,233,0.15)",
    cyan:"#22d3ee", teal:"#2dd4bf", silver:"#94a3b8", muted:"#334155",
    text:"#cbd5e1", textHi:"#e2e8f0", red:"#f43f5e", amber:"#f59e0b", green:"#10b981", purple:"#a78bfa",
  },
  matrix: {
    id:"matrix", name:"Matrix Green",
    bg:"#040905", panel:"#071009", surface:"#0a160d", border:"#163320", borderHi:"#1f5c33",
    accent:"#22c55e", accentDim:"#15803d", accentGlow:"rgba(34,197,94,0.15)",
    cyan:"#4ade80", teal:"#34d399", silver:"#86a596", muted:"#264433",
    text:"#bbf7d0", textHi:"#dcfce7", red:"#f43f5e", amber:"#facc15", green:"#22c55e", purple:"#a3e635",
  },
  amberCrt: {
    id:"amberCrt", name:"Amber CRT",
    bg:"#0c0a06", panel:"#120e08", surface:"#1a140a", border:"#3a2c14", borderHi:"#6b4f1d",
    accent:"#f59e0b", accentDim:"#b45309", accentGlow:"rgba(245,158,11,0.15)",
    cyan:"#fbbf24", teal:"#fcd34d", silver:"#a89878", muted:"#4a3b1f",
    text:"#fde7b8", textHi:"#fff3d6", red:"#f87171", amber:"#f59e0b", green:"#a3e635", purple:"#fb923c",
  },
  contrast: {
    id:"contrast", name:"High Contrast",
    bg:"#000000", panel:"#000000", surface:"#0a0a0a", border:"#444444", borderHi:"#ffffff",
    accent:"#00eaff", accentDim:"#0099aa", accentGlow:"rgba(0,234,255,0.2)",
    cyan:"#00eaff", teal:"#00ffaa", silver:"#cccccc", muted:"#666666",
    text:"#ffffff", textHi:"#ffffff", red:"#ff5566", amber:"#ffcc00", green:"#00ff66", purple:"#cc99ff",
  },
  custom: {
    id:"custom", name:"Custom",
    bg:"#0a0a0f", panel:"#0e0e15", surface:"#13131c", border:"#242435", borderHi:"#35354a",
    accent:"#7c5cff", accentDim:"#5a3fd6", accentGlow:"rgba(124,92,255,0.18)",
    cyan:"#7c5cff", teal:"#9d85ff", silver:"#9490a8", muted:"#3d3d52",
    text:"#cfcbe0", textHi:"#efedf7", red:"#f43f5e", amber:"#f59e0b", green:"#10b981", purple:"#a78bfa",
  },
};
const ThemeContext = createContext(THEMES.neon);

const LANGUAGES = [
  { id:"python",     name:"Python",     ext:".py",    comment:"#",  real:true  },
  { id:"javascript", name:"JavaScript", ext:".js",    comment:"//", real:true  },
  { id:"typescript", name:"TypeScript", ext:".ts",    comment:"//", real:true  },
  { id:"bash",       name:"Bash",       ext:".sh",    comment:"#",  real:false },
  { id:"c",          name:"C",          ext:".c",     comment:"//", real:false },
  { id:"cpp",        name:"C++",        ext:".cpp",   comment:"//", real:false },
  { id:"java",       name:"Java",       ext:".java",  comment:"//", real:false },
  { id:"rust",       name:"Rust",       ext:".rs",    comment:"//", real:false },
  { id:"go",         name:"Go",         ext:".go",    comment:"//", real:false },
  { id:"ruby",       name:"Ruby",       ext:".rb",    comment:"#",  real:false },
  { id:"php",        name:"PHP",        ext:".php",   comment:"//", real:false },
  { id:"swift",      name:"Swift",      ext:".swift", comment:"//", real:false },
  { id:"kotlin",     name:"Kotlin",     ext:".kt",    comment:"//", real:false },
  { id:"r",          name:"R",          ext:".r",     comment:"#",  real:false },
  { id:"lua",        name:"Lua",        ext:".lua",   comment:"--", real:false },
  { id:"perl",       name:"Perl",       ext:".pl",    comment:"#",  real:false },
  { id:"scala",      name:"Scala",      ext:".scala", comment:"//", real:false },
  { id:"haskell",    name:"Haskell",    ext:".hs",    comment:"--", real:false },
  { id:"dart",       name:"Dart",       ext:".dart",  comment:"//", real:false },
  { id:"sql",        name:"SQL",        ext:".sql",   comment:"--", real:false },
];
const LANG_MAP = Object.fromEntries(LANGUAGES.map(l => [l.id, l]));

const PYTHON_PACKAGES = {
  ernx_toolkit:  { version:"1.0.0", desc:"Unlocks 200 extra shell commands (all pure JS, run instantly)" },
  ernx_lint:     { version:"1.1.0", desc:"Local static analysis: bracket matching, indentation, style rules" },
  ernx_translate:{ version:"1.1.0", desc:"Rewrites simple print-only programs into another language's syntax" },
  ernx_traceback:{ version:"1.0.0", desc:"Highlights the exact line of a Python runtime error in red in the editor" },
  ernx_beep:     { version:"1.0.0", desc:"Plays a short local sound when a program finishes or fails" },
  ernx_theme_studio: { version:"1.0.0", desc:"Create a custom color theme with your own accent color" },
  ernx_snapshot: { version:"1.0.0", desc:"Save/restore a full backup of your files, tools and plugins" },
  ernx_export:   { version:"1.0.0", desc:"Export the current terminal session as a downloadable text file" },
  ernx_explain:  { version:"1.0.0", desc:"Explains the code in the editor line by line (local heuristics, no AI)" },
  ernx_autosave: { version:"1.0.0", desc:"Automatically saves your editor code every few seconds" },
  ernx_format:   { version:"1.0.0", desc:"Cleans up indentation, trailing spaces and blank lines in your code" },
  ernx_share:    { version:"1.0.0", desc:"Generate a short local code to save/restore a snippet without copy-paste" },
};

const TOOLKIT_NAMES    = ["Nova","Atlas","Kai","Luna","Orion","Vega","Zane","Iris","Felix","Maya","Soren","Wren","Dex","Sage","Knox","Aria"];
const TOOLKIT_WORDS     = ["signal","vector","cipher","nebula","kernel","photon","matrix","quartz","ember","glacier","comet","binary","horizon","circuit","prism","echo"];
const TOOLKIT_QUOTES    = ["Small steps compound.","Ship it, then sharpen it.","Clarity beats cleverness.","Done is a direction, not a destination.","Build the thing you'd want to use.","Slow is smooth, smooth is fast.","Make it work, then make it elegant.","Curiosity is a renewable resource.","Every bug is a lesson in disguise.","Momentum is built one commit at a time."];
const TOOLKIT_EMOJIS    = ["🚀","🔥","⚡","🌙","🛰️","🧠","🛠️","🌊","🎯","🧩","🔮","🪐","💡","🌱","🦾","🎲"];
const TOOLKIT_ANIMALS   = ["axolotl","narwhal","pangolin","quokka","otter","falcon","gecko","lynx","tapir","heron","badger","mantis","walrus","ibex","stoat","caracal"];
const TOOLKIT_FORTUNES  = ["A breakthrough is closer than it looks.","Patience compounds like interest.","The next bug fix teaches the real lesson.","Today favors quiet, steady focus.","An old idea will resurface — listen closely.","Your next commit will matter more than you think.","Trust the process more than the mood.","Simplicity is the upgrade you're missing.","A short break will solve the long problem.","Someone is about to ask you for help — say yes."];
const TOOLKIT_JOKES     = ["Why did the function break up with the loop? It needed space.","I told my code a joke. It didn't laugh — it just returned undefined.","Debugging is being the detective in a crime movie where you're also the murderer.","My code doesn't have bugs. It has surprise features.","I'd tell you a UDP joke, but you might not get it.","There's no place like 127.0.0.1.","Why do programmers prefer dark mode? Light attracts bugs.","I changed one line and now nothing works. I changed it back and now two things don't work.","My favorite HTTP status code is 418 — short, weird, and always confuses people.","Real programmers count from zero, then forget and start an argument about it."];
const TOOLKIT_RIDDLES   = [
  ["I have keys but open no locks. What am I?","A keyboard"],
  ["The more you take, the more you leave behind. What am I?","Footsteps"],
  ["What has to be broken before you can use it?","An egg"],
  ["I'm tall when young, short when old. What am I?","A candle"],
  ["What month has 28 days every year?","All of them"],
];
const TOOLKIT_MOTIVATE  = ["You don't need to feel ready to start — start, and ready will catch up.","Progress hides inside the boring repetitions.","The version of you who finishes this exists right now, mid-task.","Discomfort today is leverage tomorrow.","You're allowed to do it badly first.","Nobody remembers the slow start, only the finished thing.","Energy follows action, not the other way around.","One honest hour beats five distracted ones.","The hardest part is already behind you: you began.","Future-you is counting on present-you's next ten minutes."];
const TOOLKIT_COMPLIMENTS = ["Your code review comments make everyone's work better.","You ask the questions nobody else thinks to ask.","You make hard problems feel approachable.","Your patience with edge cases is genuinely rare.","You ship things that actually work — that's underrated.","People trust your judgment for a reason.","You explain things without making anyone feel small.","Your curiosity is contagious.","You notice the details that save everyone later.","You make the team better just by being thorough."];
const TOOLKIT_HACKERQ   = ["Information wants to be understood, not just transmitted.","The best exploit is the one nobody needed to write.","Read the spec twice, the code once.","Every system has a seam — find it before someone else does.","Security is a process, not a checkbox.","The cleanest hack leaves no trace and no excuse.","Curiosity is the only prerequisite worth gatekeeping for.","A good question is worth more than a fast answer."];
const TOOLKIT_ZEN       = ["Empty the buffer, empty the mind.","The bug you're avoiding is the one waiting for you.","Silence the notifications, not the thinking.","A clean terminal, a clean thought.","Slow down at the merge, not at the idea.","The simplest fix is usually the right one.","Breathe before you force-push.","What you ignore today, you debug tomorrow."];
const TOOLKIT_MOODS     = ["focused","curious","caffeinated","inspired","calm","determined","playful","sharp","restless","content"];

const MORSE_MAP = {a:".-",b:"-...",c:"-.-.",d:"-..",e:".",f:"..-.",g:"--.",h:"....",i:"..",j:".---",k:"-.-",l:".-..",m:"--",n:"-.",o:"---",p:".--.",q:"--.-",r:".-.",s:"...",t:"-",u:"..-",v:"...-",w:".--",x:"-..-",y:"-.--",z:"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----."};
const MORSE_REV = Object.fromEntries(Object.entries(MORSE_MAP).map(([k,v])=>[v,k]));
const NATO_MAP = {a:"Alpha",b:"Bravo",c:"Charlie",d:"Delta",e:"Echo",f:"Foxtrot",g:"Golf",h:"Hotel",i:"India",j:"Juliett",k:"Kilo",l:"Lima",m:"Mike",n:"November",o:"Oscar",p:"Papa",q:"Quebec",r:"Romeo",s:"Sierra",t:"Tango",u:"Uniform",v:"Victor",w:"Whiskey",x:"X-ray",y:"Yankee",z:"Zulu"};

function buildExtraCommands() {
  const cmds = {};
  const add = (name, desc, run) => { cmds[name] = { desc, run }; };
  const num = (s) => { const n = parseFloat(s); return Number.isNaN(n) ? null : n; };
  const pick = (arr) => arr[Math.floor(Math.random()*arr.length)];
  const shuffleArr = (arr) => { const a=[...arr]; for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

  const gcdOf = (a,b) => { a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a; };
  const bin = [
    ["add","Add two numbers",(a,b)=>a+b],
    ["sub","Subtract b from a",(a,b)=>a-b],
    ["mul","Multiply two numbers",(a,b)=>a*b],
    ["div","Divide a by b",(a,b)=>b===0?NaN:a/b],
    ["mod","Modulo of a and b",(a,b)=>b===0?NaN:a%b],
    ["pow","Raise a to the power b",(a,b)=>Math.pow(a,b)],
    ["gcd","Greatest common divisor",(a,b)=>gcdOf(a,b)],
    ["lcm","Least common multiple",(a,b)=>Math.abs(a*b)/(gcdOf(a,b)||1)],
    ["max2","Larger of two numbers",(a,b)=>Math.max(a,b)],
    ["min2","Smaller of two numbers",(a,b)=>Math.min(a,b)],
    ["avg2","Average of two numbers",(a,b)=>(a+b)/2],
  ];
  bin.forEach(([name,desc,fn]) => add(name, `${desc}  ·  usage: ${name} <a> <b>`, (args) => {
    const a = num(args[0]), b = num(args[1]);
    if (a===null || b===null) return `usage: ${name} <a> <b>`;
    return String(fn(a,b));
  }));

  const isPrime = (n) => { n=Math.floor(Math.abs(n)); if(n<2) return false; for(let i=2;i*i<=n;i++) if(n%i===0) return false; return true; };
  const factorial = (n) => { n=Math.floor(n); if(n<0||n>170) return null; let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
  const fibN = (n) => { n=Math.floor(n); if(n<0||n>1476) return null; let a=0,b=1; for(let i=0;i<n;i++){ [a,b]=[b,a+b]; } return a; };
  const una = [
    ["sqrt","Square root",(a)=>Math.sqrt(a)],
    ["cbrt","Cube root",(a)=>Math.cbrt(a)],
    ["abs","Absolute value",(a)=>Math.abs(a)],
    ["floor","Round down",(a)=>Math.floor(a)],
    ["ceil","Round up",(a)=>Math.ceil(a)],
    ["round","Round to nearest integer",(a)=>Math.round(a)],
    ["square","Square a number",(a)=>a*a],
    ["cube","Cube a number",(a)=>a*a*a],
    ["fact","Factorial of n",(a)=>factorial(a)],
    ["isprime","Check if n is prime",(a)=>isPrime(a)?"yes":"no"],
    ["fib","Nth Fibonacci number",(a)=>fibN(a)],
    ["double","Multiply by two",(a)=>a*2],
    ["half","Divide by two",(a)=>a/2],
    ["neg","Negate a number",(a)=>-a],
    ["sign","Sign of a number",(a)=>Math.sign(a)],
    ["ln","Natural logarithm",(a)=>Math.log(a)],
    ["log2","Base-2 logarithm",(a)=>Math.log2(a)],
    ["log10","Base-10 logarithm",(a)=>Math.log10(a)],
    ["sin","Sine (radians)",(a)=>Math.sin(a)],
    ["cos","Cosine (radians)",(a)=>Math.cos(a)],
    ["tan","Tangent (radians)",(a)=>Math.tan(a)],
    ["torad","Degrees to radians",(a)=>a*Math.PI/180],
    ["todeg","Radians to degrees",(a)=>a*180/Math.PI],
  ];
  una.forEach(([name,desc,fn]) => add(name, `${desc}  ·  usage: ${name} <n>`, (args) => {
    const a = num(args[0]);
    if (a===null) return `usage: ${name} <n>`;
    const r = fn(a);
    return r===null ? "n out of supported range" : String(r);
  }));

  const rot13 = (s) => s.replace(/[a-zA-Z]/g, c => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode((c.charCodeAt(0)-base+13)%26+base);
  });
  const toTitle = (s) => s.replace(/\w\S*/g, t => t[0].toUpperCase()+t.slice(1).toLowerCase());
  const toSlug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  const toSnake = (s) => s.trim().split(/\s+/).join("_").toLowerCase();
  const toKebab = (s) => s.trim().split(/\s+/).join("-").toLowerCase();
  const toCamel = (s) => s.trim().split(/\s+/).map((w,i)=> i===0 ? w.toLowerCase() : w[0].toUpperCase()+w.slice(1).toLowerCase()).join("");
  const dedupeChars = (s) => [...new Set(s.split(""))].join("");
  const leetSpeak = (s) => s.replace(/a/gi,"4").replace(/e/gi,"3").replace(/i/gi,"1").replace(/o/gi,"0").replace(/s/gi,"5").replace(/t/gi,"7");
  const b64enc = (s) => btoa(unescape(encodeURIComponent(s)));
  const b64dec = (s) => { try { return decodeURIComponent(escape(atob(s))); } catch { return "invalid base64"; } };

  const text1 = [
    ["upper","Convert to uppercase",(s)=>s.toUpperCase()],
    ["lower","Convert to lowercase",(s)=>s.toLowerCase()],
    ["reverse","Reverse a string",(s)=>s.split("").reverse().join("")],
    ["title","Title Case a string",(s)=>toTitle(s)],
    ["capitalize","Capitalize first letter",(s)=>s.charAt(0).toUpperCase()+s.slice(1)],
    ["trim","Trim whitespace",(s)=>s.trim()],
    ["strlen","Character length",(s)=>String(s.length)],
    ["wordcount","Count words",(s)=>String(s.trim().split(/\s+/).filter(Boolean).length)],
    ["linecount","Count lines",(s)=>String(s.split("\n").length)],
    ["vowels","Count vowels",(s)=>String((s.match(/[aeiou]/gi)||[]).length)],
    ["consonants","Count consonants",(s)=>String((s.match(/[bcdfghjklmnpqrstvwxyz]/gi)||[]).length)],
    ["palindrome","Check if text is a palindrome",(s)=>{ const c=s.toLowerCase().replace(/[^a-z0-9]/g,""); return c===c.split("").reverse().join("") ? "yes" : "no"; }],
    ["slug","Convert to a url slug",(s)=>toSlug(s)],
    ["rot13","ROT13 cipher",(s)=>rot13(s)],
    ["b64enc","Base64 encode",(s)=>b64enc(s)],
    ["b64dec","Base64 decode",(s)=>b64dec(s)],
    ["urlenc","URL-encode text",(s)=>encodeURIComponent(s)],
    ["urldec","URL-decode text",(s)=>decodeURIComponent(s)],
    ["charcodes","Show character codes",(s)=>s.split("").map(c=>c.charCodeAt(0)).join(" ")],
    ["leet","Convert to leetspeak",(s)=>leetSpeak(s)],
    ["snake","Convert to snake_case",(s)=>toSnake(s)],
    ["camel","Convert to camelCase",(s)=>toCamel(s)],
    ["kebab","Convert to kebab-case",(s)=>toKebab(s)],
    ["shout","SHOUT the text",(s)=>s.toUpperCase()+"!!!"],
    ["whisper","whisper the text",(s)=>"("+s.toLowerCase()+")"],
    ["dup3","Repeat text three times",(s)=>(s+" ").repeat(3).trim()],
    ["firstchar","First character",(s)=>s.charAt(0)],
    ["lastchar","Last character",(s)=>s.charAt(s.length-1)],
    ["midchar","Middle character",(s)=>s.charAt(Math.floor(s.length/2))],
    ["alphaonly","Strip non-letters",(s)=>s.replace(/[^a-zA-Z]/g,"")],
    ["digitsonly","Strip non-digits",(s)=>s.replace(/[^0-9]/g,"")],
    ["dedupe","Remove duplicate characters",(s)=>dedupeChars(s)],
    ["sortchars","Sort characters alphabetically",(s)=>s.split("").sort().join("")],
    ["shuffle","Shuffle the characters",(s)=>shuffleArr(s.split("")).join("")],
    ["isnumeric","Check if text is a number",(s)=>/^-?\d+(\.\d+)?$/.test(s.trim())?"yes":"no"],
    ["isalpha","Check if text is letters only",(s)=>/^[a-zA-Z]+$/.test(s.replace(/\s/g,""))?"yes":"no"],
    ["tabstospaces","Convert tabs to spaces",(s)=>s.replace(/\t/g,"    ")],
    ["spacestotabs","Convert 4-spaces to tabs",(s)=>s.replace(/ {4}/g,"\t")],
    ["countuniquewords","Count unique words",(s)=>String(new Set(s.toLowerCase().trim().split(/\s+/).filter(Boolean)).size)],
    ["longestword","Find the longest word",(s)=>(s.trim().split(/\s+/).sort((a,b)=>b.length-a.length)[0]||"")],
    ["shortestword","Find the shortest word",(s)=>(s.trim().split(/\s+/).sort((a,b)=>a.length-b.length)[0]||"")],
  ];
  text1.forEach(([name,desc,fn]) => add(name, `${desc}  ·  usage: ${name} <text>`, (args) => {
    const s = args.join(" ");
    if (!s) return `usage: ${name} <text>`;
    return String(fn(s));
  }));
  add("countchar", "Count occurrences of a character  ·  usage: countchar <char> <text>", (args) => {
    const ch = args[0], s = args.slice(1).join(" ");
    if (!ch || !s) return "usage: countchar <char> <text>";
    return String((s.match(new RegExp(ch.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"))||[]).length);
  });
  add("wordwrap80", "Wrap text at 80 characters  ·  usage: wordwrap80 <text>", (args) => {
    const s = args.join(" ");
    if (!s) return "usage: wordwrap80 <text>";
    const words = s.split(/\s+/); const lines=[]; let cur="";
    words.forEach(w => {
      if ((cur+" "+w).trim().length > 80) { lines.push(cur.trim()); cur=w; }
      else cur = (cur+" "+w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  });

  const hashAlgos = [["sha1","SHA-1"],["sha256","SHA-256"],["sha384","SHA-384"],["sha512","SHA-512"]];
  hashAlgos.forEach(([name,algo]) => add(name, `${algo} hash of text  ·  usage: ${name} <text>`, async (args) => {
    const s = args.join(" ");
    if (!s) return `usage: ${name} <text>`;
    const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,"0")).join("");
  }));
  const crc32 = (s) => {
    let crc = 0xFFFFFFFF;
    for (let i=0;i<s.length;i++) {
      crc ^= s.charCodeAt(i);
      for (let j=0;j<8;j++) crc = (crc & 1) ? (crc>>>1) ^ 0xEDB88320 : crc>>>1;
    }
    return ((crc ^ 0xFFFFFFFF)>>>0).toString(16).padStart(8,"0");
  };
  add("crc32", "CRC32 checksum of text  ·  usage: crc32 <text>", (args) => {
    const s = args.join(" ");
    if (!s) return "usage: crc32 <text>";
    return crc32(s);
  });
  add("hexdump", "Hex-encode text bytes  ·  usage: hexdump <text>", (args) => {
    const s = args.join(" ");
    if (!s) return "usage: hexdump <text>";
    return s.split("").map(c=>c.charCodeAt(0).toString(16).padStart(2,"0")).join(" ");
  });

  add("uuid","Generate a random UUID v4",()=> (crypto.randomUUID ? crypto.randomUUID() :
    "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0; return (c==="x"?r:(r&0x3|0x8)).toString(16);})));
  add("randint","Random integer  ·  usage: randint [min] [max]",(args)=>{
    const min = num(args[0]) ?? 1, max = num(args[1]) ?? 100;
    return String(Math.floor(Math.random()*(max-min+1))+min);
  });
  add("randfloat","Random float  ·  usage: randfloat [min] [max]",(args)=>{
    const min = num(args[0]) ?? 0, max = num(args[1]) ?? 1;
    return (Math.random()*(max-min)+min).toFixed(4);
  });
  add("randbyte","Random byte (0-255)",()=>String(Math.floor(Math.random()*256)));
  add("randhex","Random hex string  ·  usage: randhex [length]",(args)=>{
    const len = Math.max(1, Math.min(64, Math.floor(num(args[0]) ?? 8)));
    let s=""; for(let i=0;i<len;i++) s+=Math.floor(Math.random()*16).toString(16);
    return s;
  });
  add("randcolor","Random hex color",()=>"#"+Math.floor(Math.random()*0xffffff).toString(16).padStart(6,"0"));
  add("randname","Random first name",()=>pick(TOOLKIT_NAMES));
  add("randword","Random word",()=>pick(TOOLKIT_WORDS));
  add("randquote","Random short quote",()=>pick(TOOLKIT_QUOTES));
  add("randemoji","Random emoji",()=>pick(TOOLKIT_EMOJIS));
  add("coinflip","Flip a coin",()=>Math.random()<0.5?"heads":"tails");
  add("diceroll","Roll a die  ·  usage: diceroll [sides]",(args)=>{
    const sides = Math.max(2, Math.floor(num(args[0]) ?? 6));
    return String(Math.floor(Math.random()*sides)+1);
  });
  add("randpass","Random password  ·  usage: randpass [length]",(args)=>{
    const len = Math.max(4, Math.min(64, Math.floor(num(args[0]) ?? 12)));
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%^*";
    let s=""; for(let i=0;i<len;i++) s+=chars[Math.floor(Math.random()*chars.length)];
    return s;
  });
  add("randip","Random IPv4 address",()=>Array.from({length:4},()=>Math.floor(Math.random()*256)).join("."));
  add("randmac","Random MAC address",()=>Array.from({length:6},()=>Math.floor(Math.random()*256).toString(16).padStart(2,"0")).join(":"));
  add("randdate","Random date in the last 5 years",()=>{
    const end = Date.now(), start = end - 5*365*24*3600*1000;
    return new Date(start + Math.random()*(end-start)).toISOString().slice(0,10);
  });
  add("randbool","Random boolean",()=>Math.random()<0.5?"true":"false");
  add("randchar","Random printable character",()=>String.fromCharCode(33+Math.floor(Math.random()*94)));
  add("randsentence","Random sentence  ·  usage: randsentence [wordCount]",(args)=>{
    const n = Math.max(2, Math.min(20, Math.floor(num(args[0]) ?? 6)));
    const words = Array.from({length:n},()=>pick(TOOLKIT_WORDS));
    const sent = words.join(" ");
    return sent.charAt(0).toUpperCase()+sent.slice(1)+".";
  });
  add("randanimal","Random animal",()=>pick(TOOLKIT_ANIMALS));

  const fakeIp = () => Array.from({length:4},()=>Math.floor(Math.random()*256)).join(".");
  add("ping","Simulate pinging a host  ·  usage: ping [host]",(args)=>{
    const host = args[0] || "ernx.local";
    const lines = [`PING ${host} (${fakeIp()}): 56 data bytes  (simulated, no real network access)`];
    let total=0;
    for (let i=0;i<4;i++){ const t=(Math.random()*40+5).toFixed(1); total+=parseFloat(t); lines.push(`64 bytes from ${host}: icmp_seq=${i} time=${t} ms`); }
    lines.push(`avg round-trip ${(total/4).toFixed(1)} ms`);
    return lines;
  });
  add("traceroute","Simulate a traceroute  ·  usage: traceroute [host]",(args)=>{
    const host = args[0] || "ernx.local";
    const hops = Math.floor(Math.random()*4)+4;
    const lines = [`traceroute to ${host}  (simulated)`];
    for (let i=1;i<=hops;i++) lines.push(`  ${i}  ${fakeIp()}  ${(Math.random()*30+i*2).toFixed(1)} ms`);
    return lines;
  });
  add("nslookup","Simulate a DNS lookup  ·  usage: nslookup <host>",(args)=>{
    const host = args[0]; if(!host) return "usage: nslookup <host>";
    return [`Name:    ${host}`, `Address: ${fakeIp()}  (simulated)`];
  });
  add("whois","Simulate a whois lookup  ·  usage: whois <domain>",(args)=>{
    const d = args[0]; if(!d) return "usage: whois <domain>";
    return [`Domain: ${d}`,`Registrar: ERNX Registry (simulated)`,`Created: ${1990+Math.floor(Math.random()*34)}-0${1+Math.floor(Math.random()*9)}-1${Math.floor(Math.random()*9)}`,`Status: active`];
  });
  add("curlsim","Simulate an HTTP GET  ·  usage: curlsim <url>",(args)=>{
    const url = args[0]; if(!url) return "usage: curlsim <url>";
    return [`HTTP/1.1 200 OK  (simulated)`,`Content-Type: text/html`,`Content-Length: ${Math.floor(Math.random()*9000)+100}`,`Server: ernx/3.0`];
  });
  add("ifconfig","Simulate a network interface listing",()=>[
    "eth0: flags=4163 mtu 1500  (simulated)",
    `        inet ${fakeIp()}  netmask 255.255.255.0`,
    `        ether ${Array.from({length:6},()=>Math.floor(Math.random()*256).toString(16).padStart(2,"0")).join(":")}`,
  ]);
  add("netstat","Simulate active connections",()=>{
    const lines=["Proto  Local Address      State  (simulated)"];
    for (let i=0;i<3;i++) lines.push(`tcp    127.0.0.1:${1024+Math.floor(Math.random()*40000)}   ESTABLISHED`);
    return lines;
  });
  add("pslist","Simulate a process list",()=>{
    const procs=["ernxd","shell","editor","watcher","syncd"];
    return ["PID    CPU%   NAME  (simulated)", ...procs.map(p=>`${1000+Math.floor(Math.random()*9000)}   ${(Math.random()*9).toFixed(1)}    ${p}`)];
  });
  add("topsim","Simulate a system load summary",()=>[
    `CPU: ${(Math.random()*60+5).toFixed(1)}%   MEM: ${(Math.random()*60+10).toFixed(1)}%  (simulated)`,
    `Load avg: ${(Math.random()*2).toFixed(2)}, ${(Math.random()*2).toFixed(2)}, ${(Math.random()*2).toFixed(2)}`,
  ]);
  add("dfsim","Simulate disk usage",()=>[
    "Filesystem   Used  Avail  Use%  (simulated)",
    `/dev/sda1    ${Math.floor(Math.random()*80+10)}G   ${Math.floor(Math.random()*40+5)}G   ${Math.floor(Math.random()*70+10)}%`,
  ]);
  add("dusim","Simulate directory sizes",()=>{
    const dirs=["src","assets","node_modules","build"];
    return dirs.map(d=>`${Math.floor(Math.random()*500)}M    ./${d}`);
  });
  add("freesim","Simulate memory usage",()=>{
    const total = 8192; const used = Math.floor(Math.random()*total*0.7);
    return [`              total   used   free  (simulated)`, `Mem:          ${total}   ${used}   ${total-used}`];
  });
  add("hostnamesim","Generate a fake hostname",()=>`ernx-${Math.random().toString(36).slice(2,8)}`);
  add("arpsim","Simulate an ARP table",()=>{
    const lines=[];
    for (let i=0;i<3;i++) lines.push(`${fakeIp()}   ether   ${Array.from({length:6},()=>Math.floor(Math.random()*256).toString(16).padStart(2,"0")).join(":")}`);
    return lines;
  });
  add("digsim","Simulate a detailed DNS query  ·  usage: digsim <host>",(args)=>{
    const host = args[0]; if(!host) return "usage: digsim <host>";
    return [`;; ANSWER SECTION:  (simulated)`, `${host}.   300   IN   A   ${fakeIp()}`];
  });

  add("now","Current time",()=>new Date().toLocaleTimeString());
  add("today","Current date",()=>new Date().toLocaleDateString());
  add("weekday","Current weekday",()=>new Date().toLocaleDateString(undefined,{weekday:"long"}));
  add("isoweek","Current ISO week number",()=>{
    const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()+3-((d.getDay()+6)%7));
    const week1 = new Date(d.getFullYear(),0,4);
    return String(1+Math.round(((d-week1)/86400000-3+((week1.getDay()+6)%7))/7));
  });
  add("isleap","Check if a year is a leap year  ·  usage: isleap <year>",(args)=>{
    const y = num(args[0]); if (y===null) return "usage: isleap <year>";
    return ((y%4===0 && y%100!==0) || y%400===0) ? "yes" : "no";
  });
  add("quarter","Current calendar quarter",()=>String(Math.floor(new Date().getMonth()/3)+1));
  add("daysbetween","Days between two dates  ·  usage: daysbetween <YYYY-MM-DD> <YYYY-MM-DD>",(args)=>{
    const a=new Date(args[0]), b=new Date(args[1]);
    if (isNaN(a)||isNaN(b)) return "usage: daysbetween <YYYY-MM-DD> <YYYY-MM-DD>";
    return String(Math.round(Math.abs(b-a)/86400000));
  });
  add("monthname","Name of a month  ·  usage: monthname <1-12>",(args)=>{
    const m = num(args[0]); if (m===null||m<1||m>12) return "usage: monthname <1-12>";
    return new Date(2000,m-1,1).toLocaleDateString(undefined,{month:"long"});
  });
  add("dayofyear","Today's day-of-year number",()=>{
    const d=new Date(); const start=new Date(d.getFullYear(),0,0);
    return String(Math.floor((d-start)/86400000));
  });
  add("timestamp","Current unix timestamp",()=>String(Math.floor(Date.now()/1000)));

  const conv = [
    ["c2f","Celsius to Fahrenheit",(a)=>a*9/5+32],
    ["f2c","Fahrenheit to Celsius",(a)=>(a-32)*5/9],
    ["km2mi","Kilometers to miles",(a)=>a*0.621371],
    ["mi2km","Miles to kilometers",(a)=>a/0.621371],
    ["kg2lb","Kilograms to pounds",(a)=>a*2.20462],
    ["lb2kg","Pounds to kilograms",(a)=>a/2.20462],
    ["m2ft","Meters to feet",(a)=>a*3.28084],
    ["ft2m","Feet to meters",(a)=>a/3.28084],
  ];
  conv.forEach(([name,desc,fn]) => add(name, `${desc}  ·  usage: ${name} <value>`, (args) => {
    const a = num(args[0]); if (a===null) return `usage: ${name} <value>`;
    return fn(a).toFixed(4).replace(/\.?0+$/,"");
  }));
  add("hex2dec","Hex to decimal  ·  usage: hex2dec <hex>",(args)=>{
    const v=args[0]; if(!v) return "usage: hex2dec <hex>";
    return String(parseInt(v,16));
  });
  add("dec2hex","Decimal to hex  ·  usage: dec2hex <n>",(args)=>{
    const n = num(args[0]); if(n===null) return "usage: dec2hex <n>";
    return Math.floor(n).toString(16);
  });
  add("bin2dec","Binary to decimal  ·  usage: bin2dec <binary>",(args)=>{
    const v=args[0]; if(!v) return "usage: bin2dec <binary>";
    return String(parseInt(v,2));
  });
  add("dec2bin","Decimal to binary  ·  usage: dec2bin <n>",(args)=>{
    const n = num(args[0]); if(n===null) return "usage: dec2bin <n>";
    return Math.floor(n).toString(2);
  });
  add("dec2oct","Decimal to octal  ·  usage: dec2oct <n>",(args)=>{
    const n = num(args[0]); if(n===null) return "usage: dec2oct <n>";
    return Math.floor(n).toString(8);
  });
  add("oct2dec","Octal to decimal  ·  usage: oct2dec <octal>",(args)=>{
    const v=args[0]; if(!v) return "usage: oct2dec <octal>";
    return String(parseInt(v,8));
  });

  add("8ball","Ask the magic 8-ball a question",()=>pick(["Yes, definitely.","No.","Ask again later.","It is certain.","Very doubtful.","Without a doubt.","Cannot predict that now.","Most likely.","My reply is no.","Outlook good."]));
  add("fortune","Get a fortune",()=>pick(TOOLKIT_FORTUNES));
  add("joke","Tell a programmer joke",()=>pick(TOOLKIT_JOKES));
  add("quote","Get a short quote",()=>pick(TOOLKIT_QUOTES));
  add("motivate","Get a motivational line",()=>pick(TOOLKIT_MOTIVATE));
  add("compliment","Get a compliment",()=>pick(TOOLKIT_COMPLIMENTS));
  add("riddle","Get a riddle and its answer",()=>{ const [q,a]=pick(TOOLKIT_RIDDLES); return [q, `Answer: ${a}`]; });
  add("funfact","Get a random fact",()=>pick([
    "Octopuses have three hearts.",
    "Honey never spoils if sealed properly.",
    "A day on Venus is longer than its year.",
    "Bananas are berries; strawberries aren't.",
    "The first computer bug was an actual moth.",
    "Sharks existed before trees.",
    "Hot water can freeze faster than cold under the right conditions.",
    "Your stomach gets an entirely new lining every few days.",
  ]));
  add("zen","Get a short zen line",()=>pick(TOOLKIT_ZEN));
  add("hackerquote","Get a hacker-ethos line",()=>pick(TOOLKIT_HACKERQ));
  add("asciicat","Print an ascii cat",()=>[" /\\_/\\","( o.o )"," > ^ <"]);
  add("asciidog","Print an ascii dog",()=>["  / \\__"," (    @\\___","  /         O"," /   (_____/","/_____/   U"]);
  add("asciighost","Print an ascii ghost",()=>[" .-\"\"\"-."," /       \\","| () () |"," \\  ^  /","  |||||"]);
  add("lucky","Get today's lucky number",()=>String(Math.floor(Math.random()*99)+1));
  add("mood","Get a random mood",()=>pick(TOOLKIT_MOODS));

  const hexToRgb = (hex) => { const h=hex.replace("#",""); const n=parseInt(h.length===3?h.split("").map(c=>c+c).join(""):h,16); return [n>>16&255,n>>8&255,n&255]; };
  add("hex2rgb","Hex color to RGB  ·  usage: hex2rgb <#hex>",(args)=>{
    const h=args[0]; if(!h) return "usage: hex2rgb <#hex>";
    const [r,g,b]=hexToRgb(h); return `rgb(${r}, ${g}, ${b})`;
  });
  add("rgb2hex","RGB to hex color  ·  usage: rgb2hex <r> <g> <b>",(args)=>{
    const [r,g,b]=args.map(Number); if ([r,g,b].some(Number.isNaN)) return "usage: rgb2hex <r> <g> <b>";
    return "#"+[r,g,b].map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,"0")).join("");
  });
  add("complement","Complementary hex color  ·  usage: complement <#hex>",(args)=>{
    const h=args[0]; if(!h) return "usage: complement <#hex>";
    const [r,g,b]=hexToRgb(h); return "#"+[255-r,255-g,255-b].map(v=>v.toString(16).padStart(2,"0")).join("");
  });
  add("shade","Darken a hex color  ·  usage: shade <#hex> <percent>",(args)=>{
    const h=args[0], p=num(args[1]); if(!h||p===null) return "usage: shade <#hex> <percent>";
    const [r,g,b]=hexToRgb(h); const f=1-p/100;
    return "#"+[r,g,b].map(v=>Math.max(0,Math.round(v*f)).toString(16).padStart(2,"0")).join("");
  });

  add("padleft","Pad text on the left  ·  usage: padleft <width> <text>",(args)=>{
    const w=num(args[0]); const s=args.slice(1).join(" "); if(w===null||!s) return "usage: padleft <width> <text>";
    return s.padStart(w);
  });
  add("padright","Pad text on the right  ·  usage: padright <width> <text>",(args)=>{
    const w=num(args[0]); const s=args.slice(1).join(" "); if(w===null||!s) return "usage: padright <width> <text>";
    return s.padEnd(w);
  });
  add("center","Center text in a width  ·  usage: center <width> <text>",(args)=>{
    const w=num(args[0]); const s=args.slice(1).join(" "); if(w===null||!s) return "usage: center <width> <text>";
    const total=Math.max(0,w-s.length); const left=Math.floor(total/2);
    return " ".repeat(left)+s+" ".repeat(total-left);
  });
  add("wraptext","Wrap text at a width  ·  usage: wraptext <width> <text>",(args)=>{
    const w=Math.max(4,num(args[0])||40); const s=args.slice(1).join(" "); if(!s) return "usage: wraptext <width> <text>";
    const words=s.split(/\s+/); const lines=[]; let cur="";
    words.forEach(word=>{ if((cur+" "+word).trim().length>w){lines.push(cur.trim()); cur=word;} else cur=(cur+" "+word).trim(); });
    if (cur) lines.push(cur);
    return lines;
  });
  add("truncate","Truncate text to a width  ·  usage: truncate <width> <text>",(args)=>{
    const w=num(args[0]); const s=args.slice(1).join(" "); if(w===null||!s) return "usage: truncate <width> <text>";
    return s.length>w ? s.slice(0,w-1)+"…" : s;
  });
  add("ellipsis","Shorten text in the middle  ·  usage: ellipsis <text>",(args)=>{
    const s=args.join(" "); if(!s) return "usage: ellipsis <text>";
    return s.length<=20 ? s : s.slice(0,9)+"..."+s.slice(-8);
  });
  add("indent","Indent each line 4 spaces  ·  usage: indent <text>",(args)=>{
    const s=args.join(" "); if(!s) return "usage: indent <text>";
    return s.split("\n").map(l=>"    "+l);
  });
  add("dedent","Remove 4-space indents  ·  usage: dedent <text>",(args)=>{
    const s=args.join(" "); if(!s) return "usage: dedent <text>";
    return s.split("\n").map(l=>l.replace(/^ {1,4}/,""));
  });
  add("box","Draw a box around text  ·  usage: box <text>",(args)=>{
    const s=args.join(" "); if(!s) return "usage: box <text>";
    const w=s.length+2;
    return ["┌"+"─".repeat(w)+"┐", "│ "+s+" │", "└"+"─".repeat(w)+"┘"];
  });
  add("banner","Frame text with a banner  ·  usage: banner <text>",(args)=>{
    const s=args.join(" ").toUpperCase(); if(!s) return "usage: banner <text>";
    const line="=".repeat(s.length+4);
    return [line, "= "+s+" =", line];
  });

  const toNums = (s) => s.split(",").map(x=>parseFloat(x.trim())).filter(n=>!Number.isNaN(n));
  add("csvtolist","Number a comma-separated list  ·  usage: csvtolist <a,b,c>",(args)=>{
    const items=args.join(" ").split(",").map(x=>x.trim()).filter(Boolean);
    if(!items.length) return "usage: csvtolist <a,b,c>";
    return items.map((it,i)=>`${i+1}. ${it}`);
  });
  add("listsort","Sort a comma-separated list  ·  usage: listsort <a,b,c>",(args)=>{
    const items=args.join(" ").split(",").map(x=>x.trim()).filter(Boolean);
    if(!items.length) return "usage: listsort <a,b,c>";
    return items.sort().join(", ");
  });
  add("listshuffle","Shuffle a comma-separated list  ·  usage: listshuffle <a,b,c>",(args)=>{
    const items=args.join(" ").split(",").map(x=>x.trim()).filter(Boolean);
    if(!items.length) return "usage: listshuffle <a,b,c>";
    return shuffleArr(items).join(", ");
  });
  add("listunique","Unique items from a list  ·  usage: listunique <a,b,c>",(args)=>{
    const items=args.join(" ").split(",").map(x=>x.trim()).filter(Boolean);
    if(!items.length) return "usage: listunique <a,b,c>";
    return [...new Set(items)].join(", ");
  });
  add("listcount","Count items in a list  ·  usage: listcount <a,b,c>",(args)=>{
    const items=args.join(" ").split(",").map(x=>x.trim()).filter(Boolean);
    if(!items.length) return "usage: listcount <a,b,c>";
    return String(items.length);
  });
  add("listsum","Sum a comma-separated number list  ·  usage: listsum <1,2,3>",(args)=>{
    const nums=toNums(args.join(" ")); if(!nums.length) return "usage: listsum <1,2,3>";
    return String(nums.reduce((a,b)=>a+b,0));
  });
  add("listmax","Max of a comma-separated number list  ·  usage: listmax <1,2,3>",(args)=>{
    const nums=toNums(args.join(" ")); if(!nums.length) return "usage: listmax <1,2,3>";
    return String(Math.max(...nums));
  });
  add("listmin","Min of a comma-separated number list  ·  usage: listmin <1,2,3>",(args)=>{
    const nums=toNums(args.join(" ")); if(!nums.length) return "usage: listmin <1,2,3>";
    return String(Math.min(...nums));
  });
  add("listavg","Average of a comma-separated number list  ·  usage: listavg <1,2,3>",(args)=>{
    const nums=toNums(args.join(" ")); if(!nums.length) return "usage: listavg <1,2,3>";
    return (nums.reduce((a,b)=>a+b,0)/nums.length).toFixed(3).replace(/\.?0+$/,"");
  });
  add("listreverse","Reverse a comma-separated list  ·  usage: listreverse <a,b,c>",(args)=>{
    const items=args.join(" ").split(",").map(x=>x.trim()).filter(Boolean);
    if(!items.length) return "usage: listreverse <a,b,c>";
    return items.reverse().join(", ");
  });
  add("jsonpretty","Pretty-print JSON  ·  usage: jsonpretty <json>",(args)=>{
    try { return JSON.stringify(JSON.parse(args.join(" ")), null, 2).split("\n"); }
    catch { return "invalid JSON"; }
  });
  add("jsonmin","Minify JSON  ·  usage: jsonmin <json>",(args)=>{
    try { return JSON.stringify(JSON.parse(args.join(" "))); }
    catch { return "invalid JSON"; }
  });

  add("asciitable","Print printable ASCII codes 33-47",()=>{
    const lines=[];
    for (let i=33;i<=47;i++) lines.push(`${i}  ${String.fromCharCode(i)}`);
    return lines;
  });
  add("morseenc","Encode text to Morse  ·  usage: morseenc <text>",(args)=>{
    const s=args.join(" ").toLowerCase(); if(!s) return "usage: morseenc <text>";
    return s.split("").map(c=> c===" " ? "/" : (MORSE_MAP[c]||"?")).join(" ");
  });
  add("morsedec","Decode Morse to text  ·  usage: morsedec <morse>",(args)=>{
    const s=args.join(" "); if(!s) return "usage: morsedec <morse>";
    return s.split(" ").map(c=> c==="/" ? " " : (MORSE_REV[c]||"?")).join("");
  });
  add("nato","Spell text in NATO phonetic alphabet  ·  usage: nato <text>",(args)=>{
    const s=args.join(" ").toLowerCase(); if(!s) return "usage: nato <text>";
    return s.split("").map(c=> NATO_MAP[c] || (c===" " ? "·" : c)).join(" ");
  });
  add("roman2num","Roman numeral to number  ·  usage: roman2num <numeral>",(args)=>{
    const s=(args[0]||"").toUpperCase(); if(!s) return "usage: roman2num <numeral>";
    const vals={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
    let total=0, prev=0;
    for (let i=s.length-1;i>=0;i--){ const v=vals[s[i]]; if(!v) return "invalid roman numeral";
      if (v<prev) total-=v; else { total+=v; prev=v; } }
    return String(total);
  });
  add("num2roman","Number to roman numeral  ·  usage: num2roman <n>",(args)=>{
    let n=Math.floor(num(args[0])); if(!n||n<1||n>3999) return "usage: num2roman <1-3999>";
    const table=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    let res="";
    for (const [v,sym] of table) { while(n>=v){ res+=sym; n-=v; } }
    return res;
  });
  add("lettercount","Letter frequency table  ·  usage: lettercount <text>",(args)=>{
    const s=args.join(" ").toLowerCase().replace(/[^a-z]/g,""); if(!s) return "usage: lettercount <text>";
    const freq={}; for (const c of s) freq[c]=(freq[c]||0)+1;
    return Object.entries(freq).sort().map(([c,n])=>`${c}: ${n}`);
  });
  add("percentof","Percentage of a number  ·  usage: percentof <pct> <total>",(args)=>{
    const p=num(args[0]), t=num(args[1]); if(p===null||t===null) return "usage: percentof <pct> <total>";
    return String((p/100*t));
  });
  add("percentchange","Percent change between two numbers  ·  usage: percentchange <old> <new>",(args)=>{
    const a=num(args[0]), b=num(args[1]); if(a===null||b===null||a===0) return "usage: percentchange <old> <new>";
    return ((b-a)/a*100).toFixed(2)+"%";
  });
  add("simpleinterest","Simple interest  ·  usage: simpleinterest <principal> <rate%> <years>",(args)=>{
    const [p,r,t]=args.map(Number); if([p,r,t].some(Number.isNaN)) return "usage: simpleinterest <principal> <rate%> <years>";
    return (p*r*t/100).toFixed(2);
  });
  add("compoundinterest","Compound interest (annual)  ·  usage: compoundinterest <principal> <rate%> <years>",(args)=>{
    const [p,r,t]=args.map(Number); if([p,r,t].some(Number.isNaN)) return "usage: compoundinterest <principal> <rate%> <years>";
    return (p*Math.pow(1+r/100,t)-p).toFixed(2);
  });
  add("tipcalc","Calculate a tip  ·  usage: tipcalc <bill> <percent>",(args)=>{
    const [b,p]=args.map(Number); if([b,p].some(Number.isNaN)) return "usage: tipcalc <bill> <percent>";
    const tip=b*p/100; return `tip: ${tip.toFixed(2)}  ·  total: ${(b+tip).toFixed(2)}`;
  });
  add("splitbill","Split a bill between people  ·  usage: splitbill <total> <people>",(args)=>{
    const [t,n]=args.map(Number); if([t,n].some(Number.isNaN)||n<=0) return "usage: splitbill <total> <people>";
    return `${(t/n).toFixed(2)} per person`;
  });
  add("anagramcheck","Check if two words are anagrams  ·  usage: anagramcheck <word1> <word2>",(args)=>{
    const norm=(s)=> (s||"").toLowerCase().replace(/[^a-z]/g,"").split("").sort().join("");
    if(!args[0]||!args[1]) return "usage: anagramcheck <word1> <word2>";
    return norm(args[0])===norm(args[1]) ? "yes" : "no";
  });
  add("ispangram","Check if text is a pangram  ·  usage: ispangram <text>",(args)=>{
    const s=args.join(" ").toLowerCase(); if(!s) return "usage: ispangram <text>";
    return [..."abcdefghijklmnopqrstuvwxyz"].every(c=>s.includes(c)) ? "yes" : "no";
  });
  add("hamming","Hamming distance between equal-length strings  ·  usage: hamming <a> <b>",(args)=>{
    const [a,b]=args; if(!a||!b||a.length!==b.length) return "usage: hamming <a> <b> (equal length)";
    let d=0; for (let i=0;i<a.length;i++) if(a[i]!==b[i]) d++;
    return String(d);
  });
  add("levenshtein","Edit distance between two strings  ·  usage: levenshtein <a> <b>",(args)=>{
    const a=args[0]||"", b=args[1]||""; if(!a||!b) return "usage: levenshtein <a> <b>";
    const dp=Array.from({length:a.length+1},(_, i)=>[i,...Array(b.length).fill(0)]);
    for (let j=0;j<=b.length;j++) dp[0][j]=j;
    for (let i=1;i<=a.length;i++) for (let j=1;j<=b.length;j++)
      dp[i][j]= a[i-1]===b[j-1] ? dp[i-1][j-1] : 1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
    return String(dp[a.length][b.length]);
  });

  return cmds;
}

const EXTRA_COMMANDS = buildExtraCommands();

const CTRL_KEY_MAP = { r:"run", k:"clear-script", h:"help", "/":"comment",
  "]":"indent", "[":"unindent", a:"select-all", s:"save", o:"load", n:"new-file",
  "=":"font-up", "-":"font-down", l:"line-numbers", w:"word-wrap", t:"trim-whitespace",
  y:"next-lang", u:"prev-lang", f:"find", e:"focus-terminal" };

const EDITOR_COMMANDS = [
  { cmd:"run",            key:"Ctrl+R", desc:"Execute the current code" },
  { cmd:"clear-script",   key:"Ctrl+K", desc:"Delete the entire script" },
  { cmd:"help",           key:"Ctrl+H", desc:"Show this command list" },
  { cmd:"comment",        key:"Ctrl+/", desc:"Toggle line comment" },
  { cmd:"duplicate-line", key:"Ctrl+Shift+D", desc:"Duplicate current line" },
  { cmd:"indent",         key:"Ctrl+]", desc:"Indent current line" },
  { cmd:"unindent",       key:"Ctrl+[", desc:"Remove indentation" },
  { cmd:"select-all",     key:"Ctrl+A", desc:"Select all code" },
  { cmd:"save",           key:"Ctrl+S", desc:"Save code to local storage" },
  { cmd:"load",           key:"Ctrl+O", desc:"Load saved code" },
  { cmd:"new-file",       key:"Ctrl+N", desc:"Open a new file tab" },
  { cmd:"font-up",        key:"Ctrl+=", desc:"Increase font size" },
  { cmd:"font-down",      key:"Ctrl+-", desc:"Decrease font size" },
  { cmd:"line-numbers",   key:"Ctrl+L", desc:"Toggle line numbers" },
  { cmd:"word-wrap",      key:"Ctrl+W", desc:"Toggle word wrap" },
  { cmd:"trim-whitespace",key:"Ctrl+T", desc:"Strip trailing spaces" },
  { cmd:"next-lang",      key:"Ctrl+Y", desc:"Switch to next language" },
  { cmd:"prev-lang",      key:"Ctrl+U", desc:"Switch to previous language" },
  { cmd:"find",           key:"Ctrl+F", desc:"Find & replace in the file" },
  { cmd:"focus-terminal", key:"Ctrl+E", desc:"Jump to the terminal tab" },
];

const safeStorage = {
  async get(key, shared) {
    try {
      if (window.storage) return await window.storage.get(key, shared);
    } catch {}
    try {
      const v = localStorage.getItem(key);
      return v === null ? null : { key, value: v, shared: !!shared };
    } catch {
      return null;
    }
  },
  async set(key, value, shared) {
    try {
      if (window.storage) return await window.storage.set(key, value, shared);
    } catch {}
    try {
      localStorage.setItem(key, value);
      return { key, value, shared: !!shared };
    } catch {
      return null;
    }
  },
};

function tokenize(code, lang) {
  const applyPattern = (segs, pattern, type) => {
    const out = [];
    for (const seg of segs) {
      if (seg.type !== "plain") { out.push(seg); continue; }
      let last = 0, m;
      const rx = new RegExp(pattern.source, pattern.flags);
      while ((m = rx.exec(seg.text)) !== null) {
        if (m.index > last) out.push({ text: seg.text.slice(last, m.index), type:"plain" });
        out.push({ text: m[0], type });
        last = m.index + m[0].length;
        if (m[0].length === 0) rx.lastIndex++;
      }
      if (last < seg.text.length) out.push({ text: seg.text.slice(last), type:"plain" });
    }
    return out;
  };

  let segs = [{ text: code, type:"plain" }];

  if (lang === "python") {
    segs = applyPattern(segs, /("""[\s\S]*?"""|'''[\s\S]*?'''|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*')/g, "string");
    segs = applyPattern(segs, /(#.*$)/gm, "comment");
    segs = applyPattern(segs, /(@\w+)/g, "decorator");
    segs = applyPattern(segs, /\b(def|class|import|from|return|if|elif|else|for|while|in|not|and|or|True|False|None|try|except|finally|with|as|pass|break|continue|lambda|yield|global|nonlocal|del|raise|assert|is)\b/g, "keyword");
    segs = applyPattern(segs, /\b(print|len|range|input|type|int|str|float|list|dict|set|tuple|bool|open|enumerate|zip|map|filter|sorted|reversed|sum|min|max|abs|round|format|repr|vars|dir|isinstance|hasattr|getattr|setattr)\b/g, "builtin");
    segs = applyPattern(segs, /\b([a-zA-Z_]\w*)\s*(?=\()/g, "func");
    segs = applyPattern(segs, /\b(\d+\.?\d*)\b/g, "number");
  } else if (["javascript","typescript"].includes(lang)) {
    segs = applyPattern(segs, /(`[\s\S]*?`|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*')/g, "string");
    segs = applyPattern(segs, /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm, "comment");
    segs = applyPattern(segs, /\b(const|let|var|function|return|if|else|for|while|class|import|export|default|from|async|await|new|this|typeof|instanceof|try|catch|finally|throw|switch|case|break|continue|null|undefined|true|false|void|in|of|delete)\b/g, "keyword");
    segs = applyPattern(segs, /\b([a-zA-Z_]\w*)\s*(?=\()/g, "func");
    segs = applyPattern(segs, /\b(\d+\.?\d*)\b/g, "number");
  } else if (["c","cpp"].includes(lang)) {
    segs = applyPattern(segs, /("(?:[^"\\]|\\.)*")/g, "string");
    segs = applyPattern(segs, /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm, "comment");
    segs = applyPattern(segs, /(#\s*\w+)/g, "decorator");
    segs = applyPattern(segs, /\b(int|float|double|char|void|bool|long|short|unsigned|signed|struct|union|enum|typedef|return|if|else|for|while|do|switch|case|break|continue|include|define|nullptr|true|false|class|public|private|protected|virtual|const|static|auto|new|delete|namespace|using)\b/g, "keyword");
    segs = applyPattern(segs, /\b([a-zA-Z_]\w*)\s*(?=\()/g, "func");
    segs = applyPattern(segs, /\b(\d+\.?\d*[fFlLuU]*)\b/g, "number");
  } else {
    segs = applyPattern(segs, /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, "string");
    segs = applyPattern(segs, /(\/\/.*$|--.*$)/gm, "comment");
    segs = applyPattern(segs, /\b(\d+\.?\d*)\b/g, "number");
  }

  return segs;
}

const TOKEN_COLORS = {
  keyword:   "#7dd3fc",
  string:    "#34d399",
  comment:   "#475569",
  number:    "#a78bfa",
  func:      "#38bdf8",
  builtin:   "#22d3ee",
  decorator: THEMES.neon.amber,
  plain:     THEMES.neon.text,
};


class AwaitInputSignal {}

function stripTypeScript(src) {
  let s = src;
  s = s.replace(/^\s*(export\s+)?(interface|type)\s+\w+[\s\S]*?(?:\{[\s\S]*?\}|=.*?;)/gm, "");
  s = s.replace(/:\s*[A-Za-z_][\w.<>\[\]\| ]*(?=\s*[=,)\];{])/g, "");
  s = s.replace(/<\s*[A-Za-z_][\w, ]*\s*>(?=\s*\()/g, "");
  s = s.replace(/\bas\s+[A-Za-z_][\w.<>\[\]]*/g, "");
  s = s.replace(/\b(public|private|protected|readonly)\s+/g, "");
  s = s.replace(/\benum\s+\w+\s*\{[^}]*\}/g, "");
  return s;
}

function stringifyVal(v) {
  if (typeof v === "string") return v;
  if (v === undefined) return "undefined";
  try { return JSON.stringify(v); } catch { return String(v); }
}

function runJS(code, lang, inputs) {
  const output = [];
  let inputIdx = 0;
  const sandboxConsole = {
    log:   (...a) => output.push(a.map(stringifyVal).join(" ")),
    error: (...a) => output.push("Error: " + a.map(stringifyVal).join(" ")),
    warn:  (...a) => output.push("Warning: " + a.map(stringifyVal).join(" ")),
    info:  (...a) => output.push(a.map(stringifyVal).join(" ")),
  };
  const askInput = (msg) => {
    if (msg !== undefined) output.push(String(msg));
    if (inputIdx < inputs.length) return inputs[inputIdx++];
    throw new AwaitInputSignal();
  };
  let src = code;
  if (lang === "typescript") src = stripTypeScript(src);
  try {
    const fn = new Function("console", "prompt", "readline", "alert",
      `"use strict";\n${src}`);
    fn(sandboxConsole, askInput, askInput, (m)=>output.push(String(m)));
    return { text: output.join("\n"), awaiting: false };
  } catch (e) {
    if (e instanceof AwaitInputSignal) return { text: output.join("\n"), awaiting: true };
    const msg = `${e.name || "Error"}: ${e.message}`;
    return { text: (output.length ? output.join("\n") + "\n" : "") + msg, awaiting: false };
  }
}

function runPython(code, inputs) {
  const output = [];
  let inputIdx = 0;
  class PyError extends Error {}
  class BreakSignal {}
  class ContinueSignal {}
  class ReturnSignal { constructor(v) { this.value = v; } }

  const stripComment = (line) => {
    let inS = null, out = "";
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (inS) { out += c; if (c === inS && line[i-1] !== "\\") inS = null; continue; }
      if (c === '"' || c === "'") { inS = c; out += c; continue; }
      if (c === "#") break;
      out += c;
    }
    return out;
  };

  const rawLines = code.replace(/\t/g, "    ").split("\n").map(stripComment);

  function indentOf(line) { const m = line.match(/^ */); return m[0].length; }
  function parseBlock(lines, startIdx, minIndent) {
    const stmts = [];
    let i = startIdx;
    while (i < lines.length) {
      const line = lines[i];
      if (line.trim() === "") { i++; continue; }
      const ind = indentOf(line);
      if (ind < minIndent) break;
      if (ind > minIndent) throw new PyError(`unexpected indent at line ${i+1}`);
      const text = line.trim();
      if (/:$/.test(text) && /^(if|elif|else|for|while|def)\b/.test(text)) {
        let j = i + 1;
        while (j < lines.length && lines[j].trim() === "") j++;
        const bodyIndent = j < lines.length ? indentOf(lines[j]) : minIndent + 4;
        if (j >= lines.length || bodyIndent <= minIndent) {
          stmts.push({ kind: "header", text, line: i+1, body: [] });
          i = i + 1;
        } else {
          const [body, next] = parseBlock(lines, j, bodyIndent);
          stmts.push({ kind: "header", text, line: i+1, body });
          i = next;
        }
      } else {
        stmts.push({ kind: "simple", text, line: i+1 });
        i++;
      }
    }
    return [stmts, i];
  }
  function structure(stmts) {
    const out = [];
    for (let k = 0; k < stmts.length; k++) {
      const s = stmts[k];
      if (s.kind !== "header") { out.push(s); continue; }
      const head = s.text;
      if (/^if\b/.test(head)) {
        const branches = [{ cond: head.slice(2, -1).trim(), body: structure(s.body) }];
        let m = k + 1;
        while (m < stmts.length && stmts[m].kind === "header" && /^elif\b/.test(stmts[m].text)) {
          branches.push({ cond: stmts[m].text.slice(4, -1).trim(), body: structure(stmts[m].body) });
          m++;
        }
        let elseBody = null;
        if (m < stmts.length && stmts[m].kind === "header" && /^else\s*:$/.test(stmts[m].text)) {
          elseBody = structure(stmts[m].body);
          m++;
        }
        out.push({ type: "if", branches, elseBody, line: s.line });
        k = m - 1;
      } else if (/^for\b/.test(head)) {
        const mm = head.match(/^for\s+(.+?)\s+in\s+(.+):$/);
        if (!mm) throw new PyError(`bad for-loop syntax at line ${s.line}`);
        out.push({ type: "for", vars: mm[1], iterExpr: mm[2], body: structure(s.body), line: s.line });
      } else if (/^while\b/.test(head)) {
        out.push({ type: "while", cond: head.slice(5, -1).trim(), body: structure(s.body), line: s.line });
      } else if (/^def\b/.test(head)) {
        const mm = head.match(/^def\s+([A-Za-z_]\w*)\s*\((.*)\)\s*:$/);
        if (!mm) throw new PyError(`bad function definition at line ${s.line}`);
        out.push({ type: "def", name: mm[1], params: mm[2], body: structure(s.body), line: s.line });
      } else {
        out.push(s);
      }
    }
    return out;
  }

  let program;
  try {
    const [stmts] = parseBlock(rawLines, 0, 0);
    program = structure(stmts);
  } catch (e) {
    return { text: `SyntaxError: ${e.message}`, awaiting: false };
  }

  function tokenizeExpr(s) {
    const toks = [];
    let i = 0;
    const isDigit = c => c >= "0" && c <= "9";
    const isIdStart = c => /[A-Za-z_]/.test(c);
    const isId = c => /[A-Za-z0-9_]/.test(c);
    while (i < s.length) {
      const c = s[i];
      if (c === " ") { i++; continue; }
      if ((c === "f" || c === "F") && (s[i+1] === '"' || s[i+1] === "'")) {
        const q = s[i+1]; let j = i + 2; let raw = "";
        while (j < s.length && s[j] !== q) { raw += s[j]; j++; }
        toks.push({ t: "fstr", v: raw }); i = j + 1; continue;
      }
      if (c === '"' || c === "'") {
        const q = c; let j = i + 1; let val = "";
        while (j < s.length && s[j] !== q) {
          if (s[j] === "\\" && j+1 < s.length) { val += ({ n:"\n", t:"\t" }[s[j+1]] ?? s[j+1]); j += 2; }
          else { val += s[j]; j++; }
        }
        toks.push({ t: "str", v: val }); i = j + 1; continue;
      }
      if (isDigit(c) || (c === "." && isDigit(s[i+1]))) {
        let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
        toks.push({ t: "num", v: parseFloat(s.slice(i, j)) }); i = j; continue;
      }
      if (isIdStart(c)) {
        let j = i; while (j < s.length && isId(s[j])) j++;
        toks.push({ t: "id", v: s.slice(i, j) }); i = j; continue;
      }
      const two = s.slice(i, i+2);
      if (["==","!=","<=",">=","**","//"].includes(two)) { toks.push({ t:"op", v:two }); i += 2; continue; }
      if ("+-*/%()[]{}:,.<>".includes(c)) { toks.push({ t:"op", v:c }); i++; continue; }
      i++;
    }
    return toks;
  }

  function evalExpr(exprStr, scope) {
    const stripped = exprStr.replace(/f?(["'])(?:\\.|(?!\1).)*\1/g, "");
    if (/[^=!<>]=(?!=)/.test(stripped) || /^=(?!=)/.test(stripped)) {
      throw new PyError(`invalid syntax: use '==' to compare, '=' is for assignment`);
    }
    const toks = tokenizeExpr(exprStr);
    let pos = 0;
    const peek = () => toks[pos];
    const next = () => toks[pos++];
    const expectOp = (v) => { const t = next(); if (!t || t.v !== v) throw new PyError(`expected '${v}'`); };

    function parseOr() {
      let left = parseAnd();
      while (peek() && peek().t === "id" && peek().v === "or") { next(); const right = parseAnd(); left = (truthy(left) ? left : right); }
      return left;
    }
    function parseAnd() {
      let left = parseNot();
      while (peek() && peek().t === "id" && peek().v === "and") { next(); const right = parseNot(); left = (!truthy(left) ? left : right); }
      return left;
    }
    function parseNot() {
      if (peek() && peek().t === "id" && peek().v === "not") { next(); return !truthy(parseNot()); }
      return parseCompare();
    }
    function parseCompare() {
      let left = parseAdd();
      while (peek() && ((peek().t === "op" && ["==","!=","<","<=",">",">="].includes(peek().v)) || (peek().t === "id" && (peek().v === "in" || peek().v === "is")))) {
        const opTok = next();
        let op = opTok.v;
        let negIn = false;
        if (op === "not") continue;
        const right = parseAdd();
        if (op === "in") { left = containsVal(right, left); }
        else if (op === "is") { left = (left === right); }
        else {
          switch (op) {
            case "==": left = pyEq(left, right); break;
            case "!=": left = !pyEq(left, right); break;
            case "<":  left = left < right; break;
            case "<=": left = left <= right; break;
            case ">":  left = left > right; break;
            case ">=": left = left >= right; break;
          }
        }
      }
      return left;
    }
    function parseAdd() {
      let left = parseMul();
      while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
        const op = next().v; const right = parseMul();
        if (op === "+") left = (typeof left === "string" || typeof right === "string") ? String(left)+String(right)
                        : (Array.isArray(left) ? left.concat(right) : left + right);
        else left = left - right;
      }
      return left;
    }
    function parseMul() {
      let left = parseUnary();
      while (peek() && peek().t === "op" && ["*","/","//","%"].includes(peek().v)) {
        const op = next().v; const right = parseUnary();
        if (op === "*") left = (typeof left === "string") ? left.repeat(right) : left * right;
        else if (op === "/") left = left / right;
        else if (op === "//") left = Math.floor(left / right);
        else left = ((left % right) + right) % right;
      }
      return left;
    }
    function parseUnary() {
      if (peek() && peek().t === "op" && peek().v === "-") { next(); return -parsePow(); }
      if (peek() && peek().t === "op" && peek().v === "+") { next(); return parsePow(); }
      return parsePow();
    }
    function parsePow() {
      let left = parsePostfix();
      if (peek() && peek().t === "op" && peek().v === "**") { next(); const right = parseUnary(); left = Math.pow(left, right); }
      return left;
    }
    function parseArgs() {
      const args = [];
      if (peek() && !(peek().t === "op" && peek().v === ")")) {
        args.push(parseOr());
        while (peek() && peek().t === "op" && peek().v === ",") { next(); args.push(parseOr()); }
      }
      return args;
    }
    function parsePostfix() {
      let val = parseAtom();
      let valName = lastAtomName;
      for (;;) {
        if (peek() && peek().t === "op" && peek().v === "(") {
          next();
          const args = parseArgs();
          expectOp(")");
          val = callValue(val, args, valName);
          valName = null;
        } else if (peek() && peek().t === "op" && peek().v === "[") {
          next();
          const idx = parseOr();
          expectOp("]");
          val = indexValue(val, idx);
          valName = null;
        } else if (peek() && peek().t === "op" && peek().v === ".") {
          next();
          const attr = next().v;
          val = { __method__: true, target: val, name: attr };
          valName = null;
        } else break;
      }
      return val;
    }
    let lastAtomName = null;
    function parseAtom() {
      lastAtomName = null;
      const t = next();
      if (!t) throw new PyError("unexpected end of expression");
      if (t.t === "num") return t.v;
      if (t.t === "str") return t.v;
      if (t.t === "fstr") return evalFString(t.v, scope);
      if (t.t === "op" && t.v === "(") {
        const first = parseOr();
        if (peek() && peek().t === "op" && peek().v === ",") {
          const items = [first];
          while (peek() && peek().t === "op" && peek().v === ",") { next(); if (peek() && peek().v === ")") break; items.push(parseOr()); }
          expectOp(")");
          return items; // tuple treated as list
        }
        expectOp(")");
        return first;
      }
      if (t.t === "op" && t.v === "[") {
        const items = [];
        if (peek() && !(peek().t === "op" && peek().v === "]")) {
          items.push(parseOr());
          while (peek() && peek().t === "op" && peek().v === ",") { next(); if (peek() && peek().v === "]") break; items.push(parseOr()); }
        }
        expectOp("]");
        return items;
      }
      if (t.t === "op" && t.v === "{") {
        const obj = {};
        if (peek() && !(peek().t === "op" && peek().v === "}")) {
          for (;;) {
            const k = parseOr();
            expectOp(":");
            const v = parseOr();
            obj[k] = v;
            if (peek() && peek().t === "op" && peek().v === ",") { next(); if (peek() && peek().v === "}") break; continue; }
            break;
          }
        }
        expectOp("}");
        return obj;
      }
      if (t.t === "id") {
        if (t.v === "True") return true;
        if (t.v === "False") return false;
        if (t.v === "None") return null;
        lastAtomName = t.v;
        return lookup(t.v, scope);
      }
      throw new PyError(`unexpected token '${t.v}'`);
    }
    const result = parseOr();
    if (pos < toks.length) {
      const rest = toks[pos];
      if (rest.v === "=") throw new PyError(`invalid syntax: use '==' to compare, '=' is for assignment`);
      throw new PyError(`invalid syntax near '${rest.v}'`);
    }
    return result;
  }

  function truthy(v) {
    if (Array.isArray(v)) return v.length > 0;
    if (v && typeof v === "object") return Object.keys(v).length > 0;
    return !!v && v !== 0 && v !== "";
  }
  function pyEq(a, b) {
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x,i)=>pyEq(x,b[i]));
    return a === b;
  }
  function containsVal(container, val) {
    if (Array.isArray(container)) return container.some(x => pyEq(x, val));
    if (typeof container === "string") return container.includes(val);
    if (container && typeof container === "object") return Object.prototype.hasOwnProperty.call(container, val);
    return false;
  }
  function indexValue(val, idx) {
    if (Array.isArray(val) || typeof val === "string") {
      let i = idx; if (i < 0) i += val.length;
      return val[i];
    }
    if (val && typeof val === "object") return val[idx];
    throw new PyError("value is not subscriptable");
  }
  function pyStr(v) {
    if (v === null || v === undefined) return "None";
    if (v === true) return "True";
    if (v === false) return "False";
    if (Array.isArray(v)) return "[" + v.map(pyRepr).join(", ") + "]";
    if (typeof v === "object") return "{" + Object.entries(v).map(([k,val]) => `${pyRepr(k)}: ${pyRepr(val)}`).join(", ") + "}";
    if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(v);
    return String(v);
  }
  function pyRepr(v) {
    if (typeof v === "string") return `'${v}'`;
    return pyStr(v);
  }

  function evalFString(raw, scope) {
    let out = "", i = 0;
    while (i < raw.length) {
      if (raw[i] === "{" && raw[i+1] !== "{") {
        let depth = 1, j = i + 1;
        while (j < raw.length && depth > 0) {
          if (raw[j] === "{") depth++;
          else if (raw[j] === "}") depth--;
          if (depth > 0) j++;
        }
        const inner = raw.slice(i+1, j);
        out += pyStr(evalExpr(inner, scope));
        i = j + 1;
      } else if (raw[i] === "{" && raw[i+1] === "{") { out += "{"; i += 2; }
      else if (raw[i] === "}" && raw[i+1] === "}") { out += "}"; i += 2; }
      else { out += raw[i]; i++; }
    }
    return out;
  }

  function lookup(name, scope) {
    let s = scope;
    while (s) { if (Object.prototype.hasOwnProperty.call(s.vars, name)) return s.vars[name]; s = s.parent; }
    if (BUILTIN_FUNCS[name]) return BUILTIN_FUNCS[name];
    throw new PyError(`name '${name}' is not defined`);
  }
  function assign(name, value, scope) {
    let s = scope;
    while (s) { if (Object.prototype.hasOwnProperty.call(s.vars, name)) { s.vars[name] = value; return; } s = s.parent; }
    scope.vars[name] = value;
  }

  const BUILTIN_FUNCS = {
    print: "print",
    len: "len", range: "range", int: "int", float: "float", str: "str",
    input: "input", abs: "abs", min: "min", max: "max", sum: "sum",
    sorted: "sorted", type: "type", bool: "bool", list: "list", round: "round",
    enumerate: "enumerate", reversed: "reversed",
  };

  function callValue(target, args, name) {
    if (target && target.__method__) return callMethod(target.target, target.name, args);
    if (typeof target === "string" && BUILTIN_FUNCS[target]) return callBuiltin(target, args);
    throw new PyError(`'${name || pyStr(target)}' object is not callable`);
  }

  function callBuiltin(name, args) {
    switch (name) {
      case "print": {
        output.push(args.map(pyStr).join(" "));
        return null;
      }
      case "len": return Array.isArray(args[0]) || typeof args[0] === "string" ? args[0].length : Object.keys(args[0]).length;
      case "range": {
        let start = 0, stop, step = 1;
        if (args.length === 1) stop = args[0];
        else if (args.length === 2) [start, stop] = args;
        else [start, stop, step] = args;
        const arr = [];
        if (step > 0) for (let v = start; v < stop; v += step) arr.push(v);
        else for (let v = start; v > stop; v += step) arr.push(v);
        return arr;
      }
      case "int": return typeof args[0] === "string" ? parseInt(args[0], 10) : Math.trunc(args[0]);
      case "float": return typeof args[0] === "string" ? parseFloat(args[0]) : args[0];
      case "str": return pyStr(args[0]);
      case "bool": return truthy(args[0]);
      case "abs": return Math.abs(args[0]);
      case "min": return Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args);
      case "max": return Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args);
      case "sum": return args[0].reduce((a,b)=>a+b, args[1] || 0);
      case "sorted": { const a = [...args[0]]; a.sort((x,y)=> x<y?-1:x>y?1:0); return a; }
      case "reversed": return [...args[0]].reverse();
      case "round": return args[1] ? Number(args[0].toFixed(args[1])) : Math.round(args[0]);
      case "list": return Array.isArray(args[0]) ? [...args[0]] : (typeof args[0]==="string" ? args[0].split("") : []);
      case "enumerate": return (args[0]||[]).map((v,i)=>[i,v]);
      case "type": return Array.isArray(args[0]) ? "list" : typeof args[0];
      case "input": {
        if (args[0] !== undefined) output.push(String(args[0]));
        if (inputIdx < inputs.length) { const v = inputs[inputIdx++]; return v; }
        throw new AwaitInputSignal();
      }
      default: throw new PyError(`unknown builtin '${name}'`);
    }
  }

  function callMethod(target, name, args) {
    if (typeof target === "string") {
      switch (name) {
        case "upper": return target.toUpperCase();
        case "lower": return target.toLowerCase();
        case "strip": return target.trim();
        case "split": return args.length ? target.split(args[0]) : target.trim().split(/\s+/);
        case "replace": return target.split(args[0]).join(args[1]);
        case "format": { let i=0; return target.replace(/\{\}/g, () => pyStr(args[i++])); }
        case "join": return args[0].map(pyStr).join(target);
        case "startswith": return target.startsWith(args[0]);
        case "endswith": return target.endsWith(args[0]);
        case "capitalize": return target.charAt(0).toUpperCase()+target.slice(1).toLowerCase();
        case "title": return target.replace(/\w\S*/g, t => t[0].toUpperCase()+t.slice(1).toLowerCase());
        case "find": return target.indexOf(args[0]);
        case "count": return target.split(args[0]).length - 1;
        default: throw new PyError(`str has no method '${name}'`);
      }
    }
    if (Array.isArray(target)) {
      switch (name) {
        case "append": target.push(args[0]); return null;
        case "pop": return args.length ? target.splice(args[0],1)[0] : target.pop();
        case "remove": { const i = target.findIndex(x=>pyEq(x,args[0])); if (i>=0) target.splice(i,1); return null; }
        case "insert": target.splice(args[0], 0, args[1]); return null;
        case "sort": target.sort((a,b)=> a<b?-1:a>b?1:0); return null;
        case "reverse": target.reverse(); return null;
        case "index": return target.findIndex(x=>pyEq(x,args[0]));
        case "count": return target.filter(x=>pyEq(x,args[0])).length;
        case "extend": target.push(...args[0]); return null;
        default: throw new PyError(`list has no method '${name}'`);
      }
    }
    if (target && typeof target === "object") {
      switch (name) {
        case "get": return Object.prototype.hasOwnProperty.call(target, args[0]) ? target[args[0]] : (args[1] !== undefined ? args[1] : null);
        case "keys": return Object.keys(target);
        case "values": return Object.values(target);
        case "items": return Object.entries(target);
        default: throw new PyError(`dict has no method '${name}'`);
      }
    }
    throw new PyError(`cannot call method '${name}' on this value`);
  }

  function execBlock(stmts, scope) {
    for (const s of stmts) execStmt(s, scope);
  }
  function execStmt(s, scope) {
    if (s.type === "if") {
      for (const br of s.branches) {
        if (truthy(evalExpr(br.cond, scope))) { execBlock(br.body, scope); return; }
      }
      if (s.elseBody) execBlock(s.elseBody, scope);
      return;
    }
    if (s.type === "for") {
      const iterable = evalExpr(s.iterExpr, scope);
      const names = s.vars.split(",").map(x=>x.trim());
      for (const item of iterable) {
        if (names.length > 1 && Array.isArray(item)) names.forEach((n,i)=>assign(n, item[i], scope));
        else assign(names[0], item, scope);
        try { execBlock(s.body, scope); }
        catch (e) { if (e instanceof BreakSignal) break; if (e instanceof ContinueSignal) continue; throw e; }
      }
      return;
    }
    if (s.type === "while") {
      let guard = 0;
      while (truthy(evalExpr(s.cond, scope))) {
        if (++guard > 200000) throw new PyError("possible infinite loop (200000 iterations) — stopped");
        try { execBlock(s.body, scope); }
        catch (e) { if (e instanceof BreakSignal) break; if (e instanceof ContinueSignal) continue; throw e; }
      }
      return;
    }
    if (s.type === "def") {
      const paramNames = s.params.split(",").map(p=>p.trim()).filter(Boolean).map(p => {
        const [n, d] = p.split("=").map(x=>x && x.trim());
        return { name: n, def: d };
      });
      assign(s.name, { __func__: true, params: paramNames, body: s.body, closure: scope }, scope);
      return;
    }
    const text = s.text;
    if (text === "" ) return;
    if (text === "pass") return;
    if (text === "break") throw new BreakSignal();
    if (text === "continue") throw new ContinueSignal();
    if (/^return\b/.test(text)) {
      const rest = text.slice(6).trim();
      throw new ReturnSignal(rest ? evalExpr(rest, scope) : null);
    }
    try {
      execSimpleStmt(text, scope);
    } catch (e) {
      if (e instanceof BreakSignal || e instanceof ContinueSignal || e instanceof ReturnSignal || e instanceof AwaitInputSignal) throw e;
      if (e.line === undefined) e.line = s.line;
      throw e;
    }
  }
  function execSimpleStmt(text, scope) {
    let m = text.match(/^([A-Za-z_]\w*(?:\[[^\]]+\])?)\s*(\+=|-=|\*=|\/=)\s*(.+)$/);
    if (m) {
      const [, target, op, rhs] = m;
      const cur = evalExpr(target, scope);
      const rhsVal = evalExpr(rhs, scope);
      let nv;
      if (op === "+=") nv = (typeof cur === "string") ? cur + rhsVal : cur + rhsVal;
      else if (op === "-=") nv = cur - rhsVal;
      else if (op === "*=") nv = cur * rhsVal;
      else nv = cur / rhsVal;
      assignTarget(target, nv, scope);
      return;
    }
    m = text.match(/^([A-Za-z_][\w\s,\[\]]*)\s=\s(.+)$/);
    if (m && !/^==|!=|<=|>=/.test(m[2]) ) {
      const [, lhs, rhs] = m;
      const targets = lhs.split(",").map(t=>t.trim());
      if (targets.length > 1) {
        const values = evalExpr(rhs, scope);
        targets.forEach((t,i) => assignTarget(t, Array.isArray(values) ? values[i] : values, scope));
      } else {
        assignTarget(targets[0], evalExpr(rhs, scope), scope);
      }
      return;
    }
    evalExpr(text, scope);
  }
  function assignTarget(target, value, scope) {
    const idxMatch = target.match(/^([A-Za-z_]\w*)\[(.+)\]$/);
    if (idxMatch) {
      const container = lookup(idxMatch[1], scope);
      const idx = evalExpr(idxMatch[2], scope);
      container[idx] = value;
      return;
    }
    assign(target, value, scope);
  }

  const origCallValue = callValue;
  callValue = function(target, args, name) {
    if (target && target.__func__) {
      const fnScope = { vars: {}, parent: target.closure };
      target.params.forEach((p, i) => {
        fnScope.vars[p.name] = i < args.length ? args[i] : (p.def !== undefined ? evalExpr(p.def, target.closure) : null);
      });
      try { execBlock(target.body, fnScope); return null; }
      catch (e) { if (e instanceof ReturnSignal) return e.value; throw e; }
    }
    return origCallValue(target, args, name);
  };

  const globalScope = { vars: {}, parent: null };
  try {
    execBlock(program, globalScope);
    return { text: output.join("\n") || "(no output)", awaiting: false };
  } catch (e) {
    if (e instanceof AwaitInputSignal) return { text: output.join("\n"), awaiting: true };
    if (e instanceof PyError) return { text: (output.length?output.join("\n")+"\n":"") + `Error: ${e.message}`, awaiting: false, errorLine: e.line ?? null };
    return { text: (output.length?output.join("\n")+"\n":"") + `RuntimeError: ${e.message}`, awaiting: false, errorLine: e.line ?? null };
  }
}

const PRINT_PATTERNS = {
  bash:     /echo\s+(.+)/g,
  c:        /printf\s*\((.+?)\)\s*;|cout\s*<<([^;]+);/g,
  cpp:      /cout\s*<<([^;]+);|printf\s*\((.+?)\)\s*;/g,
  java:     /System\.out\.print(?:ln)?\s*\((.*?)\)\s*;/g,
  rust:     /(?:println|print)!\s*\((.*?)\)\s*;/g,
  go:       /fmt\.(?:Println|Printf|Print)\s*\((.*?)\)/g,
  ruby:     /puts\s+(.+)|puts\((.*?)\)/g,
  php:      /echo\s+(.+?);|print\s+(.+?);/g,
  swift:    /print\s*\((.*?)\)/g,
  kotlin:   /println?\s*\((.*?)\)/g,
  r:        /(?:print|cat)\s*\((.*?)\)/g,
  lua:      /print\s*\((.*?)\)/g,
  perl:     /print\s+(.+?);/g,
  scala:    /println\s*\((.*?)\)/g,
  haskell:  /putStrLn\s*(?:\$\s*)?\(?"(.*?)"\)?/g,
  dart:     /print\s*\((.*?)\)\s*;/g,
  sql:      /SELECT\s+(.+?)(?:;|$)/gim,
};

function extractPrintStatements(code, langId) {
  const pattern = PRINT_PATTERNS[langId];
  const results = [];
  if (!pattern) return results;
  const rx = new RegExp(pattern.source, pattern.flags);
  let m;
  while ((m = rx.exec(code)) !== null) {
    const inner = (m.slice(1).find(g => g !== undefined) || "").trim();
    const literals = [];
    const strRx = /"([^"]*)"|'([^']*)'/g;
    let sm;
    let hadNonLiteral = false;
    let lastEnd = 0;
    while ((sm = strRx.exec(inner)) !== null) {
      if (sm.index > lastEnd && inner.slice(lastEnd, sm.index).trim().replace(/[+,]/g, "").trim()) hadNonLiteral = true;
      literals.push(sm[1] !== undefined ? sm[1] : sm[2]);
      lastEnd = strRx.lastIndex;
    }
    if (lastEnd < inner.length && inner.slice(lastEnd).trim().replace(/[+,]/g, "").trim()) hadNonLiteral = true;
    let line = literals.join(" ");
    if (hadNonLiteral) line = (line ? line + " " : "") + "…";
    if (!literals.length && !hadNonLiteral) continue;
    results.push(line);
  }
  return results;
}

function runProgramLocal(code, lang, inputs) {
  if (lang === "python") return runPython(code, inputs);
  if (lang === "javascript" || lang === "typescript") return runJS(code, lang, inputs);
  const lines = extractPrintStatements(code, lang);
  const header = `[preview mode: ${LANG_MAP[lang]?.name || lang} isn't fully interpretable in-browser — showing literal text from print/output calls only. Variables show as "…". Full local execution is available for Python, JavaScript and TypeScript.]`;
  const body = lines.length ? lines.join("\n") : "(no literal print statements found)";
  return { text: header + "\n\n" + body, awaiting: false };
}

function explainCode(code, lang) {
  const c = LANG_MAP[lang]?.comment || "//";
  const cEsc = c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lines = code.split("\n");
  const out = [];
  lines.forEach((raw, i) => {
    const line = raw.trim();
    const n = String(i + 1).padStart(3, " ");
    if (!line) return;
    let desc;
    if (new RegExp(`^${cEsc}`).test(line)) desc = "a comment — ignored when the code runs";
    else if (/^(def|function)\b/.test(line) || /^\w+\s*\([^)]*\)\s*{?\s*$/.test(line) && lang !== "python") desc = "defines a function";
    else if (/^(for|while)\b/.test(line)) desc = "starts a loop that repeats the block below it";
    else if (/^(if)\b/.test(line)) desc = "checks a condition and branches the code";
    else if (/^(elif|else if)\b/.test(line)) desc = "an alternative branch, checked if the previous condition(s) were false";
    else if (/^else\b/.test(line)) desc = "runs when none of the previous conditions were true";
    else if (/^(return)\b/.test(line)) desc = "sends a value back and exits the current function";
    else if (/^(import|from|#include|require\()/.test(line)) desc = "brings in another module or library";
    else if (/^(print|console\.log|System\.out\.println|puts|echo)\b/i.test(line)) desc = "outputs text to the screen";
    else if (/^(class)\b/.test(line)) desc = "defines a new class (a blueprint for objects)";
    else if (/^(try)\b/.test(line)) desc = "starts a block that watches for errors";
    else if (/^(catch|except)\b/.test(line)) desc = "handles an error if one happened above";
    else if (/^\}$/.test(line) || /^(end|pass)$/.test(line)) desc = "closes the block above";
    else if (/^[A-Za-z_]\w*\s*(\+=|-=|\*=|\/=)\s*.+/.test(line)) desc = "updates a variable based on its current value";
    else if (/^[A-Za-z_][\w\s,]*\s=\s(?!=).+/.test(line)) desc = "assigns a value to a variable";
    else if (/^[A-Za-z_]\w*\s*\(.*\)\s*;?$/.test(line)) desc = "calls a function";
    else desc = "an expression or statement";
    out.push(`  L${n}  ${line.length > 46 ? line.slice(0,46)+"…" : line.padEnd(46)}  → ${desc}`);
  });
  return out;
}

function formatCode(code) {
  const lines = code.split("\n").map(l => l.replace(/[ \t]+$/, ""));
  const withTabsExpanded = lines.map(l => l.replace(/^\t+/, m => "    ".repeat(m.length)));
  const out = [];
  let blankRun = 0;
  for (const l of withTabsExpanded) {
    if (l.trim() === "") {
      blankRun++;
      if (blankRun > 1) continue;
    } else {
      blankRun = 0;
    }
    out.push(l);
  }
  while (out.length && out[0].trim() === "") out.shift();
  while (out.length && out[out.length - 1].trim() === "") out.pop();
  return out.join("\n");
}

function localLint(code, lang) {
  const issues = [];
  const lines = code.split("\n");

  lines.forEach((line, i) => {
    const n = i + 1;
    if (/[ \t]+$/.test(line)) issues.push({ line: n, severity: "style", message: "Trailing whitespace" });
    if (line.length > 100) issues.push({ line: n, severity: "style", message: `Line is ${line.length} characters (over 100)` });
    if (/\bTODO\b|\bFIXME\b/.test(line)) issues.push({ line: n, severity: "style", message: "Unresolved TODO/FIXME" });
  });

  const pairs = { "(": ")", "[": "]", "{": "}" };
  const closers = new Set(Object.values(pairs));
  const stack = [];
  let lineNo = 1, inStr = null;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (ch === "\n") { lineNo++; continue; }
    if (inStr) { if (ch === inStr && code[i-1] !== "\\") inStr = null; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { inStr = ch; continue; }
    if (pairs[ch]) stack.push({ ch, line: lineNo });
    else if (closers.has(ch)) {
      const top = stack.pop();
      if (!top || pairs[top.ch] !== ch) issues.push({ line: lineNo, severity: "error", message: `Unmatched '${ch}'` });
    }
  }
  stack.forEach(s => issues.push({ line: s.line, severity: "error", message: `Unclosed '${s.ch}'` }));

  const hasTabIndent = /\n\t/.test("\n" + code);
  const hasSpaceIndent = /\n {2,}/.test("\n" + code);
  if (hasTabIndent && hasSpaceIndent) issues.push({ line: null, severity: "warning", message: "Mixed tabs and spaces for indentation" });

  if (lang === "python") {
    lines.forEach((line, i) => {
      const n = i + 1;
      const trimmed = line.trim();
      if (/^(def|if|elif|else|for|while|class|try|except|finally|with)\b/.test(trimmed) && trimmed.length && !trimmed.endsWith(":") && !trimmed.startsWith("#")) {
        issues.push({ line: n, severity: "error", message: "Missing ':' at end of block header" });
      }
      if (/\t/.test(line)) issues.push({ line: n, severity: "warning", message: "Tabs used for indentation (PEP8 prefers 4 spaces)" });
    });
  } else if (lang === "javascript" || lang === "typescript") {
    lines.forEach((line, i) => {
      const n = i + 1;
      if (/\bvar\b/.test(line)) issues.push({ line: n, severity: "style", message: "Use 'let' or 'const' instead of 'var'" });
      if (/console\.log/.test(line)) issues.push({ line: n, severity: "style", message: "console.log left in code" });
      if (/[^=!<>]==[^=]/.test(line)) issues.push({ line: n, severity: "warning", message: "Use '===' instead of '=='" });
    });
  } else {
    lines.forEach((line, i) => {
      const n = i + 1;
      if (/\t/.test(line) && / {2,}/.test(line)) issues.push({ line: n, severity: "style", message: "Mixed tabs/spaces on this line" });
    });
  }
  return issues;
}

function genPrintProgram(lines, toLang) {
  const found = LANG_MAP[toLang];
  const c = found?.comment || "//";
  const header = `${c} translated by ERNX (local, literal-print conversion only)`;
  const stmt = (text) => {
    switch (toLang) {
      case "python": return `print("${text.replace(/"/g,'\\"')}")`;
      case "javascript":
      case "typescript": return `console.log("${text.replace(/"/g,'\\"')}");`;
      case "bash": return `echo "${text.replace(/"/g,'\\"')}"`;
      case "c":
      case "cpp": return `printf("${text.replace(/"/g,'\\"')}\\n");`;
      case "java": return `System.out.println("${text.replace(/"/g,'\\"')}");`;
      case "rust": return `println!("${text.replace(/"/g,'\\"')}");`;
      case "go": return `fmt.Println("${text.replace(/"/g,'\\"')}")`;
      case "ruby": return `puts "${text.replace(/"/g,'\\"')}"`;
      case "php": return `echo "${text.replace(/"/g,'\\"')}";`;
      case "swift": return `print("${text.replace(/"/g,'\\"')}")`;
      case "kotlin": return `println("${text.replace(/"/g,'\\"')}")`;
      case "r": return `print("${text.replace(/"/g,'\\"')}")`;
      case "lua": return `print("${text.replace(/"/g,'\\"')}")`;
      case "perl": return `print "${text.replace(/"/g,'\\"')}\\n";`;
      case "scala": return `println("${text.replace(/"/g,'\\"')}")`;
      case "haskell": return `putStrLn "${text.replace(/"/g,'\\"')}"`;
      case "dart": return `print("${text.replace(/"/g,'\\"')}");`;
      case "sql": return `SELECT '${text.replace(/'/g,"''")}';`;
      default: return `${c} ${text}`;
    }
  };
  return [header, "", ...lines.map(stmt)].join("\n");
}

function localTranslate(code, fromLang, toLang) {
  let lines;
  if (fromLang === "python" || fromLang === "javascript" || fromLang === "typescript") {
    const res = fromLang === "python" ? runPython(code, []) : runJS(code, fromLang, []);
    lines = res.text.split("\n").filter(l => l && !/^(Error|SyntaxError|RuntimeError):/.test(l));
  } else {
    lines = extractPrintStatements(code, fromLang);
  }
  if (!lines.length) lines = ["(no printable output detected in source)"];
  return genPrintProgram(lines, toLang);
}

function inspectCode(content) {
  const lines = content.split("\n");
  const hasShebang   = /^#!/.test(content.trim());
  const hasMainGuard = /if\s+__name__\s*==\s*["']__main__["']/.test(content);
  const hasArgparse  = /import\s+argparse|ArgumentParser\(/.test(content);
  const hasClick     = /import\s+click|@click\.command/.test(content);
  const hasSysArgv   = /sys\.argv/.test(content);
  const hasDefMain   = /def\s+main\s*\(/.test(content);
  const signals = [hasShebang, hasMainGuard, hasArgparse, hasClick, hasSysArgv, hasDefMain].filter(Boolean).length;
  const verdict = signals >= 2 ? "Executable CLI tool"
                : signals === 1 ? "Possibly runnable script"
                : "Plain importable module / data file";
  return [
    `Length: ${content.length} chars, ${lines.length} lines`,
    `Shebang line:         ${hasShebang ? "yes" : "no"}`,
    `__main__ guard:       ${hasMainGuard ? "yes" : "no"}`,
    `argparse / click:     ${(hasArgparse || hasClick) ? "yes" : "no"}`,
    `reads sys.argv:       ${hasSysArgv ? "yes" : "no"}`,
    `has main() function:  ${hasDefMain ? "yes" : "no"}`,
    `──────────────────────────────`,
    `Verdict: ${verdict}`,
  ];
}

function levenshteinDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[a.length][b.length];
}

const delay = (ms) => new Promise(r => setTimeout(r, ms));

function Dot({ color }) {
  return <div style={{ width:11, height:11, borderRadius:"50%", background:color, flexShrink:0 }} />;
}

function Btn({ onClick, disabled, children, variant="primary", small }) {
  const C = useContext(ThemeContext);
  const base = {
    fontFamily:"'JetBrains Mono','Fira Code',monospace",
    fontSize: small ? "11px" : "12px",
    fontWeight:600,
    border:"1px solid",
    borderRadius:5,
    cursor: disabled ? "not-allowed" : "pointer",
    padding: small ? "5px 12px" : "7px 16px",
    minHeight: small ? 24 : 30,
    display:"inline-flex",
    alignItems:"center",
    justifyContent:"center",
    gap:6,
    whiteSpace:"nowrap",
    boxSizing:"border-box",
    transition:"all 0.15s",
    letterSpacing:"0.02em",
    opacity: disabled ? 0.45 : 1,
  };
  const variants = {
    primary:  { background:C.accent,    color:"#040810", borderColor:C.accent },
    ghost:    { background:"transparent", color:C.accent,  borderColor:C.borderHi },
    danger:   { background:"transparent", color:C.red,    borderColor:C.red+"66" },
    muted:    { background:"transparent", color:C.silver,  borderColor:C.muted },
    success:  { background:"transparent", color:C.green,   borderColor:C.green+"66" },
  };
  return <button className="ernx-btn" style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>{children}</button>;
}

function Dropdown({ value, options, onChange, getKey, getLabel, small, width, align="left" }) {
  const C = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState(null);
  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const keyOf = getKey || (o => o.id);
  const labelOf = getLabel || (o => o.name);

  const openMenu = () => {
    const r = btnRef.current?.getBoundingClientRect();
    if (r) {
      setMenuPos({
        top: r.bottom + 5,
        left: align === "right" ? undefined : r.left,
        right: align === "right" ? window.innerWidth - r.right : undefined,
        minWidth: r.width,
      });
    }
    setOpen(v => !v);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onDocDown = (e) => {
      if (rootRef.current?.contains(e.target)) return;
      if (e.target.closest?.("[data-ernx-dd-menu]")) return;
      setOpen(false);
    };
    const onKeyDown = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDocDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("mousedown", onDocDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const selected = options.find(o => keyOf(o) === value);

  return (
    <div ref={rootRef} style={{ position:"relative", display:"inline-block", width: width || "auto" }}>
      <button
        ref={btnRef}
        type="button"
        className="ernx-btn"
        onClick={openMenu}
        style={{
          fontFamily:"inherit", fontWeight:600, fontSize: small ? 11 : 12,
          background:C.surface, color:C.text, border:`1px solid ${open ? C.accent : C.border}`,
          borderRadius:6, padding: small ? "4px 8px 4px 10px" : "6px 10px 6px 12px",
          cursor:"pointer", width:"100%", boxSizing:"border-box",
          display:"flex", alignItems:"center", justifyContent:"space-between", gap:10,
        }}
      >
        <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
          {selected ? labelOf(selected) : "—"}
        </span>
        <span style={{ color:C.accent, fontSize:9, lineHeight:1, transform: open ? "rotate(180deg)" : "none", transition:"transform .15s ease", flexShrink:0 }}>▾</span>
      </button>

      {open && menuPos && (
        <div data-ernx-dd-menu style={{
          position:"fixed", top:menuPos.top, left:menuPos.left, right:menuPos.right, minWidth:menuPos.minWidth,
          zIndex:1000,
          background:C.panel, border:`1px solid ${C.borderHi}`, borderRadius:8,
          boxShadow:"0 12px 32px rgba(0,0,0,0.5)", padding:4,
          maxHeight:300, overflowY:"auto", animation:"ernxfade .12s ease",
        }}>
          {options.map(o => {
            const key = keyOf(o);
            const isSel = key === value;
            return (
              <div
                key={key}
                className="ernx-dd-item"
                onClick={() => { onChange(key); setOpen(false); }}
                style={{
                  display:"flex", alignItems:"center", justifyContent:"space-between", gap:14,
                  padding:"6px 10px", borderRadius:5, cursor:"pointer", fontSize:12,
                  whiteSpace:"nowrap",
                  color: isSel ? C.accent : C.text, fontWeight: isSel ? 700 : 500,
                  background: isSel ? C.accentGlow : "transparent",
                }}
              >
                <span>{labelOf(o)}</span>
                {isSel && <span style={{ fontSize:11 }}>✓</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const DEFAULT_PLUGIN_TEMPLATE = `// ERNX plugin — runs 100% locally, no network access.

ernx.registerCommand("hello", "Say hello from a plugin", (args) => {
  const who = args[0] || "world";
  return \`Hello, \${who}! (from a custom plugin)\`;
});
`;

function runPlugins(pluginList) {
  const commands = {};
  const errors = {};
  (pluginList || []).forEach((p) => {
    if (!p.enabled) return;
    try {
      const registered = {};
      const api = {
        registerCommand: (name, desc, fn) => {
          if (!name || typeof fn !== "function") throw new Error("registerCommand needs a name and a function");
          registered[String(name).toLowerCase()] = { desc: desc || "(plugin command)", run: fn, plugin: p.name };
        },
      };
      const sandbox = new Function("ernx", `"use strict";\n${p.code}`);
      sandbox(api);
      Object.assign(commands, registered);
    } catch (e) {
      errors[p.id] = e.message;
    }
  });
  return { commands, errors };
}

function parseCSV(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') { if (text[i+1] === '"') { field += '"'; i++; } else inQuotes = false; }
      else field += c;
    } else {
      if (c === '"') inQuotes = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i+1] === "\n") i++;
        row.push(field); field = ""; rows.push(row); row = [];
      } else field += c;
    }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => !(r.length === 1 && r[0] === ""));
}

function JsonNode({ data, name, depth, collapsed, toggle, path, C }) {
  const isObj = data !== null && typeof data === "object";
  const isArr = Array.isArray(data);
  if (!isObj) {
    const color = typeof data === "string" ? C.green : typeof data === "number" ? C.purple : typeof data === "boolean" ? C.amber : C.muted;
    return (
      <div style={{ paddingLeft: depth*16, fontSize:12, lineHeight:1.7, fontFamily:"inherit" }}>
        {name !== undefined && <span style={{ color:C.cyan }}>{JSON.stringify(String(name))}: </span>}
        <span style={{ color }}>{data === null ? "null" : JSON.stringify(data)}</span>
      </div>
    );
  }
  const entries = isArr ? data.map((v,i)=>[i,v]) : Object.entries(data);
  const isCollapsed = !!collapsed[path];
  return (
    <div style={{ paddingLeft: depth*16 }}>
      <div style={{ fontSize:12, cursor:"pointer", color:C.textHi, fontFamily:"inherit" }} onClick={()=>toggle(path)}>
        <span style={{ color:C.muted, display:"inline-block", width:12 }}>{isCollapsed ? "▸" : "▾"}</span>
        {name !== undefined && <span style={{ color:C.cyan }}>{JSON.stringify(String(name))}: </span>}
        <span style={{ color:C.muted }}>{isArr ? `Array(${entries.length})` : `Object(${entries.length})`}</span>
      </div>
      {!isCollapsed && entries.map(([k,v]) => (
        <JsonNode key={path+"."+k} data={v} name={k} depth={depth+1} collapsed={collapsed} toggle={toggle} path={path+"."+k} C={C} />
      ))}
    </div>
  );
}

function applyMultiEdit(code, cursors, editFn) {
  const withIdx = cursors.map((c, i) => ({ ...c, i }));
  const sorted = [...withIdx].sort((a, b) => b.start - a.start);
  let result = code;
  const positions = new Array(cursors.length);
  for (const c of sorted) {
    const { newCode, caret } = editFn(result, c.start, c.end);
    result = newCode;
    positions[c.i] = caret;
  }
  return { code: result, positions };
}

export default function ERNX() {
  const [tab, setTab]               = useState("terminal");
  const [themeId, setThemeId]       = useState("neon");
  const [customTheme, setCustomTheme] = useState(null);
  const C = { ...(THEMES[themeId] || THEMES.neon), ...(themeId === "custom" && customTheme ? customTheme : {}) };
  const [termLines, setTermLines]   = useState([]);
  const [input, setInput]           = useState("");
  const [cmdHist, setCmdHist]       = useState([]);
  const [histIdx, setHistIdx]       = useState(-1);
  const [installedPkgs, setInstalled] = useState({ pip:true });
  const [files, setFiles] = useState([
    { id:1, name:"main.py", code:'# Welcome to ERNX — fully local runtime\nprint("ERNX initialized")\n\nfor i in range(5):\n    print(f"  [{i}] running...")\n\nprint("Done.")', lang:"python" },
  ]);
  const [activeFileId, setActiveFileId] = useState(1);
  const [nextFileId, setNextFileId]     = useState(2);
  const [renamingId, setRenamingId]     = useState(null);
  const [renameValue, setRenameValue]   = useState("");
  const [findOpen, setFindOpen]         = useState(false);
  const [findText, setFindText]         = useState("");
  const [replaceText, setReplaceText]   = useState("");
  const [matchIdx, setMatchIdx]         = useState(0);

  const activeFile  = files.find(f => f.id === activeFileId) || files[0];
  const editorCode  = activeFile.code;
  const editorLang  = activeFile.lang;
  const setEditorCode = (val) => setFiles(fs => fs.map(f => f.id === activeFile.id
    ? { ...f, code: typeof val === "function" ? val(f.code) : val } : f));
  const setEditorLang = (val) => setFiles(fs => fs.map(f => f.id === activeFile.id
    ? { ...f, lang: typeof val === "function" ? val(f.lang) : val } : f));

  const [fontSize, setFontSize]     = useState(13);
  const [lineNums, setLineNums]     = useState(true);
  const [running, setRunning]       = useState(false);
  const [errorLine, setErrorLine]   = useState(null);
  const [soundMuted, setSoundMuted] = useState(false);
  const [autosaveOn, setAutosaveOn] = useState(true);
  const [customTools, setCustomTools] = useState([]);
  const [pkgQuery, setPkgQuery]     = useState("");
  const [toolName, setToolName]     = useState("");
  const [toolDesc, setToolDesc]     = useState("");
  const [toolCode, setToolCode]     = useState("");
  const [toolLang, setToolLang]     = useState("python");
  const [ctrlArmed, setCtrlArmed]   = useState(false);
  const [altArmed, setAltArmed]     = useState(false);
  const [ctrlFlash, setCtrlFlash]   = useState(false);
  const [altFlash, setAltFlash]     = useState(false);
  const [showHelp, setShowHelp]     = useState(false);
  const [wordWrap, setWordWrap]     = useState(false);
  const [stateLoaded, setStateLoaded]   = useState(false);
  const [progSession, setProgSession]   = useState(null);
  const [progOutput, setProgOutput]     = useState("");
  const [progAwaiting, setProgAwaiting] = useState(false);
  const [toast, setToast]               = useState(null);

  const [presentationMode, setPresentationMode] = useState(false);
  const [prevFontSize, setPrevFontSize]          = useState(null);

  const [cursors, setCursors]     = useState([]); // extra {start,end} cursors beyond the native one
  const [charWidth, setCharWidth] = useState(7.8);

  const [dataMode, setDataMode]   = useState("json");
  const [dataInput, setDataInput] = useState('{\n  "name": "ERNX",\n  "offline": true,\n  "languages": 20\n}');
  const [jsonCollapsed, setJsonCollapsed] = useState({});

  const [plugins, setPlugins]               = useState([]);
  const [pluginCommands, setPluginCommands] = useState({});
  const [pluginErrors, setPluginErrors]     = useState({});
  const [pluginDraftName, setPluginDraftName] = useState("");
  const [pluginDraftCode, setPluginDraftCode] = useState(DEFAULT_PLUGIN_TEMPLATE);
  const [editingPluginId, setEditingPluginId] = useState(null);

  const termRef   = useRef(null);
  const inputRef  = useRef(null);
  const editorRef = useRef(null);
  const highlightRef = useRef(null);
  const lastCodeRef = useRef(editorCode);
  const toastTimerRef = useRef(null);
  const fileInputRef = useRef(null);
  const measureRef   = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 1800);
  };

  useEffect(() => {
    const boot = [
      { type:"system", text:"" },
      { type:"system", text:" ███████╗██████╗ ███╗   ██╗██╗  ██╗" },
      { type:"system", text:" ██╔════╝██╔══██╗████╗  ██║╚██╗██╔╝" },
      { type:"system", text:" █████╗  ██████╔╝██╔██╗ ██║ ╚███╔╝ " },
      { type:"system", text:" ██╔══╝  ██╔══██╗██║╚██╗██║ ██╔██╗ " },
      { type:"system", text:" ███████╗██║  ██║██║ ╚████║██╔╝ ██╗" },
      { type:"system", text:" ╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝" },
      { type:"system", text:"" },
      { type:"accent", text:" ERNX Terminal  ·  v4.0.0-local  ·  100% Local Runtime" },
      { type:"muted",  text:" ─────────────────────────────────────────────────────" },
      { type:"success",text:" No network calls. No AI calls. Everything below runs" },
      { type:"success",text:" in this browser tab, in real JS." },
      { type:"muted",  text:" ─────────────────────────────────────────────────────" },
      { type:"muted",  text:" type  help        — command reference" },
      { type:"muted",  text:" type  langs       — 20 supported languages" },
      { type:"muted",  text:" type  pkg list    — package manager" },
      { type:"muted",  text:" type  pkg install ernx_toolkit  — unlock 200 extra commands" },
      { type:"muted",  text:" real execution:   Python (subset) · JavaScript · TypeScript" },
      { type:"muted",  text:" other languages:  literal print-preview mode (see help)" },
      { type:"muted",  text:" use   Editor tab  — write & run code" },
      { type:"system", text:"" },
    ];
    setTermLines(boot);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const saved = await safeStorage.get("ernx_state");
        if (saved?.value) {
          const parsed = JSON.parse(saved.value);
          if (parsed.installedPkgs) setInstalled(parsed.installedPkgs);
          if (parsed.customTools)   setCustomTools(parsed.customTools);
          if (parsed.files?.length) setFiles(parsed.files);
          if (parsed.activeFileId)  setActiveFileId(parsed.activeFileId);
          if (parsed.nextFileId)    setNextFileId(parsed.nextFileId);
          if (parsed.themeId)       setThemeId(parsed.themeId);
          if (parsed.plugins)       setPlugins(parsed.plugins);
        }
      } catch { /* nothing saved yet — start fresh */ }
      setStateLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!stateLoaded) return;
    safeStorage.set("ernx_state", JSON.stringify({
      installedPkgs, customTools, files, activeFileId, nextFileId, themeId, plugins,
    })).catch(()=>{});
  }, [installedPkgs, customTools, files, activeFileId, nextFileId, themeId, plugins, stateLoaded]);

  useEffect(() => {
    const { commands, errors } = runPlugins(plugins);
    setPluginCommands(commands);
    setPluginErrors(errors);
  }, [plugins]);

  useEffect(() => {
    if (measureRef.current) {
      const rect = measureRef.current.getBoundingClientRect();
      if (rect.width > 0) setCharWidth(rect.width / 10);
    }
  }, [fontSize, tab]);

  useEffect(() => { setCursors([]); }, [activeFileId]);

  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [termLines, progOutput, progAwaiting]);

  useEffect(() => { lastCodeRef.current = editorCode; }, [editorCode]);

  useEffect(() => {
    if (!installedPkgs.ernx_autosave || !autosaveOn) return;
    const id = setInterval(() => {
      safeStorage.set(`ernx_snippet_${editorLang}`, editorCode).catch(() => {});
    }, 10000);
    return () => clearInterval(id);
  }, [installedPkgs.ernx_autosave, autosaveOn, editorLang, editorCode]);

  useEffect(() => {
    if (highlightRef.current && editorRef.current) {
      highlightRef.current.scrollTop = editorRef.current.scrollTop;
      highlightRef.current.scrollLeft = editorRef.current.scrollLeft;
    }
  });

  const push = (text, type="output") =>
    setTermLines(p => [...p, { text, type }]);
  const pushMany = (arr, type="output") =>
    setTermLines(p => [...p, ...arr.map(t => ({ text:t, type }))]);

  const switchLanguage = (langId) => {
    setEditorLang(langId);
    setErrorLine(null);
  };

  const runProgram = async (code, lang, inputs = []) => {
    setRunning(true);
    push(`▸ running ${LANG_MAP[lang]?.name || lang} …`, "muted");
    await delay(120);
    try {
      const result = runProgramLocal(code, lang, inputs);
      if (lang === "python" && installedPkgs.ernx_traceback) {
        setErrorLine(result.awaiting ? null : (result.errorLine ?? null));
      } else {
        setErrorLine(null);
      }
      if (result.awaiting) {
        setProgSession({ code, lang, inputs });
        setProgAwaiting(true);
        if (result.text) pushMany(result.text.split("\n"), "output");
        push("(waiting for input — type a value and press Enter)", "amber");
      } else {
        setProgAwaiting(false);
        setProgSession(null);
        const text = result.text || "(no output)";
        pushMany(text.split("\n"), "output");
        push("▸ program exited", "muted");
        const failed = /error/i.test(text);
        playBeep(failed ? "error" : "success");
      }
    } catch (e) {
      push(`Fatal error: ${e.message}`, "error");
      playBeep("error");
    }
    setRunning(false);
  };

  const submitProgramInput = async (value) => {
    if (!progSession) return;
    push(value, "prompt");
    const inputs = [...progSession.inputs, value];
    await runProgram(progSession.code, progSession.lang, inputs);
  };

  const handleCommand = async (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;

    if (progAwaiting) {
      setInput("");
      await submitProgramInput(cmd);
      return;
    }

    push(`ernx@shell ▸ ${cmd}`, "prompt");
    setCmdHist(p => [cmd, ...p]);
    setHistIdx(-1);

    const parts = cmd.split(/\s+/);
    const base  = parts[0].toLowerCase();

    if (base === "help" && (parts[1] || "").toLowerCase() === "ctrl") {
      pushMany([
        "┌──────────────────────────────────────────────────────┐",
        "│  Ctrl / Alt shortcuts  (no physical key needed)        │",
        "├──────────────────────────────────────────────────────┤",
        "│  1. Tap the  Ctrl  button in the editor toolbar        │",
        "│     — it lights up (Ctrl ●) to show it's armed.        │",
        "│  2. Then type one letter on your keyboard, e.g. R.     │",
        "│     That's it — no need to hold anything down.         │",
        "│  3. The matching command runs and the button flashes   │",
        "│     briefly to confirm it fired.                       │",
        "│                                                        │",
        "│  Tap  Alt  the same way, then tap anywhere in the       │",
        "│  code to drop a new cursor at that spot.                │",
        "└──────────────────────────────────────────────────────┘",
        "",
        "Full Ctrl+<letter> reference:",
        ...EDITOR_COMMANDS.map(c => `  ${c.key.padEnd(14)} ${c.desc}`),
        "",
        "Tip: press Escape any time to disarm Ctrl without running anything.",
      ], "output");
      return;
    }

    if (base === "help") {
      pushMany([
        "┌──────────────────────────────────────────────────────┐",
        "│  ERNX  Command Reference  (100% local)                │",
        "├──────────────────────────────────────────────────────┤",
        "│  help                 Show this reference             │",
        "│  help ctrl            Explain the Ctrl/Alt editor keys│",
        "│  clear                Clear terminal output           │",
        "│  version              Runtime & system info           │",
        "│  whoami               Current session identity        │",
        "│  date                 Current timestamp                │",
        "│  uptime               Session uptime                  │",
        "│  env                  Show environment variables      │",
        "│  echo <text>          Print text to terminal          │",
        "│  langs                List all 20 languages           │",
        "│  lang <id>            Switch editor language           │",
        "│  run                  Execute editor code (real for   │",
        "│                       Python/JS/TS, preview otherwise)│",
        "│  editor               Focus the editor tab             │",
        "│  pkg install <name>   Install a package                │",
        "│  pkg remove  <name>   Remove a package                 │",
        "│  pkg list             Show installed packages          │",
        "│  pkg search  <query>  Search available packages        │",
        "│  pkg update           Update all packages              │",
        "│  tools list           List custom tools                │",
        "│  tools run <name>     Execute a custom tool             │",
        "│  tools inspect <name> Analyze a tool's structure       │",
        "│  tools export         Print your tools as JSON         │",
        "│  tools import <json>  Load tools from JSON              │",
        "│  toolkit [query]      Browse 200 unlocked commands    │",
        "│  plugins              List commands from your plugins │",
        "│  lint                 Check the active file (local)    │",
        "│  translate <lang>     Rewrite print output in another │",
        "│                       language's syntax (see notes)   │",
        "│  neofetch             System summary card              │",
        "└──────────────────────────────────────────────────────┘",
        "",
        "Other tabs:",
        "  · Data      — paste JSON or CSV for a collapsible tree /",
        "    sortable table view. Nothing leaves the browser.",
        "  · Plugins   — write local JS that registers new terminal",
        "    commands via ernx.registerCommand(name, desc, fn).",
        "",
        "Editor extras:",
        "  · Export / Import buttons download or upload a real file.",
        "  · Multi-cursor: Ctrl/Cmd+D selects the current word, press",
        "    again to add the next matching occurrence as a cursor;",
        "    Alt+Click adds a lone cursor anywhere; Esc clears them.",
        "  · Presentation button enlarges the editor & terminal text",
        "    for screen-sharing or teaching.",
        "",
        "Execution scope:",
        "  · Python — a real from-scratch interpreter: variables,",
        "    if/elif/else, for/while, def/return, lists, dicts,",
        "    f-strings, input(). No imports, classes, try/except,",
        "    or multi-line strings.",
        "  · JavaScript / TypeScript — runs for real in a sandboxed",
        "    function. TypeScript types are stripped before running.",
        "  · The other 17 languages can't be compiled in a browser",
        "    without a full toolchain, so 'run' shows a literal",
        "    preview: the exact text inside print/output calls only,",
        "    in source order, with computed values marked '…'.",
        "  · 'translate' works the same way in every direction: it",
        "    extracts printed literal lines and re-emits them using",
        "    the target language's print syntax. It does not convert",
        "    logic, loops, or variables — only literal output.",
      ], "info");

    } else if (base === "clear" || base === "cls") {
      setTermLines([{ type:"accent", text:"Terminal cleared  ·  ernx@shell:~" }]);

    } else if (base === "version") {
      pushMany([
        "ERNX  4.0.0-local",
        "Runtime   : JavaScript / React  (100% client-side)",
        "Execution : from-scratch local interpreters",
        "Languages : 20  (3 real execution, 17 literal preview)",
        "Network   : none — this build makes zero external calls",
        "Build     : " + new Date().toISOString().slice(0,10),
      ], "info");

    } else if (base === "neofetch") {
      pushMany([
        "  ┌────────────────────────────────────────┐",
        "  │   ▄▄▄▄▄▄▄   ernx@shell                │",
        "  │   ███████   ──────────────────────     │",
        "  │   ███████   OS     : ERNX Runtime      │",
        "  │   ▀▀▀▀▀▀▀   Shell  : ernx 4.0-local    │",
        `  │             Pkgs   : ${Object.keys(installedPkgs).length} installed         │`,
        `  │             Tools  : ${customTools.length} custom            │`,
        "  │             Engine : local JS, no AI    │",
        "  └────────────────────────────────────────┘",
      ], "accent");

    } else if (base === "whoami") {
      push("root  ·  ernx-session (local)", "output");

    } else if (base === "date") {
      push(new Date().toString(), "output");

    } else if (base === "uptime") {
      push("Session started at load  ·  runtime: active", "output");

    } else if (base === "env") {
      pushMany([
        `SHELL=ernx`,
        `LANG=${editorLang}`,
        `PACKAGES=${Object.keys(installedPkgs).length}`,
        `TOOLS=${customTools.length}`,
        `ENGINE=local`,
        `NETWORK=disabled`,
      ], "muted");

    } else if (base === "echo") {
      push(parts.slice(1).join(" "), "output");

    } else if (base === "langs") {
      push("Supported languages:", "accent");
      LANGUAGES.forEach((l,i) =>
        push(`  ${String(i+1).padStart(2,"0")}  ${l.name.padEnd(14)} ${l.ext.padEnd(8)} ${l.real ? "real execution" : "literal preview"}`, "output")
      );

    } else if (base === "lang") {
      const t = parts[1]?.toLowerCase();
      const found = LANGUAGES.find(l => l.id===t || l.name.toLowerCase()===t);
      if (found) {
        switchLanguage(found.id);
        setEditorCode(`${found.comment} ${found.name} — ERNX Editor\n`);
        push(`Language set to ${found.name}  (${found.ext})`, "success");
        setTab("editor");
      } else {
        push(`Unknown language '${t}'  ·  type langs for list`, "error");
      }

    } else if (base === "editor") {
      setTab("editor");
      push("Editor focused", "muted");

    } else if (base === "run") {
      await runProgram(editorCode, editorLang);

    } else if (base === "pkg") {
      const sub = parts[1]?.toLowerCase();
      if (sub === "install") {
        const name = parts[2]?.toLowerCase().replace(/-/g,"_");
        if (!name) { push("usage: pkg install <name>", "error"); return; }
        const info = PYTHON_PACKAGES[name];
        if (!info) { push(`'${name}' not found in registry  ·  try: pkg search ${name}`, "error"); return; }
        push(`Resolving ${name} …`, "muted");
        await delay(250);
        push(`Unpacking ${name}-${info.version} (local, no download)`, "muted");
        await delay(200);
        setInstalled(p => ({ ...p, [name]: true }));
        push(`Installed ${name} ${info.version}  ·  ${info.desc}`, "success");
        if (name === "ernx_toolkit") {
          push(`${Object.keys(EXTRA_COMMANDS).length} extra commands unlocked — type 'toolkit' to browse them`, "success");
        }

      } else if (sub === "remove" || sub === "uninstall") {
        const name = parts[2]?.toLowerCase().replace(/-/g,"_");
        if (!name) { push("usage: pkg remove <name>", "error"); return; }
        if (name === "pip") { push("cannot remove the base package manager", "error"); return; }
        if (!installedPkgs[name]) { push(`'${name}' is not installed`, "error"); return; }
        setInstalled(p => { const n = { ...p }; delete n[name]; return n; });
        push(`Removed ${name}`, "success");

      } else if (sub === "list") {
        const names = Object.keys(installedPkgs);
        push(`${names.length} package(s) installed:`, "accent");
        names.forEach(n => {
          const info = PYTHON_PACKAGES[n];
          push(`  ${n.padEnd(16)} ${(info?.version || "—").padEnd(8)} ${info?.desc || "core package manager"}`, "output");
        });

      } else if (sub === "search") {
        const q = (parts[2] || "").toLowerCase();
        const matches = Object.entries(PYTHON_PACKAGES).filter(([n,i]) => !q || n.includes(q) || i.desc.toLowerCase().includes(q));
        if (!matches.length) { push(`no packages matching '${q}'`, "muted"); return; }
        push(`${matches.length} package(s):`, "accent");
        matches.forEach(([n,i]) => push(`  ${n.padEnd(16)} ${i.version.padEnd(8)} ${installedPkgs[n] ? "[installed] " : ""}${i.desc}`, "output"));

      } else if (sub === "update") {
        const names = Object.keys(installedPkgs).filter(n => n !== "pip");
        if (!names.length) { push("nothing to update", "muted"); return; }
        push("Checking for updates …", "muted");
        await delay(300);
        push("All packages already at latest local version.", "success");

      } else {
        push("usage: pkg <install|remove|list|search|update> [name]", "error");
      }

    } else if (base === "tools") {
      const sub = parts[1]?.toLowerCase();
      if (sub === "list" || !sub) {
        if (!customTools.length) { push("no custom tools yet  ·  build one in the Tools tab", "muted"); return; }
        push(`${customTools.length} custom tool(s):`, "accent");
        customTools.forEach(t => push(`  ${t.name.padEnd(16)} [${t.lang}]  ${t.desc || "(no description)"}`, "output"));

      } else if (sub === "run") {
        const name = parts[2];
        const t = customTools.find(t => t.name === name);
        if (!t) { push(`tool '${name}' not found  ·  tools list`, "error"); return; }
        await runProgram(t.code, t.lang);

      } else if (sub === "inspect") {
        const name = parts[2];
        const t = customTools.find(t => t.name === name);
        if (!t) { push(`tool '${name}' not found`, "error"); return; }
        pushMany(inspectCode(t.code), "output");

      } else if (sub === "export") {
        push(JSON.stringify(customTools, null, 2), "output");

      } else if (sub === "import") {
        const jsonStr = parts.slice(2).join(" ");
        try {
          const parsed = JSON.parse(jsonStr);
          const list = Array.isArray(parsed) ? parsed : [parsed];
          setCustomTools(p => [...p, ...list.filter(t => t?.name && t?.code)]);
          push(`Imported ${list.length} tool(s)`, "success");
        } catch {
          push("invalid JSON  ·  usage: tools import <json>", "error");
        }

      } else {
        push("usage: tools <list|run|inspect|export|import> [name]", "error");
      }

    } else if (base === "toolkit") {
      if (!installedPkgs.ernx_toolkit) {
        push("ernx_toolkit is not installed  ·  run: pkg install ernx_toolkit", "error");
        return;
      }
      const q = parts.slice(1).join(" ").toLowerCase();
      const names = Object.keys(EXTRA_COMMANDS).filter(n => !q || n.includes(q) || EXTRA_COMMANDS[n].desc.toLowerCase().includes(q));
      if (!names.length) { push(`no toolkit commands matching '${q}'`, "muted"); return; }
      push(`${names.length} of ${Object.keys(EXTRA_COMMANDS).length} toolkit command(s):`, "accent");
      names.slice(0, 60).forEach(n => push(`  ${n.padEnd(18)} ${EXTRA_COMMANDS[n].desc}`, "output"));
      if (names.length > 60) push(`  … and ${names.length - 60} more  ·  narrow with: toolkit <query>`, "muted");

    } else if (base === "lint") {
      const issues = localLint(editorCode, editorLang);
      if (!issues.length) { push("No issues found.", "success"); return; }
      push(`${issues.length} issue(s) in ${activeFile.name}:`, "accent");
      issues.forEach(i => push(`  ${(i.line ? `L${i.line}` : "—").padEnd(5)} [${i.severity}]  ${i.message}`,
        i.severity === "error" ? "error" : i.severity === "warning" ? "amber" : "muted"));

    } else if (base === "translate") {
      const target = parts[1]?.toLowerCase();
      const found = LANGUAGES.find(l => l.id===target || l.name.toLowerCase()===target);
      if (!found) { push("usage: translate <language>  ·  type langs for list", "error"); return; }
      const out = localTranslate(editorCode, editorLang, found.id);
      push(`Translated ${LANG_MAP[editorLang]?.name} → ${found.name}  (literal-print conversion only):`, "accent");
      pushMany(out.split("\n"), "output");

    } else if (base === "plugins") {
      const names = Object.keys(pluginCommands);
      if (!names.length) { push("no plugin commands registered — write one in the Plugins tab", "muted"); return; }
      push(`${names.length} plugin command(s):`, "accent");
      names.forEach(n => push(`  ${n.padEnd(18)} ${pluginCommands[n].desc}  ·  from '${pluginCommands[n].plugin}'`, "output"));
      const errCount = Object.keys(pluginErrors).length;
      if (errCount) push(`${errCount} plugin(s) failed to load — check the Plugins tab`, "amber");

    } else if (base === "beep") {
      if (!installedPkgs.ernx_beep) { push("ernx_beep is not installed  ·  run: pkg install ernx_beep", "error"); return; }
      const sub = parts[1]?.toLowerCase();
      if (sub === "on") { setSoundMuted(false); push("Sound notifications: on", "success"); }
      else if (sub === "off") { setSoundMuted(true); push("Sound notifications: off", "success"); }
      else if (sub === "test") { playBeep("success"); push("♪ beep", "muted"); }
      else push("usage: beep <on|off|test>", "error");

    } else if (base === "theme") {
      if (!installedPkgs.ernx_theme_studio) { push("ernx_theme_studio is not installed  ·  run: pkg install ernx_theme_studio", "error"); return; }
      const sub = parts[1]?.toLowerCase();
      if (sub === "custom") {
        const hex = parts[2];
        if (!/^#[0-9a-fA-F]{6}$/.test(hex || "")) { push("usage: theme custom #RRGGBB", "error"); return; }
        setCustomTheme({ accent: hex, accentDim: hex, accentGlow: hex + "26", cyan: hex, teal: hex });
        setThemeId("custom");
        push(`Custom theme accent set to ${hex}`, "success");
      } else if (sub === "reset") {
        setCustomTheme(null);
        push("Custom theme reset to defaults", "success");
      } else {
        push("usage: theme <custom #RRGGBB | reset>", "error");
      }

    } else if (base === "snapshot") {
      if (!installedPkgs.ernx_snapshot) { push("ernx_snapshot is not installed  ·  run: pkg install ernx_snapshot", "error"); return; }
      const sub = parts[1]?.toLowerCase();
      const buildSnapshot = () => ({
        installedPkgs, customTools, files, activeFileId, nextFileId, themeId, customTheme, plugins,
        savedAt: new Date().toISOString(),
      });
      if (sub === "save") {
        safeStorage.set("ernx_snapshot", JSON.stringify(buildSnapshot()), false)
          .then(() => push("Snapshot saved locally", "success"))
          .catch(() => push("Could not save snapshot", "error"));
      } else if (sub === "load") {
        safeStorage.get("ernx_snapshot", false)
          .then(r => {
            if (!r?.value) { push("no snapshot found  ·  run: snapshot save", "muted"); return; }
            const snap = JSON.parse(r.value);
            if (snap.installedPkgs) setInstalled(snap.installedPkgs);
            if (snap.customTools) setCustomTools(snap.customTools);
            if (snap.files) setFiles(snap.files);
            if (snap.activeFileId) setActiveFileId(snap.activeFileId);
            if (snap.nextFileId) setNextFileId(snap.nextFileId);
            if (snap.themeId) setThemeId(snap.themeId);
            if (snap.customTheme) setCustomTheme(snap.customTheme);
            if (snap.plugins) setPlugins(snap.plugins);
            push(`Snapshot restored (saved ${snap.savedAt || "earlier"})`, "success");
          })
          .catch(() => push("no snapshot found  ·  run: snapshot save", "muted"));
      } else if (sub === "export") {
        downloadText(`ernx-snapshot-${Date.now()}.json`, JSON.stringify(buildSnapshot(), null, 2), "application/json");
      } else {
        push("usage: snapshot <save|load|export>", "error");
      }

    } else if (base === "export") {
      if (!installedPkgs.ernx_export) { push("ernx_export is not installed  ·  run: pkg install ernx_export", "error"); return; }
      const sub = parts[1]?.toLowerCase();
      if (sub === "session" || !sub) {
        const content = termLines.map(l => l.text).join("\n");
        downloadText(`ernx-session-${Date.now()}.txt`, content);
      } else {
        push("usage: export session", "error");
      }

    } else if (base === "format") {
      if (!installedPkgs.ernx_format) { push("ernx_format is not installed  ·  run: pkg install ernx_format", "error"); return; }
      const before = editorCode;
      const after = formatCode(before);
      if (after === before) { push("Already clean — nothing to format.", "success"); return; }
      setEditorCode(after);
      push(`Formatted ${activeFile.name}  ·  trimmed trailing spaces & extra blank lines`, "success");

    } else if (base === "autosave") {
      if (!installedPkgs.ernx_autosave) { push("ernx_autosave is not installed  ·  run: pkg install ernx_autosave", "error"); return; }
      const sub = parts[1]?.toLowerCase();
      if (sub === "on") { setAutosaveOn(true); push("Autosave: on  ·  saving every 10s while you edit", "success"); }
      else if (sub === "off") { setAutosaveOn(false); push("Autosave: off", "success"); }
      else push(`usage: autosave <on|off>  ·  currently ${autosaveOn ? "on" : "off"}`, autosaveOn ? "success" : "muted");

    } else if (base === "share") {
      if (!installedPkgs.ernx_share) { push("ernx_share is not installed  ·  run: pkg install ernx_share", "error"); return; }
      const sub = parts[1]?.toLowerCase();
      if (sub === "export") {
        const code9 = Math.random().toString(36).slice(2, 8).toUpperCase();
        safeStorage.set(`ernx_share_${code9}`, JSON.stringify({ name: activeFile.name, lang: editorLang, code: editorCode }), false)
          .then(() => { push(`Share code: ${code9}`, "success"); push(`On any session here, run: share import ${code9}`, "muted"); })
          .catch(() => push("Could not create share code", "error"));
      } else if (sub === "import") {
        const code9 = (parts[2] || "").toUpperCase();
        if (!code9) { push("usage: share import <CODE>", "error"); return; }
        safeStorage.get(`ernx_share_${code9}`, false)
          .then(r => {
            if (!r?.value) { push(`no snippet found for code '${code9}'`, "error"); return; }
            const snap = JSON.parse(r.value);
            const id = nextFileId;
            setFiles(fs => [...fs, { id, name: snap.name || `shared${LANG_MAP[snap.lang]?.ext || ".txt"}`, code: snap.code, lang: snap.lang || "python" }]);
            setActiveFileId(id);
            setNextFileId(n => n + 1);
            setTab("editor");
            push(`Imported snippet from code '${code9}'`, "success");
          })
          .catch(() => push(`no snippet found for code '${code9}'`, "error"));
      } else {
        push("usage: share <export|import [CODE]>", "error");
      }

    } else if (base === "explain") {
      if (!installedPkgs.ernx_explain) { push("ernx_explain is not installed  ·  run: pkg install ernx_explain", "error"); return; }
      const lines = explainCode(editorCode, editorLang);
      if (!lines.length) { push("nothing to explain — editor is empty", "muted"); return; }
      push(`Explaining ${activeFile.name} (${lines.length} line(s)):`, "accent");
      lines.forEach(l => push(l, "output"));

    } else if (installedPkgs.ernx_toolkit && EXTRA_COMMANDS[base]) {
      try {
        const result = await EXTRA_COMMANDS[base].run(parts.slice(1));
        if (Array.isArray(result)) pushMany(result, "output");
        else push(String(result), "output");
      } catch (e) {
        push(`Error running '${base}': ${e.message}`, "error");
      }

    } else if (pluginCommands[base]) {
      try {
        const result = await pluginCommands[base].run(parts.slice(1));
        if (Array.isArray(result)) pushMany(result, "output");
        else push(String(result), "output");
      } catch (e) {
        push(`Error running '${base}' (plugin '${pluginCommands[base].plugin}'): ${e.message}`, "error");
      }

    } else {
      const allNames = ["help","clear","version","whoami","date","uptime","env","echo","langs","lang","run","editor","pkg","tools","toolkit","plugins","lint","translate","neofetch",
        "beep","theme","snapshot","export","explain","format","autosave","share",
        ...(installedPkgs.ernx_toolkit ? Object.keys(EXTRA_COMMANDS) : []),
        ...Object.keys(pluginCommands)];
      let best = null, bestDist = Infinity;
      allNames.forEach(n => { const d = levenshteinDistance(base, n); if (d < bestDist) { bestDist = d; best = n; } });
      push(`command not found: ${base}`, "error");
      if (best && bestDist <= 2) push(`did you mean '${best}'?`, "muted");
      else push(`type 'help' for the command reference`, "muted");
    }
  };

  const onTerminalKeyDown = async (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const val = input;
      setInput("");
      await handleCommand(val);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHist.length) {
        const ni = Math.min(histIdx + 1, cmdHist.length - 1);
        setHistIdx(ni);
        setInput(cmdHist[ni] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = histIdx - 1;
      if (ni < 0) { setHistIdx(-1); setInput(""); }
      else { setHistIdx(ni); setInput(cmdHist[ni] || ""); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const base = input.trim().toLowerCase();
      if (!base) return;
      const pool = ["help","clear","version","whoami","date","uptime","env","echo","langs","lang","run","editor","pkg","tools","toolkit","plugins","lint","translate","neofetch",
        ...(installedPkgs.ernx_toolkit ? Object.keys(EXTRA_COMMANDS) : []),
        ...Object.keys(pluginCommands)];
      const match = pool.find(n => n.startsWith(base));
      if (match) setInput(match);
    }
  };

  const runEditorCommand = (cmdId) => {
    const ta = editorRef.current;
    switch (cmdId) {
      case "run": setTab("terminal"); runProgram(editorCode, editorLang); break;
      case "clear-script": setEditorCode(""); showToast("Script cleared"); break;
      case "help": setShowHelp(true); break;
      case "comment": {
        if (!ta) break;
        const { selectionStart, selectionEnd, value } = ta;
        const startLine = value.lastIndexOf("\n", selectionStart - 1) + 1;
        let endLine = value.indexOf("\n", selectionEnd);
        if (endLine === -1) endLine = value.length;
        const block = value.slice(startLine, endLine);
        const c = LANG_MAP[editorLang]?.comment || "//";
        const lines = block.split("\n");
        const allCommented = lines.every(l => l.trim()==="" || l.trim().startsWith(c));
        const newBlock = lines.map(l => l.trim()==="" ? l : (allCommented ? l.replace(new RegExp(`^(\\s*)${c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s?`), "$1") : c + " " + l)).join("\n");
        setEditorCode(value.slice(0, startLine) + newBlock + value.slice(endLine));
        break;
      }
      case "duplicate-line": {
        if (!ta) break;
        const { selectionStart, value } = ta;
        const startLine = value.lastIndexOf("\n", selectionStart - 1) + 1;
        let endLine = value.indexOf("\n", selectionStart);
        if (endLine === -1) endLine = value.length;
        const line = value.slice(startLine, endLine);
        setEditorCode(value.slice(0, endLine) + "\n" + line + value.slice(endLine));
        break;
      }
      case "indent": {
        if (!ta) break;
        const { selectionStart, value } = ta;
        const startLine = value.lastIndexOf("\n", selectionStart - 1) + 1;
        setEditorCode(value.slice(0, startLine) + "    " + value.slice(startLine));
        break;
      }
      case "unindent": {
        if (!ta) break;
        const { selectionStart, value } = ta;
        const startLine = value.lastIndexOf("\n", selectionStart - 1) + 1;
        setEditorCode(value.slice(0, startLine) + value.slice(startLine).replace(/^ {1,4}/, ""));
        break;
      }
      case "select-all": if (ta) { ta.focus(); ta.select(); } break;
      case "save":
        safeStorage.set(`ernx_snippet_${editorLang}`, editorCode)
          .then(() => showToast("Saved to local storage"))
          .catch(() => showToast("Save failed"));
        break;
      case "load":
        safeStorage.get(`ernx_snippet_${editorLang}`)
          .then(r => { if (r?.value) { setEditorCode(r.value); showToast("Loaded saved code"); } else showToast("No saved code for this language"); })
          .catch(() => showToast("Nothing saved yet"));
        break;
      case "new-file": {
        const found = LANG_MAP[editorLang];
        const id = nextFileId;
        setFiles(fs => [...fs, { id, name:`untitled${id}${found?.ext || ".txt"}`, code:"", lang: editorLang }]);
        setActiveFileId(id);
        setNextFileId(id + 1);
        break;
      }
      case "font-up": setFontSize(f => Math.min(24, f + 1)); break;
      case "font-down": setFontSize(f => Math.max(9, f - 1)); break;
      case "line-numbers": setLineNums(v => !v); break;
      case "word-wrap": setWordWrap(v => !v); break;
      case "trim-whitespace":
        setEditorCode(v => v.split("\n").map(l => l.replace(/[ \t]+$/,"")).join("\n"));
        showToast("Trailing whitespace stripped");
        break;
      case "next-lang": {
        const i = LANGUAGES.findIndex(l => l.id === editorLang);
        switchLanguage(LANGUAGES[(i + 1) % LANGUAGES.length].id);
        break;
      }
      case "prev-lang": {
        const i = LANGUAGES.findIndex(l => l.id === editorLang);
        switchLanguage(LANGUAGES[(i - 1 + LANGUAGES.length) % LANGUAGES.length].id);
        break;
      }
      case "find": setFindOpen(v => !v); break;
      case "focus-terminal": setTab("terminal"); break;
      default: break;
    }
  };

  const handleEditorKeyDown = (e) => {
    if (ctrlArmed) {
      if (e.key === "Escape") { setCtrlArmed(false); return; }
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        const key = e.key.toLowerCase();
        setCtrlArmed(false);
        if (CTRL_KEY_MAP[key]) {
          runEditorCommand(CTRL_KEY_MAP[key]);
          setCtrlFlash(true);
          setTimeout(() => setCtrlFlash(false), 350);
        } else {
          showToast(`No shortcut for Ctrl+${e.key.toUpperCase()} · try "help ctrl"`);
        }
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      addNextOccurrenceCursor();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      runEditorCommand("duplicate-line");
      return;
    }
    if (e.key === "Escape" && cursors.length > 0) {
      e.preventDefault();
      setCursors([]);
      return;
    }
    if (cursors.length > 0) {
      const printable = e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
      if (printable || e.key === "Backspace" || e.key === "Delete" || e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        let editFn;
        if (printable) editFn = (code, s, en) => ({ newCode: code.slice(0,s)+e.key+code.slice(en), caret: s+e.key.length });
        else if (e.key === "Enter") editFn = (code, s, en) => ({ newCode: code.slice(0,s)+"\n"+code.slice(en), caret: s+1 });
        else if (e.key === "Tab") editFn = (code, s, en) => ({ newCode: code.slice(0,s)+"    "+code.slice(en), caret: s+4 });
        else if (e.key === "Backspace") editFn = (code, s, en) => {
          if (en > s) return { newCode: code.slice(0,s)+code.slice(en), caret: s };
          if (s === 0) return { newCode: code, caret: 0 };
          return { newCode: code.slice(0,s-1)+code.slice(s), caret: s-1 };
        };
        else editFn = (code, s, en) => {
          if (en > s) return { newCode: code.slice(0,s)+code.slice(en), caret: s };
          if (s >= code.length) return { newCode: code, caret: s };
          return { newCode: code.slice(0,s)+code.slice(s+1), caret: s };
        };
        const { code: newCode, positions } = applyMultiEdit(editorCode, cursors, editFn);
        setEditorCode(newCode);
        setCursors(positions.map(p => ({ start:p, end:p })));
        return;
      }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.target;
      const { selectionStart, selectionEnd, value } = ta;
      const next = value.slice(0, selectionStart) + "    " + value.slice(selectionEnd);
      setEditorCode(next);
      requestAnimationFrame(() => { ta.selectionStart = ta.selectionEnd = selectionStart + 4; });
      return;
    }
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      const key = e.key.toLowerCase();
      if (CTRL_KEY_MAP[key]) { e.preventDefault(); runEditorCommand(CTRL_KEY_MAP[key]); }
    }
  };

  const applyFindReplace = (replaceAll) => {
    if (!findText) return;
    setEditorCode(v => replaceAll ? v.split(findText).join(replaceText) : v.replace(findText, replaceText));
    showToast(replaceAll ? "Replaced all matches" : "Replaced first match");
  };

  const renameFile = (id, name) => {
    if (!name.trim()) { setRenamingId(null); return; }
    setFiles(fs => fs.map(f => f.id === id ? { ...f, name: name.trim() } : f));
    setRenamingId(null);
  };

  const closeFile = (id) => {
    if (files.length <= 1) return;
    setFiles(fs => {
      const next = fs.filter(f => f.id !== id);
      if (activeFileId === id) setActiveFileId(next[0].id);
      return next;
    });
  };

  const downloadText = (filename, content, mime = "text/plain;charset=utf-8") => {
    try {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`Downloaded ${filename}`);
    } catch {
      showToast("Download blocked in this environment");
    }
  };

  const playBeep = (kind = "success") => {
    if (!installedPkgs.ernx_beep || soundMuted) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = kind === "error" ? 220 : 880;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch {}
  };

  const exportFile = () => {
    const name = activeFile.name || `untitled${LANG_MAP[editorLang]?.ext || ".txt"}`;
    try {
      const blob = new Blob([activeFile.code], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`Downloaded ${name}`);
    } catch {
      navigator.clipboard?.writeText(activeFile.code).then(
        () => showToast("Download blocked here — copied code to clipboard instead"),
        () => showToast("Could not download or copy the file")
      );
    }
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
      const found = LANGUAGES.find(l => l.ext === ext) || LANG_MAP[editorLang];
      const id = nextFileId;
      setFiles(fs => [...fs, { id, name: file.name, code: text, lang: found.id }]);
      setActiveFileId(id);
      setNextFileId(id + 1);
      setTab("editor");
      showToast(`Imported ${file.name}`);
    };
    reader.onerror = () => showToast("Could not read that file");
    reader.readAsText(file);
    e.target.value = "";
  };

  const togglePresentation = () => {
    if (!presentationMode) {
      setPrevFontSize(fontSize);
      setFontSize(28);
      setPresentationMode(true);
    } else {
      setFontSize(prevFontSize ?? 13);
      setPresentationMode(false);
    }
  };

  const caretPixel = (idx) => {
    const before = editorCode.slice(0, idx);
    const row = (before.match(/\n/g) || []).length;
    const col = idx - (before.lastIndexOf("\n") + 1);
    return { x: 14 + col * charWidth, y: 12 + row * fontSize * 1.55 };
  };

  const computeIndexFromPoint = (clientX, clientY) => {
    const ta = editorRef.current;
    if (!ta) return 0;
    const rect = ta.getBoundingClientRect();
    const x = clientX - rect.left + ta.scrollLeft - 14;
    const y = clientY - rect.top + ta.scrollTop - 12;
    const lineHeight = fontSize * 1.55;
    const row = Math.max(0, Math.floor(y / lineHeight));
    const col = Math.max(0, Math.round(x / charWidth));
    const lines = editorCode.split("\n");
    const clampedRow = Math.min(row, lines.length - 1);
    const clampedCol = Math.min(col, (lines[clampedRow] || "").length);
    let idx = 0;
    for (let i = 0; i < clampedRow; i++) idx += lines[i].length + 1;
    return idx + clampedCol;
  };

  const handleEditorMouseDown = (e) => {
    if (!e.altKey && !altArmed) return;
    e.preventDefault();
    if (altArmed) {
      setAltArmed(false);
      setAltFlash(true);
      setTimeout(() => setAltFlash(false), 350);
    }
    const idx = computeIndexFromPoint(e.clientX, e.clientY);
    setCursors(prev => {
      if (prev.some(c => c.start === idx && c.end === idx)) return prev;
      const seed = prev.length ? prev : [{ start: editorRef.current.selectionStart, end: editorRef.current.selectionEnd }];
      return [...seed, { start: idx, end: idx }];
    });
  };

  const addNextOccurrenceCursor = () => {
    const ta = editorRef.current;
    if (!ta) return;
    if (cursors.length === 0) {
      let { selectionStart: s, selectionEnd: en } = ta;
      if (s === en) {
        const wordRx = /[A-Za-z0-9_]/;
        while (s > 0 && wordRx.test(editorCode[s-1])) s--;
        while (en < editorCode.length && wordRx.test(editorCode[en])) en++;
        if (s === en) { showToast("Place the cursor on a word first"); return; }
        ta.setSelectionRange(s, en);
        return; // first press just selects the word under the cursor
      }
      const needle = editorCode.slice(s, en);
      let idx = editorCode.indexOf(needle, en);
      if (idx === -1) idx = editorCode.indexOf(needle);
      if (idx === -1 || idx === s) { showToast("No more occurrences"); return; }
      setCursors([{ start: s, end: en }, { start: idx, end: idx + needle.length }]);
      return;
    }
    const last = cursors[cursors.length - 1];
    const needle = editorCode.slice(last.start, last.end);
    if (!needle) { showToast("Nothing to match"); return; }
    const taken = new Set(cursors.map(c => c.start));
    let idx = editorCode.indexOf(needle, last.end);
    while (idx !== -1 && taken.has(idx)) idx = editorCode.indexOf(needle, idx + 1);
    if (idx === -1) {
      idx = editorCode.indexOf(needle);
      while (idx !== -1 && taken.has(idx)) idx = editorCode.indexOf(needle, idx + 1);
    }
    if (idx === -1) { showToast("No more occurrences"); return; }
    setCursors(prev => [...prev, { start: idx, end: idx + needle.length }]);
  };

  const tokens = tokenize(editorCode, editorLang);
  const lineCount = editorCode.split("\n").length;

  const TERM_TYPE_COLOR = {
    prompt: C.cyan, system: C.silver, accent: C.accent, success: C.green,
    error: C.red, amber: C.amber, info: C.text, muted: C.muted, output: C.text,
  };

  return (
    <ThemeContext.Provider value={C}>
      <style>{`
        @keyframes ernxblink { 0%,49% { opacity:1; } 50%,100% { opacity:0; } }
        @keyframes ernxfade { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:translateY(0); } }
        .ernx-btn { transition: filter .15s ease, transform .1s ease, box-shadow .15s ease; }
        .ernx-btn:hover:not(:disabled) { filter: brightness(1.18); }
        .ernx-btn:active:not(:disabled) { transform: translateY(1px); filter: brightness(0.94); }
        .ernx-tab { transition: background .15s ease, color .15s ease, border-color .15s ease; }
        .ernx-tab:hover { background: rgba(255,255,255,0.05); }
        .ernx-dd-item { transition: background .1s ease; }
        .ernx-dd-item:hover { background: rgba(255,255,255,0.07); }
        * { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.15) transparent; }
        *::-webkit-scrollbar { width:9px; height:9px; }
        *::-webkit-scrollbar-track { background: transparent; }
        *::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.14); border-radius:6px; }
        *::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.24); }
      `}</style>
      <div style={{
        width:"100%", height:"100vh", minHeight:640, display:"flex", flexDirection:"column",
        background:C.bg, color:C.text, fontFamily:"'JetBrains Mono','Fira Code',ui-monospace,monospace",
        fontSize:13, overflow:"hidden",
      }}>
        {/* hidden probe used to measure monospace character width at the current font size */}
        <span ref={measureRef} aria-hidden style={{
          position:"absolute", visibility:"hidden", whiteSpace:"pre", pointerEvents:"none",
          fontFamily:"'JetBrains Mono','Fira Code',monospace", fontSize:fontSize,
        }}>0000000000</span>

        {/* ── BRANDING ROW ──────────────────────────────────────────────── */}
        <div style={{
          display:"flex", alignItems:"center", gap:8, padding:"9px 18px",
          background:C.panel, borderBottom:`1px solid ${C.border}`, flexShrink:0,
        }}>
          <div style={{ display:"flex", gap:5 }}>
            <Dot color={C.red} /><Dot color={C.amber} /><Dot color={C.green} />
          </div>
          <span style={{ color:C.accent, fontWeight:800, letterSpacing:"0.08em", marginLeft:6 }}>ERNX</span>
          <span style={{ color:C.muted, fontSize:11 }}>local runtime · offline</span>
        </div>

        {/* ── FILE / VIEW TABS (directly under the branding row — only shown while editing) ── */}
        {tab === "editor" && (
          <div style={{ display:"flex", alignItems:"center", gap:2, padding:"6px 10px 0", background:C.panel, borderBottom:`1px solid ${C.border}`, flexShrink:0, overflowX:"auto" }}>
            {files.map(f => (
              <div key={f.id} onClick={()=>setActiveFileId(f.id)} style={{
                display:"flex", alignItems:"center", gap:6, padding:"6px 10px", cursor:"pointer",
                background: f.id===activeFileId ? C.bg : "transparent",
                border:`1px solid ${f.id===activeFileId ? C.border : "transparent"}`,
                borderBottom: f.id===activeFileId ? `1px solid ${C.bg}` : "1px solid transparent",
                borderRadius:"6px 6px 0 0", marginBottom:-1, flexShrink:0,
              }}>
                {renamingId===f.id ? (
                  <input autoFocus value={renameValue} onChange={e=>setRenameValue(e.target.value)}
                    onBlur={()=>renameFile(f.id, renameValue)}
                    onKeyDown={e=>{ if(e.key==="Enter") renameFile(f.id, renameValue); if(e.key==="Escape") setRenamingId(null); }}
                    style={{ background:C.surface, color:C.textHi, border:`1px solid ${C.accent}`, borderRadius:3, fontSize:11, width:100, fontFamily:"inherit" }} />
                ) : (
                  <span onDoubleClick={()=>{ setRenamingId(f.id); setRenameValue(f.name); }}
                    style={{ fontSize:11.5, color: f.id===activeFileId ? C.textHi : C.silver }}>{f.name}</span>
                )}
                {files.length>1 && <span onClick={(e)=>{ e.stopPropagation(); closeFile(f.id); }} style={{ color:C.muted, fontSize:11, cursor:"pointer" }}>✕</span>}
              </div>
            ))}
            <button className="ernx-btn" onClick={()=>runEditorCommand("new-file")} style={{
              background:"transparent", border:"none", color:C.accent, cursor:"pointer", fontSize:15, padding:"4px 8px",
            }}>＋</button>
          </div>
        )}

        {/* ── MAIN NAV ROW ──────────────────────────────────────────────── */}
        <div style={{
          display:"flex", alignItems:"center", gap:14, padding:"9px 18px",
          background:C.panel, borderBottom:`1px solid ${C.border}`, flexShrink:0, flexWrap:"wrap",
          boxShadow:"0 2px 14px rgba(0,0,0,0.35)", position:"relative", zIndex:5,
        }}>
          <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
            {[["terminal","Terminal"],["editor","Editor"],["tools","Tools"],["data","Data"],["packages","Packages"],["plugins","Plugins"]].map(([id,label]) => (
              <button key={id} className="ernx-tab" onClick={()=>setTab(id)} style={{
                fontFamily:"inherit", fontSize:12, fontWeight:600, padding:"6px 15px", borderRadius:6,
                border:"1px solid", cursor:"pointer",
                background: tab===id ? C.accentGlow : "transparent",
                color: tab===id ? C.accent : C.silver,
                borderColor: tab===id ? C.accent : "transparent",
              }}>{label}</button>
            ))}
          </div>

          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:11, color:C.muted }}>{Object.keys(installedPkgs).length} pkgs · {customTools.length} tools · {plugins.length} plugins</span>
            <Btn small variant={presentationMode ? "primary" : "ghost"} onClick={togglePresentation}>
              {presentationMode ? "Exit presentation" : "🔍 Presentation"}
            </Btn>
            <Dropdown value={themeId} options={Object.values(THEMES).filter(t => t.id !== "custom" || installedPkgs.ernx_theme_studio)} onChange={setThemeId} small width={140} align="right" />
            <Btn small variant="ghost" onClick={()=>setShowHelp(true)}>?</Btn>
          </div>
        </div>

        {/* ── BODY ──────────────────────────────────────────────────────── */}
        <div style={{ flex:1, minHeight:0, position:"relative" }}>

          {tab === "terminal" && (
            <div style={{ height:"100%", display:"flex", flexDirection:"column" }}>
              <div ref={termRef} style={{ flex:1, overflowY:"auto", padding:"14px 18px", lineHeight:1.55, fontSize: presentationMode ? 19 : 13 }}>
                {termLines.map((l, i) => (
                  <div key={i} style={{
                    whiteSpace:"pre-wrap", wordBreak:"break-word",
                    color: TERM_TYPE_COLOR[l.type] || C.text,
                    fontWeight: l.type==="prompt" ? 700 : l.type==="accent" ? 700 : 400,
                  }}>{l.text}</div>
                ))}
                {progAwaiting && (
                  <div style={{ color:C.amber, fontStyle:"italic" }}>▸ program is waiting for input …</div>
                )}
              </div>
              <div style={{
                display:"flex", alignItems:"center", gap:8, padding:"10px 18px",
                borderTop:`1px solid ${C.border}`, background:C.panel, flexShrink:0,
              }}>
                <span style={{ color: progAwaiting ? C.amber : C.cyan, fontWeight:700 }}>
                  {progAwaiting ? "stdin ▸" : "ernx@shell ▸"}
                </span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e=>setInput(e.target.value)}
                  onKeyDown={onTerminalKeyDown}
                  autoFocus
                  spellCheck={false}
                  placeholder={progAwaiting ? "type input value…" : "type a command… (try: help)"}
                  style={{
                    flex:1, background:"transparent", border:"none", outline:"none",
                    color:C.textHi, fontFamily:"inherit", fontSize: presentationMode ? 17 : 13,
                  }}
                />
                {running && <span style={{ color:C.muted, fontSize:11 }}>running…</span>}
              </div>
            </div>
          )}

          {tab === "editor" && (
            <div style={{ height:"100%", display:"flex", flexDirection:"column" }}>
              {/* toolbar: language select + action buttons — single row, scrolls instead of wrapping */}
              <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 12px", background:C.surface, borderBottom:`1px solid ${C.border}`, flexShrink:0, flexWrap:"nowrap", overflowX:"auto" }}>
                <Dropdown
                  value={editorLang}
                  options={LANGUAGES}
                  onChange={switchLanguage}
                  getLabel={l => l.name + (l.real ? "" : " (preview)")}
                  small
                  width={175}
                />
                <Btn small variant="ghost" onClick={()=>runEditorCommand("run")} disabled={running}>▸ Run</Btn>
                <Btn small variant="ghost" onClick={()=>runEditorCommand("save")}>Save</Btn>
                <Btn small variant="ghost" onClick={()=>runEditorCommand("load")}>Load</Btn>
                <Btn small variant="ghost" onClick={exportFile}>⇩ Export</Btn>
                <Btn small variant="ghost" onClick={()=>fileInputRef.current?.click()}>⇧ Import</Btn>
                <input ref={fileInputRef} type="file" onChange={handleImportFile} style={{ display:"none" }}
                  accept=".py,.js,.ts,.txt,.sh,.c,.cpp,.java,.rs,.go,.rb,.php,.swift,.kt,.r,.lua,.pl,.scala,.hs,.dart,.sql,.json,.csv" />
                {cursors.length > 0 && (
                  <>
                    <span style={{ fontSize:10.5, color:C.accent }}>{cursors.length} cursors</span>
                    <Btn small variant="ghost" onClick={()=>setCursors([])}>Clear cursors</Btn>
                  </>
                )}
              </div>

              {findOpen && (
                <div style={{ display:"flex", gap:6, alignItems:"center", padding:"6px 12px", background:C.surface, borderBottom:`1px solid ${C.border}`, flexShrink:0 }}>
                  <input value={findText} onChange={e=>setFindText(e.target.value)} placeholder="find…" style={{
                    fontFamily:"inherit", fontSize:11.5, background:C.panel, color:C.text, border:`1px solid ${C.border}`, borderRadius:3, padding:"4px 8px", width:140,
                  }} />
                  <input value={replaceText} onChange={e=>setReplaceText(e.target.value)} placeholder="replace with…" style={{
                    fontFamily:"inherit", fontSize:11.5, background:C.panel, color:C.text, border:`1px solid ${C.border}`, borderRadius:3, padding:"4px 8px", width:140,
                  }} />
                  <Btn small variant="ghost" onClick={()=>applyFindReplace(false)}>Replace once</Btn>
                  <Btn small variant="ghost" onClick={()=>applyFindReplace(true)}>Replace all</Btn>
                  <Btn small variant="muted" onClick={()=>setFindOpen(false)}>Close</Btn>
                </div>
              )}

              {/* code area */}
              <div style={{ flex:1, minHeight:0, position:"relative", display:"flex" }}>
                {lineNums && (
                  <div style={{
                    width:44, flexShrink:0, background:C.panel, color:C.muted, textAlign:"right",
                    padding:"12px 8px 12px 0", fontSize:fontSize, lineHeight:1.55, userSelect:"none", overflow:"hidden",
                  }}>
                    {Array.from({length:lineCount}).map((_,i) => (
                      <div key={i} style={errorLine === i+1 ? { color:C.red, fontWeight:700, background:C.red+"22" } : undefined}>
                        {errorLine === i+1 ? "✖" : i+1}
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ flex:1, position:"relative" }}>
                  {errorLine && (
                    <div style={{
                      position:"absolute", left:0, right:0, top: 12 + (errorLine-1) * fontSize * 1.55,
                      height: fontSize * 1.55, background: C.red+"1a", pointerEvents:"none",
                    }} />
                  )}
                  <pre ref={highlightRef} aria-hidden style={{
                    position:"absolute", inset:0, margin:0, padding:"12px 14px", pointerEvents:"none",
                    fontFamily:"inherit", fontSize:fontSize, lineHeight:1.55, whiteSpace: wordWrap ? "pre-wrap" : "pre",
                    overflow:"hidden", color:C.text,
                  }}>
                    {tokens.map((t,i) => <span key={i} style={{ color: TOKEN_COLORS[t.type] || C.text }}>{t.text}</span>)}
                    {cursors.map((c, i) => {
                      const hasSel = c.end > c.start;
                      const p1 = caretPixel(c.start);
                      if (!hasSel) {
                        return <span key={i} style={{
                          position:"absolute", left:p1.x, top:p1.y, width:2, height:fontSize*1.55,
                          background:C.accent, animation:"ernxblink 1s step-end infinite",
                        }} />;
                      }
                      const p2 = caretPixel(c.end);
                      if (p1.y === p2.y) {
                        return <span key={i} style={{
                          position:"absolute", left:p1.x, top:p1.y, width:Math.max(2, p2.x-p1.x), height:fontSize*1.55,
                          background:C.accentGlow,
                        }} />;
                      }
                      return <span key={i} style={{
                        position:"absolute", left:p1.x, top:p1.y, width:2, height:fontSize*1.55, background:C.accent,
                      }} />;
                    })}
                  </pre>
                  <textarea
                    ref={editorRef}
                    value={editorCode}
                    onChange={e=>{ setEditorCode(e.target.value); setErrorLine(null); }}
                    onKeyDown={handleEditorKeyDown}
                    onMouseDown={handleEditorMouseDown}
                    onScroll={()=>{ if (highlightRef.current && editorRef.current) { highlightRef.current.scrollTop = editorRef.current.scrollTop; highlightRef.current.scrollLeft = editorRef.current.scrollLeft; } }}
                    spellCheck={false}
                    style={{
                      position:"relative", width:"100%", height:"100%", resize:"none", border:"none", outline:"none",
                      background:"transparent", color:"transparent", caretColor: cursors.length > 0 ? "transparent" : C.textHi,
                      fontFamily:"inherit", fontSize:fontSize, lineHeight:1.55, padding:"12px 14px",
                      whiteSpace: wordWrap ? "pre-wrap" : "pre", overflow:"auto",
                    }}
                  />
                </div>
              </div>

              {/* virtual Ctrl/Alt keys — tap Ctrl, then a letter on your keyboard, to run a shortcut.
                  No physical Ctrl/Alt key needed. Type "help ctrl" in the terminal for the full list. */}
              {!presentationMode && (
                <div style={{
                  display:"flex", alignItems:"center", gap:8, padding:"8px 12px",
                  borderTop:`1px solid ${C.border}`, background:C.panel, flexShrink:0, flexWrap:"nowrap", overflowX:"auto",
                }}>
                  <button
                    className="ernx-btn"
                    onClick={()=>{ setCtrlArmed(v=>!v); setAltArmed(false); }}
                    style={{
                      fontFamily:"inherit", fontSize:12, fontWeight:700, padding:"6px 16px", borderRadius:6,
                      cursor:"pointer", flexShrink:0, letterSpacing:"0.03em",
                      border:`1px solid ${ctrlArmed ? C.accent : C.border}`,
                      background: ctrlArmed ? C.accentGlow : C.surface,
                      color: ctrlArmed ? C.accent : C.text,
                      boxShadow: ctrlFlash ? `0 0 0 3px ${C.accentGlow}` : "none",
                      transition:"box-shadow .25s ease, background .15s ease, border-color .15s ease",
                    }}
                  >Ctrl{ctrlArmed ? " ●" : ""}</button>
                  <button
                    className="ernx-btn"
                    onClick={()=>{ setAltArmed(v=>!v); setCtrlArmed(false); }}
                    style={{
                      fontFamily:"inherit", fontSize:12, fontWeight:700, padding:"6px 16px", borderRadius:6,
                      cursor:"pointer", flexShrink:0, letterSpacing:"0.03em",
                      border:`1px solid ${altArmed ? C.accent : C.border}`,
                      background: altArmed ? C.accentGlow : C.surface,
                      color: altArmed ? C.accent : C.text,
                      boxShadow: altFlash ? `0 0 0 3px ${C.accentGlow}` : "none",
                      transition:"box-shadow .25s ease, background .15s ease, border-color .15s ease",
                    }}
                  >Alt{altArmed ? " ●" : ""}</button>
                  <button
                    className="ernx-btn"
                    onClick={()=>{
                      const ta = editorRef.current;
                      if (!ta) return;
                      const { selectionStart, selectionEnd, value } = ta;
                      const newValue = value.slice(0, selectionStart) + "    " + value.slice(selectionEnd);
                      setEditorCode(newValue);
                      requestAnimationFrame(() => {
                        ta.focus();
                        ta.selectionStart = ta.selectionEnd = selectionStart + 4;
                      });
                    }}
                    style={{
                      fontFamily:"inherit", fontSize:12, fontWeight:700, padding:"6px 16px", borderRadius:6,
                      cursor:"pointer", flexShrink:0, letterSpacing:"0.03em",
                      border:`1px solid ${C.border}`, background:C.surface, color:C.text,
                    }}
                  >Tab</button>
                  <Btn small variant="ghost" onClick={()=>runEditorCommand("comment")}>Comment</Btn>
                  <Btn small variant="ghost" onClick={()=>runEditorCommand("duplicate-line")}>Duplicate</Btn>
                  <Btn small variant="ghost" onClick={()=>runEditorCommand("find")}>Find</Btn>
                  <Btn small variant="ghost" onClick={()=>{ setTab("terminal"); handleCommand("help ctrl"); }}>help ctrl</Btn>
                </div>
              )}
            </div>
          )}

          {tab === "tools" && (
            <div style={{ height:"100%", overflowY:"auto", padding:20 }}>
              <div style={{ maxWidth:760, margin:"0 auto" }}>
                <h2 style={{ color:C.accent, fontSize:15, margin:"0 0 4px" }}>Custom tools</h2>
                <p style={{ color:C.muted, fontSize:12, margin:"0 0 18px" }}>
                  Save a snippet as a reusable tool. Tools run through the same 100% local engines as the editor —
                  Python and JS/TS execute for real; other languages preview literal print output.
                </p>

                <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:6, padding:16, marginBottom:22 }}>
                  <div style={{ display:"flex", gap:8, marginBottom:8, flexWrap:"wrap" }}>
                    <input value={toolName} onChange={e=>setToolName(e.target.value)} placeholder="tool name (e.g. wordcount)" style={{
                      flex:1, minWidth:160, fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text,
                      border:`1px solid ${C.border}`, borderRadius:3, padding:"6px 10px",
                    }} />
                    <Dropdown value={toolLang} options={LANGUAGES} onChange={setToolLang} width={160} />
                  </div>
                  <input value={toolDesc} onChange={e=>setToolDesc(e.target.value)} placeholder="short description" style={{
                    width:"100%", fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text,
                    border:`1px solid ${C.border}`, borderRadius:3, padding:"6px 10px", marginBottom:8, boxSizing:"border-box",
                  }} />
                  <textarea value={toolCode} onChange={e=>setToolCode(e.target.value)} placeholder="code…" rows={6} spellCheck={false} style={{
                    width:"100%", fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text,
                    border:`1px solid ${C.border}`, borderRadius:3, padding:"8px 10px", marginBottom:10, boxSizing:"border-box", resize:"vertical",
                  }} />
                  <div style={{ display:"flex", gap:8 }}>
                    <Btn variant="primary" onClick={()=>{
                      if (!toolName.trim() || !toolCode.trim()) { showToast("name and code are required"); return; }
                      setCustomTools(p => [...p.filter(t=>t.name!==toolName.trim()), { name:toolName.trim(), desc:toolDesc.trim(), lang:toolLang, code:toolCode }]);
                      setToolName(""); setToolDesc(""); setToolCode("");
                      showToast("Tool saved");
                    }}>Save tool</Btn>
                    <Btn variant="muted" onClick={()=>{ setToolName(""); setToolDesc(""); setToolCode(""); }}>Clear</Btn>
                  </div>
                </div>

                {customTools.length === 0 ? (
                  <div style={{ color:C.muted, fontSize:12 }}>No tools yet — build one above.</div>
                ) : customTools.map(t => (
                  <div key={t.name} style={{
                    display:"flex", alignItems:"center", gap:10, padding:"10px 12px", marginBottom:8,
                    background:C.panel, border:`1px solid ${C.border}`, borderRadius:5,
                  }}>
                    <div style={{ flex:1 }}>
                      <div style={{ color:C.textHi, fontSize:12.5, fontWeight:600 }}>{t.name} <span style={{ color:C.muted, fontWeight:400 }}>[{LANG_MAP[t.lang]?.name}]</span></div>
                      <div style={{ color:C.muted, fontSize:11 }}>{t.desc || "(no description)"}</div>
                    </div>
                    <Btn small variant="ghost" onClick={()=>{ setTab("terminal"); runProgram(t.code, t.lang); }}>Run</Btn>
                    <Btn small variant="muted" onClick={()=>{ setFiles(fs => [...fs, { id:nextFileId, name:`${t.name}${LANG_MAP[t.lang]?.ext||""}`, code:t.code, lang:t.lang }]); setActiveFileId(nextFileId); setNextFileId(n=>n+1); setTab("editor"); }}>Open</Btn>
                    <Btn small variant="danger" onClick={()=>setCustomTools(p=>p.filter(x=>x.name!==t.name))}>Delete</Btn>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "packages" && (
            <div style={{ height:"100%", overflowY:"auto", padding:20 }}>
              <div style={{ maxWidth:760, margin:"0 auto" }}>
                <h2 style={{ color:C.accent, fontSize:15, margin:"0 0 4px" }}>Package registry</h2>
                <p style={{ color:C.muted, fontSize:12, margin:"0 0 18px" }}>
                  Every package here runs entirely client-side — nothing installs anything real, downloads anything,
                  or calls a network or AI model. Installing just unlocks local features already bundled in this file.
                </p>
                <input value={pkgQuery} onChange={e=>setPkgQuery(e.target.value)} placeholder="search packages…" style={{
                  width:"100%", fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text,
                  border:`1px solid ${C.border}`, borderRadius:3, padding:"7px 10px", marginBottom:14, boxSizing:"border-box",
                }} />
                {Object.entries(PYTHON_PACKAGES).filter(([n,i]) => !pkgQuery || n.includes(pkgQuery.toLowerCase()) || i.desc.toLowerCase().includes(pkgQuery.toLowerCase())).map(([name,info]) => (
                  <div key={name} style={{
                    display:"flex", alignItems:"center", gap:10, padding:"10px 12px", marginBottom:8,
                    background:C.panel, border:`1px solid ${C.border}`, borderRadius:5,
                  }}>
                    <div style={{ flex:1 }}>
                      <div style={{ color:C.textHi, fontSize:12.5, fontWeight:600 }}>{name} <span style={{ color:C.muted, fontWeight:400 }}>v{info.version}</span></div>
                      <div style={{ color:C.muted, fontSize:11 }}>{info.desc}</div>
                    </div>
                    {installedPkgs[name] ? (
                      <Btn small variant="danger" onClick={()=>setInstalled(p=>{ const n={...p}; delete n[name]; return n; })}>Remove</Btn>
                    ) : (
                      <Btn small variant="primary" onClick={()=>{ setInstalled(p=>({...p,[name]:true})); showToast(`Installed ${name}`); }}>Install</Btn>
                    )}
                  </div>
                ))}
                <div style={{ marginTop:20, padding:"10px 12px", background:C.panel, border:`1px solid ${C.border}`, borderRadius:5 }}>
                  <div style={{ color:C.textHi, fontSize:12.5, fontWeight:600 }}>pip <span style={{ color:C.muted, fontWeight:400 }}>base</span></div>
                  <div style={{ color:C.muted, fontSize:11 }}>Core package manager — always installed, cannot be removed.</div>
                </div>
              </div>
            </div>
          )}

          {tab === "data" && (
            <div style={{ height:"100%", display:"flex" }}>
              <div style={{ width:"42%", minWidth:260, borderRight:`1px solid ${C.border}`, display:"flex", flexDirection:"column" }}>
                <div style={{ display:"flex", gap:6, padding:10, borderBottom:`1px solid ${C.border}`, background:C.surface }}>
                  <Btn small variant={dataMode==="json"?"primary":"ghost"} onClick={()=>setDataMode("json")}>JSON</Btn>
                  <Btn small variant={dataMode==="csv"?"primary":"ghost"} onClick={()=>setDataMode("csv")}>CSV</Btn>
                  <span style={{ marginLeft:"auto", fontSize:10.5, color:C.muted, alignSelf:"center" }}>paste raw {dataMode.toUpperCase()} on the left</span>
                </div>
                <textarea value={dataInput} onChange={e=>setDataInput(e.target.value)} spellCheck={false} style={{
                  flex:1, fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text, border:"none", outline:"none",
                  padding:12, resize:"none",
                }} />
              </div>
              <div style={{ flex:1, overflow:"auto", padding:16 }}>
                {dataMode === "json" ? (
                  (() => {
                    try {
                      const parsed = JSON.parse(dataInput);
                      return <JsonNode data={parsed} depth={0} collapsed={jsonCollapsed}
                        toggle={(k)=>setJsonCollapsed(p=>({...p,[k]:!p[k]}))} path="$" C={C} />;
                    } catch (e) {
                      return <div style={{ color:C.red, fontSize:12 }}>Invalid JSON: {e.message}</div>;
                    }
                  })()
                ) : (
                  (() => {
                    const rows = parseCSV(dataInput);
                    if (!rows.length) return <div style={{ color:C.muted, fontSize:12 }}>No rows detected.</div>;
                    const [header, ...body] = rows;
                    return (
                      <div>
                        <div style={{ color:C.muted, fontSize:11, marginBottom:10 }}>{body.length} rows × {header.length} columns</div>
                        <div style={{ overflow:"auto" }}>
                          <table style={{ borderCollapse:"collapse", fontSize:11.5, width:"100%" }}>
                            <thead>
                              <tr>{header.map((h,i)=>
                                <th key={i} style={{ textAlign:"left", padding:"6px 10px", borderBottom:`1px solid ${C.borderHi}`, color:C.accent, whiteSpace:"nowrap" }}>{h}</th>
                              )}</tr>
                            </thead>
                            <tbody>
                              {body.map((r,ri)=>(
                                <tr key={ri}>{r.map((cell,ci)=>
                                  <td key={ci} style={{ padding:"5px 10px", borderBottom:`1px solid ${C.border}`, color:C.text, whiteSpace:"nowrap" }}>{cell}</td>
                                )}</tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>
            </div>
          )}

          {tab === "plugins" && (
            <div style={{ height:"100%", overflowY:"auto", padding:20 }}>
              <div style={{ maxWidth:820, margin:"0 auto" }}>
                <h2 style={{ color:C.accent, fontSize:15, margin:"0 0 4px" }}>Plugins</h2>
                <p style={{ color:C.muted, fontSize:12, margin:"0 0 6px" }}>
                  Write your own JavaScript to register new terminal commands. Plugins run locally in a sandboxed
                  function — no network access, same as everything else in ERNX.
                </p>
                <p style={{ color:C.muted, fontSize:11.5, margin:"0 0 18px" }}>
                  API: <span style={{ color:C.cyan }}>ernx.registerCommand(name, description, fn)</span> — <span style={{ color:C.cyan }}>fn(args)</span> returns
                  a string, an array of lines, or a promise of either.
                </p>

                <div style={{ background:C.panel, border:`1px solid ${C.border}`, borderRadius:6, padding:16, marginBottom:22 }}>
                  <input value={pluginDraftName} onChange={e=>setPluginDraftName(e.target.value)} placeholder="plugin name (e.g. my-utils)" style={{
                    width:"100%", fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text,
                    border:`1px solid ${C.border}`, borderRadius:3, padding:"6px 10px", marginBottom:8, boxSizing:"border-box",
                  }} />
                  <textarea value={pluginDraftCode} onChange={e=>setPluginDraftCode(e.target.value)} rows={10} spellCheck={false} style={{
                    width:"100%", fontFamily:"inherit", fontSize:12, background:C.surface, color:C.text,
                    border:`1px solid ${C.border}`, borderRadius:3, padding:"8px 10px", marginBottom:10, boxSizing:"border-box", resize:"vertical",
                  }} />
                  <div style={{ display:"flex", gap:8 }}>
                    <Btn variant="primary" onClick={()=>{
                      if (!pluginDraftName.trim() || !pluginDraftCode.trim()) { showToast("name and code are required"); return; }
                      if (editingPluginId) {
                        setPlugins(p => p.map(pl => pl.id===editingPluginId ? { ...pl, name:pluginDraftName.trim(), code:pluginDraftCode } : pl));
                        setEditingPluginId(null);
                        showToast("Plugin updated");
                      } else {
                        setPlugins(p => [...p, { id: Date.now(), name: pluginDraftName.trim(), code: pluginDraftCode, enabled: true }]);
                        showToast("Plugin added");
                      }
                      setPluginDraftName(""); setPluginDraftCode(DEFAULT_PLUGIN_TEMPLATE);
                    }}>{editingPluginId ? "Save changes" : "Add plugin"}</Btn>
                    {editingPluginId && (
                      <Btn variant="muted" onClick={()=>{ setEditingPluginId(null); setPluginDraftName(""); setPluginDraftCode(DEFAULT_PLUGIN_TEMPLATE); }}>Cancel edit</Btn>
                    )}
                  </div>
                </div>

                {plugins.length === 0 ? (
                  <div style={{ color:C.muted, fontSize:12 }}>No plugins yet — write one above. Registered commands run from the terminal like any built-in.</div>
                ) : plugins.map(p => (
                  <div key={p.id} style={{
                    padding:"10px 12px", marginBottom:8, background:C.panel,
                    border:`1px solid ${pluginErrors[p.id] ? C.red : C.border}`, borderRadius:5,
                  }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ flex:1 }}>
                        <div style={{ color:C.textHi, fontSize:12.5, fontWeight:600 }}>
                          {p.name} {!p.enabled && <span style={{ color:C.muted, fontWeight:400 }}>(disabled)</span>}
                        </div>
                        <div style={{ color:C.muted, fontSize:11 }}>
                          {Object.entries(pluginCommands).filter(([,c])=>c.plugin===p.name).map(([n])=>n).join(", ") || "no commands registered"}
                        </div>
                        {pluginErrors[p.id] && <div style={{ color:C.red, fontSize:11, marginTop:2 }}>Error: {pluginErrors[p.id]}</div>}
                      </div>
                      <Btn small variant={p.enabled ? "muted" : "success"} onClick={()=>setPlugins(pl=>pl.map(x=>x.id===p.id?{...x,enabled:!x.enabled}:x))}>{p.enabled ? "Disable" : "Enable"}</Btn>
                      <Btn small variant="ghost" onClick={()=>{ setEditingPluginId(p.id); setPluginDraftName(p.name); setPluginDraftCode(p.code); }}>Edit</Btn>
                      <Btn small variant="danger" onClick={()=>setPlugins(pl=>pl.filter(x=>x.id!==p.id))}>Delete</Btn>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {toast && (
            <div style={{
              position:"absolute", bottom:16, left:"50%", transform:"translateX(-50%)",
              background:C.surface, color:C.textHi, border:`1px solid ${C.accent}`, borderRadius:5,
              padding:"8px 16px", fontSize:12, boxShadow:"0 4px 16px rgba(0,0,0,0.4)",
            }}>{toast}</div>
          )}

          {showHelp && (
            <div onClick={()=>setShowHelp(false)} style={{
              position:"absolute", inset:0, background:"rgba(0,0,0,0.6)", display:"flex",
              alignItems:"center", justifyContent:"center", zIndex:20,
            }}>
              <div onClick={e=>e.stopPropagation()} style={{
                width:"min(560px, 90%)", maxHeight:"80%", overflowY:"auto", background:C.panel,
                border:`1px solid ${C.borderHi}`, borderRadius:10, padding:20,
                boxShadow:"0 20px 60px rgba(0,0,0,0.55)", animation:"ernxfade .15s ease",
              }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                  <h3 style={{ color:C.accent, margin:0, fontSize:14 }}>Editor commands</h3>
                  <Btn small variant="muted" onClick={()=>setShowHelp(false)}>Close</Btn>
                </div>
                {EDITOR_COMMANDS.map(c => (
                  <div key={c.cmd} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:`1px solid ${C.border}`, fontSize:12 }}>
                    <span style={{ color:C.text }}>{c.desc}</span>
                    <span style={{ color:C.accent, fontWeight:700 }}>{c.key}</span>
                  </div>
                ))}
                <p style={{ color:C.muted, fontSize:11, marginTop:12 }}>
                  No physical Ctrl key? Tap the <span style={{ color:C.accent }}>Ctrl</span> button under the editor,
                  then type the letter — it runs the matching command above. Tap <span style={{ color:C.accent }}>Alt</span>,
                  then tap the code, to drop a new cursor there.
                </p>
                <p style={{ color:C.muted, fontSize:11, marginTop:8 }}>
                  ERNX is fully offline: no network requests, no AI calls. Python, JavaScript and TypeScript run for
                  real through local interpreters; the other 17 languages preview literal print output only. Type
                  <span style={{ color:C.accent }}> help</span> or <span style={{ color:C.accent }}>help ctrl</span> in
                  the terminal for the full reference.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
