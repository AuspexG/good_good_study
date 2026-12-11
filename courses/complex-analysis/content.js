// 复变函数 复习 —— 依据：余家荣《复变函数》第五版（高等教育出版社）
// 记号与教材一致：Arg z 为多值辐角，arg z ∈ (-π, π] 为主值；Ln z 为多值对数，ln z 为主值。
COURSE({
  id: 'complex-analysis',
  title: '复变函数 复习',
  subtitle: '按教材八章梳理 · 定义 / 定理 / 公式 / 例题 / 自测',
  source: '余家荣《复变函数》第五版',
  macros: { '\\C': '\\mathbb{C}', '\\R': '\\mathbb{R}', '\\Z': '\\mathbb{Z}', '\\oC': '\\overline{\\mathbb{C}}' },
  chapters: [
/* ============================== 第一章 ============================== */
{
  id: 'ch1', num: '第一章', title: '复数及复平面',
  summary: R`复数的代数、几何表示，复球面与无穷远点，以及后续各章都要用到的平面点集拓扑语言（区域、曲线）。`,
  goals: [
    R`熟练在代数式 $x+iy$、三角式 $r(\cos\theta+i\sin\theta)$、指数式 $re^{i\theta}$ 之间转换`,
    R`会求模、辐角主值 $\arg z\in(-\pi,\pi]$，会用棣莫弗公式求乘方与开方`,
    R`理解扩充复平面 $\oC=\C\cup\{\infty\}$ 与复球面的对应`,
    R`能判断点集是否开集、区域、单连通区域，知道若尔当曲线的含义`,
  ],
  sections: [
    { title: '§1 复数及其几何表示', items: [
      { type: 'def', title: '复数与运算', body: R`复数 $z=x+iy$（$x,y\in\R$），$x=\Re z$ 为实部，$y=\Im z$ 为虚部，$i^2=-1$。复数全体 $\C$ 构成域（复数域），但<b>不能</b>像实数那样规定与运算相容的大小顺序。

共轭 $\bar z=x-iy$，有
$$\overline{z_1\pm z_2}=\bar z_1\pm\bar z_2,\quad \overline{z_1z_2}=\bar z_1\bar z_2,\quad z\bar z=|z|^2,\quad \Re z=\frac{z+\bar z}{2},\ \Im z=\frac{z-\bar z}{2i}.$$` },
      { type: 'def', title: '模与辐角', body: R`模 $|z|=\sqrt{x^2+y^2}$。$z\ne0$ 时，正实轴到向量 $z$ 的夹角 $\theta$ 称为辐角，全体记作
$$\Arg z=\theta+2k\pi\quad(k\in\Z).$$
其中满足 $-\pi<\alpha\le\pi$ 的唯一值称为<b>辐角主值</b>，记作 $\arg z$。$z=0$ 的辐角无定义。` },
      { type: 'formula', title: R`辐角主值的计算（$z=x+iy\neq0$）`, body: R`$$\arg z=\begin{cases}\arctan\dfrac yx,& x>0,\\[4pt] \arctan\dfrac yx+\pi,& x<0,\ y\ge0,\\[4pt] \arctan\dfrac yx-\pi,& x<0,\ y<0,\\[4pt] \pm\dfrac\pi2,& x=0,\ y\gtrless0.\end{cases}$$` },
      { type: 'formula', title: '三角式、指数式与棣莫弗公式', body: R`$$z=r(\cos\theta+i\sin\theta)=re^{i\theta},\qquad e^{i\theta}=\cos\theta+i\sin\theta.$$
$$z_1z_2=r_1r_2e^{i(\theta_1+\theta_2)},\qquad \frac{z_1}{z_2}=\frac{r_1}{r_2}e^{i(\theta_1-\theta_2)},\qquad z^n=r^ne^{in\theta}.$$
所以 $|z_1z_2|=|z_1||z_2|$，$\Arg(z_1z_2)=\Arg z_1+\Arg z_2$（作为集合相等）。` },
      { type: 'formula', title: 'n 次方根', body: R`$z=re^{i\theta}\ne0$ 的 $n$ 次方根恰有 $n$ 个：
$$\sqrt[n]z=\sqrt[n]r\,e^{i\frac{\theta+2k\pi}{n}},\qquad k=0,1,\dots,n-1,$$
它们是以原点为中心、半径 $\sqrt[n]r$ 的圆内接正 $n$ 边形的顶点。` },
      { type: 'formula', title: '三角不等式', body: R`$$\big||z_1|-|z_2|\big|\le|z_1\pm z_2|\le|z_1|+|z_2|.$$
$|z_1-z_2|$ 是两点间距离，这给 $\C$ 引入了与 $\R^2$ 相同的度量（拓扑）结构。` },
      { type: 'warn', title: '辐角的“加法”是集合等式', body: R`$\Arg(z_1z_2)=\Arg z_1+\Arg z_2$ 成立，但 $\arg(z_1z_2)=\arg z_1+\arg z_2$ <b>不一定</b>成立。例如 $z_1=z_2=-1$：$\arg z_1+\arg z_2=2\pi$，而 $\arg(z_1z_2)=\arg 1=0$。` },
      { type: 'def', title: '复球面与无穷远点', body: R`取与复平面切于原点的球面（复球面），以北极 $N$ 为投影中心作球极投影：平面上每点 $z$ 与球面上除 $N$ 外的点一一对应；$|z|\to\infty$ 时对应点趋于 $N$。规定 $N$ 对应一个理想点 <b>无穷远点</b> $\infty$，得扩充复平面 $\oC=\C\cup\{\infty\}$。

约定：$a\pm\infty=\infty\ (a\ne\infty)$，$a\cdot\infty=\infty\ (a\neq0)$，$a/0=\infty\ (a\ne0)$，$a/\infty=0\ (a\ne\infty)$；$\infty\pm\infty$、$0\cdot\infty$、$\infty/\infty$、$0/0$ 无意义。$\infty$ 的实部、虚部、辐角均无定义，$|\infty|=+\infty$。` },
      { type: 'example', title: R`求 $\sqrt[3]{-8}$ 的全部值`, body: R`写成指数式后用 $n$ 次方根公式。`, solution: R`$-8=8e^{i\pi}$，故
$$\sqrt[3]{-8}=2e^{i\frac{\pi+2k\pi}3},\quad k=0,1,2,$$
即 $1+\sqrt3\,i,\ -2,\ 1-\sqrt3\,i$。` },
      { type: 'example', title: R`化简 $(1+i)^{10}$，并求 $\arg\dfrac{1}{-1-i}$`, body: R`利用指数式。`, solution: R`$1+i=\sqrt2e^{i\pi/4}$，$(1+i)^{10}=2^5e^{i\,10\pi/4}=32e^{i\pi/2}=32i$。

$-1-i=\sqrt2e^{-3\pi i/4}$，所以 $\dfrac1{-1-i}=\dfrac1{\sqrt2}e^{3\pi i/4}$，$\arg=\dfrac{3\pi}4$（落在 $(-\pi,\pi]$ 内）。` },
      { type: 'example', title: '方程的几何意义', body: R`说明下列点集：(1) $|z-i|=|z+2|$；(2) $\Re\dfrac1z=\dfrac12$。`, solution: R`(1) 到 $i$ 与 $-2$ 距离相等，是连接这两点线段的垂直平分线：$(x)^2+(y-1)^2=(x+2)^2+y^2\Rightarrow 4x+2y+3=0$。

(2) $\Re\frac1z=\frac{x}{x^2+y^2}=\frac12\Rightarrow x^2+y^2-2x=0$，即圆 $|z-1|=1$ 去掉原点。` },
    ]},
    { title: '§2 复平面的拓扑', items: [
      { type: 'def', title: '邻域、内点、开集、闭集', body: R`$z_0$ 的 $\varepsilon$ 邻域 $\{z:|z-z_0|<\varepsilon\}$；去心邻域 $\{0<|z-z_0|<\varepsilon\}$。$\infty$ 的邻域为 $\{|z|>R\}\cup\{\infty\}$。

点集 $E$ 的内点：存在邻域含于 $E$；所有点都是内点的集合为<b>开集</b>。聚点（极限点）：任意邻域含 $E$ 中无穷多个点；包含全部聚点的集合为<b>闭集</b>。边界点：任意邻域既有属于 $E$ 的点又有不属于 $E$ 的点。有界集：含于某个圆盘 $|z|<R$ 内。有界闭集称为紧集。` },
      { type: 'def', title: '区域、闭区域', body: R`非空、<b>连通</b>（其中任意两点可用含于其中的折线连接）的<b>开集</b>称为区域。区域 $D$ 与其边界的并称为闭区域 $\bar D$。` },
      { type: 'def', title: '曲线、若尔当曲线、光滑曲线', body: R`连续映射 $z=z(t)=x(t)+iy(t),\ a\le t\le b$ 称为一条曲线。若 $t_1\ne t_2$（不同时为端点）时 $z(t_1)\ne z(t_2)$，则为<b>简单曲线（若尔当曲线）</b>；若再有 $z(a)=z(b)$，为简单闭曲线。若 $z'(t)$ 连续且不为零，称为光滑曲线；有限段光滑曲线连成的称分段光滑曲线。` },
      { type: 'thm', title: '若尔当曲线定理', body: R`任一简单闭曲线 $C$ 把平面分成两个区域：有界的内部 $I(C)$ 和无界的外部 $E(C)$，$C$ 是它们的公共边界。` },
      { type: 'def', title: '单连通与多连通区域', body: R`若区域 $D$ 内任一简单闭曲线的内部都含于 $D$，则称 $D$ 为<b>单连通区域</b>，否则为多连通区域。例如圆盘是单连通的，圆环 $1<|z|<2$ 与去心圆盘是多连通的。` },
      { type: 'note', title: '常见区域的复数写法', body: R`<ul><li>圆盘：$|z-a|<r$；圆环：$r<|z-a|<R$</li><li>半平面：$\Re z>0$，$\Im z>0$</li><li>角形域：$\alpha<\arg z<\beta$</li><li>带形域：$a<\Im z<b$</li></ul>` },
      { type: 'warn', title: '区域必须是开集', body: R`$|z|\le1$ 是闭区域而不是区域；$\{z:\Re z>0\}\cup\{z:\Re z<0\}$ 是开集但不连通，也不是区域。` },
    ]},
  ],
  quiz: [
    { q: R`求 $z=-\sqrt3-i$ 的模与辐角主值。`, a: R`$|z|=2$，$z$ 在第三象限，$\arg z=\arctan\frac{1}{\sqrt3}-\pi=-\frac{5\pi}6$。` },
    { q: R`$\arg(z_1z_2)=\arg z_1+\arg z_2$ 是否恒成立？`, a: R`不。只有右边落在 $(-\pi,\pi]$ 内才成立，例如 $z_1=z_2=-1$ 时左边为 $0$、右边为 $2\pi$。恒成立的是 $\Arg$ 的集合等式。` },
    { q: R`求 $z^4+1=0$ 的全部根。`, a: R`$z=e^{i(\pi+2k\pi)/4}$，$k=0,1,2,3$，即 $\frac{\pm1\pm i}{\sqrt2}$ 四个值。` },
    { q: R`$|z|=1$ 时，计算 $\left|\dfrac{z-a}{1-\bar a z}\right|$（$|a|\ne1$）。`, a: R`$=1$。因为 $|1-\bar az|=|\bar z-\bar a|\cdot|z|=|z-a|$（用 $z\bar z=1$）。` },
    { q: R`点集 $0<|z-1|<2$ 是不是区域？是否单连通？`, a: R`是区域（非空连通开集），但去掉了 $z=1$，是多连通（二连通）区域。` },
    { q: R`在扩充复平面中，$\infty$ 的邻域如何定义？$\infty\cdot 0$ 是否有意义？`, a: R`$\{|z|>R\}\cup\{\infty\}$；$0\cdot\infty$ 无意义。` },
    { q: R`曲线 $z=e^{it},\ 0\le t\le 4\pi$ 是不是简单闭曲线？`, a: R`不是。它绕单位圆两圈，$t$ 与 $t+2\pi$ 对应同一点，不满足简单性。` },
  ],
},
/* ============================== 第二章 ============================== */
{
  id: 'ch2', num: '第二章', title: '复变函数',
  summary: R`复变函数的极限、连续与导数；用柯西–黎曼条件刻画解析性；建立指数、对数、幂、三角函数等初等函数，重点理解多值函数及其单值分支。`,
  goals: [
    R`会用柯西–黎曼方程判断可导与解析，并求导数`,
    R`区分“在一点可导”与“在一点解析”`,
    R`掌握 $e^z$ 的周期性、$\Ln z$ 与 $z^\alpha$ 的多值性及主值计算`,
    R`知道 $\sin z,\cos z$ 在复数域中无界`,
  ],
  sections: [
    { title: '§1 解析函数', items: [
      { type: 'def', title: '复变函数、极限与连续', body: R`$w=f(z)=u(x,y)+iv(x,y)$。$\lim_{z\to z_0}f(z)=A$ 指：$\forall\varepsilon>0,\exists\delta>0$，当 $0<|z-z_0|<\delta$ 时 $|f(z)-A|<\varepsilon$。$z$ 可沿<b>任意方向</b>趋于 $z_0$。

$\lim f=A=a+ib\iff \lim u=a$ 且 $\lim v=b$；$f$ 连续 $\iff u,v$ 都连续。有界闭集上的连续函数有界、模取到最值、一致连续。` },
      { type: 'def', title: '导数与解析函数', body: R`$$f'(z_0)=\lim_{\Delta z\to0}\frac{f(z_0+\Delta z)-f(z_0)}{\Delta z}.$$
若 $f$ 在区域 $D$ 内处处可导，称 $f$ 在 $D$ 内<b>解析</b>（全纯）。$f$ 在点 $z_0$ 解析，指它在 $z_0$ 的某邻域内可导。不解析的点称为奇点。` },
      { type: 'thm', title: '柯西–黎曼条件（可导的充要条件）', body: R`$f=u+iv$ 在 $z=x+iy$ 可导 $\iff$ $u,v$ 在 $(x,y)$ 可微，且满足
$$\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad \frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}.$$
此时 $$f'(z)=u_x+iv_x=v_y-iu_y.$$
常用充分条件：$u,v$ 的四个一阶偏导在 $D$ 内连续且满足 C–R 方程 $\Rightarrow$ $f$ 在 $D$ 内解析。`, solution: R`思路：可导 $\Rightarrow$ 让 $\Delta z$ 分别沿实轴和虚轴趋于 0，两个极限 $u_x+iv_x$ 与 $\frac{1}{i}(u_y+iv_y)$ 必须相等，即得 C–R 方程；反过来由 $u,v$ 可微写出增量，用 C–R 方程合并成 $(u_x+iv_x)\Delta z+o(|\Delta z|)$。` },
      { type: 'formula', title: '极坐标形式的 C–R 方程', body: R`$z=re^{i\theta}$ 时：$$\frac{\partial u}{\partial r}=\frac1r\frac{\partial v}{\partial\theta},\qquad \frac{\partial v}{\partial r}=-\frac1r\frac{\partial u}{\partial\theta},\qquad f'(z)=\frac{r}{z}\Big(\frac{\partial u}{\partial r}+i\frac{\partial v}{\partial r}\Big).$$` },
      { type: 'note', title: '求导法则', body: R`和、差、积、商、复合、反函数的求导法则与实变量相同；$(z^n)'=nz^{n-1}$。多项式在全平面解析，有理函数在分母不为零处解析。` },
      { type: 'example', title: R`判断 $f(z)=|z|^2$、$\bar z$、$x^2+iy^2$ 的可导性与解析性`, body: R`用 C–R 方程逐个检查。`, solution: R`<ul><li>$|z|^2$：$u=x^2+y^2,v=0$，C–R 要求 $2x=0,2y=0$，只在 $z=0$ 可导，处处不解析。</li><li>$\bar z$：$u=x,v=-y$，$u_x=1\ne v_y=-1$，处处不可导。</li><li>$x^2+iy^2$：$u_x=2x,v_y=2y,u_y=0=-v_x$，只在直线 $y=x$ 上可导，$f'(z)=2x$；直线不含任何开集，故处处不解析。</li></ul>` },
      { type: 'example', title: R`已知 $u=x^2-y^2+xy$，求解析函数 $f=u+iv$ 使 $f(0)=0$`, body: R`利用 C–R 方程求共轭调和函数。`, solution: R`$v_y=u_x=2x+y\Rightarrow v=2xy+\frac{y^2}2+\varphi(x)$；$v_x=2y+\varphi'(x)=-u_y=2y-x\Rightarrow\varphi=-\frac{x^2}{2}+C$。

$f=(x^2-y^2+xy)+i\big(2xy+\frac{y^2-x^2}2+C\big)$。令 $y=0$：$f=x^2-\frac{i}{2}x^2+iC$，所以 $f(z)=\big(1-\frac i2\big)z^2+iC$，由 $f(0)=0$ 得 $C=0$。` },
      { type: 'warn', title: '可导 ≠ 解析', body: R`函数可以在一点（甚至一条曲线上）可导而处处不解析。解析是“一个开集上”的性质。` },
    ]},
    { title: '§2 初等函数', items: [
      { type: 'def', title: '指数函数', body: R`$$e^z=e^x(\cos y+i\sin y).$$ 性质：全平面解析，$(e^z)'=e^z$；$e^{z_1+z_2}=e^{z_1}e^{z_2}$；$|e^z|=e^x$，$\Arg e^z=y+2k\pi$；$e^z\neq0$；以 $2\pi i$ 为周期：$e^{z+2\pi i}=e^z$。$\lim_{z\to\infty}e^z$ 不存在。` },
      { type: 'def', title: '多值函数与单值分支（辐角函数）', body: R`$\Arg z$ 在 $\C\setminus\{0\}$ 上是无穷多值函数。若区域 $D$ 中能从 $\Arg z$ 选出一个连续的单值函数，称为一个<b>单值连续分支</b>。例如在沿负实轴割开的平面 $\C\setminus(-\infty,0]$ 内，$\arg z$ 是一个分支，其余分支为 $\arg z+2k\pi$。

绕原点一周，$\Arg z$ 的连续变化增加 $2\pi$，所以在包含绕原点闭曲线的区域内选不出单值分支；$0$ 与 $\infty$ 是 $\Arg z$ 的<b>支点</b>。` },
      { type: 'def', title: '对数函数', body: R`满足 $e^w=z\ (z\neq0)$ 的 $w$ 称为 $z$ 的对数：
$$\Ln z=\ln|z|+i\Arg z=\ln z+2k\pi i\quad(k\in\Z),$$
主值 $\ln z=\ln|z|+i\arg z$。在 $\C\setminus(-\infty,0]$ 中各分支解析，且 $(\Ln z)'=\dfrac1z$。$\Ln(z_1z_2)=\Ln z_1+\Ln z_2$、$\Ln\frac{z_1}{z_2}=\Ln z_1-\Ln z_2$ 按集合理解成立。` },
      { type: 'def', title: '幂函数', body: R`$z\neq0$，$\alpha$ 为复常数：
$$z^\alpha=e^{\alpha\Ln z}=e^{\alpha\ln z}\,e^{2k\pi i\alpha}.$$
<ul><li>$\alpha=n$ 为整数：单值。</li><li>$\alpha=p/q$ 为既约分数：恰有 $q$ 个值（$q$ 次方根）。</li><li>$\alpha$ 为无理数或非实数：无穷多值。</li></ul>各分支在 $\C\setminus(-\infty,0]$ 内解析，$(z^\alpha)'=\alpha z^{\alpha}/z$（取同一分支）。` },
      { type: 'def', title: '三角函数与双曲函数', body: R`$$\cos z=\frac{e^{iz}+e^{-iz}}2,\qquad \sin z=\frac{e^{iz}-e^{-iz}}{2i},\qquad \cosh z=\frac{e^z+e^{-z}}2,\ \sinh z=\frac{e^z-e^{-z}}2.$$
全平面解析，$(\sin z)'=\cos z$，以 $2\pi$ 为周期，和角公式、$\sin^2z+\cos^2z=1$ 照旧成立。零点仍只有 $\sin z=0\iff z=k\pi$，$\cos z=0\iff z=k\pi+\frac\pi2$。但它们<b>无界</b>：$\cos iy=\cosh y\to\infty$。` },
      { type: 'formula', title: '常用计算式', body: R`$$\sin(x+iy)=\sin x\cosh y+i\cos x\sinh y,\qquad \cos(x+iy)=\cos x\cosh y-i\sin x\sinh y,$$ $$|\sin z|^2=\sin^2x+\sinh^2y,\qquad \cos iz=\cosh z,\ \sin iz=i\sinh z.$$` },
      { type: 'example', title: R`计算 $\ln(-1)$、$\Ln(-1)$、$i^i$、$1^{\sqrt2}$`, body: R`按定义计算。`, solution: R`$\ln(-1)=\ln1+i\pi=\pi i$；$\Ln(-1)=(2k+1)\pi i$。

$i^i=e^{i\Ln i}=e^{i\cdot i(\frac\pi2+2k\pi)}=e^{-\frac\pi2-2k\pi}$，全是正实数，主值 $e^{-\pi/2}$。

$1^{\sqrt2}=e^{\sqrt2\cdot 2k\pi i}$，无穷多个值，都在单位圆上（并非只有 1）。` },
      { type: 'example', title: R`解方程 $\sin z=2$`, body: R`化为关于 $e^{iz}$ 的二次方程。`, solution: R`令 $t=e^{iz}$：$t-\frac1t=4i\Rightarrow t^2-4it-1=0\Rightarrow t=(2\pm\sqrt3)i$。
$$z=-i\Ln\big((2\pm\sqrt3)i\big)=\frac\pi2+2k\pi-i\ln(2\pm\sqrt3).$$` },
      { type: 'warn', title: '多值函数的常见陷阱', body: R`<ul><li>$\Ln z^2\neq 2\Ln z$（左边 $\{2\ln|z|+i(2\arg z+2k\pi)\}$ 比右边 $\{2\ln|z|+i(2\arg z+4k\pi)\}$ 多）。</li><li>$e^z$ 不是单射，因此 $\Ln$ 多值；$|e^z|=e^{\Re z}$ 而不是 $e^{|z|}$。</li><li>“$|\sin z|\le1$”在复数域中不成立。</li></ul>` },
    ]},
  ],
  quiz: [
    { q: R`$f(z)=\bar z\,z^2$ 在何处可导？在何处解析？`, a: R`$f=|z|^2z=(x^2+y^2)(x+iy)$，C–R 方程只在 $z=0$ 成立，所以仅在 $z=0$ 可导，处处不解析。` },
    { q: R`若 $f$ 在区域 $D$ 内解析且 $f'(z)\equiv0$，则 $f$ 是什么？`, a: R`常数。因为 $u_x=u_y=v_x=v_y=0$，且区域连通。` },
    { q: R`若 $f$ 在区域内解析且 $|f|$ 为常数，证明 $f$ 为常数的思路？`, a: R`$u^2+v^2=c$，对 $x,y$ 求偏导并用 C–R 方程得线性方程组 $uu_x-vu_y=0,\ vu_x+uu_y=0$，系数行列式 $u^2+v^2$；若 $c\ne0$ 则 $u_x=u_y=0$，同理 $v$ 也是常数。` },
    { q: R`计算 $\ln(1-i)$。`, a: R`$\ln\sqrt2-\frac{\pi}{4}i=\frac12\ln2-\frac\pi4 i$。` },
    { q: R`$(-1)^{1/3}$ 有几个值？分别是什么？`, a: R`3 个：$e^{i(\pi+2k\pi)/3}$，即 $\frac12\pm\frac{\sqrt3}2i$ 与 $-1$。` },
    { q: R`$e^z=1+\sqrt3 i$ 的解是什么？`, a: R`$z=\Ln(1+\sqrt3i)=\ln2+i\big(\frac\pi3+2k\pi\big)$。` },
    { q: R`$\cos z$ 在复平面上是否有界？举例说明。`, a: R`无界。$\cos(iy)=\cosh y\to+\infty\ (y\to\infty)$。` },
    { q: R`$e^z$ 的周期是什么？$e^z=e^w$ 能否推出 $z=w$？`, a: R`周期 $2\pi i$；只能推出 $z=w+2k\pi i$。` },
  ],
},
/* ============================== 第三章 ============================== */
{
  id: 'ch3', num: '第三章', title: '复变函数的积分',
  summary: R`复积分的定义与估计；柯西积分定理（解析函数沿闭曲线积分为零）及其推广；柯西积分公式与高阶导数公式，以及由此推出的柯西不等式、刘维尔定理、代数基本定理和莫雷拉定理。本章是全书的核心。`,
  goals: [
    R`会用参数化计算复积分，会用长大不等式估计积分`,
    R`牢记 $\oint_{|z-a|=r}(z-a)^{n}dz$ 的结果`,
    R`准确叙述柯西定理及其条件，会用复合闭路定理处理多个奇点`,
    R`熟练用柯西积分公式与高阶导数公式计算积分`,
    R`理解“解析 ⇒ 无穷次可导”，会用刘维尔定理`,
  ],
  sections: [
    { title: '§1 柯西定理', items: [
      { type: 'def', title: '复积分', body: R`$C$ 为分段光滑有向曲线，$f$ 在 $C$ 上连续，$\int_Cf(z)dz$ 定义为积分和的极限。它可化为两个实线积分：
$$\int_Cf\,dz=\int_C(u\,dx-v\,dy)+i\int_C(v\,dx+u\,dy).$$
若 $C:z=z(t),\ a\le t\le b$，则 $$\int_Cf(z)dz=\int_a^bf(z(t))z'(t)\,dt.$$` },
      { type: 'formula', title: '最重要的积分', body: R`$C$ 为以 $a$ 为圆心的圆周 $|z-a|=r$，正向（逆时针），$n\in\Z$：
$$\oint_C\frac{dz}{(z-a)^{n}}=\begin{cases}2\pi i,&n=1,\\0,&n\ne1.\end{cases}$$` },
      { type: 'thm', title: '长大不等式（积分估计）', body: R`若在 $C$ 上 $|f(z)|\le M$，$C$ 的长度为 $L$，则 $$\Big|\int_Cf(z)dz\Big|\le\int_C|f(z)||dz|\le ML.$$` },
      { type: 'thm', title: '柯西积分定理', body: R`设 $f$ 在单连通区域 $D$ 内解析，则对 $D$ 内任一（分段光滑）闭曲线 $C$，$$\oint_Cf(z)dz=0.$$
等价说法：积分与路径无关，$F(z)=\int_{z_0}^zf(\zeta)d\zeta$ 是 $f$ 在 $D$ 内的原函数（$F'=f$），且 $\int_{z_1}^{z_2}f\,dz=F(z_2)-F(z_1)$ 对任一原函数成立。

推论：若 $f$ 在简单闭曲线 $C$ 及其内部解析（或在 $\bar D$ 上连续、$D$ 内解析），则 $\oint_Cf\,dz=0$。`, solution: R`教材的证明路线：先证三角形周线上积分为零（古尔萨（Goursat）方法：反复四等分三角形，用嵌套闭集与可导定义估计），再推到多边形、构造原函数，最后对一般曲线用折线逼近。只需 $f$ 可导，不需要 $f'$ 连续。` },
      { type: 'thm', title: '复合闭路定理（多连通区域）', body: R`设 $C$ 为简单闭曲线，$C_1,\dots,C_n$ 是 $C$ 内部互不相交、互不包含的简单闭曲线，$f$ 在由它们围成的多连通闭区域上解析，则
$$\oint_Cf\,dz=\sum_{k=1}^n\oint_{C_k}f\,dz\qquad(\text{全部取逆时针方向}).$$
特别地（闭路变形原理）：解析区域内连续变形积分路径，只要不越过奇点，积分值不变。` },
      { type: 'example', title: R`计算 $\int_C\bar z\,dz$，$C$ 分别为 (1) 从 0 到 $1+i$ 的直线段；(2) 正向单位圆`, body: R`$\bar z$ 不解析，需直接参数化。`, solution: R`(1) $z=(1+i)t$：$\int_0^1(1-i)t(1+i)dt=2\cdot\frac12=1$。

(2) $z=e^{i\theta}$：$\int_0^{2\pi}e^{-i\theta}ie^{i\theta}d\theta=2\pi i$。（也可用 $\bar z=1/z$ 在单位圆上。）积分非零说明 $\bar z$ 没有原函数。` },
      { type: 'example', title: R`计算 $\displaystyle\oint_{|z|=2}\frac{dz}{z^2-1}$`, body: R`被积函数在圆内有两个奇点 $\pm1$。`, solution: R`$\dfrac{1}{z^2-1}=\dfrac12\Big(\dfrac1{z-1}-\dfrac1{z+1}\Big)$，由基本积分，$\oint=\frac12(2\pi i-2\pi i)=0$。` },
      { type: 'warn', title: '柯西定理的条件', body: R`单连通（或闭曲线内部无奇点）不能省：$\frac1z$ 在 $0<|z|<2$ 内解析，但 $\oint_{|z|=1}\frac{dz}z=2\pi i\neq0$。` },
    ]},
    { title: '§2 柯西公式', items: [
      { type: 'thm', title: '柯西积分公式', body: R`设 $f$ 在简单闭曲线 $C$ 及其内部 $D$ 上解析（或在 $\bar D$ 上连续、$D$ 内解析），$C$ 取正向，则对 $z\in D$：
$$f(z)=\frac1{2\pi i}\oint_C\frac{f(\zeta)}{\zeta-z}d\zeta.$$
解析函数在区域内部的值完全由边界值决定。取 $C$ 为圆周得<b>平均值公式</b> $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+re^{i\theta})d\theta$。` },
      { type: 'thm', title: '高阶导数公式', body: R`在同样条件下，$f$ 在 $D$ 内有任意阶导数，且
$$f^{(n)}(z)=\frac{n!}{2\pi i}\oint_C\frac{f(\zeta)}{(\zeta-z)^{n+1}}d\zeta,\qquad n=1,2,\dots$$
所以<b>解析函数的导数仍解析</b>，$u,v$ 有任意阶连续偏导数。` },
      { type: 'thm', title: '柯西不等式', body: R`$f$ 在 $|z-a|\le R$ 上解析，在 $|z-a|=R$ 上 $|f|\le M$，则 $$|f^{(n)}(a)|\le\frac{n!\,M}{R^n}.$$` },
      { type: 'thm', title: '刘维尔定理', body: R`在整个复平面上解析（整函数）且有界的函数必为常数。`, solution: R`由柯西不等式 $|f'(a)|\le M/R$，令 $R\to\infty$ 得 $f'(a)=0$ 对所有 $a$ 成立。` },
      { type: 'thm', title: '代数基本定理', body: R`$n\ (\ge1)$ 次复系数多项式 $P(z)$ 在复平面上至少有一个零点，从而恰有 $n$ 个零点（计重数）。`, solution: R`若 $P$ 无零点，则 $1/P$ 是整函数，且 $z\to\infty$ 时 $1/P\to0$，因而有界，由刘维尔定理为常数，矛盾。` },
      { type: 'thm', title: '莫雷拉定理（柯西定理的逆）', body: R`若 $f$ 在区域 $D$ 内连续，且对 $D$ 内任一（含于 $D$ 中的三角形边界或）简单闭曲线 $C$ 都有 $\oint_Cf\,dz=0$，则 $f$ 在 $D$ 内解析。`, solution: R`思路：在 $D$ 内每个圆盘上 $F(z)=\int_{z_0}^z f$ 与路径无关且 $F'=f$，于是 $F$ 解析；解析函数的导数仍解析，故 $f$ 解析。` },
      { type: 'note', title: '解析的等价刻画（到第三章为止）', body: R`$f$ 在区域 $D$ 内解析 $\iff$ $u,v$ 可微且满足 C–R 方程 $\iff$ $f$ 连续且沿任意（局部）闭曲线积分为零 $\iff$ （第四章）$f$ 在每点附近可展成幂级数。` },
      { type: 'example', title: R`计算 $\displaystyle\oint_{|z|=2}\frac{e^z}{z(z-1)^2}dz$`, body: R`两个奇点 $0$ 与 $1$（二阶）都在圆内，用复合闭路分开后分别用柯西公式与高阶导数公式。`, solution: R`在 $0$ 附近：$\oint_{C_1}\frac{e^z/(z-1)^2}{z}dz=2\pi i\cdot\frac{e^0}{1}=2\pi i$。

在 $1$ 附近：$\oint_{C_2}\frac{e^z/z}{(z-1)^2}dz=2\pi i\Big(\frac{e^z}{z}\Big)'\Big|_{z=1}=2\pi i\cdot\frac{e^z(z-1)}{z^2}\Big|_{z=1}=0$。

所以原积分 $=2\pi i$。` },
      { type: 'example', title: R`计算 $\displaystyle\oint_{|z|=1}\frac{\cos z}{z^3}dz$`, body: R`高阶导数公式，$n=2$。`, solution: R`$\oint\frac{\cos z}{z^3}dz=\frac{2\pi i}{2!}(\cos z)''\big|_{0}=\pi i\cdot(-1)=-\pi i$。` },
      { type: 'warn', title: R`高阶导数公式里的 $n!$`, body: R`$\oint\frac{f(\zeta)}{(\zeta-z)^{n+1}}d\zeta=\frac{2\pi i}{n!}f^{(n)}(z)$：分母指数是 $n+1$，系数是 $n!$ 而不是 $(n+1)!$。` },
    ]},
  ],
  quiz: [
    { q: R`$\oint_{|z-1|=1}\dfrac{dz}{(z-1)^3}=?$`, a: R`$0$（$n=3\neq1$）。` },
    { q: R`$\oint_{|z|=3}\dfrac{\sin z}{z-\pi/2}dz=?$`, a: R`$2\pi i\sin\frac\pi2=2\pi i$。` },
    { q: R`$\oint_{|z|=1}\dfrac{e^z}{z^{n+1}}dz=?$`, a: R`$\frac{2\pi i}{n!}$。` },
    { q: R`$\int_0^{i}z\cos z\,dz=?$（$\cos$ 整函数，可用原函数）`, a: R`原函数 $z\sin z+\cos z$，结果 $i\sin i+\cos i-1=-\sinh1+\cosh1-1=e^{-1}-1$。` },
    { q: R`估计 $\left|\displaystyle\int_C\frac{dz}{z^2}\right|$，$C$ 为从 $i$ 到 $2+i$ 的线段。`, a: R`在 $C$ 上 $|z|\ge1$，长度 2，故 $\le 2$。（实际可用原函数 $-1/z$ 精确计算。）` },
    { q: R`若整函数 $f$ 满足 $\Re f(z)\le 0$，$f$ 是否为常数？`, a: R`是。$g=e^{f}$ 为整函数且 $|g|=e^{\Re f}\le1$，由刘维尔定理 $g$ 为常数，从而 $f$ 为常数。` },
    { q: R`如果 $f$ 在区域内解析，那么 $f'$ 在该区域内是否一定连续？`, a: R`一定。由高阶导数公式，$f'$ 本身也解析。` },
    { q: R`$\oint_{|z|=2}\dfrac{dz}{z^2(z-3)}=?$`, a: R`只有 $0$ 在圆内：$2\pi i\Big(\frac{1}{z-3}\Big)'\Big|_0=2\pi i\cdot\Big(-\frac{1}{9}\Big)=-\frac{2\pi i}{9}$。` },
  ],
},
/* ============================== 第四章 ============================== */
{
  id: 'ch4', num: '第四章', title: '级数',
  summary: R`复数项级数与函数项级数、幂级数的收敛性；解析函数的泰勒展开、零点与唯一性定理；圆环内的洛朗展开，孤立奇点的分类（含无穷远点）以及整函数、亚纯函数的概念。`,
  goals: [
    R`会求幂级数的收敛半径（比值法、根值法、柯西–阿达马公式）`,
    R`熟记 $e^z,\sin z,\cos z,\frac1{1-z},\ln(1+z)$ 的泰勒展开`,
    R`会在指定圆环内求洛朗展开`,
    R`会用三种方法判断孤立奇点类型（可去、极点及阶数、本性）`,
    R`理解零点孤立性与唯一性定理`,
  ],
  sections: [
    { title: '§1 级数和序列的基本性质', items: [
      { type: 'def', title: '复数项级数', body: R`$\sum z_n$（$z_n=x_n+iy_n$）收敛 $\iff \sum x_n,\sum y_n$ 都收敛。必要条件：$z_n\to0$。若 $\sum|z_n|$ 收敛则称绝对收敛，绝对收敛必收敛，且可任意重排、可作柯西乘积。` },
      { type: 'def', title: '一致收敛与魏尔斯特拉斯判别法', body: R`$\sum f_n(z)$ 在集合 $E$ 上一致收敛：部分和 $S_n$ 与和函数之差的上确界趋于 0。<b>M 判别法</b>：若 $|f_n(z)|\le M_n$ 且 $\sum M_n<\infty$，则在 $E$ 上绝对且一致收敛。一致收敛的连续函数级数，和函数连续，并可逐项积分。` },
      { type: 'thm', title: '魏尔斯特拉斯定理（解析函数项级数）', body: R`若 $f_n$ 在区域 $D$ 内解析，$\sum f_n$ 在 $D$ 内<b>内闭一致收敛</b>（在每个紧子集上一致收敛）于 $f$，则 $f$ 在 $D$ 内解析，且可逐项求任意阶导数：$f^{(k)}=\sum f_n^{(k)}$，后者在 $D$ 内也内闭一致收敛。` },
      { type: 'thm', title: '阿贝尔定理与收敛半径', body: R`若 $\sum c_n(z-a)^n$ 在 $z_1$ 处收敛，则在 $|z-a|<|z_1-a|$ 内绝对收敛，且在更小的闭圆上一致收敛。因此存在收敛半径 $R\in[0,+\infty]$：$|z-a|<R$ 内绝对收敛，$|z-a|>R$ 时发散；在圆周上可能收敛也可能发散。` },
      { type: 'formula', title: '收敛半径的计算', body: R`$$\frac1R=\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_n}\right|\quad\text{或}\quad\frac1R=\lim_{n\to\infty}\sqrt[n]{|c_n|}\quad\Big(\text{一般用}\ \frac1R=\varlimsup_{n\to\infty}\sqrt[n]{|c_n|}\Big).$$
幂级数在收敛圆内的和函数解析，可逐项求导、逐项积分，收敛半径不变。` },
      { type: 'example', title: R`求收敛半径：(1) $\sum\frac{z^n}{n^2}$；(2) $\sum n!z^n$；(3) $\sum\frac{z^n}{n!}$；(4) $\sum 2^nz^{2n}$`, body: R`比值法 / 根值法，注意 (4) 缺项。`, solution: R`(1) $R=1$（且在 $|z|=1$ 上处处绝对收敛）；(2) $R=0$；(3) $R=\infty$；(4) 看作 $\sum (2z^2)^n$，收敛 $\iff |2z^2|<1$，$R=\frac1{\sqrt2}$。` },
    ]},
    { title: '§2 泰勒展式', items: [
      { type: 'thm', title: '泰勒定理', body: R`$f$ 在圆盘 $|z-a|<R$ 内解析，则
$$f(z)=\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(z-a)^n,\qquad |z-a|<R,$$
展式唯一。收敛半径至少等于 $a$ 到 $f$ 最近奇点的距离（实际上恰好等于这一距离，若 $f$ 不能解析延拓到更大的圆）。` },
      { type: 'formula', title: R`常用泰勒展开（在 $z=0$）`, body: R`$$e^z=\sum_{n=0}^\infty\frac{z^n}{n!}\ (|z|<\infty),\qquad \frac1{1-z}=\sum_{n=0}^\infty z^n\ (|z|<1),$$
$$\sin z=\sum_{n=0}^\infty\frac{(-1)^nz^{2n+1}}{(2n+1)!},\qquad \cos z=\sum_{n=0}^\infty\frac{(-1)^nz^{2n}}{(2n)!}\ (|z|<\infty),$$
$$\ln(1+z)=\sum_{n=1}^\infty\frac{(-1)^{n-1}z^n}{n}\ (|z|<1),\qquad (1+z)^\alpha=\sum_{n=0}^\infty\binom{\alpha}{n}z^n\ (|z|<1,\ \text{主值分支}).$$` },
      { type: 'note', title: '间接展开法', body: R`很少直接求 $f^{(n)}(a)$。常用：代换（$\frac{1}{1+z^2}=\sum(-1)^nz^{2n}$）、逐项求导/积分（$\frac{1}{(1-z)^2}=\sum nz^{n-1}$）、部分分式、乘法与待定系数（如 $\tan z$）。` },
      { type: 'def', title: '零点及其阶', body: R`$f(a)=0$ 且 $f$ 在 $a$ 解析。若 $f(a)=f'(a)=\cdots=f^{(m-1)}(a)=0,\ f^{(m)}(a)\ne0$，称 $a$ 为 $m$ 阶零点，等价于 $$f(z)=(z-a)^m\varphi(z),\quad \varphi\ \text{在}\ a\ \text{解析且}\ \varphi(a)\neq0.$$` },
      { type: 'thm', title: '零点的孤立性', body: R`若 $f$ 在区域 $D$ 内解析且不恒为零，则 $f$ 的每个零点都是孤立的（有一个去心邻域内无其他零点）。` },
      { type: 'thm', title: '唯一性定理', body: R`设 $f,g$ 在区域 $D$ 内解析。若在 $D$ 内一个以 $D$ 中某点为聚点的点集上 $f=g$（例如在一小段曲线上，或在序列 $z_n\to z_0\in D$ 上），则在 $D$ 内 $f\equiv g$。

应用：实函数恒等式（如 $\sin^2x+\cos^2x=1$）可直接推广到复数。` },
      { type: 'example', title: R`把 $f(z)=\dfrac{1}{z^2-3z+2}$ 在 $z=0$ 展开，并指出收敛半径`, body: R`部分分式后分别用几何级数。`, solution: R`$f=\frac1{z-2}-\frac1{z-1}=\frac1{1-z}-\frac12\cdot\frac1{1-z/2}=\sum_{n=0}^\infty\Big(1-\frac1{2^{n+1}}\Big)z^n$，$|z|<1$。离 0 最近的奇点为 $z=1$，故 $R=1$。` },
      { type: 'example', title: R`是否存在在 $z=0$ 解析的 $f$，使 $f\big(\frac1n\big)=f\big(-\frac1n\big)=\frac1{n^3}$？`, body: R`用唯一性定理。`, solution: R`若存在，由 $f(\frac1n)=\frac1{n^3}$ 及唯一性定理，$f(z)\equiv z^3$；但 $f(-\frac1n)=-\frac1{n^3}\neq\frac1{n^3}$，矛盾。故不存在。` },
      { type: 'warn', title: '实分析的反例不再成立', body: R`实函数 $e^{-1/x^2}$ 在 0 处各阶导数为 0 却不恒为 0，但复解析函数不会这样：若 $f$ 在区域内某点各阶导数全为 0，则 $f\equiv0$。` },
    ]},
    { title: '§3 洛朗展式', items: [
      { type: 'thm', title: '洛朗定理', body: R`$f$ 在圆环 $r<|z-a|<R$ 内解析，则
$$f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,\qquad c_n=\frac{1}{2\pi i}\oint_{|\zeta-a|=\rho}\frac{f(\zeta)}{(\zeta-a)^{n+1}}d\zeta,$$
展式唯一。$\sum_{n\ge0}$ 部分称正则部分（解析部分），$\sum_{n<0}$ 部分称主要部分。` },
      { type: 'def', title: '孤立奇点及其分类', body: R`若 $f$ 在 $0<|z-a|<\delta$ 内解析而在 $a$ 不解析，$a$ 称为孤立奇点。按洛朗展式的主要部分分类：
<table><tr><th>类型</th><th>主要部分</th><th>$\lim_{z\to a}f(z)$</th></tr>
<tr><td>可去奇点</td><td>无</td><td>有限</td></tr>
<tr><td>$m$ 阶极点</td><td>有限项，最低次 $(z-a)^{-m}$</td><td>$\infty$</td></tr>
<tr><td>本性奇点</td><td>无穷多项</td><td>不存在（也不是 $\infty$）</td></tr></table>` },
      { type: 'thm', title: '判别极点阶数的常用方法', body: R`<ul><li>$a$ 为 $f$ 的 $m$ 阶极点 $\iff f(z)=\dfrac{\varphi(z)}{(z-a)^m}$，$\varphi$ 在 $a$ 解析且 $\varphi(a)\neq0$。</li><li>$\iff$ $a$ 是 $\dfrac1f$ 的 $m$ 阶零点。</li><li>若 $a$ 是 $P$ 的 $k$ 阶零点、$Q$ 的 $l$ 阶零点，则对 $P/Q$：$k\ge l$ 时可去，$k<l$ 时为 $l-k$ 阶极点。</li></ul>` },
      { type: 'thm', title: '黎曼定理与魏尔斯特拉斯（索霍茨基）定理', body: R`<b>黎曼</b>：$f$ 在 $a$ 的去心邻域内有界 $\Rightarrow$ $a$ 为可去奇点。

<b>魏尔斯特拉斯</b>：若 $a$ 为本性奇点，则对任意 $A\in\oC$，存在 $z_n\to a$ 使 $f(z_n)\to A$（在 $a$ 的任意去心邻域内 $f$ 的值在 $\C$ 中稠密）。` },
      { type: 'def', title: '无穷远点作为孤立奇点', body: R`若 $f$ 在 $R<|z|<\infty$ 内解析，令 $t=1/z$，按 $g(t)=f(1/t)$ 在 $t=0$ 的类型定义 $\infty$ 的类型。等价地看 $f$ 在 $|z|>R$ 内的洛朗展式：正幂部分为主要部分。
<ul><li>无正幂项：可去；</li><li>最高正幂为 $z^m$：$m$ 阶极点；</li><li>无穷多正幂项：本性奇点。</li></ul>例：多项式 $P_n$ 以 $\infty$ 为 $n$ 阶极点；$e^z,\sin z$ 以 $\infty$ 为本性奇点。` },
      { type: 'def', title: '整函数与亚纯函数', body: R`在全平面解析的函数称为<b>整函数</b>：若 $\infty$ 为可去奇点则为常数（刘维尔）；为 $m$ 阶极点则为 $m$ 次多项式；为本性奇点则称超越整函数（如 $e^z$）。

在全平面除极点外解析的函数称为<b>亚纯函数</b>。在扩充平面上只有极点的亚纯函数是有理函数。` },
      { type: 'example', title: R`把 $f(z)=\dfrac1{(z-1)(z-2)}$ 分别在 (1) $1<|z|<2$；(2) $|z|>2$；(3) $0<|z-1|<1$ 内展成洛朗级数`, body: R`$f=\frac1{z-2}-\frac1{z-1}$，在不同区域选择不同的几何级数展开方向。`, solution: R`(1) $\frac{1}{z-2}=-\frac12\sum\frac{z^n}{2^n}$，$-\frac1{z-1}=-\frac1z\cdot\frac1{1-1/z}=-\sum_{n\ge1}\frac1{z^n}$。故 $f=-\sum_{n=1}^\infty z^{-n}-\sum_{n=0}^\infty\frac{z^n}{2^{n+1}}$。

(2) 两项都按 $1/z$ 展开：$f=\sum_{n=1}^\infty\frac{2^{n-1}}{z^n}-\sum_{n=1}^\infty\frac1{z^n}=\sum_{n=2}^\infty\frac{2^{n-1}-1}{z^n}$。

(3) 令 $t=z-1$：$f=\frac{1}{t(t-1)}=-\frac1t\sum_{n\ge0}t^n=-\sum_{n=-1}^\infty(z-1)^n$。` },
      { type: 'example', title: R`判断奇点类型：$\dfrac{\sin z}{z}$，$\dfrac{1-\cos z}{z^5}$，$e^{1/z}$，$\dfrac{1}{\sin z}$`, body: R`看洛朗展式或用零点阶数。`, solution: R`<ul><li>$\frac{\sin z}{z}=1-\frac{z^2}{3!}+\cdots$：$z=0$ 可去。</li><li>$1-\cos z$ 以 0 为 2 阶零点，故 $\frac{1-\cos z}{z^5}$ 以 0 为 3 阶极点。</li><li>$e^{1/z}=\sum\frac{1}{n!z^n}$：$z=0$ 为本性奇点；$\infty$ 为可去奇点。</li><li>$\frac1{\sin z}$：$z=k\pi$ 均为一阶极点；$\infty$ 是极点的聚点，<b>不是孤立奇点</b>。</li></ul>` },
      { type: 'warn', title: '洛朗展式与圆环有关', body: R`同一函数在不同圆环内的洛朗展式不同。判断 $a$ 的奇点类型必须用 $a$ 的<b>去心邻域</b> $0<|z-a|<\delta$ 内的展式，例如上题 (1) 中有无穷多负幂项，并不说明 0 是本性奇点（0 根本不是奇点）。` },
    ]},
  ],
  quiz: [
    { q: R`$\sum_{n=1}^\infty\dfrac{(z-i)^n}{n\,3^n}$ 的收敛半径与收敛圆？`, a: R`$R=3$，收敛圆 $|z-i|<3$。` },
    { q: R`$\dfrac{1}{1+z^2}$ 在 $z=1$ 处泰勒展开的收敛半径是多少？`, a: R`最近奇点 $\pm i$，距离 $|1-i|=\sqrt2$，故 $R=\sqrt2$。` },
    { q: R`$z=0$ 是 $z^2(e^{z}-1)$ 的几阶零点？`, a: R`$e^z-1$ 以 0 为一阶零点，所以是 3 阶零点。` },
    { q: R`$z=0$ 是 $\dfrac{e^z-1-z}{z^4}$ 的什么奇点？`, a: R`分子以 0 为 2 阶零点，故为 2 阶极点。` },
    { q: R`$\sin\dfrac1z$ 在 $z=0$ 与 $z=\infty$ 处各是什么奇点？`, a: R`$z=0$ 本性奇点（无穷多负幂项）；$\infty$ 可去（$\sin t$ 在 $t=0$ 解析），且为零点。` },
    { q: R`在区域 $|z|<1$ 内解析的 $f$ 满足 $f\big(\frac1n\big)=\frac{n}{n+1}$，求 $f$。`, a: R`$\frac{n}{n+1}=\frac{1}{1+1/n}$，由唯一性定理 $f(z)=\frac{1}{1+z}$。` },
    { q: R`整函数 $f$ 以 $\infty$ 为 3 阶极点，$f$ 是什么函数？`, a: R`3 次多项式。` },
    { q: R`$\tan z$ 在 $z=0$ 展开的前两项与收敛半径？`, a: R`$\tan z=z+\frac{z^3}{3}+\cdots$；最近奇点 $\pm\frac\pi2$，$R=\frac\pi2$。` },
    { q: R`本性奇点附近 $f$ 是否可能有界？`, a: R`不可能。有界则由黎曼定理为可去奇点。` },
  ],
},
/* ============================== 第五章 ============================== */
{
  id: 'ch5', num: '第五章', title: '留数',
  summary: R`留数是洛朗展式中 $(z-a)^{-1}$ 项的系数。留数定理把闭曲线积分化为奇点处留数之和，由此可计算多类实积分，并得到辐角原理与儒歇定理来统计零点个数。`,
  goals: [
    R`熟练计算极点处的留数（各阶极点公式、$P/Q'$ 公式），会用洛朗展式求本性奇点的留数`,
    R`会求无穷远点的留数，并用“留数和为零”简化计算`,
    R`掌握三类实积分：三角有理式、有理函数、含 $\cos mx,\sin mx$ 的积分（约当引理）`,
    R`会用辐角原理和儒歇定理估计零点个数`,
  ],
  sections: [
    { title: '§1 一般理论', items: [
      { type: 'def', title: '留数', body: R`$a$ 为 $f$ 的孤立奇点（有限点），$f$ 在 $0<|z-a|<\delta$ 内的洛朗展式中 $(z-a)^{-1}$ 的系数 $c_{-1}$ 称为 $f$ 在 $a$ 的留数：
$$\Res_{z=a}f(z)=c_{-1}=\frac{1}{2\pi i}\oint_{|z-a|=\rho}f(z)dz.$$
可去奇点处留数为 0。` },
      { type: 'thm', title: '留数定理', body: R`$f$ 在简单闭曲线 $C$ 内部除有限个孤立奇点 $a_1,\dots,a_n$ 外解析，在 $C$ 上连续（不经过奇点），则
$$\oint_Cf(z)dz=2\pi i\sum_{k=1}^n\Res_{z=a_k}f(z).$$` },
      { type: 'formula', title: '极点处留数的计算', body: R`<ul><li>一阶极点：$\displaystyle\Res_{z=a}f=\lim_{z\to a}(z-a)f(z)$。</li><li>若 $f=\dfrac{P}{Q}$，$P(a)\ne0$，$Q(a)=0,\ Q'(a)\ne0$：$\displaystyle\Res_{z=a}f=\frac{P(a)}{Q'(a)}$。</li><li>$m$ 阶极点：$\displaystyle\Res_{z=a}f=\frac{1}{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\big[(z-a)^mf(z)\big]$。（取比实际阶数大的 $m$ 公式仍成立。）</li><li>本性奇点：只能用洛朗展式。</li></ul>` },
      { type: 'def', title: '无穷远点的留数', body: R`$f$ 在 $R<|z|<\infty$ 内解析，定义
$$\Res_{z=\infty}f=\frac{1}{2\pi i}\oint_{C^-}f(z)dz=-c_{-1},$$
$C^-$ 为大圆周的顺时针方向，$c_{-1}$ 是 $|z|>R$ 内洛朗展式中 $z^{-1}$ 的系数。注意：即使 $\infty$ 是可去奇点，留数也可能不为 0（如 $\frac1z$ 在 $\infty$ 的留数为 $-1$）。

计算公式：$\displaystyle\Res_{z=\infty}f(z)=-\Res_{t=0}\Big[f\Big(\frac1t\Big)\frac{1}{t^2}\Big]$。` },
      { type: 'thm', title: '留数和定理', body: R`若 $f$ 在扩充平面上只有有限个孤立奇点（含 $\infty$），则所有留数之和为零：
$$\sum_k\Res_{z=a_k}f+\Res_{z=\infty}f=0.$$
当闭曲线内的奇点很多而外部奇点少时，用它转化计算。` },
      { type: 'example', title: R`计算 $\displaystyle\oint_{|z|=2}\frac{z}{z^4-1}dz$`, body: R`四个一阶极点 $\pm1,\pm i$ 都在圆内，用 $P/Q'$ 公式。`, solution: R`$\Res_{z=a}\frac{z}{z^4-1}=\frac{a}{4a^3}=\frac{1}{4a^2}$。四个留数为 $\frac14,\frac14,-\frac14,-\frac14$，和为 0，积分为 0。

（或：$\infty$ 处 $f\sim z^{-3}$，$c_{-1}=0$，由留数和定理直接得 0。）` },
      { type: 'example', title: R`计算 $\displaystyle\oint_{|z|=1}z^2e^{1/z}dz$`, body: R`$z=0$ 为本性奇点，展开求 $c_{-1}$。`, solution: R`$z^2e^{1/z}=z^2\big(1+\frac1z+\frac1{2!z^2}+\frac1{3!z^3}+\cdots\big)$，$z^{-1}$ 的系数是 $\frac1{3!}=\frac16$，积分 $=2\pi i\cdot\frac16=\frac{\pi i}3$。` },
      { type: 'example', title: R`计算 $\displaystyle\oint_{|z|=3}\frac{z^{15}}{(z^2+1)^2(z^4+2)^3}dz$`, body: R`圆内 6 个奇点且阶数高，转向 $\infty$。`, solution: R`分母次数 $4+12=16$，$f=\frac{z^{15}}{z^{16}(1+z^{-2})^2(1+2z^{-4})^3}=\frac1z(1+O(z^{-2}))$，所以 $\infty$ 处 $c_{-1}=1$，$\Res_\infty f=-1$。所有有限奇点都在 $|z|<3$ 内，故积分 $=2\pi i\cdot(-\Res_\infty f)=2\pi i$。` },
      { type: 'warn', title: '几个易错点', body: R`<ul><li>判断阶数要先约分：$\frac{\sin z}{z^2}$ 在 0 是<b>一阶</b>极点，留数为 1。</li><li>$\Res_\infty$ 的符号是“负的 $c_{-1}$”。</li><li>用留数定理前先确认哪些奇点在曲线内部。</li></ul>` },
    ]},
    { title: '§2 留数计算的应用', items: [
      { type: 'formula', title: R`类型 I：$\int_0^{2\pi}R(\cos\theta,\sin\theta)d\theta$`, body: R`令 $z=e^{i\theta}$：$$\cos\theta=\frac{z+z^{-1}}2,\quad\sin\theta=\frac{z-z^{-1}}{2i},\quad d\theta=\frac{dz}{iz},$$ 积分化为正向单位圆上的有理函数积分，等于 $2\pi i\times$（单位圆内留数之和）。` },
      { type: 'formula', title: R`类型 II：$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}dx$`, body: R`条件：$Q$ 在实轴上无零点，$\deg Q\ge\deg P+2$。则 $$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}dx=2\pi i\sum_{\Im a_k>0}\Res_{z=a_k}\frac{P}{Q}.$$
（沿上半圆周的积分在 $R\to\infty$ 时趋于 0。）` },
      { type: 'thm', title: '约当引理与类型 III', body: R`<b>约当引理</b>：$g$ 在 $\Im z\ge0,\ |z|\ge R_0$ 上连续，且 $\max_{|z|=R}|g|\to0\ (R\to\infty)$，则对 $m>0$，$\displaystyle\lim_{R\to\infty}\int_{\Gamma_R}g(z)e^{imz}dz=0$（$\Gamma_R$ 为上半圆周）。

<b>类型 III</b>：$Q$ 在实轴上无零点，$\deg Q\ge\deg P+1$，$m>0$：
$$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}e^{imx}dx=2\pi i\sum_{\Im a_k>0}\Res_{z=a_k}\Big[\frac{P(z)}{Q(z)}e^{imz}\Big],$$
再分别取实部、虚部得含 $\cos mx$、$\sin mx$ 的积分。` },
      { type: 'note', title: '实轴上有奇点：小半圆绕行', body: R`若被积函数在实轴上有一阶极点 $x_0$，用半径 $\varepsilon$ 的上半小圆绕过它，$\varepsilon\to0$ 时小圆（顺时针）上的积分趋于 $-\pi i\Res_{x_0}$。典型结果：$$\int_0^{+\infty}\frac{\sin x}{x}dx=\frac\pi2.$$
（教材积分计算（Ⅱ）还处理多值函数的积分，如 $\int_0^\infty\frac{x^{p-1}}{1+x}dx=\frac{\pi}{\sin p\pi}\ (0<p<1)$，需沿割线取分支。）` },
      { type: 'example', title: R`计算 $\displaystyle\int_0^{2\pi}\frac{d\theta}{a+\cos\theta}\ (a>1)$`, body: R`类型 I。`, solution: R`令 $z=e^{i\theta}$：$\displaystyle\oint_{|z|=1}\frac{1}{a+\frac{z+z^{-1}}{2}}\frac{dz}{iz}=\frac2i\oint\frac{dz}{z^2+2az+1}$。

根 $z_{1,2}=-a\pm\sqrt{a^2-1}$，$|z_1|=a-\sqrt{a^2-1}<1$ 在圆内，$z_2$ 在圆外。$\Res_{z_1}=\frac1{z_1-z_2}=\frac1{2\sqrt{a^2-1}}$。

结果 $\frac2i\cdot2\pi i\cdot\frac1{2\sqrt{a^2-1}}=\dfrac{2\pi}{\sqrt{a^2-1}}$。` },
      { type: 'example', title: R`计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{(x^2+1)(x^2+4)}$`, body: R`类型 II，上半平面极点 $i,2i$。`, solution: R`$\Res_{i}=\frac{1}{2i\cdot3}=\frac1{6i}$，$\Res_{2i}=\frac{1}{(-3)\cdot4i}=-\frac1{12i}$。

积分 $=2\pi i\Big(\frac1{6i}-\frac1{12i}\Big)=\frac{\pi}{6}$。` },
      { type: 'example', title: R`计算 $\displaystyle\int_0^{+\infty}\frac{\cos mx}{x^2+a^2}dx\ (m>0,a>0)$`, body: R`类型 III，利用偶函数。`, solution: R`$\displaystyle\int_{-\infty}^{\infty}\frac{e^{imx}}{x^2+a^2}dx=2\pi i\Res_{z=ai}\frac{e^{imz}}{z^2+a^2}=2\pi i\frac{e^{-ma}}{2ai}=\frac{\pi}{a}e^{-ma}$。

取实部并除以 2：$\displaystyle\int_0^\infty\frac{\cos mx}{x^2+a^2}dx=\frac{\pi}{2a}e^{-ma}$。` },
    ]},
    { title: '§2（续）亚纯函数的零点与极点个数 · 儒歇定理', items: [
      { type: 'thm', title: '对数留数与辐角原理', body: R`$f$ 在简单闭曲线 $C$ 内部亚纯，在 $C$ 上解析且无零点。$N,P$ 分别为 $C$ 内零点与极点的个数（计重数），则
$$\frac1{2\pi i}\oint_C\frac{f'(z)}{f(z)}dz=N-P=\frac{1}{2\pi}\Delta_C\Arg f(z),$$
即 $z$ 沿 $C$ 绕行一周时，$f(z)$ 绕原点的圈数。` },
      { type: 'thm', title: '儒歇定理', body: R`$f,g$ 在简单闭曲线 $C$ 及其内部解析，且在 $C$ 上 $|g(z)|<|f(z)|$，则 $f+g$ 与 $f$ 在 $C$ 内部的零点个数（计重数）相同。` },
      { type: 'example', title: R`方程 $z^7-5z^3+12=0$ 在 $1<|z|<2$ 内有几个根？`, body: R`分别在 $|z|=2$ 和 $|z|=1$ 上选主导项。`, solution: R`$|z|=2$：取 $f=z^7$，$|{-5z^3+12}|\le40+12=52<128$，所以 $|z|<2$ 内有 7 个根。

$|z|=1$：取 $f=12$，$|z^7-5z^3|\le6<12$，所以 $|z|<1$ 内无根。

又 $|z|=1$ 上 $|z^7-5z^3+12|\ge12-6>0$ 无根，故 $1<|z|<2$ 内恰有 7 个根。` },
      { type: 'warn', title: '儒歇定理的不等式要求严格且在整条曲线上成立', body: R`要在 $C$ 的每一点验证 $|g|<|f|$；通常用三角不等式放大 $|g|$、缩小 $|f|$。` },
    ]},
  ],
  quiz: [
    { q: R`$\Res_{z=0}\dfrac{e^z}{z^3}=?$`, a: R`$\frac{1}{2!}=\frac12$（$e^z$ 展开中 $z^2$ 的系数）。` },
    { q: R`$\Res_{z=\pi}\dfrac{1}{\sin z}=?$`, a: R`$\frac{1}{\cos\pi}=-1$（$P/Q'$ 公式）。` },
    { q: R`$\Res_{z=0}\dfrac{1}{z^2\sin z}$？（提示：0 是三阶极点）`, a: R`$\frac1{\sin z}=\frac1z+\frac{z}{6}+\cdots$，故 $\frac{1}{z^2\sin z}=\frac1{z^3}+\frac1{6z}+\cdots$，留数 $\frac16$。` },
    { q: R`$\Res_{z=\infty}\dfrac{z^2+1}{z}=?$`, a: R`$f=z+\frac1z$，$c_{-1}=1$，$\Res_\infty=-1$。` },
    { q: R`$\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}$ 用留数法怎么算？`, a: R`$2\pi i\Res_{z=i}\frac{1}{1+z^2}=2\pi i\cdot\frac{1}{2i}=\pi$。` },
    { q: R`$\displaystyle\int_0^{2\pi}\frac{d\theta}{5+3\cos\theta}=?$`, a: R`用 $\frac{2\pi}{\sqrt{a^2-b^2}}$（$a=5,b=3$）：$\frac{2\pi}{4}=\frac\pi2$。` },
    { q: R`$\displaystyle\int_{-\infty}^{\infty}\frac{x\sin x}{x^2+1}dx=?$`, a: R`$=\Im\Big[2\pi i\Res_{i}\frac{ze^{iz}}{z^2+1}\Big]=\Im\Big[2\pi i\cdot\frac{ie^{-1}}{2i}\Big]=\Im[\pi ie^{-1}]=\frac{\pi}{e}$。` },
    { q: R`$z^4-6z+3=0$ 在 $|z|<1$ 内有几个根？`, a: R`$|z|=1$ 上取 $f=-6z$，$|z^4+3|\le4<6$，故与 $-6z$ 相同，1 个根。` },
    { q: R`若 $f$ 在扩充平面上只有 $z=1$（留数 3）与 $z=\infty$ 两个奇点，$\Res_\infty f=?$`, a: R`$-3$（留数和为零）。` },
  ],
},
/* ============================== 第六章 ============================== */
{
  id: 'ch6', num: '第六章', title: '保形映射',
  summary: R`从几何角度看解析函数：导数不为零处映射保角、伸缩率不变；分式线性映射把圆映成圆、保对称点；最大模原理、施瓦茨引理；黎曼映射定理保证单连通区域之间可以共形等价，并给出常用区域之间的具体映射。`,
  goals: [
    R`理解 $f'(z_0)\neq0$ 时的保角性与伸缩率 $|f'(z_0)|$、旋转角 $\arg f'(z_0)$`,
    R`掌握分式线性映射的保圆性、保对称性、交比不变性，会求三点对三点的映射`,
    R`熟记上半平面 → 单位圆、单位圆 → 单位圆的映射公式`,
    R`会用最大模原理和施瓦茨引理`,
    R`会组合 $z^\alpha$、$e^z$、分式线性映射求角形、带形、月牙形等区域的映射`,
  ],
  sections: [
    { title: '§1 单叶解析函数的映射性质', items: [
      { type: 'def', title: '单叶函数与保形映射', body: R`在区域 $D$ 内解析且单射（不同点映到不同点）的函数称为<b>单叶函数</b>。单叶解析函数 $w=f(z)$ 把 $D$ 映成区域 $f(D)$，称为<b>保形映射（共形映射）</b>。` },
      { type: 'thm', title: '单叶性与导数', body: R`<ul><li>$f$ 在 $D$ 内单叶解析 $\Rightarrow$ $f'(z)\neq0$ 处处成立，且反函数也单叶解析。</li><li>$f'(z_0)\neq0$ $\Rightarrow$ $f$ 在 $z_0$ 的某邻域内单叶（只能推出局部单叶）。</li><li>解析且不为常数的函数把区域映成区域（保域定理）。</li></ul>` },
      { type: 'thm', title: '导数的几何意义', body: R`设 $f$ 在 $z_0$ 解析且 $f'(z_0)\neq0$，则过 $z_0$ 的任意光滑曲线经映射后：
<ul><li>切线方向都旋转同一角度 $\arg f'(z_0)$（<b>旋转角</b>），因而两曲线的夹角大小与方向都保持（<b>保角性</b>）；</li><li>经过 $z_0$ 的无穷小线段都按同一比例 $|f'(z_0)|$ 伸缩（<b>伸缩率不变性</b>）。</li></ul>面积的局部放大率为 $|f'(z_0)|^2$（雅可比行列式 $u_xv_y-u_yv_x=|f'|^2$）。` },
      { type: 'warn', title: R`$f'(z_0)=0$ 时不保角`, body: R`$w=z^2$ 在 $z=0$ 处 $f'=0$，夹角被放大为 2 倍（上半平面映成去掉正实轴的整个平面）。一般地，若 $z_0$ 是 $f'$ 的 $m-1$ 阶零点，夹角放大 $m$ 倍。` },
    ]},
    { title: '§2 分式线性函数及其映射性质', items: [
      { type: 'def', title: '分式线性映射', body: R`$$w=\frac{az+b}{cz+d},\qquad ad-bc\neq0.$$ 补充定义 $-d/c\mapsto\infty$，$\infty\mapsto a/c$（$c\ne0$；$c=0$ 时 $\infty\mapsto\infty$），它是扩充平面到自身的一一映射，在扩充平面上保形。它可分解为平移 $z+b$、旋转伸缩 $az$、反演 $\frac1z$ 的复合。` },
      { type: 'thm', title: '主要性质', body: R`<ul><li><b>保圆性</b>：把扩充平面上的圆（直线视为过 $\infty$ 的圆）映成圆。</li><li><b>保对称性</b>：关于圆 $\Gamma$ 对称的两点映成关于像圆 $\Gamma'$ 对称的两点。</li><li><b>交比不变</b>：$(z_1,z_2,z_3,z_4)=\dfrac{z_4-z_1}{z_4-z_2}:\dfrac{z_3-z_1}{z_3-z_2}$ 在映射下不变。</li><li>任给三个不同点 $z_1,z_2,z_3$ 与 $w_1,w_2,w_3$，存在唯一的分式线性映射使 $z_k\mapsto w_k$：
$$\frac{w-w_1}{w-w_2}:\frac{w_3-w_1}{w_3-w_2}=\frac{z-z_1}{z-z_2}:\frac{z_3-z_1}{z_3-z_2}.$$</li></ul>` },
      { type: 'def', title: '关于圆的对称点', body: R`$z,z^*$ 关于圆 $|z-a|=R$ 对称：它们在从 $a$ 出发的同一射线上，且 $|z-a|\cdot|z^*-a|=R^2$，即 $$z^*=a+\frac{R^2}{\overline{z-a}}.$$ 关于直线对称即通常的镜像对称。` },
      { type: 'formula', title: '两个特殊的分式线性映射', body: R`<b>上半平面 → 单位圆盘</b>，把 $a$（$\Im a>0$）映到 $0$：
$$w=e^{i\theta}\,\frac{z-a}{z-\bar a}.$$
<b>单位圆盘 → 单位圆盘</b>，把 $a$（$|a|<1$）映到 $0$：
$$w=e^{i\theta}\,\frac{z-a}{1-\bar az}.$$
$\theta$ 为实参数，由附加条件（如某点的导数辐角）确定。` },
      { type: 'note', title: '定向原则', body: R`边界圆周上按顺序 $z_1\to z_2\to z_3$ 前进时，区域在左侧，则像区域在像圆周上 $w_1\to w_2\to w_3$ 前进方向的左侧。也可以取区域内一点检验它的像落在哪一侧。` },
      { type: 'example', title: R`求把上半平面映成单位圆盘、且 $i\mapsto0$、$\arg w'(i)=\frac\pi2$ 的映射`, body: R`代入公式确定 $\theta$。`, solution: R`$w=e^{i\theta}\frac{z-i}{z+i}$，$w'(z)=e^{i\theta}\frac{2i}{(z+i)^2}$，$w'(i)=e^{i\theta}\frac{2i}{-4}=-\frac{i}{2}e^{i\theta}=\frac12e^{i(\theta-\pi/2)}$。

令 $\theta-\frac\pi2=\frac\pi2$，得 $\theta=\pi$，$w=-\dfrac{z-i}{z+i}=\dfrac{i-z}{i+z}$。` },
      { type: 'example', title: R`求分式线性映射使 $-1\mapsto0$、$1\mapsto\infty$、$0\mapsto i$，并求上半平面的像`, body: R`先利用 $0$ 与 $\infty$ 的像写出映射的形式，再定系数。`, solution: R`把 $w_1=0$、$w_2=\infty$ 的点放在分子分母位置：设 $w=k\frac{z+1}{z-1}$，由 $0\mapsto i$ 得 $k\cdot(-1)=i$，$k=-i$：
$$w=-i\,\frac{z+1}{z-1}=i\,\frac{1+z}{1-z}.$$
实轴映成过 $0,\infty,i$ 的圆即虚轴；取 $z=i$：$w=i\frac{1+i}{1-i}=i\cdot i=-1$，所以上半平面映成左半平面 $\Re w<0$。` },
    ]},
    { title: '§3 黎曼定理', items: [
      { type: 'thm', title: '最大模原理', body: R`若 $f$ 在区域 $D$ 内解析且不为常数，则 $|f(z)|$ 在 $D$ 内取不到最大值。若 $D$ 有界、$f$ 在 $\bar D$ 上连续，则 $\max_{\bar D}|f|$ 在边界上取得。

（若 $f$ 在 $D$ 内无零点，$|f|$ 的最小值也只能在边界上取得。）` },
      { type: 'thm', title: '施瓦茨引理', body: R`$f$ 在 $|z|<1$ 内解析，$|f(z)|<1$，$f(0)=0$，则
$$|f(z)|\le|z|,\qquad |f'(0)|\le1;$$
若有某点 $z_0\neq0$ 使 $|f(z_0)|=|z_0|$，或 $|f'(0)|=1$，则 $f(z)=e^{i\theta}z$。`, solution: R`考虑 $g(z)=f(z)/z$（$z=0$ 处补充 $g(0)=f'(0)$，可去），在 $|z|\le r<1$ 上用最大模原理得 $|g|\le\frac1r$，令 $r\to1$。` },
      { type: 'note', title: '推论：单位圆盘的全部共形自同构', body: R`单位圆盘到自身的单叶解析满射恰好是 $w=e^{i\theta}\dfrac{z-a}{1-\bar az}$（$|a|<1$）。` },
      { type: 'thm', title: '黎曼映射定理', body: R`扩充平面上的单连通区域 $D$，若其边界多于一点，则存在单叶解析函数把 $D$ 映成单位圆盘 $|w|<1$；任给 $z_0\in D$，附加条件 $f(z_0)=0$、$f'(z_0)>0$ 后映射唯一。` },
      { type: 'thm', title: '边界对应定理', body: R`若 $D$、$G$ 都是由简单闭曲线围成的区域，$w=f(z)$ 把 $D$ 单叶共形映成 $G$，则 $f$ 可连续延拓到 $\bar D$，把边界一一连续地映成边界，并保持定向。反之，若解析函数把 $\partial D$ 一一地映成 $\partial G$ 且定向一致，则 $f$ 把 $D$ 共形映成 $G$。` },
      { type: 'formula', title: '常用初等函数的映射（实例）', body: R`<table>
<tr><th>函数</th><th>原区域</th><th>像区域</th></tr>
<tr><td>$w=z^{n}$</td><td>角形 $0<\arg z<\frac{\pi}{n}$</td><td>上半平面</td></tr>
<tr><td>$w=z^{\alpha}$</td><td>角形 $0<\arg z<\beta$</td><td>角形 $0<\arg w<\alpha\beta$（$\alpha\beta\le2\pi$）</td></tr>
<tr><td>$w=e^{z}$</td><td>带形 $0<\Im z<\pi$</td><td>上半平面</td></tr>
<tr><td>$w=e^{z}$</td><td>半带形 $\Re z<0,\ 0<\Im z<\pi$</td><td>上半单位圆盘</td></tr>
<tr><td>$w=\ln z$</td><td>上半平面</td><td>带形 $0<\Im w<\pi$</td></tr>
<tr><td>$w=\frac12\big(z+\frac1z\big)$（儒可夫斯基）</td><td>$|z|<1$ 或上半单位圆</td><td>去掉 $[-1,1]$ 的平面 / 下半平面</td></tr>
</table>` },
      { type: 'example', title: R`把月牙形区域 $|z|<1,\ |z-i|<1$ 映成上半平面`, body: R`先用分式线性映射把两圆交点之一送到 $0$、另一送到 $\infty$，得到角形域，再用幂函数张开。`, solution: R`两圆交于 $z_{1,2}=\pm\frac{\sqrt3}2+\frac{i}{2}$。令 $\zeta=\dfrac{z-z_1}{z-z_2}$（$z_1=\frac{\sqrt3}{2}+\frac i2$，$z_2=-\frac{\sqrt3}2+\frac i2$），两段圆弧映成过原点的两条射线，区域映成顶角为 $\frac{2\pi}{3}$ 的角形域（两圆在交点处的夹角为 $\frac{2\pi}3$）。

取区域内一点（如 $z=\frac i2$）定出角形域的位置，再旋转使其成为 $0<\arg\eta<\frac{2\pi}3$，最后 $w=\eta^{3/2}$ 把它映成上半平面。` },
      { type: 'warn', title: '注意角度与分支', body: R`$z^\alpha$ 用于角形域时要先旋转使一条边落在正实轴上，并取主值分支；张开后的角不能超过 $2\pi$，否则不单叶。` },
    ]},
  ],
  quiz: [
    { q: R`$w=z^2$ 在 $z=1+i$ 处的旋转角与伸缩率？`, a: R`$w'=2z=2+2i$，伸缩率 $2\sqrt2$，旋转角 $\frac\pi4$。` },
    { q: R`分式线性映射一般能把直线映成什么？`, a: R`圆或直线（广义圆）。直线经过极点 $-d/c$ 时映成直线，否则映成圆。` },
    { q: R`求 $z=2$ 关于圆 $|z|=1$ 的对称点。`, a: R`$z^*=\frac{1}{\bar z}=\frac12$。` },
    { q: R`写出把单位圆盘映成自身、$\frac12\mapsto0$、$w'(\frac12)>0$ 的映射。`, a: R`$w=\dfrac{z-\frac12}{1-\frac12z}=\dfrac{2z-1}{2-z}$，其 $w'(\frac12)=\frac{1}{1-|a|^2}=\frac43>0$，$\theta=0$。` },
    { q: R`$f$ 在 $|z|\le1$ 上解析，$|f|$ 在 $|z|=1$ 上恒为 1 且 $f$ 在 $|z|<1$ 内无零点，$f$ 是什么？`, a: R`常数。由最大模原理 $|f|\le1$；由最小模原理（无零点）$|f|\ge1$；$|f|\equiv1$ 推出 $f$ 为常数。` },
    { q: R`$w=e^z$ 把带形 $0<\Im z<2\pi$ 映成什么区域？`, a: R`去掉正实轴（含 0）的整个平面 $\C\setminus[0,+\infty)$。` },
    { q: R`$f$ 在单位圆内解析，$|f|<1$，$f(0)=0$，$f(\frac12)=\frac12$，求 $f$。`, a: R`施瓦茨引理等号成立，$f(z)=e^{i\theta}z$，再由 $f(\frac12)=\frac12$ 得 $f(z)=z$。` },
    { q: R`整个复平面 $\C$ 能否共形映成单位圆盘？`, a: R`不能。若能，则得到有界整函数，由刘维尔定理为常数。黎曼定理要求边界多于一点，而 $\C$ 在扩充平面中的边界只有 $\infty$。` },
  ],
},
/* ============================== 第七章 ============================== */
{
  id: 'ch7', num: '第七章', title: '解析开拓',
  summary: R`把解析函数从较小区域延拓到较大区域：对称原理（跨越直线或圆弧的开拓）、幂级数开拓、沿曲线开拓与单值性定理；作为应用，得到把多角形映成上半平面的施瓦茨–克里斯托费尔公式。`,
  goals: [
    R`理解解析开拓的定义及其唯一性（来自唯一性定理）`,
    R`会用对称原理写出开拓后的函数`,
    R`理解幂级数开拓、收敛圆周上的奇点、自然边界`,
    R`知道单值性定理的条件，理解多值函数与解析开拓的关系`,
    R`会写多角形映射公式的形式，并处理简单的退化多角形`,
  ],
  sections: [
    { title: '§1 解析开拓概念', items: [
      { type: 'def', title: '解析开拓（直接开拓）', body: R`设 $f_1$ 在区域 $D_1$ 内解析，$f_2$ 在区域 $D_2$ 内解析，$D_1\cap D_2$ 非空（且连通），并在其中 $f_1=f_2$，则称 $f_2$ 是 $f_1$ 从 $D_1$ 到 $D_2$ 的<b>直接解析开拓</b>。由唯一性定理，开拓若存在必唯一。函数
$$F=\begin{cases}f_1,&z\in D_1\\ f_2,&z\in D_2\end{cases}$$
在 $D_1\cup D_2$ 内解析。` },
      { type: 'thm', title: '对称原理（施瓦茨反射原理）', body: R`设区域 $D$ 位于上半平面，其边界含实轴上的线段 $\gamma$；$f$ 在 $D$ 内解析，在 $D\cup\gamma$ 上连续，且在 $\gamma$ 上取<b>实值</b>。令 $D^*$ 为 $D$ 关于实轴的对称区域，则
$$F(z)=\begin{cases}f(z),&z\in D\cup\gamma,\\ \overline{f(\bar z)},&z\in D^*\end{cases}$$
在 $D\cup\gamma\cup D^*$ 内解析。

推广：若 $\gamma$ 为圆弧，且 $f$ 把 $\gamma$ 映到某圆弧或直线上，则可利用关于圆的对称点进行同样的开拓（$z$ 与其对称点 $z^*$ 的像关于像圆对称）。`, solution: R`证明要点：$\overline{f(\bar z)}$ 在 $D^*$ 内解析（验证 C–R 方程或用幂级数），$F$ 在 $D\cup\gamma\cup D^*$ 内连续，再对跨越 $\gamma$ 的三角形用莫雷拉定理。` },
      { type: 'def', title: '用幂级数解析开拓 · 奇点', body: R`$f$ 在 $a$ 的泰勒级数收敛圆为 $K$。在 $K$ 内另取一点 $b$ 重新展开，若新的收敛圆超出 $K$，就得到 $f$ 的开拓。收敛圆周上<b>至少有一个奇点</b>（不能从该点的任何邻域把 $f$ 开拓出去的点）。

若收敛圆周上处处是奇点，这个圆称为<b>自然边界</b>，函数无法开拓到圆外。例：$\sum_{n=0}^\infty z^{2^n}$ 以 $|z|=1$ 为自然边界。` },
      { type: 'def', title: '一般解析函数（完全解析函数）', body: R`函数元素 $(f,D)$ 经过所有可能的解析开拓得到的全体，称为一个（完全）解析函数。它可能是多值的；$\Ln z$、$\sqrt z$ 就是这样产生的多值解析函数，支点处沿闭曲线开拓后回不到原值。` },
      { type: 'thm', title: '单值性定理', body: R`设函数元素 $(f,K)$ 在单连通区域 $D$ 内可以沿任意曲线进行解析开拓，则由此得到的是 $D$ 内一个<b>单值</b>解析函数：沿 $D$ 内任意两条有相同端点的曲线开拓，结果相同。` },
      { type: 'note', title: '与多值函数的联系', body: R`在不含支点、且不允许绕支点一周的单连通区域（例如割开的平面）内，多值函数可以分出单值解析分支，这正是单值性定理的应用；而在包含绕支点闭曲线的区域内则不行。` },
      { type: 'example', title: R`用对称原理：设 $f$ 在全平面解析，且在实轴上取实值，证明 $f(\bar z)=\overline{f(z)}$`, body: R`比较两个解析函数在实轴上的值。`, solution: R`$g(z)=\overline{f(\bar z)}$ 是整函数（对称原理中构造的函数），在实轴上 $g(x)=\overline{f(x)}=f(x)$。由唯一性定理 $g\equiv f$，即 $\overline{f(\bar z)}=f(z)$。例如 $\sin z,e^z$ 都有这一性质。` },
      { type: 'example', title: R`函数 $\sum_{n=0}^\infty z^n$ 能否开拓到 $|z|\ge1$？`, body: R`识别和函数。`, solution: R`和函数是 $\frac{1}{1-z}$（在 $|z|<1$ 内），它在 $\C\setminus\{1\}$ 解析，就是原级数的解析开拓；收敛圆周上的唯一奇点是 $z=1$。` },
      { type: 'warn', title: '对称原理的条件', body: R`要求 $f$ 在边界线段上连续且取实值（或映到直线/圆弧上）。只是在 $D$ 内解析而边界值不在实轴上，就不能直接按 $\overline{f(\bar z)}$ 开拓。` },
    ]},
    { title: '§2 多角形映射公式', items: [
      { type: 'thm', title: '施瓦茨–克里斯托费尔公式', body: R`设 $w=f(z)$ 把上半平面 $\Im z>0$ 共形映成有界多角形 $P$（顶点 $w_1,\dots,w_n$，对应内角 $\alpha_k\pi$，$0<\alpha_k<2$，$\sum\alpha_k=n-2$），且实轴上的点 $a_1<a_2<\dots<a_n$ 映为顶点 $w_k$，则
$$f(z)=C\int_{z_0}^z(\zeta-a_1)^{\alpha_1-1}(\zeta-a_2)^{\alpha_2-1}\cdots(\zeta-a_n)^{\alpha_n-1}d\zeta+C_1,$$
$C,C_1$ 为复常数。$a_1,\dots,a_n$ 中可以任意指定三个，其余由多角形形状决定。若某个顶点对应 $z=\infty$，公式中去掉该因子。`, solution: R`推导思路：在实轴上相邻两个 $a_k$ 之间，$f$ 把线段映成多角形的一条边，$\arg f'$ 为常数；经过 $a_k$ 时 $\arg f'$ 跳跃 $(1-\alpha_k)\pi$。由对称原理，$f$ 可跨越实轴开拓，并推出 $\frac{f''}{f'}=\sum\frac{\alpha_k-1}{z-a_k}$，积分即得公式。` },
      { type: 'note', title: '实例中常见的退化情形', body: R`<ul><li>顶点在无穷远：内角取 $\alpha_k\pi$ 且 $\alpha_k\le0$，例如带形域可看作两个顶点在 $\infty$、内角为 $0$。</li><li>半带形 $\{-\frac\pi2<\Re w<\frac\pi2,\ \Im w>0\}$：两个直角顶点 $\pm\frac\pi2$ 对应 $z=\pm1$，公式给出 $w=C\int\frac{d\zeta}{\sqrt{1-\zeta^2}}$，即 $w=\arcsin z$。</li><li>矩形对应椭圆积分 $\int\frac{d\zeta}{\sqrt{(1-\zeta^2)(1-k^2\zeta^2)}}$。</li></ul>` },
      { type: 'example', title: R`求把上半平面映成三角形（内角 $\alpha\pi,\beta\pi,\gamma\pi$）的映射形式`, body: R`取 $a_1=0,a_2=1,a_3=\infty$。`, solution: R`顶点在 $\infty$ 的因子去掉：
$$w=C\int_0^z\zeta^{\alpha-1}(\zeta-1)^{\beta-1}d\zeta+C_1,$$
第三个角 $\gamma=1-\alpha-\beta$ 自动满足。例如等边三角形取 $\alpha=\beta=\frac13$。` },
      { type: 'example', title: R`验证 $w=\sqrt{z}$ 型：把上半平面映成第一象限`, body: R`第一象限看成两顶点（$0$ 与 $\infty$）的“多角形”，顶点 $w=0$ 内角 $\frac\pi2$。`, solution: R`取 $a_1=0\mapsto w=0$，$\alpha_1=\frac12$，$\infty\mapsto\infty$：$w=C\int_0^z\zeta^{-1/2}d\zeta=2C\sqrt z$。取 $C=\frac12$ 得 $w=\sqrt z$，与幂函数的结论一致。` },
    ]},
  ],
  quiz: [
    { q: R`解析开拓是否唯一？依据是什么？`, a: R`在交集连通的条件下唯一，依据是解析函数的唯一性定理。` },
    { q: R`$f$ 在上半单位圆内解析、在实轴段 $(-1,1)$ 上连续且取实值，如何开拓到下半单位圆？`, a: R`在下半圆内令 $F(z)=\overline{f(\bar z)}$（对称原理）。` },
    { q: R`幂级数的收敛圆周上一定有奇点吗？`, a: R`一定至少有一个奇点；否则可以把函数开拓到更大的圆，与收敛半径矛盾。` },
    { q: R`$\sum z^n$ 与 $\sum z^{n!}$ 哪个以 $|z|=1$ 为自然边界？`, a: R`$\sum z^{n!}$（缺项级数，在单位根方向处处趋于无穷）；$\sum z^n=\frac1{1-z}$ 只有 $z=1$ 一个奇点。` },
    { q: R`单值性定理为什么要求区域单连通？`, a: R`在多连通区域里沿绕“洞”的不同路径开拓，结果可能不同，如 $\ln z$ 在 $0<|z|<1$ 内绕原点一周增加 $2\pi i$。` },
    { q: R`施瓦茨–克里斯托费尔公式中，实轴上的 $a_k$ 能任意指定几个？`, a: R`三个（相当于上半平面自同构的三个实参数自由度）。` },
    { q: R`多角形映射公式中 $\arg f'$ 在实轴上两个相邻 $a_k$ 之间有何特点？`, a: R`为常数，所以线段被映成直线段（多角形的一条边）。` },
  ],
},
/* ============================== 第八章 ============================== */
{
  id: 'ch8', num: '第八章', title: '调和函数',
  summary: R`调和函数与解析函数的实部一一对应。本章给出调和函数的平均值公式、泊松公式和极值原理，并用泊松积分解决圆盘与上半平面上的狄利克雷问题。`,
  goals: [
    R`会验证调和性，会求共轭调和函数（及由实部求解析函数）`,
    R`掌握平均值公式与极值原理`,
    R`熟记圆盘与上半平面的泊松积分公式`,
    R`会用保形映射把狄利克雷问题转化到圆盘或上半平面`,
  ],
  sections: [
    { title: '§1 调和函数及其性质', items: [
      { type: 'def', title: '调和函数', body: R`在区域 $D$ 内有二阶连续偏导数且满足拉普拉斯方程 $$\Delta u=\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}=0$$ 的实函数称为调和函数。` },
      { type: 'thm', title: '解析函数与调和函数', body: R`<ul><li>$f=u+iv$ 在 $D$ 内解析 $\Rightarrow$ $u,v$ 都在 $D$ 内调和，$v$ 称为 $u$ 的<b>共轭调和函数</b>（注意顺序：$v$ 的共轭调和函数是 $-u$，而不是 $u$）。</li><li>反过来，单连通区域内的调和函数 $u$ 必有共轭调和函数 $$v(x,y)=\int_{(x_0,y_0)}^{(x,y)}-u_y\,dx+u_x\,dy+C,$$ 积分与路径无关。多连通区域内 $v$ 可能多值（如 $u=\ln|z|$，$v=\Arg z$）。</li></ul>` },
      { type: 'formula', title: '由实部直接求解析函数（导数法）', body: R`$f'(z)=u_x-iu_y$。把 $u_x-iu_y$ 中令 $x=z,\ y=0$ 写成 $z$ 的函数再积分，即得 $f$（相差一个纯虚常数）。` },
      { type: 'thm', title: '平均值公式', body: R`$u$ 在 $|z-a|\le R$ 上调和（或在闭圆盘上连续、内部调和），则 $$u(a)=\frac{1}{2\pi}\int_0^{2\pi}u(a+Re^{i\theta})d\theta.$$` },
      { type: 'thm', title: '泊松公式（圆盘）', body: R`$u$ 在 $|z|<R$ 内调和、在 $|z|\le R$ 上连续，则对 $z=re^{i\varphi}$，$r<R$：
$$u(re^{i\varphi})=\frac{1}{2\pi}\int_0^{2\pi}\frac{R^2-r^2}{R^2-2Rr\cos(\theta-\varphi)+r^2}\,u(Re^{i\theta})\,d\theta.$$
复形式：$u(z)=\Re\Big[\frac1{2\pi}\int_0^{2\pi}\frac{Re^{i\theta}+z}{Re^{i\theta}-z}u(Re^{i\theta})d\theta\Big]$，方括号内（加纯虚常数）就是以 $u$ 为实部的解析函数（施瓦茨公式）。` },
      { type: 'thm', title: '极值原理', body: R`区域 $D$ 内不为常数的调和函数在 $D$ 内既取不到最大值，也取不到最小值。若 $D$ 有界、$u$ 在 $\bar D$ 上连续，则最大、最小值都在边界上取得。

推论：边界值相同的两个调和函数（$\bar D$ 上连续）恒等，狄利克雷问题的解唯一。` },
      { type: 'example', title: R`验证 $u=x^3-3xy^2$ 调和，求以 $u$ 为实部的解析函数`, body: R`用导数法。`, solution: R`$u_{xx}=6x,\ u_{yy}=-6x$，$\Delta u=0$。

$f'(z)=u_x-iu_y=(3x^2-3y^2)+i\,6xy$；令 $y=0,x=z$：$f'(z)=3z^2$，故 $f(z)=z^3+iC$，$v=3x^2y-y^3+C$。` },
      { type: 'example', title: R`利用平均值公式计算 $\displaystyle\int_0^{2\pi}\ln|1+\tfrac12e^{i\theta}|\,d\theta$`, body: R`$u=\ln|1+z|$ 在 $|z|\le\frac12$ 上调和。`, solution: R`$\ln|1+z|=\Re\ln(1+z)$ 在 $|z|<1$ 内调和。由平均值公式（$a=0$，$R=\frac12$）：积分 $=2\pi u(0)=2\pi\ln1=0$。` },
      { type: 'warn', title: '调和函数的乘积与共轭', body: R`两个调和函数的乘积一般不调和；$u$ 调和时 $u^2$ 一般也不调和。若 $v$ 是 $u$ 的共轭调和函数，则 $u$ 是 $-v$ 的共轭调和函数，而不是 $v$ 的。` },
    ]},
    { title: '§2 狄利克雷问题', items: [
      { type: 'def', title: '狄利克雷问题', body: R`给定区域 $D$ 及边界上的连续函数 $\varphi$，求在 $D$ 内调和、在 $\bar D$ 上连续、在边界上等于 $\varphi$ 的函数 $u$。由极值原理，解若存在则唯一。` },
      { type: 'thm', title: '圆盘上的解', body: R`若 $\varphi(\theta)$ 在圆周 $|z|=R$ 上连续，则泊松积分
$$u(re^{i\varphi})=\frac{1}{2\pi}\int_0^{2\pi}\frac{R^2-r^2}{R^2-2Rr\cos(\theta-\varphi)+r^2}\varphi(\theta)d\theta\quad(r<R),\qquad u=\varphi\ \ (r=R)$$
是圆盘上狄利克雷问题的唯一解。泊松核 $P>0$ 且 $\frac{1}{2\pi}\int_0^{2\pi}P\,d\theta=1$。` },
      { type: 'thm', title: '上半平面上的解', body: R`若 $\varphi(t)$ 在实轴上连续且有界，则
$$u(x,y)=\frac{1}{\pi}\int_{-\infty}^{+\infty}\frac{y}{(t-x)^2+y^2}\varphi(t)\,dt\qquad(y>0)$$
在上半平面调和，有界，且当 $z\to t_0\in\R$ 时 $u\to\varphi(t_0)$。` },
      { type: 'note', title: '一般单连通区域：借助保形映射', body: R`若 $w=g(z)$ 把区域 $D$ 共形映成单位圆盘（或上半平面），调和函数在共形映射下仍调和（$U(w)$ 调和 $\Rightarrow U(g(z))$ 调和）。先在 $w$ 平面解出，再代回 $z$。` },
      { type: 'example', title: R`求上半平面内的调和函数 $u$，使边界值为 $\varphi(t)=1\ (t>0)$，$\varphi(t)=0\ (t<0)$`, body: R`用 $\arg z$ 构造，或直接代入泊松积分。`, solution: R`$\arg z$ 是 $\ln z$ 的虚部，在上半平面调和，边界上 $t>0$ 时为 0、$t<0$ 时为 $\pi$。所以 $$u=1-\frac1\pi\arg z\qquad(0<\arg z<\pi).$$
（边界在 $t=0$ 处有间断，解在该点附近不连续，其余满足条件。）` },
      { type: 'example', title: R`泊松积分的验证：$\varphi(\theta)=\cos\theta$ 时圆盘 $|z|<1$ 内的解`, body: R`猜出调和函数。`, solution: R`$u=\Re z=x=r\cos\varphi$ 在圆内调和，在 $|z|=1$ 上等于 $\cos\theta$，由唯一性它就是解，不必计算积分。` },
    ]},
  ],
  quiz: [
    { q: R`$u=x^2-y^2+2x$ 是否调和？求其共轭调和函数。`, a: R`$\Delta u=2-2=0$，调和。$f=z^2+2z$，$v=2xy+2y+C$。` },
    { q: R`$\ln|z|$ 在 $\C\setminus\{0\}$ 内调和吗？它有单值共轭调和函数吗？`, a: R`调和；共轭调和函数是 $\Arg z$，在 $\C\setminus\{0\}$ 内不能取成单值的（区域非单连通）。` },
    { q: R`$u$ 在 $|z|\le 2$ 上调和，$u(2e^{i\theta})=\sin^2\theta$，求 $u(0)$。`, a: R`平均值公式：$u(0)=\frac1{2\pi}\int_0^{2\pi}\sin^2\theta d\theta=\frac12$。` },
    { q: R`若 $u$ 在有界区域 $D$ 内调和、在 $\bar D$ 上连续，且边界上 $u=0$，$u$ 是什么？`, a: R`$u\equiv0$（极值原理：最大、最小值都为 0）。` },
    { q: R`若 $f$ 解析，$|f|^2$ 是否调和？`, a: R`一般不调和：$\Delta|f|^2=4|f'|^2$，只有 $f$ 为常数时为 0。` },
    { q: R`写出上半平面的泊松核。`, a: R`$\dfrac{1}{\pi}\dfrac{y}{(t-x)^2+y^2}$。` },
    { q: R`若 $u$ 调和，$f$ 解析，$u\circ f$ 是否调和？`, a: R`是（在单连通局部写 $u=\Re g$，则 $u\circ f=\Re(g\circ f)$）。这就是可以用保形映射转化狄利克雷问题的原因。` },
  ],
},
  ],
});
