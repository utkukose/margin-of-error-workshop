// Sets the formulas of the deep layer in advance, so that the pages need no formula library.
//
//   npm install katex@0.19.1 && node tools/build/formulas.cjs
//
// Prof. Dr. Utku Kose, 2026. MIT License.
const katex=require('katex'),fs=require('fs'),path=require('path');
const ASSETS=path.join(__dirname,'..','..','docs','assets'),DIST=path.dirname(require.resolve('katex/package.json'))+'/dist';
const F={
 chi:['\\chi^2=\\sum_{i=1}^{10}\\frac{(G_i-B_i)^2}{B_i},\\qquad B_i=\\frac{n}{10},\\qquad \\mathrm{sd}=9','\\chi^2=\\sum_{i=1}^{10}\\frac{(O_i-E_i)^2}{E_i},\\qquad E_i=\\frac{n}{10},\\qquad \\mathrm{df}=9'],
 zinc:['P(x_1,\\dots,x_T)=\\prod_{t=1}^{T}P\\bigl(x_t\\mid x_{t-k},\\dots,x_{t-1}\\bigr)'],
 onegin:['\\hat P(\\text{ünlü}\\mid\\text{ünlü})=\\frac{1104}{8638}=0{,}128\\qquad \\hat P(\\text{ünlü}\\mid\\text{ünsüz})=\\frac{7534}{11362}=0{,}663','\\hat P(\\text{vowel}\\mid\\text{vowel})=\\frac{1104}{8638}=0.128\\qquad \\hat P(\\text{vowel}\\mid\\text{consonant})=\\frac{7534}{11362}=0.663'],
 ce:['H=-\\frac1T\\sum_{t=1}^{T}\\log_2 q\\bigl(x_t\\mid x_{<t}\\bigr),\\qquad \\text{perplexity}=2^{H}','H=-\\frac1T\\sum_{t=1}^{T}\\log_2 q\\bigl(x_t\\mid x_{<t}\\bigr),\\qquad \\text{perplexity}=2^{H}'],
 mle:['\\hat P(c\\mid h)=\\frac{N(h,c)}{N(h)}'],
 temp:['q_\\tau(x)=\\frac{q(x)^{1/\\tau}}{\\sum_{x\'}q(x\')^{1/\\tau}}'],
 capraz:['\\hat\\delta=\\tfrac12\\bigl(\\bar d_{\\text{Kuzey}}+\\bar d_{\\text{Güney}}\\bigr),\\qquad SE=\\tfrac12\\sqrt{\\frac{s_K^2}{n_K}+\\frac{s_G^2}{n_G}}','\\hat\\delta=\\tfrac12\\bigl(\\bar d_{\\text{North}}+\\bar d_{\\text{South}}\\bigr),\\qquad SE=\\tfrac12\\sqrt{\\frac{s_N^2}{n_N}+\\frac{s_S^2}{n_S}}'],
 bekle:['E[\\text{puan}]=p-c\\,(1-p)>0\\iff p>\\frac{c}{1+c}','E[\\text{score}]=p-c\\,(1-p)>0\\iff p>\\frac{c}{1+c}'],
 brier:['E\\bigl[(r-Y)^2\\bigr]=(r-q)^2+q(1-q)'],
 fwer:['P(\\text{en az bir yanlış alarm})=1-(1-\\alpha)^k,\\qquad k=20:\\;1-0{,}95^{20}=0{,}64','P(\\text{at least one false alarm})=1-(1-\\alpha)^k,\\qquad k=20:\\;1-0.95^{20}=0.64'],
 bonf:['\\alpha_{\\text{Bonferroni}}=\\frac{\\alpha}{k}=\\frac{0{,}05}{120}\\approx 0{,}0004','\\alpha_{\\text{Bonferroni}}=\\frac{\\alpha}{k}=\\frac{0.05}{120}\\approx 0.0004'],
 varm:['\\operatorname{Var}(\\bar x_m)=\\frac{\\sigma^2}{m}\\quad\\Rightarrow\\quad \\sigma_g\\approx\\frac{\\sigma_0}{m^{g/2}},\\qquad m=5:\\;27{,}5\\to12{,}3\\to5{,}5\\to2{,}5','\\operatorname{Var}(\\bar x_m)=\\frac{\\sigma^2}{m}\\quad\\Rightarrow\\quad \\sigma_g\\approx\\frac{\\sigma_0}{m^{g/2}},\\qquad m=5:\\;27.5\\to12.3\\to5.5\\to2.5'],
 mse:['\\operatorname{OKH}(\\hat\\theta)=\\underbrace{\\operatorname{yanlılık}^2}_{n\\text{ büyüse de azalmaz}}+\\underbrace{\\frac{\\sigma^2}{n}}_{\\text{hata payı yalnızca bunu içerir}}','\\operatorname{MSE}(\\hat\\theta)=\\underbrace{\\operatorname{bias}^2}_{\\text{does not shrink with }n}+\\underbrace{\\frac{\\sigma^2}{n}}_{\\text{what the margin sees}}'],
 ppi:['\\hat\\theta_{PP}=\\underbrace{\\frac1N\\sum_{i=1}^{N}f(\\tilde X_i)}_{\\text{YZ tahminleri}}+\\underbrace{\\frac1n\\sum_{j=1}^{n}\\bigl(Y_j-f(X_j)\\bigr)}_{\\text{düzeltme}}','\\hat\\theta_{PP}=\\underbrace{\\frac1N\\sum_{i=1}^{N}f(\\tilde X_i)}_{\\text{AI predictions}}+\\underbrace{\\frac1n\\sum_{j=1}^{n}\\bigl(Y_j-f(X_j)\\bigr)}_{\\text{correction}}'],
 ppise:['\\widehat{SE}^2=\\frac{\\hat\\sigma^2_{f}}{N}+\\frac{\\hat\\sigma^2_{Y-f}}{n}'],
 bayes:['\\frac{P(H_1\\mid D)}{P(H_0\\mid D)}=\\frac{P(D\\mid H_1)}{P(D\\mid H_0)}\\times\\frac{P(H_1)}{P(H_0)}'],
 saat:['P(\\text{25 sinyalin hepsi mesaide}\\mid\\text{kaynak gökyüzünde})=\\left(\\frac{45}{168}\\right)^{25}\\approx 5\\times10^{-15}','P(\\text{all 25 in office hours}\\mid\\text{sky})=\\left(\\frac{45}{168}\\right)^{25}\\approx 5\\times10^{-15}'],
 marj:['\\text{hata payı}=1{,}96\\,\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}','\\text{margin of error}=1.96\\,\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}']
};
const out={};for(const k in F){const r=t=>katex.renderToString(t,{output:'html',displayMode:true,throwOnError:true,strict:false});out[k]={tr:r(F[k][0]),en:r(F[k][1]||F[k][0])}}
fs.writeFileSync(ASSETS+'/js/formulas.js','/* Formulas of the deep layer, set in advance with KaTeX. */\nwindow.HP=window.HP||{};window.HP.F='+JSON.stringify(out)+';\n');
let css=fs.readFileSync(DIST+'/katex.min.css','utf8');
const keep=['AMS-Regular','Main-Bold','Main-BoldItalic','Main-Italic','Main-Regular','Math-Italic','Math-BoldItalic','Size1-Regular','Size2-Regular','Size3-Regular','Size4-Regular'];
css=css.replace(/@font-face\{[^}]*\}/g,b=>{const m=b.match(/KaTeX_([A-Za-z0-9]+-[A-Za-z]+)\.woff2/);if(!m||!keep.includes(m[1]))return'';return b.replace(/src:[^;}]+/,"src:url(../fonts/KaTeX_"+m[1]+".woff2) format('woff2')")});
fs.writeFileSync(ASSETS+'/css/katex.css',css);
for(const k of keep)fs.copyFileSync(DIST+'/fonts/KaTeX_'+k+'.woff2',ASSETS+'/fonts/KaTeX_'+k+'.woff2');
console.log(Object.keys(out).length,'formulas',JSON.stringify(out).length,'css',css.length);
