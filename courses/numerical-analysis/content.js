COURSE({
  id: "numerical-analysis",
  title: "数值分析 复习手册",
  subtitle: "关键方法 · 误差估计 · 算法与小例题 · 自测题",
  source: "李庆扬、王能超、易大义《数值分析》第五版（清华大学出版社）",
  chapters: [

  // ───────────────────────── 第 1 章 ─────────────────────────
  {
    id: "ch1",
    num: "第1章",
    title: "数值分析与科学计算引论",
    goals: [
      R`会计算绝对误差、相对误差，并判断近似数的有效数字位数`,
      R`会用 Taylor 展开估计函数值与四则运算结果的误差`,
      R`能区分问题的条件数（病态）与算法的数值稳定性`,
      R`会改写公式避免相近数相减、小数作除数等误差危害`,
      R`会用秦九韶算法计算多项式值`
    ],
    summary: R`误差的来源与度量（绝对/相对误差、有效数字），误差在运算中的传播，问题的条件数与算法的数值稳定性，以及几条避免误差危害的原则和秦九韶算法、迭代开方等基本算法设计技术。`,
    sections: [
      {
        title: "1.2 误差与有效数字",
        items: [
          { type: "def", title: "误差的四种来源", body: R`<b>模型误差</b>（数学模型与实际问题之差）、<b>观测误差</b>（原始数据的测量误差）、<b>截断误差</b>（方法误差，如用有限项代替无穷级数）、<b>舍入误差</b>（机器字长有限）。数值分析主要研究后两种。` },
          { type: "def", title: "绝对误差、相对误差、误差限", body: R`设 $x$ 为准确值，$x^*$ 为近似值。
$$e^*=x^*-x,\qquad e_r^*=\frac{e^*}{x}\approx\frac{x^*-x}{x^*}.$$
若 $|e^*|\le\varepsilon^*$，称 $\varepsilon^*$ 为<b>绝对误差限</b>；$\varepsilon_r^*=\varepsilon^*/|x^*|$ 为<b>相对误差限</b>。` },
          { type: "def", title: "有效数字", body: R`若 $|x^*-x|\le\frac12\times10^{m-n+1}$，而 $x^*$ 写成 $x^*=\pm10^m\times(a_1.a_2\cdots a_n)$，$a_1\ne0$，则称 $x^*$ 具有 $n$ 位有效数字。直观地说：误差不超过末位的半个单位，从第一个非零数字到末位都是有效数字。` },
          { type: "thm", title: "有效数字与相对误差限", body: R`若 $x^*$ 有 $n$ 位有效数字，则
$$\varepsilon_r^*\le\frac{1}{2a_1}\times10^{-(n-1)}.$$
反之，若 $\varepsilon_r^*\le\frac{1}{2(a_1+1)}\times10^{-(n-1)}$，则 $x^*$ 至少有 $n$ 位有效数字。<br>结论：有效位数越多，相对误差越小。` },
          { type: "example", title: "判断有效数字", body: R`$\pi=3.14159265\cdots$，取 $x^*=3.1416$，它有几位有效数字？相对误差限是多少？`, solution: R`$|x^*-\pi|=0.0000073\cdots\le0.5\times10^{-4}$，$m=0$，于是 $m-n+1=-4\Rightarrow n=5$，有 5 位有效数字。相对误差限 $\varepsilon_r^*\le\frac{1}{2\times3}\times10^{-4}\approx1.7\times10^{-5}$。` }
        ]
      },
      {
        title: "1.2.3 数值运算的误差估计",
        items: [
          { type: "formula", title: "四则运算的误差传播", body: R`$$\varepsilon(x_1^*\pm x_2^*)\le\varepsilon(x_1^*)+\varepsilon(x_2^*)$$
$$\varepsilon(x_1^*x_2^*)\approx|x_1^*|\varepsilon(x_2^*)+|x_2^*|\varepsilon(x_1^*)$$
$$\varepsilon\!\left(\frac{x_1^*}{x_2^*}\right)\approx\frac{|x_1^*|\varepsilon(x_2^*)+|x_2^*|\varepsilon(x_1^*)}{|x_2^*|^2}$$` },
          { type: "formula", title: "函数值的误差（一阶 Taylor）", body: R`$$\varepsilon(f(x^*))\approx|f'(x^*)|\,\varepsilon(x^*),\qquad
\varepsilon(A^*)\approx\sum_{k=1}^n\left|\frac{\partial f}{\partial x_k}\right|^*\varepsilon(x_k^*).$$` },
          { type: "example", title: "球体积的误差", body: R`测得半径 $R^*=10\,\text{cm}$，误差限 $0.05\,\text{cm}$，求 $V=\frac43\pi R^3$ 的相对误差限。`, solution: R`$\dfrac{\varepsilon(V^*)}{V^*}\approx\dfrac{4\pi R^2\varepsilon(R^*)}{\frac43\pi R^3}=3\dfrac{\varepsilon(R^*)}{R^*}=3\times0.005=1.5\%$。一般地，$x^n$ 的相对误差约为 $x$ 的 $n$ 倍。` }
        ]
      },
      {
        title: "1.3 条件数、稳定性与避免误差危害",
        items: [
          { type: "def", title: "病态问题与条件数", body: R`输入数据的微小扰动引起输出很大变化的问题称为<b>病态问题</b>。计算函数值 $f(x)$ 的条件数
$$C_p=\left|\frac{xf'(x)}{f(x)}\right|\approx\frac{|\Delta f/f|}{|\Delta x/x|}.$$
$C_p\ge10$ 一般即认为是病态的。条件数是<b>问题本身</b>的性质，与算法无关。` },
          { type: "def", title: "数值稳定性", body: R`算法在运算过程中舍入误差<b>不增长</b>（或受控制）称为数值稳定的，否则为不稳定。稳定性是<b>算法</b>的性质。` },
          { type: "example", title: "递推公式的稳定性", body: R`计算 $I_n=\int_0^1\frac{x^n}{x+5}\,dx$。由 $I_n+5I_{n-1}=\frac1n$ 得递推 $I_n=\frac1n-5I_{n-1}$，$I_0=\ln1.2\approx0.18232$。这个算法稳定吗？`, solution: R`若 $I_0$ 有误差 $e_0$，则 $e_n=(-5)^ne_0$，误差每步放大 5 倍。用 $I_0^*=0.18232$ 计算得 $I_5^*\approx0.0333$，$I_6^*\approx0$，$I_7^*\approx0.1429$，$I_8^*\approx-0.589$——但 $I_n>0$ 且单调减，显然错误。<br>改为<b>倒推</b> $I_{n-1}=\frac15\left(\frac1n-I_n\right)$：误差每步缩小为 $1/5$，是稳定算法。初值可由 $\frac{1}{6(n+1)}\lt I_n\lt \frac{1}{5(n+1)}$ 取中点。` },
          { type: "warn", title: "截断误差与舍入误差要分清", body: R`缩小步长 $h$ 能减小截断误差，但运算次数增加、舍入误差累积，并不总是越小越好（第4章数值微分是典型例子）。另外，<b>有效数字看的是误差限而不是小数位数</b>：$0.0312$ 与 $3.12\times10^{-2}$ 有相同的有效数字；把 $x^*=2.000$ 写成 $2$ 会丢失"误差限 $0.0005$"的信息。` },
          { type: "note", title: "避免误差危害的原则", body: R`<ol>
<li><b>避免相近两数相减</b>（有效数字大量丢失）：如 $\sqrt{x+1}-\sqrt x=\dfrac{1}{\sqrt{x+1}+\sqrt x}$，$1-\cos x=2\sin^2\frac x2$，$\ln x_1-\ln x_2=\ln\frac{x_1}{x_2}$。</li>
<li><b>避免用绝对值很小的数作除数</b>。</li>
<li><b>避免大数"吃掉"小数</b>：多个数相加时按绝对值从小到大相加。</li>
<li><b>简化计算步骤、减少运算次数</b>（如秦九韶算法）。</li>
<li><b>选用数值稳定的公式</b>。</li></ol>` },
          { type: "example", title: "二次方程求根", body: R`用 4 位有效数字求 $x^2-56x+1=0$ 的两根。`, solution: R`$x_1=28+\sqrt{783}\approx28+27.982=55.98$。若用 $x_2=28-27.982=0.018$，只剩 2 位有效数字。改用韦达定理 $x_2=\dfrac{1}{x_1}=\dfrac{1}{55.98}\approx0.01786$，有 4 位有效数字。` }
        ]
      },
      {
        title: "1.4 算法设计技术",
        items: [
          { type: "formula", title: "秦九韶（Horner）算法", body: R`计算 $p(x)=a_0x^n+a_1x^{n-1}+\cdots+a_n$：
$$b_0=a_0,\qquad b_i=b_{i-1}x^*+a_i\ (i=1,\dots,n),\qquad p(x^*)=b_n.$$
只需 $n$ 次乘法和 $n$ 次加法（直接计算需约 $n(n+1)/2$ 次乘法）。` },
          { type: "example", title: "秦九韶算法算例", body: R`用秦九韶算法计算 $p(x)=2x^3-5x^2+3x-7$ 在 $x=3$ 处的值。`, solution: R`$b_0=2$；$b_1=2\cdot3-5=1$；$b_2=1\cdot3+3=6$；$b_3=6\cdot3-7=11$。所以 $p(3)=11$。` },
          { type: "formula", title: "迭代开方（Newton 法求 √a）", body: R`$$x_{k+1}=\frac12\left(x_k+\frac{a}{x_k}\right).$$
对任意 $x_0>0$ 都收敛到 $\sqrt a$，且是平方收敛的（每步有效数字约加倍）。<br>例：$a=2,x_0=1$：$1.5,\ 1.416667,\ 1.414216,\ 1.4142136$。` },
          { type: "note", title: "其他技术", body: R`<b>以直代曲</b>（局部线性化，如 Newton 法）与<b>化整为"零"</b>（无限逼近，如区间对分、积分细分）；<b>加权平均的松弛技术</b>：两个近似值 $x_1,x_2$ 加权组合 $(1-\omega)x_1+\omega x_2$ 以提高精度，Richardson 外推、Romberg 积分都基于此思想。` }
        ]
      }
    ],
    quiz: [
      { q: R`近似值 $x^*=0.031\,20$ 的绝对误差限为 $0.5\times10^{-5}$，它有几位有效数字？`, a: R`$x^*=3.120\times10^{-2}$，$m=-2$，由 $-2-n+1=-5$ 得 $n=4$，有 4 位有效数字（末尾的 0 也是有效数字）。` },
      { q: R`条件数和数值稳定性分别描述什么？`, a: R`条件数描述<b>问题</b>对输入扰动的敏感程度，与算法无关；数值稳定性描述<b>算法</b>在计算过程中对舍入误差的放大程度。病态问题即使用稳定算法也难算准。` },
      { q: R`$x$ 很大时，如何计算 $\ln(x-\sqrt{x^2-1})$ 才能避免有效数字丢失？`, a: R`$x-\sqrt{x^2-1}$ 是相近两数相减。改写为 $-\ln(x+\sqrt{x^2-1})$。` },
      { q: R`若 $x^*$ 的相对误差为 $\delta$，则 $(x^*)^n$ 与 $\sqrt[n]{x^*}$ 的相对误差约为多少？`, a: R`由 $\varepsilon_r(f)\approx|xf'/f|\varepsilon_r(x)$，分别约为 $n\delta$ 与 $\delta/n$。` },
      { q: R`计算 $f(x)=\tan x$ 在 $x$ 接近 $\pi/2$ 时是否病态？`, a: R`$C_p=\left|\dfrac{x\sec^2x}{\tan x}\right|=\left|\dfrac{2x}{\sin2x}\right|\to\infty$（$x\to\pi/2$），是病态的。` }
    ]
  },

  // ───────────────────────── 第 2 章 ─────────────────────────
  {
    id: "ch2",
    num: "第2章",
    title: "插值法",
    goals: [
      R`会写出 Lagrange 插值多项式并用余项公式估计误差`,
      R`会造均差表、写 Newton 插值多项式，知道均差与导数的关系`,
      R`会构造（含导数条件的）Hermite 插值多项式`,
      R`能解释 Runge 现象，知道分段低次插值的误差阶`,
      R`会建立三次样条的三弯矩方程并处理三类边界条件`
    ],
    summary: R`用通过给定点的多项式近似函数：Lagrange 形式与插值余项，均差与 Newton 形式（及差分形式），Hermite 插值，高次插值的 Runge 现象，分段低次插值和三次样条插值。`,
    sections: [
      {
        title: "2.1–2.2 多项式插值与 Lagrange 插值",
        items: [
          { type: "thm", title: "插值多项式的存在唯一性", body: R`给定 $n+1$ 个互异节点 $x_0,\dots,x_n$ 及函数值 $y_i$，满足 $P(x_i)=y_i$ 的次数 $\le n$ 的多项式<b>存在且唯一</b>（Vandermonde 行列式不为零）。所以 Lagrange 形式与 Newton 形式只是同一多项式的不同写法。` },
          { type: "formula", title: "Lagrange 插值多项式", body: R`$$L_n(x)=\sum_{k=0}^ny_k\,l_k(x),\qquad l_k(x)=\prod_{j\ne k}\frac{x-x_j}{x_k-x_j}=\frac{\omega_{n+1}(x)}{(x-x_k)\,\omega'_{n+1}(x_k)},$$
其中 $\omega_{n+1}(x)=\prod_{j=0}^n(x-x_j)$。基函数满足 $l_k(x_j)=\delta_{kj}$，且 $\sum_k x_k^m l_k(x)\equiv x^m\ (m\le n)$，特别地 $\sum_k l_k(x)\equiv1$。` },
          { type: "thm", title: "插值余项", body: R`若 $f^{(n)}$ 在 $[a,b]$ 上连续，$f^{(n+1)}$ 在 $(a,b)$ 内存在，则
$$R_n(x)=f(x)-L_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,\omega_{n+1}(x),\quad\xi\in(a,b).$$
误差限 $|R_n(x)|\le\dfrac{M_{n+1}}{(n+1)!}|\omega_{n+1}(x)|$，$M_{n+1}=\max|f^{(n+1)}|$。<br>线性插值：$|R_1(x)|\le\dfrac{M_2}{8}(x_1-x_0)^2$。` },
          { type: "example", title: "求 √115", body: R`已知 $\sqrt{100}=10,\ \sqrt{121}=11,\ \sqrt{144}=12$。分别用线性插值（取 100, 121）和抛物线插值求 $\sqrt{115}$ 的近似值，并估计误差。`, solution: R`<b>线性：</b>$L_1(115)=10+\dfrac{115-100}{121-100}\cdot1=10.7143$。<br>$f''=-\frac14x^{-3/2}$，$M_2=\frac14\times10^{-3}$，$|R_1|\le\frac{M_2}{2}|15\times(-6)|=1.125\times10^{-2}$。<br><b>抛物线：</b>
$$L_2(115)=10\frac{(15)(-6)}{(-21)(-44)}+11\frac{(15)(-29)}{(21)(-23)}+12\frac{(-6)(-29)}{(44)(23)}\approx10.7228.$$
$f'''=\frac38x^{-5/2}$，$M_3=\frac38\times10^{-5}$，$|R_2|\le\frac{M_3}{6}|15\cdot(-6)\cdot(-29)|\approx1.63\times10^{-3}$。<br>真值 $10.72381$，实际误差分别为 $0.0095$ 和 $0.0010$，均在估计范围内。` }
        ]
      },
      {
        title: "2.3 均差与 Newton 插值",
        items: [
          { type: "def", title: "均差（差商）", body: R`$$f[x_0,x_1]=\frac{f(x_1)-f(x_0)}{x_1-x_0},\qquad f[x_0,\dots,x_k]=\frac{f[x_1,\dots,x_k]-f[x_0,\dots,x_{k-1}]}{x_k-x_0}.$$
性质：(1) $f[x_0,\dots,x_k]=\sum_{j=0}^k\dfrac{f(x_j)}{\omega'_{k+1}(x_j)}$，对节点<b>对称</b>；(2) $f[x_0,\dots,x_n]=\dfrac{f^{(n)}(\xi)}{n!}$；(3) $n$ 次多项式的 $k$ 阶均差当 $k>n$ 时为 0。` },
          { type: "formula", title: "Newton 插值公式", body: R`$$N_n(x)=f(x_0)+f[x_0,x_1](x-x_0)+\cdots+f[x_0,\dots,x_n](x-x_0)\cdots(x-x_{n-1}),$$
$$R_n(x)=f[x,x_0,\dots,x_n]\,\omega_{n+1}(x).$$
优点：增加一个节点只需添加一项 $N_{n+1}=N_n+f[x_0,\dots,x_{n+1}]\omega_{n+1}(x)$，用均差表逐列计算。` },
          { type: "example", title: "均差表", body: R`给定 $f(0)=1,\ f(1)=2,\ f(2)=5,\ f(3)=10$，作 Newton 插值多项式。`, solution: R`<table><tr><th>$x_i$</th><th>$f$</th><th>一阶</th><th>二阶</th><th>三阶</th></tr>
<tr><td>0</td><td>1</td><td></td><td></td><td></td></tr>
<tr><td>1</td><td>2</td><td>1</td><td></td><td></td></tr>
<tr><td>2</td><td>5</td><td>3</td><td>1</td><td></td></tr>
<tr><td>3</td><td>10</td><td>5</td><td>1</td><td>0</td></tr></table>
$N_3(x)=1+x+x(x-1)=x^2+1$。三阶均差为 0，说明数据来自二次多项式。` },
          { type: "formula", title: "差分与等距节点 Newton 公式", body: R`等距节点 $x_k=x_0+kh$，向前差分 $\Delta f_k=f_{k+1}-f_k$，$\Delta^mf_k=\Delta^{m-1}f_{k+1}-\Delta^{m-1}f_k$；向后差分 $\nabla f_k=f_k-f_{k-1}$。关系：
$$f[x_0,\dots,x_k]=\frac{\Delta^kf_0}{k!\,h^k}.$$
Newton 前插公式（$x=x_0+th$，用于表头附近）：
$$N_n(x_0+th)=f_0+t\Delta f_0+\frac{t(t-1)}{2!}\Delta^2f_0+\cdots+\frac{t(t-1)\cdots(t-n+1)}{n!}\Delta^nf_0.$$
Newton 后插公式（$x=x_n+th$，用于表尾附近）用 $\nabla^kf_n$ 与 $t(t+1)\cdots(t+k-1)/k!$。` }
        ]
      },
      {
        title: "2.4 Hermite 插值",
        items: [
          { type: "formula", title: "两点三次 Hermite 插值", body: R`给定 $f(x_k),f'(x_k)$，$k=0,1$，$h=x_1-x_0$：
$$H_3(x)=y_0\alpha_0+y_1\alpha_1+m_0\beta_0+m_1\beta_1,$$
$$\alpha_0=\Big(1+2\tfrac{x-x_0}{x_1-x_0}\Big)\Big(\tfrac{x-x_1}{x_0-x_1}\Big)^2,\quad\beta_0=(x-x_0)\Big(\tfrac{x-x_1}{x_0-x_1}\Big)^2$$
（$\alpha_1,\beta_1$ 对称写出）。余项
$$R_3(x)=\frac{f^{(4)}(\xi)}{4!}(x-x_0)^2(x-x_1)^2.$$` },
          { type: "formula", title: "一般 Hermite 插值与重节点均差", body: R`$2n+2$ 个条件 $H(x_j)=f_j,\ H'(x_j)=f_j'$ 确定唯一的 $2n+1$ 次多项式，余项 $\dfrac{f^{(2n+2)}(\xi)}{(2n+2)!}\omega_{n+1}^2(x)$。<br>重节点均差：$f[x_0,x_0]=f'(x_0)$，$f[x_0,\dots,x_0]$（$n+1$ 个）$=\dfrac{f^{(n)}(x_0)}{n!}$，可用重节点均差表写 Newton 型 Hermite 插值。` },
          { type: "example", title: "非标准 Hermite 条件", body: R`求 $P(x)$ 使 $P(0)=0,\ P(1)=1,\ P(2)=1,\ P'(1)=1$，次数 $\le3$。`, solution: R`先作过三点的 Newton 插值：$f[0,1]=1$，$f[1,2]=0$，$f[0,1,2]=-\frac12$，$N_2=x-\frac12x(x-1)$。设 $P=N_2+Ax(x-1)(x-2)$，由 $P'(1)=1-\frac12+A\cdot(1\cdot(-1))=1$ 得 $A=-\frac12$。<br>$P(x)=x-\frac12x(x-1)-\frac12x(x-1)(x-2)=-\frac12x^3+x^2+\frac12x$。` }
        ]
      },
      {
        title: "2.5 分段低次插值",
        items: [
          { type: "warn", title: "Runge 现象", body: R`对 $f(x)=\dfrac{1}{1+25x^2}$ 在 $[-1,1]$ 上取等距节点作 $L_n$，$n$ 增大时端点附近误差反而<b>趋于无穷</b>。高次插值是病态的，实际中一般不用 $n>7$ 的等距插值。解决：分段低次插值、样条插值，或改用 Chebyshev 节点（第3章）。` },
          { type: "formula", title: "分段线性与分段三次 Hermite 插值", body: R`分段线性插值 $I_h(x)$：每个小区间上作线性插值，
$$\max|f-I_h|\le\frac{M_2}{8}h^2\quad(h=\max h_k),$$
$h\to0$ 时一致收敛，但导数不连续。<br>分段三次 Hermite 插值 $I_h$：用节点处的 $f,f'$，$\in C^1$，
$$\max|f-I_h|\le\frac{M_4}{384}h^4.$$` }
        ]
      },
      {
        title: "2.6 三次样条插值",
        items: [
          { type: "def", title: "三次样条函数", body: R`$S(x)\in C^2[a,b]$，且在每个 $[x_j,x_{j+1}]$ 上是三次多项式。满足 $S(x_j)=y_j$ 的为三次样条插值函数。共 $4n$ 个参数，插值和连续性给出 $4n-2$ 个条件，还需 2 个<b>边界条件</b>：<br>
① 第一种：$S'(x_0)=f_0',\ S'(x_n)=f_n'$；<br>
② 第二种：$S''(x_0)=f_0'',\ S''(x_n)=f_n''$，特别 $S''=0$ 时称<b>自然样条</b>；<br>
③ 第三种（周期）：$S^{(k)}(x_0+0)=S^{(k)}(x_n-0)$，$k=0,1,2$。` },
          { type: "formula", title: "三弯矩方程（M 关系式）", body: R`记 $M_j=S''(x_j)$，$h_j=x_{j+1}-x_j$。在 $[x_j,x_{j+1}]$ 上
$$S(x)=M_j\frac{(x_{j+1}-x)^3}{6h_j}+M_{j+1}\frac{(x-x_j)^3}{6h_j}+\Big(y_j-\frac{M_jh_j^2}{6}\Big)\frac{x_{j+1}-x}{h_j}+\Big(y_{j+1}-\frac{M_{j+1}h_j^2}{6}\Big)\frac{x-x_j}{h_j}.$$
由 $S'$ 连续得
$$\mu_jM_{j-1}+2M_j+\lambda_jM_{j+1}=d_j,\quad j=1,\dots,n-1,$$
$$\mu_j=\frac{h_{j-1}}{h_{j-1}+h_j},\ \lambda_j=1-\mu_j,\ d_j=6f[x_{j-1},x_j,x_{j+1}].$$
系数矩阵严格对角占优，用追赶法求解。第一种边界补充 $2M_0+M_1=\frac{6}{h_0}(f[x_0,x_1]-f_0')$ 等。` },
          { type: "example", title: "自然样条算例", body: R`数据 $(0,0),(1,1),(2,0)$，求自然三次样条在 $x=0.5$ 处的值。`, solution: R`$h=1$，$\mu_1=\lambda_1=\frac12$，$f[0,1]=1,f[1,2]=-1$，$f[0,1,2]=-1$，$d_1=-6$。自然边界 $M_0=M_2=0$，$2M_1=-6\Rightarrow M_1=-3$。<br>在 $[0,1]$ 上：$S(x)=-3\cdot\frac{x^3}{6}+0+\big(1+\frac36\big)x=-\frac12x^3+\frac32x$，$S(0.5)=-0.0625+0.75=0.6875$。` },
          { type: "thm", title: "误差界与收敛性", body: R`$f\in C^4[a,b]$，$S$ 为第一或第二种边界条件的三次样条，则
$$\|f^{(k)}-S^{(k)}\|_\infty\le C_k\|f^{(4)}\|_\infty h^{4-k},\quad C_0=\frac{5}{384},\ C_1=\frac1{24},\ C_2=\frac38.$$
因此 $h\to0$ 时 $S,S',S''$ 分别一致收敛到 $f,f',f''$。` }
        ]
      }
    ],
    quiz: [
      { q: R`Lagrange 基函数满足 $\sum_{k=0}^n(x_k-x)^2l_k(x)=?$（$n\ge2$）`, a: R`展开后用 $\sum x_k^ml_k(x)=x^m$（$m\le n$）：$x^2-2x\cdot x+x^2\cdot1=0$。` },
      { q: R`$f(x)=x^7+x^4+3x+1$，求 $f[2^0,2^1,\dots,2^7]$ 和 $f[2^0,\dots,2^8]$。`, a: R`由 $f[x_0,\dots,x_n]=f^{(n)}(\xi)/n!$：七阶均差 $=7!/7!=1$，八阶均差 $=0$。` },
      { q: R`在 $[0,1]$ 上用等距节点对 $e^x$ 作分段线性插值，要求误差不超过 $10^{-6}$，步长 $h$ 应取多大？`, a: R`$\frac{M_2}{8}h^2=\frac{e}{8}h^2\le10^{-6}\Rightarrow h\le\sqrt{8\times10^{-6}/e}\approx1.72\times10^{-3}$。` },
      { q: R`为什么高次等距插值不可靠？有哪些替代方案？`, a: R`Runge 现象：$\omega_{n+1}(x)$ 在端点附近很大，且对数据扰动敏感（病态）。替代：分段低次插值、三次样条、Chebyshev 节点插值。` },
      { q: R`三次样条比分段三次 Hermite 插值的优势是什么？`, a: R`样条只需节点函数值（加两个边界条件），不需要每个节点的导数值，且整体 $C^2$ 光滑；分段 Hermite 需要所有导数值且只有 $C^1$。` },
      { q: R`写出三次样条三弯矩方程中 $d_j$ 的表达式，并说明为什么方程组有唯一解。`, a: R`$d_j=6f[x_{j-1},x_j,x_{j+1}]$。系数矩阵对角元为 2，非对角元 $\mu_j+\lambda_j=1\lt 2$，严格对角占优，故非奇异。` }
    ]
  },

  // ───────────────────────── 第 3 章 ─────────────────────────
  {
    id: "ch3",
    num: "第3章",
    title: "函数逼近与快速傅里叶变换",
    goals: [
      R`会计算函数的常用范数、内积，写出最佳平方逼近的法方程`,
      R`掌握 Legendre、Chebyshev 多项式的定义、递推与正交性`,
      R`会用 Chebyshev 交错定理和极小性求简单函数的最佳一致逼近`,
      R`会做离散数据的最小二乘拟合（含线性化技巧）`,
      R`会求简单函数的 Padé 逼近，知道 FFT 的思想和计算量`
    ],
    summary: R`在赋范线性空间中讨论最佳逼近：正交多项式（Legendre、Chebyshev），最佳一致逼近与 Chebyshev 交错定理，最佳平方逼近与法方程，离散数据的最小二乘拟合，Padé 有理逼近，三角插值与 FFT。`,
    sections: [
      {
        title: "3.1 函数逼近的基本概念",
        items: [
          { type: "thm", title: "Weierstrass 定理", body: R`设 $f\in C[a,b]$，则对任意 $\varepsilon>0$ 存在多项式 $p$ 使 $\max_{[a,b]}|f-p|\lt \varepsilon$。Bernstein 多项式 $B_n(f,x)=\sum_{k=0}^nf(\frac kn)\binom nkx^k(1-x)^{n-k}$ 一致收敛到 $f$，但收敛很慢。` },
          { type: "def", title: "常用范数与内积", body: R`$C[a,b]$ 上：$\|f\|_\infty=\max|f(x)|$，$\|f\|_1=\int_a^b|f|dx$，$\|f\|_2=\big(\int_a^bf^2dx\big)^{1/2}$。<br>带权内积 $(f,g)=\int_a^b\rho(x)f(x)g(x)dx$，$\rho\ge0$ 为权函数。Cauchy–Schwarz：$|(u,v)|^2\le(u,u)(v,v)$。<br><b>Gram 矩阵</b> $G=[(u_i,u_j)]$ 非奇异 $\iff u_0,\dots,u_n$ 线性无关。` },
          { type: "def", title: "最佳逼近", body: R`在子空间 $\Phi=\text{span}\{\varphi_0,\dots,\varphi_n\}$ 中求 $p^*$ 使 $\|f-p^*\|=\min_{p\in\Phi}\|f-p\|$。取 $\|\cdot\|_\infty$ 为<b>最佳一致逼近</b>，取 $\|\cdot\|_2$ 为<b>最佳平方逼近</b>，离散情形即<b>最小二乘</b>。` }
        ]
      },
      {
        title: "3.2 正交多项式",
        items: [
          { type: "thm", title: "正交多项式的性质", body: R`若 $\{\varphi_k\}$ 在 $[a,b]$ 上关于 $\rho$ 正交，$\varphi_k$ 首项系数非零：<br>
(1) 任何 $n$ 次多项式可表为 $\varphi_0,\dots,\varphi_n$ 的线性组合；<br>
(2) $\varphi_n$ 与所有次数 $\lt n$ 的多项式正交；<br>
(3) 三项递推 $\varphi_{n+1}=(x-\alpha_n)\varphi_n-\beta_n\varphi_{n-1}$，$\alpha_n=\frac{(x\varphi_n,\varphi_n)}{(\varphi_n,\varphi_n)}$，$\beta_n=\frac{(\varphi_n,\varphi_n)}{(\varphi_{n-1},\varphi_{n-1})}$；<br>
(4) $\varphi_n$ 在 $(a,b)$ 内有 $n$ 个互异实根。` },
          { type: "formula", title: "Legendre 多项式（[-1,1]，ρ=1）", body: R`$$P_n(x)=\frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2-1)^n,\qquad (P_m,P_n)=\begin{cases}0,&m\ne n\\ \dfrac{2}{2n+1},&m=n\end{cases}$$
$$(n+1)P_{n+1}=(2n+1)xP_n-nP_{n-1},\quad P_0=1,\ P_1=x,\ P_2=\tfrac12(3x^2-1),\ P_3=\tfrac12(5x^3-3x).$$
首项系数为 1 的 $\tilde P_n$ 在所有首一 $n$ 次多项式中 $\|\cdot\|_2$ 最小。` },
          { type: "formula", title: "Chebyshev 多项式（[-1,1]，ρ=1/√(1−x²)）", body: R`$$T_n(x)=\cos(n\arccos x),\qquad T_{n+1}=2xT_n-T_{n-1},\ T_0=1,\ T_1=x,\ T_2=2x^2-1,\ T_3=4x^3-3x.$$
$$(T_m,T_n)=\begin{cases}0,&m\ne n\\ \pi/2,&m=n\ne0\\ \pi,&m=n=0\end{cases}$$
$T_n$ 首项系数 $2^{n-1}$；零点 $x_k=\cos\frac{(2k-1)\pi}{2n}$；在 $x=\cos\frac{k\pi}{n}$ 处交替取 $\pm1$。<br><b>极小性</b>：$\tilde T_n=2^{1-n}T_n$ 在所有首一 $n$ 次多项式中 $\|\cdot\|_\infty$ 最小，$\|\tilde T_n\|_\infty=2^{1-n}$。` },
          { type: "thm", title: "Chebyshev 零点插值", body: R`以 $T_{n+1}$ 的零点为节点作 $L_n$，则
$$\max_{[-1,1]}|f-L_n|\le\frac{M_{n+1}}{2^n(n+1)!},$$
这是使 $\max|\omega_{n+1}|$ 最小的节点选取，可避免 Runge 现象。一般区间用 $x=\frac{b-a}{2}t+\frac{a+b}{2}$ 变换。` },
          { type: "note", title: "其他正交多项式", body: R`第二类 Chebyshev 多项式 $U_n$（$\rho=\sqrt{1-x^2}$）；Laguerre 多项式 $L_n$（$[0,\infty)$，$\rho=e^{-x}$）；Hermite 多项式 $H_n$（$(-\infty,\infty)$，$\rho=e^{-x^2}$）。它们对应第4章不同的 Gauss 型求积公式。` }
        ]
      },
      {
        title: "3.1.4 / 3.3 最佳一致逼近与最佳平方逼近",
        items: [
          { type: "thm", title: "Chebyshev 交错定理（最佳一致逼近）", body: R`$p^*\in H_n$ 是 $f\in C[a,b]$ 的最佳一致逼近多项式 $\iff$ $f-p^*$ 在 $[a,b]$ 上至少有 $n+2$ 个点交替取得 $\pm\|f-p^*\|_\infty$（Chebyshev 交错点组）。最佳一致逼近多项式存在且唯一。<br>推论：若 $f^{(n+1)}$ 在 $[a,b]$ 上不变号，则端点 $a,b$ 都是交错点。` },
          { type: "formula", title: "最佳一次一致逼近", body: R`$f''$ 不变号时，$p_1^*(x)=a_0+a_1x$：
$$a_1=\frac{f(b)-f(a)}{b-a},\quad f'(x_2)=a_1\ (\text{确定}x_2),\quad a_0=\frac{f(a)+f(x_2)}{2}-a_1\frac{a+x_2}{2}.$$` },
          { type: "formula", title: "最佳平方逼近与法方程", body: R`$S^*=\sum_{j=0}^na_j^*\varphi_j$ 满足法方程 $\sum_j(\varphi_k,\varphi_j)a_j=(f,\varphi_k)$，$k=0,\dots,n$，即 $Ga=d$。误差
$$\|\delta\|_2^2=\|f\|_2^2-\sum_ka_k^*(f,\varphi_k).$$
<b>注意</b>：取 $\varphi_k=x^k$ 于 $[0,1]$ 时 $G$ 为 Hilbert 矩阵，严重病态。应改用正交多项式：此时 $G$ 对角，$a_k^*=\dfrac{(f,\varphi_k)}{(\varphi_k,\varphi_k)}$（广义 Fourier 系数），且增加项时旧系数不变。` },
          { type: "example", title: "一致逼近与平方逼近对比", body: R`在 $[-1,1]$ 上用一次多项式逼近 $f(x)=x^2$：(1) 最佳一致逼近；(2) 最佳平方逼近（用 Legendre 展开）。`, solution: R`(1) $x^2=\frac12T_2+\frac12$，而 $\frac12T_2$ 在 $0,\pm1$ 三点（$n+2=3$）交替取 $\pm\frac12$，故 $p_1^*=\frac12$，误差 $\frac12$。<br>(2) $a_0=\frac{(x^2,1)}{(1,1)}=\frac{2/3}{2}=\frac13$，$a_1=\frac{(x^2,x)}{(x,x)}=0$，$S^*=\frac13$。最大误差 $\frac23$，但平方误差 $\|x^2-\frac13\|_2^2=\frac25-\frac13\cdot\frac23=\frac{8}{45}$ 更小。两种准则的最优解不同。` },
          { type: "warn", title: "不同范数下的\"最佳\"不同", body: R`最佳一致逼近（$\|\cdot\|_\infty$）和最佳平方逼近（$\|\cdot\|_2$）一般不是同一个多项式；离散最小二乘只在给定点上最优。另外，Chebyshev 多项式的正交性带权 $\frac{1}{\sqrt{1-x^2}}$，算展开系数时不要漏掉权函数；区间不是 $[-1,1]$ 时要先作变量代换。` },
          { type: "formula", title: "Chebyshev 级数", body: R`$f(x)\sim\dfrac{C_0}{2}+\sum_{k\ge1}C_kT_k(x)$，$C_k=\dfrac2\pi\int_{-1}^1\dfrac{f(x)T_k(x)}{\sqrt{1-x^2}}dx$。截断的部分和是<b>近似最佳一致逼近</b>，误差约为 $|C_{n+1}|$。` }
        ]
      },
      {
        title: "3.4 曲线拟合的最小二乘法",
        items: [
          { type: "formula", title: "离散最小二乘", body: R`给定数据 $(x_i,y_i)$，$i=0,\dots,m$，权 $\omega_i$，求 $S^*\in\text{span}\{\varphi_0,\dots,\varphi_n\}$ 使 $\sum_i\omega_i[S(x_i)-y_i]^2$ 最小。法方程
$$\sum_{j=0}^n(\varphi_k,\varphi_j)a_j=(f,\varphi_k),\quad(\varphi_k,\varphi_j)=\sum_i\omega_i\varphi_k(x_i)\varphi_j(x_i).$$
非线性模型常先线性化：$y=ae^{bx}\Rightarrow\ln y=\ln a+bx$；$y=\frac{x}{ax+b}\Rightarrow\frac1y=a+\frac bx$。` },
          { type: "example", title: "直线拟合", body: R`数据 $x=1,2,3,4$，$y=4,4.5,6,8$，用 $y=a+bx$ 作最小二乘拟合。`, solution: R`$\sum1=4,\ \sum x_i=10,\ \sum x_i^2=30,\ \sum y_i=22.5,\ \sum x_iy_i=63$。法方程
$$\begin{pmatrix}4&10\\10&30\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}22.5\\63\end{pmatrix}\Rightarrow a=2.25,\ b=1.35.$$
拟合直线 $y=2.25+1.35x$。` },
          { type: "note", title: "用离散正交多项式拟合", body: R`构造关于点集 $\{x_i\}$ 正交的多项式 $P_k$（三项递推，$\alpha_k=\frac{(xP_k,P_k)}{(P_k,P_k)}$，$\beta_k=\frac{(P_k,P_k)}{(P_{k-1},P_{k-1})}$），则 $a_k^*=\frac{(f,P_k)}{(P_k,P_k)}$，避免病态的法方程，且可逐次增加次数。` }
        ]
      },
      {
        title: "3.5 有理逼近",
        items: [
          { type: "formula", title: "Padé 逼近", body: R`$R_{nm}(x)=\dfrac{P_n(x)}{Q_m(x)}$，$Q_m(0)=1$，使 $f(x)Q_m(x)-P_n(x)=O(x^{n+m+1})$，即 $R_{nm}$ 与 $f$ 的 Taylor 展开前 $n+m+1$ 项一致。比同样参数个数的 Taylor 多项式通常精度更高、适用范围更大。` },
          { type: "example", title: "eˣ 的 [1/1] Padé 逼近", body: R`求 $e^x$ 的 $R_{11}(x)=\dfrac{a_0+a_1x}{1+b_1x}$。`, solution: R`$(1+x+\frac{x^2}{2}+\cdots)(1+b_1x)-(a_0+a_1x)=O(x^3)$。比较系数：$x^0$：$a_0=1$；$x^1$：$1+b_1=a_1$；$x^2$：$\frac12+b_1=0$。得 $b_1=-\frac12,a_1=\frac12$，$R_{11}=\dfrac{1+x/2}{1-x/2}$。<br>（$x=0.5$ 时 $R_{11}=1.6667$，真值 $1.6487$；同样 3 个参数的 Taylor $1+x+\frac{x^2}{2}=1.625$。）` },
          { type: "note", title: "连分式", body: R`有理函数可化为连分式 $R(x)=a_0+\cfrac{x}{b_1+\cfrac{x}{b_2+\cdots}}$ 计算，所需乘除次数少于直接计算分子分母多项式。` }
        ]
      },
      {
        title: "3.6 三角逼近与 FFT",
        items: [
          { type: "formula", title: "最佳平方三角逼近与三角插值", body: R`$2\pi$ 周期函数的 Fourier 部分和 $S_n(x)=\frac{a_0}{2}+\sum_{k=1}^n(a_k\cos kx+b_k\sin kx)$ 是最佳平方三角逼近。<br>离散情形：$N$ 个等距点 $x_j=\frac{2\pi j}{N}$ 上，$\{e^{ikx}\}_{k=0}^{N-1}$ 关于离散内积正交，系数
$$c_k=\frac1N\sum_{j=0}^{N-1}f_j\,e^{-ikj\frac{2\pi}{N}},$$
即 $N$ 点<b>离散 Fourier 变换（DFT）</b>。` },
          { type: "formula", title: "FFT 的基本思想", body: R`DFT：$c_k=\sum_{j=0}^{N-1}x_j\omega^{kj}$，$\omega=e^{-2\pi i/N}$，直接计算需 $N^2$ 次复数乘法。<br>当 $N=2^p$ 时，利用 $\omega^N=1$、$\omega^{N/2}=-1$ 的周期性与对称性，把 $N$ 点 DFT 拆成两个 $N/2$ 点 DFT（偶数项与奇数项）：
$$c_k=A_k+\omega^kB_k,\qquad c_{k+N/2}=A_k-\omega^kB_k.$$
递归进行，总乘法次数约 $\frac N2\log_2N$。$N=1024$ 时约为直接法的 $1/200$。` }
        ]
      }
    ],
    quiz: [
      { q: R`用 Chebyshev 多项式极小性求 $f(x)=x^3$ 在 $[-1,1]$ 上的二次最佳一致逼近。`, a: R`$x^3-p_2^*(x)=\tilde T_3=\frac14T_3=x^3-\frac34x$，所以 $p_2^*=\frac34x$，误差 $\frac14$。` },
      { q: R`为什么不宜用 $1,x,\dots,x^n$ 作基函数在 $[0,1]$ 上作最佳平方逼近？`, a: R`法方程的 Gram 矩阵是 Hilbert 矩阵 $H_{ij}=\frac1{i+j+1}$，条件数随 $n$ 极快增长（病态），舍入误差会严重影响解。应用正交多项式作基。` },
      { q: R`Chebyshev 多项式 $T_4(x)$ 是什么？它的零点是什么？`, a: R`$T_4=2xT_3-T_2=8x^4-8x^2+1$；零点 $\cos\frac{(2k-1)\pi}{8}$，$k=1,2,3,4$，即 $\pm0.9239,\pm0.3827$。` },
      { q: R`拟合 $y=ae^{bx}$ 时，为什么先取对数？取对数后求得的是不是原问题的最小二乘解？`, a: R`取对数后 $\ln y=\ln a+bx$ 关于参数线性，可解线性法方程。但它最小化的是 $\sum(\ln y_i-\ln a-bx_i)^2$，与原问题 $\sum(y_i-ae^{bx_i})^2$ 的最优解一般不同，只是近似。` },
      { q: R`$N=2^p$ 时 FFT 的计算量是多少？为什么能减少计算量？`, a: R`约 $\frac N2\log_2N$ 次复数乘法。利用 $\omega^{kj}$ 的周期性和对称性，把 DFT 递归分解为规模减半的子问题，避免大量重复乘法。` }
    ]
  },

  // ───────────────────────── 第 4 章 ─────────────────────────
  {
    id: "ch4",
    num: "第4章",
    title: "数值积分与数值微分",
    summary: R`用节点函数值的加权和近似积分：代数精度、插值型求积公式、Newton–Cotes 公式（梯形、Simpson）及其余项，复合求积，Romberg 外推，自适应积分，Gauss 求积；最后讨论数值微分及其步长选择。`,
    goals: [
      R`会用代数精度的定义确定求积公式的参数并判断其代数精度`,
      R`能写出梯形、Simpson 公式及其复合公式的余项，并据此确定步长`,
      R`会用 Romberg 算法计算积分并说明外推原理`,
      R`会构造 Gauss 求积公式，知道 $n+1$ 点 Gauss 公式的代数精度为 $2n+1$`,
      R`会用中点公式求导并分析截断误差与舍入误差的权衡`
    ],
    sections: [
      {
        title: "4.1 数值积分概论",
        items: [
          { type: "def", title: "求积公式与代数精度", body: R`$$\int_a^bf(x)dx\approx\sum_{k=0}^nA_kf(x_k).$$
若对 $f=1,x,\dots,x^m$ 都精确成立，但对 $x^{m+1}$ 不精确，则称公式具有 <b>$m$ 次代数精度</b>。确定参数的方法：令公式对 $1,x,x^2,\dots$ 精确成立，解（一般非线性的）方程组。` },
          { type: "def", title: "插值型求积公式", body: R`$A_k=\int_a^bl_k(x)dx$（$l_k$ 为 Lagrange 基函数），余项
$$R[f]=\int_a^b\frac{f^{(n+1)}(\xi)}{(n+1)!}\omega_{n+1}(x)dx.$$
<b>定理</b>：$n+1$ 个节点的求积公式至少有 $n$ 次代数精度 $\iff$ 它是插值型的。` },
          { type: "thm", title: "余项的一般形式与稳定性", body: R`若公式代数精度为 $m$，则余项可写为 $R[f]=Kf^{(m+1)}(\eta)$，
$$K=\frac{1}{(m+1)!}\left[\frac{b^{m+2}-a^{m+2}}{m+2}-\sum_kA_kx_k^{m+1}\right].$$
若所有 $A_k>0$，求积公式数值稳定（误差放大不超过 $\sum A_k=b-a$ 倍）。` },
          { type: "example", title: "确定求积公式参数", body: R`确定 $A_0,A_1,A_2$ 使 $\int_{-h}^{h}f(x)dx\approx A_0f(-h)+A_1f(0)+A_2f(h)$ 代数精度尽量高，并指出代数精度。`, solution: R`令 $f=1,x,x^2$ 精确：
$A_0+A_1+A_2=2h$，$-hA_0+hA_2=0$，$h^2(A_0+A_2)=\frac23h^3$。<br>解得 $A_0=A_2=\frac h3$，$A_1=\frac{4h}{3}$（即 Simpson 公式）。$f=x^3$：两边都为 0，精确；$f=x^4$：左 $\frac25h^5$，右 $\frac23h^5$，不等。代数精度为 3。` }
        ]
      },
      {
        title: "4.2 Newton–Cotes 公式",
        items: [
          { type: "formula", title: "Newton–Cotes 公式与 Cotes 系数", body: R`等距节点 $x_k=a+kh$，$h=\frac{b-a}{n}$：
$$\int_a^bf\,dx\approx(b-a)\sum_{k=0}^nC_k^{(n)}f(x_k),\quad C_k^{(n)}=\frac{(-1)^{n-k}}{n\cdot k!(n-k)!}\int_0^n\prod_{j\ne k}(t-j)\,dt.$$
$\sum_kC_k^{(n)}=1$，$C_k^{(n)}=C_{n-k}^{(n)}$。$n\ge8$ 时出现负系数，公式不稳定，故不用高阶 Newton–Cotes。<br><b>偶数阶</b>（$n$ 为偶数）的 Newton–Cotes 公式至少有 $n+1$ 次代数精度。` },
          { type: "formula", title: "梯形、Simpson、Cotes 公式及余项", body: R`<b>梯形</b>（$n=1$，1 次代数精度）：
$$T=\frac{b-a}{2}[f(a)+f(b)],\qquad R_T=-\frac{(b-a)^3}{12}f''(\eta).$$
<b>Simpson</b>（$n=2$，3 次代数精度）：
$$S=\frac{b-a}{6}\Big[f(a)+4f\big(\tfrac{a+b}{2}\big)+f(b)\Big],\qquad R_S=-\frac{b-a}{180}\Big(\frac{b-a}{2}\Big)^4f^{(4)}(\eta).$$
<b>Cotes</b>（$n=4$，5 次代数精度）：
$$C=\frac{b-a}{90}[7f_0+32f_1+12f_2+32f_3+7f_4],\qquad R_C=-\frac{2(b-a)}{945}\Big(\frac{b-a}{4}\Big)^6f^{(6)}(\eta).$$` }
        ]
      },
      {
        title: "4.3 复合求积公式",
        items: [
          { type: "formula", title: "复合梯形与复合 Simpson", body: R`将 $[a,b]$ 分为 $n$ 等份，$h=\frac{b-a}{n}$，$x_{k+1/2}$ 为中点：
$$T_n=\frac h2\Big[f(a)+2\sum_{k=1}^{n-1}f(x_k)+f(b)\Big],\qquad R=-\frac{b-a}{12}h^2f''(\eta);$$
$$S_n=\frac h6\Big[f(a)+4\sum_{k=0}^{n-1}f(x_{k+1/2})+2\sum_{k=1}^{n-1}f(x_k)+f(b)\Big],\qquad R=-\frac{b-a}{180}\Big(\frac h2\Big)^4f^{(4)}(\eta).$$
复合梯形是 2 阶收敛，复合 Simpson 是 4 阶收敛；两者都是稳定的。` },
          { type: "example", title: "复合公式求 π", body: R`用 5 个点的函数值计算 $\int_0^1\frac{4}{1+x^2}dx=\pi$：(1) 复合梯形 $T_4$；(2) 复合 Simpson $S_2$。`, solution: R`$f(0)=4,\ f(0.25)=3.764706,\ f(0.5)=3.2,\ f(0.75)=2.56,\ f(1)=2$。<br>(1) $T_4=\frac{0.25}{2}[4+2(3.764706+3.2+2.56)+2]=3.131176$，误差 $\approx1.0\times10^{-2}$。<br>(2) $S_2=\frac{0.5}{6}[4+4(3.764706+2.56)+2\times3.2+2]=3.141569$，误差 $\approx2.4\times10^{-5}$。<br>同样的函数值，Simpson 精度高得多。` },
          { type: "example", title: "由误差要求确定步长", body: R`用复合梯形公式计算 $\int_0^1e^xdx$，要使误差不超过 $\frac12\times10^{-5}$，应取多少等份？`, solution: R`$|R|\le\frac{1}{12}h^2\max|f''|=\frac{e}{12}h^2\le\frac12\times10^{-5}\Rightarrow h\le\sqrt{6\times10^{-5}/e}\approx0.00470$，$n\ge213$。若用复合 Simpson：$\frac{e}{180}\frac{h^4}{16}\le\frac12\times10^{-5}\Rightarrow h^4\le\frac{2880\times0.5\times10^{-5}}{e}\Rightarrow h\le0.270$，$n=4$ 即可（只需 9 个函数值）。` }
        ]
      },
      {
        title: "4.4–4.5 Romberg 算法与自适应积分",
        items: [
          { type: "formula", title: "梯形法的递推化", body: R`区间逐次二分，$h=\frac{b-a}{n}$：
$$T_{2n}=\frac12T_n+\frac h2\sum_{k=0}^{n-1}f(x_{k+1/2}),$$
已算过的函数值全部重用。` },
          { type: "thm", title: "Euler–Maclaurin 公式与 Richardson 外推", body: R`$f$ 充分光滑时 $T(h)=I+\alpha_1h^2+\alpha_2h^4+\cdots$，系数与 $h$ 无关。消去 $h^2$ 项：
$$S_n=\frac43T_{2n}-\frac13T_n,\quad C_n=\frac{16}{15}S_{2n}-\frac1{15}S_n,\quad R_n=\frac{64}{63}C_{2n}-\frac1{63}C_n.$$
一般地 $T_m^{(k)}=\dfrac{4^mT_{m-1}^{(k+1)}-T_{m-1}^{(k)}}{4^m-1}$，误差 $O(h^{2(m+1)})$。` },
          { type: "note", title: "Romberg 算法步骤", body: R`<ol>
<li>$h=b-a$，$T_0^{(0)}=\frac h2[f(a)+f(b)]$，$k=1$。</li>
<li>用递推公式算 $T_0^{(k)}$（步长 $\frac{b-a}{2^k}$）。</li>
<li>对 $m=1,\dots,k$ 用外推公式算 $T_m^{(k-m)}$，得到 T 表的第 $k$ 行。</li>
<li>若 $|T_k^{(0)}-T_{k-1}^{(0)}|\lt \varepsilon$ 停止，否则 $k\leftarrow k+1$ 转 2。</li></ol>` },
          { type: "example", title: "Romberg 算例", body: R`用 Romberg 算法计算 $\int_0^1\frac{\sin x}{x}dx$（真值 $0.946\,083\,1$）。`, solution: R`<table><tr><th>$k$</th><th>$T_0^{(k)}$</th><th>$T_1$</th><th>$T_2$</th><th>$T_3$</th></tr>
<tr><td>0</td><td>0.9207355</td><td></td><td></td><td></td></tr>
<tr><td>1</td><td>0.9397933</td><td>0.9461459</td><td></td><td></td></tr>
<tr><td>2</td><td>0.9445135</td><td>0.9460869</td><td>0.9460830</td><td></td></tr>
<tr><td>3</td><td>0.9456909</td><td>0.9460833</td><td>0.9460831</td><td>0.9460831</td></tr></table>
只用 9 个函数值就得到 7 位有效数字，而 $T_8$ 本身只有 3 位。` },
          { type: "note", title: "自适应 Simpson 法", body: R`在 $[a,b]$ 上算 $S_1=S(a,b)$ 和二分后的 $S_2=S(a,c)+S(c,b)$，由余项得 $I-S_2\approx\frac1{15}(S_2-S_1)$。若 $|S_2-S_1|\lt 15\varepsilon$ 则接受 $S_2$（或 $S_2+\frac{S_2-S_1}{15}$），否则对两个子区间分别以 $\varepsilon/2$ 递归。函数变化剧烈处自动加密节点。` }
        ]
      },
      {
        title: "4.6 Gauss 求积公式",
        items: [
          { type: "thm", title: "Gauss 点的刻画", body: R`$n+1$ 个节点的插值型求积公式 $\int_a^b\rho f\,dx\approx\sum A_kf(x_k)$ 的代数精度最高为 $2n+1$，达到时称为 Gauss 公式，节点为 Gauss 点。<br>$x_0,\dots,x_n$ 是 Gauss 点 $\iff$ $\omega_{n+1}(x)$ 与所有次数 $\le n$ 的多项式带权正交，即 $\omega_{n+1}$ 是 $n+1$ 次正交多项式。` },
          { type: "formula", title: "Gauss 公式的余项与性质", body: R`$$R[f]=\frac{f^{(2n+2)}(\eta)}{(2n+2)!}\int_a^b\rho(x)\omega_{n+1}^2(x)dx.$$
求积系数 $A_k=\int_a^b\rho\,l_k^2\,dx>0$，故 Gauss 公式<b>数值稳定</b>，且对 $f\in C[a,b]$ 收敛。` },
          { type: "formula", title: "Gauss–Legendre 公式（[-1,1]）", body: R`<table><tr><th>点数</th><th>节点 $x_k$</th><th>系数 $A_k$</th></tr>
<tr><td>1</td><td>$0$</td><td>$2$</td></tr>
<tr><td>2</td><td>$\pm\frac1{\sqrt3}\approx\pm0.5773503$</td><td>$1$</td></tr>
<tr><td>3</td><td>$0;\ \pm\sqrt{0.6}\approx\pm0.7745967$</td><td>$\frac89;\ \frac59$</td></tr></table>
一般区间：$x=\frac{b-a}{2}t+\frac{a+b}{2}$，$\int_a^bf\,dx=\frac{b-a}{2}\int_{-1}^1f\big(\frac{b-a}{2}t+\frac{a+b}{2}\big)dt$。<br>两点公式余项 $\frac{1}{135}f^{(4)}(\eta)$。` },
          { type: "formula", title: "Gauss–Chebyshev 与其他 Gauss 型公式", body: R`$$\int_{-1}^1\frac{f(x)}{\sqrt{1-x^2}}dx\approx\frac{\pi}{n+1}\sum_{k=0}^nf\Big(\cos\frac{2k+1}{2n+2}\pi\Big),$$
系数全相等。无穷区间：Gauss–Laguerre（$\int_0^\infty e^{-x}f\,dx$，节点为 Laguerre 多项式零点）、Gauss–Hermite（$\int_{-\infty}^\infty e^{-x^2}f\,dx$）。` },
          { type: "example", title: "Gauss 公式求 π", body: R`用两点和三点 Gauss–Legendre 公式计算 $\int_0^1\frac{4}{1+x^2}dx$。`, solution: R`变换 $x=\frac12(1+t)$。两点：$\frac12[f(0.211325)+f(0.788675)]=3.147541$，误差 $6\times10^{-3}$。三点：$\frac12\big[\frac59f(0.112702)+\frac89f(0.5)+\frac59f(0.887298)\big]=3.141068$，误差 $5\times10^{-4}$。三点 Gauss（5 次精度）只用 3 个函数值，精度与 5 点复合 Simpson 同一量级。` }
        ]
      },
      {
        title: "4.7–4.8 多重积分与数值微分",
        items: [
          { type: "note", title: "多重积分", body: R`矩形区域上的二重积分可逐次使用一维公式（如复合 Simpson 或 Gauss 公式在两个方向上的乘积），非矩形区域先把内层积分限写成外层变量的函数。` },
          { type: "formula", title: "中点公式（中心差商）", body: R`$$f'(a)\approx G(h)=\frac{f(a+h)-f(a-h)}{2h},\qquad f'(a)-G(h)=-\frac{h^2}{6}f'''(\xi).$$
向前差商 $\frac{f(a+h)-f(a)}{h}$ 的误差为 $-\frac h2f''(\xi)$，只有 1 阶。<br>二阶导数：$f''(a)\approx\frac{f(a+h)-2f(a)+f(a-h)}{h^2}$，误差 $-\frac{h^2}{12}f^{(4)}(\xi)$。` },
          { type: "formula", title: "插值型三点求导公式", body: R`$$f'(x_0)\approx\frac{1}{2h}[-3f_0+4f_1-f_2],\quad f'(x_1)\approx\frac1{2h}[f_2-f_0],\quad f'(x_2)\approx\frac1{2h}[f_0-4f_1+3f_2],$$
余项分别为 $\frac{h^2}{3}f''',\ -\frac{h^2}{6}f''',\ \frac{h^2}{3}f'''$。<b>插值多项式 $P_n$ 逼近 $f$ 好，不代表 $P_n'$ 逼近 $f'$ 好</b>，求导只在节点处使用余项公式。` },
          { type: "warn", title: "数值微分的步长不是越小越好", body: R`若函数值有舍入误差 $\varepsilon$，中点公式的总误差约 $\frac{h^2}{6}M_3+\frac{\varepsilon}{h}$。$h$ 太小时舍入误差被 $1/h$ 放大（相近数相减再除以小数），最优步长 $h^*=\sqrt[3]{3\varepsilon/M_3}$。数值微分本质上是病态的，可用 Richardson 外推（$G_1=\frac{4G(h/2)-G(h)}{3}$）或样条求导改善。` },
          { type: "example", title: "差商比较", body: R`用 $h=0.1$ 计算 $f(x)=e^x$ 在 $x=0$ 的导数，分别用向前差商和中心差商。`, solution: R`向前：$\frac{e^{0.1}-1}{0.1}=1.051709$，误差 $5.2\times10^{-2}$（$\approx\frac h2$）。中心：$\frac{e^{0.1}-e^{-0.1}}{0.2}=1.001668$，误差 $1.7\times10^{-3}$（$\approx\frac{h^2}6$）。$h$ 缩小 10 倍，误差分别缩小约 10 倍和 100 倍。` }
        ]
      }
    ],
    quiz: [
      { q: R`判断求积公式 $\int_0^1f(x)dx\approx\frac12[f(0)+f(1)]-\frac{1}{12}[f'(1)-f'(0)]$ 的代数精度。`, a: R`对 $1,x,x^2,x^3$ 均精确（如 $x^3$：$\frac12-\frac1{12}\cdot3=\frac14$ ✓），$x^4$：右边 $\frac12-\frac4{12}=\frac16\ne\frac15$。代数精度为 3（带导数的修正梯形公式）。` },
      { q: R`为什么不用高阶（$n\ge8$）Newton–Cotes 公式？`, a: R`$n\ge8$ 时 Cotes 系数出现负值，舍入误差被放大，公式不稳定；且等距高次插值本身有 Runge 现象。应采用复合低阶公式或 Gauss 公式。` },
      { q: R`已知 $T_1=0.75,\ T_2=0.708333$（对同一积分），用一次外推求 Simpson 值。`, a: R`$S_1=\frac43T_2-\frac13T_1=\frac{4\times0.708333-0.75}{3}=0.694444$（这正是 $\int_1^2\frac1xdx=\ln2\approx0.693147$ 的情形）。` },
      { q: R`$n+1$ 点求积公式的代数精度能否超过 $2n+1$？为什么？`, a: R`不能。取 $f=\omega_{n+1}^2(x)$（$2n+2$ 次），积分 $>0$，而求积和 $\sum A_k\omega_{n+1}^2(x_k)=0$。` },
      { q: R`求 $[-1,1]$ 上两点 Gauss–Legendre 公式的节点。`, a: R`节点为 $P_2(x)=\frac12(3x^2-1)$ 的零点 $\pm\frac1{\sqrt3}$，系数由对称性和 $A_0+A_1=2$ 得 $A_0=A_1=1$。` },
      { q: R`复合 Simpson 公式步长减半，误差约缩小几倍？复合梯形呢？`, a: R`复合 Simpson 为 $O(h^4)$，约缩小 16 倍；复合梯形 $O(h^2)$，约缩小 4 倍。` },
      { q: R`自适应 Simpson 中为什么以 $|S_2-S_1|\lt 15\varepsilon$ 为判据？`, a: R`由余项 $I-S_1\approx16(I-S_2)$，得 $I-S_2\approx\frac{S_2-S_1}{15}$，所以 $|S_2-S_1|\lt 15\varepsilon$ 时 $|I-S_2|\lesssim\varepsilon$。` }
    ]
  },

  // ───────────────────────── 第 5 章 ─────────────────────────
  {
    id: "ch5",
    num: "第5章",
    title: "解线性方程组的直接方法",
    summary: R`通过有限步算术运算求出 $Ax=b$ 的精确解（不计舍入）：Gauss 消去法与 LU 分解、列主元消去、平方根法（Cholesky）、追赶法；向量与矩阵范数；条件数与误差分析。`,
    goals: [
      R`会用 Gauss 消去法和 Doolittle 分解解方程组，知道运算量约 $n^3/3$`,
      R`知道不选主元的消去法可行的条件，会做列主元消去`,
      R`会对对称正定矩阵做 Cholesky / $LDL^T$ 分解，会用追赶法解三对角方程组`,
      R`会计算 $\|\cdot\|_1,\|\cdot\|_2,\|\cdot\|_\infty$ 向量与矩阵范数、谱半径`,
      R`会计算条件数并用扰动定理估计解的相对误差`
    ],
    sections: [
      {
        title: "5.1 预备知识",
        items: [
          { type: "def", title: "特征值与谱半径", body: R`$\rho(A)=\max_i|\lambda_i|$ 称为谱半径。对称矩阵特征值全为实数；对称正定 $\iff$ 特征值全正 $\iff$ 各阶顺序主子式全正。` },
          { type: "def", title: "特殊矩阵", body: R`<b>严格对角占优</b>：$|a_{ii}|>\sum_{j\ne i}|a_{ij}|$（按行），则 $A$ 非奇异。<b>不可约对角占优</b>（对角占优、至少一行严格、$A$ 不可约）也非奇异。<b>三对角矩阵</b>、<b>带状矩阵</b>在追赶法与样条中常见。` }
        ]
      },
      {
        title: "5.2 Gauss 消去法与 LU 分解",
        items: [
          { type: "formula", title: "Gauss 消去法", body: R`第 $k$ 步（$a_{kk}^{(k)}\ne0$）：
$$m_{ik}=\frac{a_{ik}^{(k)}}{a_{kk}^{(k)}},\quad a_{ij}^{(k+1)}=a_{ij}^{(k)}-m_{ik}a_{kj}^{(k)},\quad b_i^{(k+1)}=b_i^{(k)}-m_{ik}b_k^{(k)}\quad(i,j>k).$$
回代：$x_n=\frac{b_n^{(n)}}{a_{nn}^{(n)}}$，$x_k=\frac{1}{a_{kk}^{(k)}}\big(b_k^{(k)}-\sum_{j>k}a_{kj}^{(k)}x_j\big)$。<br>乘除法次数约 $\frac{n^3}{3}$（Cramer 法则约 $(n+1)!$ 次）。` },
          { type: "thm", title: "消去法可行与 LU 分解存在唯一", body: R`主元 $a_{kk}^{(k)}\ne0\ (k=1,\dots,n)$ $\iff$ $A$ 的各阶顺序主子式 $D_k\ne0$（$k=1,\dots,n$，对于可行要求 $k\le n-1$）。<br>若 $D_k\ne0\ (k=1,\dots,n-1)$，则 $A$ 可唯一分解为 $A=LU$，$L$ 为单位下三角（元素为乘数 $m_{ik}$），$U$ 为上三角（消元后的系数矩阵）。` },
          { type: "formula", title: "Doolittle 直接分解（紧凑格式）", body: R`对 $k=1,\dots,n$：
$$u_{kj}=a_{kj}-\sum_{r=1}^{k-1}l_{kr}u_{rj}\ (j\ge k),\qquad l_{ik}=\frac{1}{u_{kk}}\Big(a_{ik}-\sum_{r=1}^{k-1}l_{ir}u_{rk}\Big)\ (i>k).$$
然后 $Ly=b$ 前代、$Ux=y$ 回代。U 的第 $k$ 行与 L 的第 $k$ 列交替计算。` },
          { type: "example", title: "LU 分解解方程组", body: R`用 Doolittle 分解解
$$\begin{pmatrix}2&1&1\\4&3&3\\8&7&9\end{pmatrix}x=\begin{pmatrix}4\\10\\24\end{pmatrix}.$$`, solution: R`$u_{11}=2,u_{12}=1,u_{13}=1$；$l_{21}=2,l_{31}=4$；$u_{22}=3-2=1,u_{23}=3-2=1$；$l_{32}=(7-4)/1=3$；$u_{33}=9-4-3=2$。
$$L=\begin{pmatrix}1&&\\2&1&\\4&3&1\end{pmatrix},\quad U=\begin{pmatrix}2&1&1\\&1&1\\&&2\end{pmatrix}.$$
$Ly=b$：$y=(4,2,2)^T$；$Ux=y$：$x_3=1,x_2=1,x_1=1$。` },
          { type: "formula", title: "列主元消去法", body: R`第 $k$ 步先在第 $k$ 列 $a_{kk}^{(k)},\dots,a_{nk}^{(k)}$ 中选绝对值最大者作主元，交换行后再消元。保证 $|m_{ik}|\le1$，抑制舍入误差增长。矩阵形式 $PA=LU$（$P$ 为排列矩阵）。只要 $A$ 非奇异，列主元消去法总可进行。` },
          { type: "warn", title: "小主元的危害", body: R`例：$\begin{cases}10^{-5}x_1+x_2=1\\x_1+x_2=2\end{cases}$，用 4 位浮点运算不选主元：$m_{21}=10^5$，$x_2=1$，$x_1=0$，完全错误（真解 $x_1\approx x_2\approx1$）。交换两行（列主元）后得 $x_1=x_2=1$。<b>主元不为零不等于主元可用</b>。` }
        ]
      },
      {
        title: "5.3 矩阵三角分解法",
        items: [
          { type: "formula", title: "平方根法（Cholesky 分解）", body: R`$A$ 对称正定 $\Rightarrow A=LL^T$（$L$ 对角元为正，唯一）：
$$l_{jj}=\Big(a_{jj}-\sum_{k\lt j}l_{jk}^2\Big)^{1/2},\qquad l_{ij}=\frac{1}{l_{jj}}\Big(a_{ij}-\sum_{k\lt j}l_{ik}l_{jk}\Big)\ (i>j).$$
运算量约 $\frac{n^3}{6}$，且 $l_{ij}^2\le a_{ii}$ 保证数值稳定，不必选主元。<b>改进平方根法</b> $A=LDL^T$ 避免开方。` },
          { type: "example", title: "Cholesky 分解", body: R`对 $A=\begin{pmatrix}4&2&-2\\2&2&-3\\-2&-3&14\end{pmatrix}$ 作 $LL^T$ 分解。`, solution: R`$l_{11}=2$，$l_{21}=2/2=1$，$l_{31}=-2/2=-1$；$l_{22}=\sqrt{2-1}=1$，$l_{32}=(-3-(-1)(1))/1=-2$；$l_{33}=\sqrt{14-1-4}=3$。
$$L=\begin{pmatrix}2&&\\1&1&\\-1&-2&3\end{pmatrix}.$$` },
          { type: "formula", title: "追赶法（三对角方程组）", body: R`$b_i$ 为对角元，$a_i,c_i$ 为下、上次对角。分解 $A=LU$：
$$\beta_1=\frac{c_1}{b_1},\quad\beta_i=\frac{c_i}{b_i-a_i\beta_{i-1}};\qquad
y_1=\frac{f_1}{b_1},\quad y_i=\frac{f_i-a_iy_{i-1}}{b_i-a_i\beta_{i-1}}\quad(\text{追});$$
$$x_n=y_n,\quad x_i=y_i-\beta_ix_{i+1}\quad(\text{赶}).$$
条件 $|b_1|>|c_1|>0$，$|b_i|\ge|a_i|+|c_i|$，$a_ic_i\ne0$，$|b_n|>|a_n|>0$ 时可行且稳定，计算量 $O(n)$（约 $5n$ 次乘除）。` }
        ]
      },
      {
        title: "5.4 向量和矩阵的范数",
        items: [
          { type: "def", title: "向量范数", body: R`$$\|x\|_\infty=\max_i|x_i|,\quad\|x\|_1=\sum_i|x_i|,\quad\|x\|_2=\Big(\sum_ix_i^2\Big)^{1/2}.$$
$\mathbb R^n$ 上所有范数等价：$c_1\|x\|_s\le\|x\|_t\le c_2\|x\|_s$，例如 $\|x\|_\infty\le\|x\|_2\le\sqrt n\|x\|_\infty$。` },
          { type: "formula", title: "算子（从属）矩阵范数", body: R`$\|A\|=\max_{x\ne0}\frac{\|Ax\|}{\|x\|}$，满足相容性 $\|AB\|\le\|A\|\|B\|$：
$$\|A\|_\infty=\max_i\sum_j|a_{ij}|\ (\text{行和}),\quad\|A\|_1=\max_j\sum_i|a_{ij}|\ (\text{列和}),\quad\|A\|_2=\sqrt{\lambda_{\max}(A^TA)}.$$
Frobenius 范数 $\|A\|_F=(\sum a_{ij}^2)^{1/2}$ 相容但不是算子范数。` },
          { type: "thm", title: "谱半径与范数", body: R`(1) 对任何算子范数 $\rho(A)\le\|A\|$；对称矩阵 $\|A\|_2=\rho(A)$。<br>(2) 对任意 $\varepsilon>0$ 存在算子范数使 $\|A\|\le\rho(A)+\varepsilon$。<br>(3) 若 $\|B\|\lt 1$，则 $I\pm B$ 非奇异，且 $\|(I\pm B)^{-1}\|\le\frac{1}{1-\|B\|}$。` }
        ]
      },
      {
        title: "5.5 误差分析",
        items: [
          { type: "def", title: "条件数", body: R`$$\text{cond}(A)_v=\|A^{-1}\|_v\|A\|_v\ \ (\ge1),\qquad\text{cond}(A)_2=\sqrt{\frac{\lambda_{\max}(A^TA)}{\lambda_{\min}(A^TA)}}.$$
对称时 $\text{cond}(A)_2=\frac{|\lambda_1|}{|\lambda_n|}$；正交矩阵 $\text{cond}_2=1$；$\text{cond}(\alpha A)=\text{cond}(A)$。条件数大的方程组称为病态的，典型例子是 Hilbert 矩阵（$\text{cond}(H_6)_\infty\approx2.9\times10^7$）。` },
          { type: "thm", title: "扰动定理", body: R`$Ax=b$，$b\ne0$。<br>(1) 右端扰动：$A(x+\delta x)=b+\delta b\Rightarrow\dfrac{\|\delta x\|}{\|x\|}\le\text{cond}(A)\dfrac{\|\delta b\|}{\|b\|}$。<br>(2) 系数扰动：$(A+\delta A)(x+\delta x)=b$，若 $\|A^{-1}\|\|\delta A\|\lt 1$，则
$$\frac{\|\delta x\|}{\|x\|}\le\frac{\text{cond}(A)\frac{\|\delta A\|}{\|A\|}}{1-\text{cond}(A)\frac{\|\delta A\|}{\|A\|}}.$$
残差小不代表解准确：$\frac{\|x-\tilde x\|}{\|x\|}\le\text{cond}(A)\frac{\|r\|}{\|b\|}$，$r=b-A\tilde x$。` },
          { type: "example", title: "病态方程组", body: R`$A=\begin{pmatrix}1&1\\1&1.0001\end{pmatrix}$，$b=(2,2)^T$ 时 $x=(2,0)^T$；把 $b$ 改为 $(2,2.0001)^T$ 后解是多少？求 $\text{cond}(A)_\infty$。`, solution: R`新解 $x=(1,1)^T$：右端相对变化约 $5\times10^{-5}$，解却完全改变。<br>$A^{-1}=\begin{pmatrix}10001&-10000\\-10000&10000\end{pmatrix}$，$\|A\|_\infty=2.0001$，$\|A^{-1}\|_\infty=20001$，$\text{cond}(A)_\infty\approx4\times10^4$。` },
          { type: "note", title: "迭代改善法", body: R`已用 LU 分解得到近似解 $x_1$ 后：计算残差 $r=b-Ax_1$（用<b>双精度</b>），解 $Ad=r$（重用 LU 因子），令 $x_2=x_1+d$，重复。只要 $A$ 不是过于病态，可以把解改善到接近工作精度。` }
        ]
      }
    ],
    quiz: [
      { q: R`设 $x=(1,-2,3)^T$，求 $\|x\|_1,\|x\|_2,\|x\|_\infty$。`, a: R`$6$，$\sqrt{14}\approx3.742$，$3$。` },
      { q: R`$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$，求 $\|A\|_1,\|A\|_\infty$ 和 $\text{cond}(A)_\infty$。`, a: R`$\|A\|_1=6$（列和），$\|A\|_\infty=7$（行和）。$A^{-1}=\begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}$，$\|A^{-1}\|_\infty=3$，$\text{cond}_\infty=21$。` },
      { q: R`什么条件下矩阵可以不选主元做 Gauss 消去（即有 LU 分解）？请举出两类常见的这种矩阵。`, a: R`各阶顺序主子式 $D_k\ne0$（$k\le n-1$）。严格对角占优矩阵和对称正定矩阵都满足，且消去过程稳定。` },
      { q: R`Cholesky 分解为何不需要选主元？`, a: R`由 $a_{jj}=\sum_kl_{jk}^2$ 知 $|l_{jk}|\le\sqrt{a_{jj}}$，中间量有界，舍入误差不会增长，数值稳定。` },
      { q: R`判断：残差 $\|b-A\tilde x\|$ 很小，则 $\tilde x$ 一定是好的近似解。`, a: R`错。相对误差可大到 $\text{cond}(A)\frac{\|r\|}{\|b\|}$，病态时残差小而误差大。` },
      { q: R`Gauss 消去法、Cholesky、追赶法的乘除运算量各是多少量级？`, a: R`约 $\frac{n^3}{3}$、$\frac{n^3}{6}$、$O(n)$（约 $5n$）。` },
      { q: R`证明 $\text{cond}(A)\ge1$。`, a: R`$1=\|I\|=\|AA^{-1}\|\le\|A\|\|A^{-1}\|=\text{cond}(A)$（算子范数下 $\|I\|=1$）。` }
    ]
  },

  // ───────────────────────── 第 6 章 ─────────────────────────
  {
    id: "ch6",
    num: "第6章",
    title: "解线性方程组的迭代法",
    summary: R`从初始向量出发构造收敛到解的向量序列，适合大型稀疏方程组：迭代法收敛的充要条件（谱半径）与充分条件（范数），Jacobi、Gauss–Seidel、SOR 方法及其收敛判别，最速下降法与共轭梯度法。`,
    goals: [
      R`会写出 Jacobi、Gauss–Seidel、SOR 的分量形式和迭代矩阵`,
      R`会用 $\rho(B)\lt 1$ 或 $\|B\|\lt 1$ 判断迭代收敛，并作误差估计`,
      R`会用对角占优、对称正定等条件判断 J、GS、SOR 的收敛性`,
      R`知道 SOR 收敛的必要条件 $0\lt \omega\lt 2$ 及最优松弛因子公式`,
      R`能写出共轭梯度法的算法步骤并说明其有限步终止性`
    ],
    sections: [
      {
        title: "6.1 迭代法的基本概念",
        items: [
          { type: "def", title: "一阶定常迭代法", body: R`把 $Ax=b$ 改写为 $x=Bx+f$，迭代 $x^{(k+1)}=Bx^{(k)}+f$。$B$ 称为迭代矩阵。一般由分裂 $A=M-N$ 得 $B=M^{-1}N=I-M^{-1}A$，$f=M^{-1}b$。误差 $\varepsilon^{(k)}=x^{(k)}-x^*=B^k\varepsilon^{(0)}$。` },
          { type: "thm", title: "收敛的充要条件", body: R`$B^k\to0\iff\rho(B)\lt 1$。所以对任意 $x^{(0)}$ 和 $f$，迭代收敛 $\iff\rho(B)\lt 1$。<br><b>渐近收敛速度</b> $R(B)=-\ln\rho(B)$：误差缩小为 $1/e$ 倍约需 $1/R(B)$ 步，$\rho$ 越小收敛越快。` },
          { type: "thm", title: "充分条件与误差估计", body: R`若某种算子范数 $q=\|B\|\lt 1$，则迭代收敛，且
$$\|x^*-x^{(k)}\|\le\frac{q}{1-q}\|x^{(k)}-x^{(k-1)}\|,\qquad\|x^*-x^{(k)}\|\le\frac{q^k}{1-q}\|x^{(1)}-x^{(0)}\|.$$
第一式用作停机判据（事后估计），第二式用来预估所需迭代次数（事前估计）。` }
        ]
      },
      {
        title: "6.2 Jacobi 迭代与 Gauss–Seidel 迭代",
        items: [
          { type: "formula", title: "Jacobi 迭代", body: R`$A=D-L-U$（$D$ 对角，$-L,-U$ 为严格下、上三角部分）。
$$x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}\Big),\qquad B_J=D^{-1}(L+U)=I-D^{-1}A.$$` },
          { type: "formula", title: "Gauss–Seidel 迭代", body: R`用最新算出的分量：
$$x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j>i}a_{ij}x_j^{(k)}\Big),\qquad G=(D-L)^{-1}U.$$
只需一组存储单元。` },
          { type: "example", title: "J 与 GS 迭代算例", body: R`解 $\begin{cases}10x_1-x_2-2x_3=7.2\\-x_1+10x_2-2x_3=8.3\\-x_1-x_2+5x_3=4.2\end{cases}$（精确解 $(1.1,1.2,1.3)^T$），$x^{(0)}=0$，各迭代 3 步。`, solution: R`<b>Jacobi：</b>$x^{(1)}=(0.72,0.83,0.84)$，$x^{(2)}=(0.971,1.070,1.150)$，$x^{(3)}=(1.0570,1.1571,1.2482)$。<br><b>GS：</b>$x^{(1)}=(0.72,0.902,1.1644)$，$x^{(2)}=(1.0431,1.1672,1.2821)$，$x^{(3)}=(1.0931,1.1957,1.2978)$。<br>本例 $\rho(B_J)\approx0.337$，$\rho(G)\approx0.126$，GS 收敛更快。` },
          { type: "thm", title: "J 法与 GS 法的收敛判别", body: R`(1) $A$ <b>严格对角占优</b>或<b>不可约对角占优</b> $\Rightarrow$ J 法和 GS 法都收敛。<br>(2) $A$ <b>对称正定</b> $\Rightarrow$ GS 法收敛；而 J 法收敛 $\iff$ $2D-A$ 也正定。<br>(3) J 法收敛与 GS 法收敛<b>互不蕴含</b>。` },
          { type: "example", title: "J 收敛而 GS 发散", body: R`$A=\begin{pmatrix}1&2&-2\\1&1&1\\2&2&1\end{pmatrix}$，判断 J 法与 GS 法的收敛性。`, solution: R`$B_J=\begin{pmatrix}0&-2&2\\-1&0&-1\\-2&-2&0\end{pmatrix}$，$\det(\lambda I-B_J)=\lambda^3=0$，$\rho(B_J)=0$，J 法收敛（且至多 3 步得精确解）。<br>$G=(D-L)^{-1}U$ 的特征方程 $\lambda(\lambda-2)^2=0$，$\rho(G)=2>1$，GS 法发散。` },
          { type: "warn", title: "不能凭\"GS 一定比 J 快\"", body: R`对一般矩阵，存在 J 收敛而 GS 发散的例子，反之亦然。只有在特殊类（如对角占优、相容次序的三对角块矩阵，此时 $\rho(G)=\rho(B_J)^2$）中 GS 才确定更快。判断收敛应计算迭代矩阵谱半径，或用上面的充分条件；迭代矩阵的范数 $\ge1$ 并不说明发散。` }
        ]
      },
      {
        title: "6.3 超松弛迭代法（SOR）",
        items: [
          { type: "formula", title: "SOR 迭代", body: R`$$x_i^{(k+1)}=x_i^{(k)}+\frac{\omega}{a_{ii}}\Big(b_i-\sum_{j\lt i}a_{ij}x_j^{(k+1)}-\sum_{j\ge i}a_{ij}x_j^{(k)}\Big),$$
$$L_\omega=(D-\omega L)^{-1}[(1-\omega)D+\omega U].$$
$\omega=1$ 即 GS；$\omega>1$ 超松弛，$\omega\lt 1$ 低松弛。` },
          { type: "thm", title: "SOR 收敛定理", body: R`(1) <b>必要条件</b>：SOR 收敛 $\Rightarrow0\lt \omega\lt 2$（因 $|\det L_\omega|=|1-\omega|^n\le\rho(L_\omega)^n$）。<br>(2) $A$ 对称正定且 $0\lt \omega\lt 2$ $\Rightarrow$ SOR 收敛（Ostrowski–Reich）。<br>(3) $A$ 严格对角占优（或不可约对角占优）且 $0\lt \omega\le1$ $\Rightarrow$ SOR 收敛。` },
          { type: "formula", title: "最优松弛因子", body: R`若 $A$ 对称正定、三对角（或具有相容次序），则
$$\omega_{\text{opt}}=\frac{2}{1+\sqrt{1-\rho(B_J)^2}},\qquad\rho(L_{\omega_{\text{opt}}})=\omega_{\text{opt}}-1.$$
例：$\rho(B_J)=0.9$ 时 $\omega_{\text{opt}}\approx1.393$，$\rho(L_\omega)\approx0.393$，而 GS 为 $0.81$。` },
          { type: "note", title: "块迭代法", body: R`把 $A$ 分块，以子块为单位做 Jacobi/GS/SOR，每步需解对角块方程组。常用于偏微分方程离散得到的块三对角矩阵。` }
        ]
      },
      {
        title: "6.4 共轭梯度法",
        items: [
          { type: "thm", title: "等价的变分问题", body: R`$A$ 对称正定，$\varphi(x)=\frac12(Ax,x)-(b,x)$。则 $x^*$ 是 $Ax=b$ 的解 $\iff$ $x^*$ 是 $\varphi$ 的极小点。$-\nabla\varphi(x)=b-Ax=r$ 为残差。` },
          { type: "formula", title: "最速下降法", body: R`沿负梯度方向 $r^{(k)}$ 做一维精确线搜索：
$$\alpha_k=\frac{(r^{(k)},r^{(k)})}{(Ar^{(k)},r^{(k)})},\quad x^{(k+1)}=x^{(k)}+\alpha_kr^{(k)}.$$
收敛估计 $\|x^{(k)}-x^*\|_A\le\left(\frac{\lambda_1-\lambda_n}{\lambda_1+\lambda_n}\right)^k\|x^{(0)}-x^*\|_A$，条件数大时很慢（锯齿现象）。` },
          { type: "formula", title: "共轭梯度法（CG）", body: R`<ol>
<li>$r^{(0)}=b-Ax^{(0)}$，$p^{(0)}=r^{(0)}$。</li>
<li>$\alpha_k=\dfrac{(r^{(k)},r^{(k)})}{(p^{(k)},Ap^{(k)})}$，$x^{(k+1)}=x^{(k)}+\alpha_kp^{(k)}$，$r^{(k+1)}=r^{(k)}-\alpha_kAp^{(k)}$。</li>
<li>$\beta_k=\dfrac{(r^{(k+1)},r^{(k+1)})}{(r^{(k)},r^{(k)})}$，$p^{(k+1)}=r^{(k+1)}+\beta_kp^{(k)}$。</li>
<li>若 $r^{(k+1)}=0$ 或足够小则停止。</li></ol>
每步只需一次矩阵–向量乘法。` },
          { type: "example", title: "CG 两步得精确解", body: R`用 CG 法解 $\begin{pmatrix}4&1\\1&3\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$，$x^{(0)}=0$。`, solution: R`$r^{(0)}=p^{(0)}=(1,2)^T$，$Ap^{(0)}=(6,7)^T$，$\alpha_0=\frac{5}{20}=\frac14$，$x^{(1)}=(\frac14,\frac12)^T$，$r^{(1)}=(-\frac12,\frac14)^T$。<br>$\beta_0=\frac{5/16}{5}=\frac1{16}$，$p^{(1)}=(-\frac7{16},\frac38)^T$，$Ap^{(1)}=(-\frac{11}8,\frac{11}{16})^T$，$\alpha_1=\frac{5/16}{55/64}=\frac4{11}$。<br>$x^{(2)}=(\frac1{11},\frac7{11})^T$，$r^{(2)}=0$：$n=2$ 步得到精确解。` },
          { type: "thm", title: "CG 的性质", body: R`(1) 残差两两正交 $(r^{(i)},r^{(j)})=0$，方向两两 $A$-共轭 $(Ap^{(i)},p^{(j)})=0$（$i\ne j$）。<br>(2) 无舍入误差时至多 $n$ 步得到精确解（有限步终止）。<br>(3) 误差估计
$$\|x^{(k)}-x^*\|_A\le2\left(\frac{\sqrt{\kappa}-1}{\sqrt\kappa+1}\right)^k\|x^{(0)}-x^*\|_A,\quad\kappa=\text{cond}(A)_2.$$
实际中作为迭代法使用，常配合预处理（PCG）降低条件数。` }
        ]
      }
    ],
    quiz: [
      { q: R`$A=\begin{pmatrix}1&2\\3&1\end{pmatrix}$，Jacobi 迭代是否收敛？`, a: R`$B_J=\begin{pmatrix}0&-2\\-3&0\end{pmatrix}$，特征值 $\pm\sqrt6$，$\rho=\sqrt6>1$，发散。` },
      { q: R`若 $\|B\|_\infty=1.2$，能否断定迭代 $x^{(k+1)}=Bx^{(k)}+f$ 发散？`, a: R`不能。范数 $\lt 1$ 只是充分条件；判断应看 $\rho(B)$，可能 $\rho(B)\lt 1$ 而某个范数 $\ge1$。` },
      { q: R`SOR 方法中松弛因子可以取 $\omega=2.5$ 吗？`, a: R`不能收敛。$\rho(L_\omega)\ge|1-\omega|=1.5>1$，SOR 收敛的必要条件是 $0\lt \omega\lt 2$。` },
      { q: R`对称正定矩阵用 J 法一定收敛吗？`, a: R`不一定，需要 $2D-A$ 也正定。GS 法和 $0\lt \omega\lt 2$ 的 SOR 对对称正定矩阵则一定收敛。` },
      { q: R`已知 $\|B\|=0.5$，$\|x^{(1)}-x^{(0)}\|=1$，要使误差小于 $10^{-6}$，至少迭代多少步？`, a: R`$\frac{0.5^k}{0.5}\le10^{-6}\Rightarrow0.5^k\le5\times10^{-7}\Rightarrow k\ge\frac{\ln(5\times10^{-7})}{\ln0.5}\approx20.9$，取 $k=21$。` },
      { q: R`共轭梯度法适用于什么矩阵？为什么理论上是直接法而实际作为迭代法使用？`, a: R`对称正定矩阵。理论上至多 $n$ 步精确收敛，但舍入误差会破坏共轭性；对大型稀疏问题常远少于 $n$ 步就达到精度，所以当迭代法用。` },
      { q: R`写出 $\omega_{\text{opt}}$ 公式，并说明 $\rho(B_J)\to1$ 时 SOR 相对 GS 的加速效果。`, a: R`$\omega_{\text{opt}}=\frac{2}{1+\sqrt{1-\rho_J^2}}$。$\rho_J=1-\delta$ 时 GS 的收敛速度约 $2\delta$，最优 SOR 约 $2\sqrt{2\delta}$，相差一个数量级以上。` }
    ]
  },

  // ───────────────────────── 第 7 章 ─────────────────────────
  {
    id: "ch7",
    num: "第7章",
    title: "非线性方程与方程组的数值解法",
    summary: R`求 $f(x)=0$ 的根：二分法，不动点迭代及其收敛性与收敛阶，Aitken / Steffensen 加速，Newton 法及其变形（简化 Newton、Newton 下山、重根处理），弦截法与抛物线法，求根问题的敏感性，非线性方程组的不动点迭代与 Newton 法。`,
    goals: [
      R`会估计二分法所需的二分次数`,
      R`会用压缩映射条件判断不动点迭代的全局/局部收敛性，并确定收敛阶`,
      R`能写出 Newton 法、弦截法、Steffensen 法的迭代公式并说明收敛阶`,
      R`知道 Newton 法在重根处只有线性收敛以及两种修正方法`,
      R`会对二元非线性方程组写出 Newton 迭代（Jacobi 矩阵）`
    ],
    sections: [
      {
        title: "7.1 二分法",
        items: [
          { type: "formula", title: "二分法与误差估计", body: R`$f\in C[a,b]$，$f(a)f(b)\lt 0$。每次取中点 $x_k=\frac{a_k+b_k}{2}$，保留变号的半区间。
$$|x^*-x_k|\le\frac{b_k-a_k}{2}=\frac{b-a}{2^{k+1}}.$$
简单可靠，只要求连续；但收敛慢（线性，比值 $\frac12$），不能求偶数重根和复根。常用来为快速方法提供初值。` },
          { type: "example", title: "二分次数", body: R`求 $x^3-x-1=0$ 在 $[1,2]$ 内的根，要求误差不超过 $\frac12\times10^{-3}$，需二分多少次？`, solution: R`$f(1)=-1\lt 0$，$f(2)=5>0$。$\frac{1}{2^{k+1}}\le\frac12\times10^{-3}\Rightarrow2^k\ge1000\Rightarrow k\ge9.97$，取 $k=10$（即算到 $x_{10}$）。根 $x^*\approx1.3247$。` }
        ]
      },
      {
        title: "7.2 不动点迭代及其收敛性",
        items: [
          { type: "def", title: "不动点迭代", body: R`把 $f(x)=0$ 改写为等价形式 $x=\varphi(x)$，迭代 $x_{k+1}=\varphi(x_k)$。若 $x_k\to x^*$ 且 $\varphi$ 连续，则 $x^*=\varphi(x^*)$ 为不动点。同一方程的不同改写，收敛性可能完全不同。` },
          { type: "thm", title: "全局收敛定理（压缩映射）", body: R`设 $\varphi\in C[a,b]$ 满足：(1) $\varphi([a,b])\subset[a,b]$；(2) 存在 $0\lt L\lt 1$，使 $|\varphi(x)-\varphi(y)|\le L|x-y|$（例如 $|\varphi'(x)|\le L\lt 1$）。则 $\varphi$ 在 $[a,b]$ 上有唯一不动点，对任意 $x_0\in[a,b]$ 迭代收敛，且
$$|x_k-x^*|\le\frac{L}{1-L}|x_k-x_{k-1}|,\qquad|x_k-x^*|\le\frac{L^k}{1-L}|x_1-x_0|.$$` },
          { type: "thm", title: "局部收敛与收敛阶", body: R`若 $\varphi'$ 在 $x^*$ 邻近连续且 $|\varphi'(x^*)|\lt 1$，则迭代局部收敛。<br><b>收敛阶</b>：若 $\frac{e_{k+1}}{e_k^p}\to C\ne0$，称 $p$ 阶收敛（$p=1$ 时需 $0\lt |C|\lt 1$）。<br>若 $\varphi^{(p)}$ 在 $x^*$ 邻近连续，且 $\varphi'(x^*)=\cdots=\varphi^{(p-1)}(x^*)=0$，$\varphi^{(p)}(x^*)\ne0$，则 $p$ 阶收敛，
$$\lim\frac{e_{k+1}}{e_k^p}=\frac{\varphi^{(p)}(x^*)}{p!}.$$` },
          { type: "example", title: "迭代格式的选择", body: R`求 $f(x)=xe^x-1=0$ 在 $0.5$ 附近的根。比较迭代 $x_{k+1}=e^{-x_k}$ 与 Newton 迭代。`, solution: R`$\varphi(x)=e^{-x}$，$|\varphi'(x^*)|=e^{-x^*}\approx0.567\lt 1$，局部收敛但只是线性：$x_0=0.5$ 时 $x_1=0.606531,\ x_2=0.545239,\ x_3=0.579703,\ x_4=0.560065,\ x_5=0.571172$，振荡缓慢收敛。<br>Newton：$x_{k+1}=x_k-\frac{x_ke^{x_k}-1}{e^{x_k}(1+x_k)}$，$x_1=0.57102044,\ x_2=0.56715557,\ x_3=0.56714329$，3 步即达 8 位有效数字。` }
        ]
      },
      {
        title: "7.3 迭代收敛的加速",
        items: [
          { type: "formula", title: "Aitken 加速", body: R`对线性收敛序列 $\{x_k\}$：
$$\bar x_{k}=x_k-\frac{(x_{k+1}-x_k)^2}{x_{k+2}-2x_{k+1}+x_k}.$$
$\{\bar x_k\}$ 比 $\{x_k\}$ 更快收敛到 $x^*$（$\frac{\bar x_k-x^*}{x_k-x^*}\to0$）。` },
          { type: "formula", title: "Steffensen 迭代", body: R`把 Aitken 加速嵌入不动点迭代：
$$y_k=\varphi(x_k),\quad z_k=\varphi(y_k),\quad x_{k+1}=x_k-\frac{(y_k-x_k)^2}{z_k-2y_k+x_k}.$$
若 $\varphi'(x^*)\ne1$，Steffensen 迭代<b>至少平方收敛</b>；甚至原迭代发散时也可能收敛。<br>例：对 $\varphi=e^{-x}$，$x_0=0.5$：$x_1=0.56762388$，$x_2=0.56714331$，$x_3=0.56714329$。` }
        ]
      },
      {
        title: "7.4 Newton 法",
        items: [
          { type: "formula", title: "Newton 迭代", body: R`在 $x_k$ 处线性化（以直代曲）：
$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}.$$
单根 $x^*$（$f'(x^*)\ne0$）处局部<b>平方收敛</b>：
$$\lim\frac{x_{k+1}-x^*}{(x_k-x^*)^2}=\frac{f''(x^*)}{2f'(x^*)}.$$` },
          { type: "thm", title: "Newton 法的非局部收敛条件", body: R`若 $f\in C^2[a,b]$，$f(a)f(b)\lt 0$，$f'\ne0$，$f''$ 在 $[a,b]$ 上不变号，初值 $x_0$ 满足 $f(x_0)f''(x_0)>0$，则 Newton 序列单调收敛到唯一根。（直观：从凸的一侧出发。）` },
          { type: "formula", title: "开方公式与倒数公式", body: R`$f(x)=x^2-c$：$x_{k+1}=\frac12\big(x_k+\frac c{x_k}\big)$，对任意 $x_0>0$ 平方收敛；
$$\frac{x_k-\sqrt c}{x_k+\sqrt c}=\left(\frac{x_0-\sqrt c}{x_0+\sqrt c}\right)^{2^k}.$$
$f(x)=\frac1x-c$：$x_{k+1}=x_k(2-cx_k)$，只用乘法求 $\frac1c$。` },
          { type: "formula", title: "简化 Newton 法与 Newton 下山法", body: R`<b>简化 Newton</b>：$x_{k+1}=x_k-Cf(x_k)$，$C=\frac1{f'(x_0)}$，只算一次导数，线性收敛（需 $|1-Cf'(x^*)|\lt 1$）。<br><b>Newton 下山法</b>：$x_{k+1}=x_k-\lambda\frac{f(x_k)}{f'(x_k)}$，下山因子 $\lambda$ 从 1 开始逐次减半，直到 $|f(x_{k+1})|\lt |f(x_k)|$。用于扩大收敛范围。` },
          { type: "warn", title: "重根时 Newton 法退化为线性收敛", body: R`若 $x^*$ 是 $m$ 重根（$m\ge2$），Newton 法的 $\varphi'(x^*)=1-\frac1m\ne0$，只<b>线性收敛</b>。两种修正都恢复平方收敛：<br>(1) 已知 $m$：$x_{k+1}=x_k-m\dfrac{f(x_k)}{f'(x_k)}$；<br>(2) 未知 $m$：令 $\mu(x)=\frac{f(x)}{f'(x)}$（$x^*$ 是 $\mu$ 的单根），$x_{k+1}=x_k-\dfrac{f(x_k)f'(x_k)}{[f'(x_k)]^2-f(x_k)f''(x_k)}$。<br>此外，Newton 法对初值敏感，$f'(x_k)\approx0$ 时会跳远甚至发散。` }
        ]
      },
      {
        title: "7.5 弦截法与抛物线法",
        items: [
          { type: "formula", title: "弦截法（割线法）", body: R`用差商代替导数：
$$x_{k+1}=x_k-\frac{f(x_k)}{f(x_k)-f(x_{k-1})}(x_k-x_{k-1}).$$
两步法，每步只算一个新函数值，收敛阶 $p=\frac{1+\sqrt5}2\approx1.618$（超线性）。<br>例：$f=xe^x-1$，$x_0=0.5,x_1=0.6$：$x_2=0.56532,\ x_3=0.567095,\ x_4=0.5671434$。` },
          { type: "formula", title: "抛物线法（Müller 法）", body: R`用过 $(x_{k-2},f_{k-2}),(x_{k-1},f_{k-1}),(x_k,f_k)$ 的二次插值多项式的零点（靠近 $x_k$ 的一个）作为 $x_{k+1}$：
$$x_{k+1}=x_k-\frac{2f(x_k)}{\omega\pm\sqrt{\omega^2-4f(x_k)f[x_k,x_{k-1},x_{k-2}]}},$$
$\omega=f[x_k,x_{k-1}]+f[x_k,x_{k-1},x_{k-2}](x_k-x_{k-1})$，根号前符号与 $\omega$ 同号。收敛阶约 $1.840$，可求复根。` }
        ]
      },
      {
        title: "7.6 求根问题的敏感性",
        items: [
          { type: "def", title: "根的条件数", body: R`$f(x)=0$ 变为 $f(x)+\varepsilon g(x)=0$，单根的变化 $\delta x\approx-\varepsilon\frac{g(x^*)}{f'(x^*)}$；条件数可取 $\frac{1}{|f'(x^*)|}$。$|f'(x^*)|$ 很小（如重根附近）时问题病态：重根对扰动的敏感度为 $O(\varepsilon^{1/m})$。` },
          { type: "example", title: "Wilkinson 多项式", body: R`$p(x)=(x-1)(x-2)\cdots(x-20)$，把 $x^{19}$ 的系数 $-210$ 改为 $-210-2^{-23}$ 会怎样？`, solution: R`扰动约 $10^{-7}$ 量级，但根 $16,17,\dots,20$ 附近出现 5 对复根，如 $16.73\pm2.81i$。根对 $x^{19}$ 系数的条件数可达 $10^{10}$ 以上——用系数表示的高次多项式求根是严重病态的，这也是计算特征值不走"求特征多项式"路线的原因。` }
        ]
      },
      {
        title: "7.7 非线性方程组",
        items: [
          { type: "thm", title: "多变量不动点迭代", body: R`$\boldsymbol x=\boldsymbol\Phi(\boldsymbol x)$。若在闭区域 $D_0$ 上 $\boldsymbol\Phi(D_0)\subset D_0$ 且 $\|\boldsymbol\Phi(\boldsymbol x)-\boldsymbol\Phi(\boldsymbol y)\|\le L\|\boldsymbol x-\boldsymbol y\|$，$L\lt 1$，则迭代收敛到唯一不动点。局部收敛的充分条件：$\rho(\boldsymbol\Phi'(\boldsymbol x^*))\lt 1$。` },
          { type: "formula", title: "Newton 法（方程组）", body: R`$$\boldsymbol x^{(k+1)}=\boldsymbol x^{(k)}-\boldsymbol F'(\boldsymbol x^{(k)})^{-1}\boldsymbol F(\boldsymbol x^{(k)}),$$
$\boldsymbol F'$ 为 Jacobi 矩阵。实际计算时不求逆，而是解线性方程组 $\boldsymbol F'(\boldsymbol x^{(k)})\Delta\boldsymbol x=-\boldsymbol F(\boldsymbol x^{(k)})$，再令 $\boldsymbol x^{(k+1)}=\boldsymbol x^{(k)}+\Delta\boldsymbol x$。Jacobi 矩阵在解处非奇异时局部平方收敛。` },
          { type: "example", title: "二元 Newton 迭代一步", body: R`解 $\begin{cases}x^2+y^2-4=0\\xy-1=0\end{cases}$，取 $(x_0,y_0)=(2,0.5)$ 作一步 Newton 迭代。`, solution: R`$F=(4+0.25-4,\ 1-1)=(0.25,0)$，$F'=\begin{pmatrix}2x&2y\\y&x\end{pmatrix}=\begin{pmatrix}4&1\\0.5&2\end{pmatrix}$。<br>解 $\begin{pmatrix}4&1\\0.5&2\end{pmatrix}\Delta=\begin{pmatrix}-0.25\\0\end{pmatrix}$：$\det=7.5$，$\Delta x=\frac{-0.5}{7.5}=-0.0667$，$\Delta y=\frac{0.125}{7.5}=0.0167$。<br>$(x_1,y_1)=(1.9333,0.5167)$（真解 $(1.9319,0.5176)$）。` }
        ]
      }
    ],
    quiz: [
      { q: R`用迭代 $x_{k+1}=\sqrt{x_k+2}$ 求 $x^2-x-2=0$ 的根 $x^*=2$，取 $[1,3]$ 是否全局收敛？`, a: R`$\varphi(x)=\sqrt{x+2}$ 把 $[1,3]$ 映入 $[\sqrt3,\sqrt5]\subset[1,3]$，$|\varphi'|=\frac{1}{2\sqrt{x+2}}\le\frac1{2\sqrt3}\lt 1$，全局收敛（线性，$\varphi'(2)=\frac14$）。` },
      { q: R`为什么用 $x_{k+1}=x_k^2-2$ 求同一个根 $x^*=2$ 不行？`, a: R`$\varphi'(2)=4>1$，不满足局部收敛条件，迭代会离开 $x^*$。` },
      { q: R`迭代 $x_{k+1}=\varphi(x_k)$，若 $\varphi'(x^*)=0,\ \varphi''(x^*)\ne0$，收敛阶是多少？Newton 法对应的 $\varphi'(x^*)$ 是多少？`, a: R`2 阶。Newton 法 $\varphi=x-\frac f{f'}$，$\varphi'=\frac{ff''}{f'^2}$，单根处 $\varphi'(x^*)=0$，故至少 2 阶。` },
      { q: R`写出用 Newton 法计算 $\sqrt[3]{a}$ 的迭代公式。`, a: R`$f=x^3-a$：$x_{k+1}=x_k-\frac{x_k^3-a}{3x_k^2}=\frac23x_k+\frac{a}{3x_k^2}$。` },
      { q: R`弦截法比 Newton 法收敛阶低，为什么实际中常更划算？`, a: R`Newton 每步要算 $f$ 和 $f'$ 两个值，弦截法只算一个新 $f$ 值。按每次函数求值计，弦截法的效率指数 $1.618$ 高于 Newton 的 $\sqrt2\approx1.414$。` },
      { q: R`$x^*$ 为 $f$ 的二重根，Newton 法的收敛速度如何？如何修正？`, a: R`线性收敛，$\frac{e_{k+1}}{e_k}\to1-\frac12=\frac12$。修正 $x_{k+1}=x_k-2\frac{f(x_k)}{f'(x_k)}$，或对 $\mu=f/f'$ 用 Newton 法。` },
      { q: R`Steffensen 方法的优点是什么？`, a: R`不需要导数就能达到（至少）平方收敛；对 $|\varphi'(x^*)|>1$ 的发散迭代也可能使之收敛。` }
    ]
  },

  // ───────────────────────── 第 8 章 ─────────────────────────
  {
    id: "ch8",
    num: "第8章",
    title: "矩阵特征值计算",
    summary: R`特征值的估计（Gershgorin 圆盘定理、Rayleigh 商、扰动定理），求按模最大/最小特征值的幂法与反幂法及加速，Householder / Givens 正交变换与 QR 分解，约化为上 Hessenberg 矩阵，以及（带位移的）QR 方法。`,
    goals: [
      R`会用 Gershgorin 圆盘定理估计特征值的位置`,
      R`会用幂法求主特征值和特征向量，知道收敛速度取决于 $|\lambda_2/\lambda_1|$`,
      R`会用原点位移和反幂法加速、求指定特征值附近的特征值`,
      R`会构造 Householder 矩阵把向量约化为 $\pm\sigma e_1$`,
      R`能描述 QR 算法的迭代格式、收敛性和位移策略`
    ],
    sections: [
      {
        title: "8.1 特征值性质和估计",
        items: [
          { type: "thm", title: "Gershgorin 圆盘定理", body: R`$A$ 的每个特征值都在某个圆盘 $D_i=\{z:|z-a_{ii}|\le r_i\}$ 中，$r_i=\sum_{j\ne i}|a_{ij}|$。若 $m$ 个圆盘构成的连通区域与其余圆盘不相交，则其中恰有 $m$ 个特征值。对 $A^T$ 用列和也成立；可用相似变换 $D^{-1}AD$ 缩小圆盘。` },
          { type: "example", title: "圆盘定理估计", body: R`估计 $A=\begin{pmatrix}4&1&0\\1&0&-1\\1&1&-4\end{pmatrix}$ 的特征值范围。`, solution: R`$D_1:|z-4|\le1$，$D_2:|z|\le2$，$D_3:|z+4|\le2$。$D_1$ 与其他不相交，恰有一个特征值，且因 $A$ 实、复特征值成对出现，它是实数，$\lambda_1\in[3,5]$；另两个在 $D_2\cup D_3$ 中。（实际 $4.203,\ -0.443,\ -3.760$。）` },
          { type: "formula", title: "Rayleigh 商", body: R`$A$ 对称，特征值 $\lambda_1\ge\cdots\ge\lambda_n$：
$$R(x)=\frac{(Ax,x)}{(x,x)},\qquad\lambda_n\le R(x)\le\lambda_1,\quad\lambda_1=\max_{x\ne0}R(x),\ \lambda_n=\min_{x\ne0}R(x).$$
若 $x$ 是特征向量的 $\varepsilon$ 近似，$R(x)$ 是特征值的 $\varepsilon^2$ 近似。` },
          { type: "thm", title: "特征值的扰动（Bauer–Fike）", body: R`$A=PDP^{-1}$ 可对角化，$\mu$ 是 $A+E$ 的特征值，则
$$\min_i|\lambda_i-\mu|\le\text{cond}(P)_p\|E\|_p.$$
对称矩阵 $P$ 可取正交阵，$\text{cond}_2(P)=1$：对称矩阵特征值问题总是良态的。` }
        ]
      },
      {
        title: "8.2 幂法及反幂法",
        items: [
          { type: "formula", title: "幂法（规范化）", body: R`设 $|\lambda_1|>|\lambda_2|\ge\cdots$，$A$ 有完全特征向量组。任取 $u_0$（$\alpha_1\ne0$）：
$$v_k=Au_{k-1},\quad\mu_k=\max(v_k),\quad u_k=\frac{v_k}{\mu_k}.$$
（$\max(v)$ 表示绝对值最大的分量。）则 $u_k\to\frac{x_1}{\max(x_1)}$，$\mu_k\to\lambda_1$，收敛速度由 $r=\left|\frac{\lambda_2}{\lambda_1}\right|$ 决定，线性收敛。` },
          { type: "example", title: "幂法算例", body: R`$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，$u_0=(1,0)^T$，用幂法迭代 5 步。`, solution: R`<table><tr><th>$k$</th><th>$\mu_k$</th><th>$u_k$</th></tr>
<tr><td>1</td><td>2</td><td>$(1,0.5)$</td></tr>
<tr><td>2</td><td>2.5</td><td>$(1,0.8)$</td></tr>
<tr><td>3</td><td>2.8</td><td>$(1,0.9286)$</td></tr>
<tr><td>4</td><td>2.9286</td><td>$(1,0.9756)$</td></tr>
<tr><td>5</td><td>2.9756</td><td>$(1,0.9918)$</td></tr></table>
趋于 $\lambda_1=3$，$x_1=(1,1)^T$。$r=\frac13$，误差每步约缩小为 $\frac13$。` },
          { type: "formula", title: "幂法的加速", body: R`<b>原点平移</b>：对 $B=A-pI$ 用幂法，收敛比为 $\left|\frac{\lambda_2-p}{\lambda_1-p}\right|$。若特征值为实数 $\lambda_1>\lambda_2\ge\cdots\ge\lambda_n$，求 $\lambda_1$ 的最佳 $p^*=\frac{\lambda_2+\lambda_n}{2}$。<br><b>Rayleigh 商加速</b>（对称矩阵）：$\frac{(Au_k,u_k)}{(u_k,u_k)}=\lambda_1+O\big((\lambda_2/\lambda_1)^{2k}\big)$。<br><b>Aitken 加速</b>：对线性收敛的 $\{\mu_k\}$ 外推。` },
          { type: "formula", title: "反幂法（逆迭代）", body: R`对 $A^{-1}$ 用幂法求<b>按模最小</b>特征值：每步解方程组 $Av_k=u_{k-1}$（先做 $LU$ 分解）。<br><b>带位移的反幂法</b>：已知 $\lambda_j$ 的近似 $p$，对 $(A-pI)^{-1}$ 迭代，收敛比 $\frac{|\lambda_j-p|}{\min_{i\ne j}|\lambda_i-p|}$，$p$ 越准越快，常 1–2 步即得特征向量。$\mu_k\to\frac{1}{\lambda_j-p}$，$\lambda_j\approx p+\frac1{\mu_k}$。` },
          { type: "warn", title: "幂法的适用条件", body: R`幂法要求按模最大特征值<b>唯一</b>（或为重根但几何重数等于代数重数）。若 $\lambda_1=-\lambda_2$ 或 $\lambda_{1,2}$ 为共轭复数，$\mu_k$ 不收敛（振荡）。若 $|\lambda_2/\lambda_1|\approx1$，收敛极慢。另外初始向量 $u_0$ 在 $x_1$ 方向分量 $\alpha_1=0$ 时，理论上不收敛到 $\lambda_1$（舍入误差通常会引入该分量）。` }
        ]
      },
      {
        title: "8.3 正交变换与矩阵分解",
        items: [
          { type: "def", title: "Householder 变换（初等反射阵）", body: R`$$H=I-2ww^T,\quad\|w\|_2=1.$$
$H$ 对称、正交、$H^2=I$，表示关于超平面 $w^\perp$ 的镜面反射。<br><b>约化定理</b>：对 $x\ne0$，取 $\sigma=\text{sign}(x_1)\|x\|_2$，$u=x+\sigma e_1$，$\beta=\sigma(\sigma+x_1)$，$H=I-\beta^{-1}uu^T$，则 $Hx=-\sigma e_1$。（取同号避免相近数相减。）` },
          { type: "example", title: "Householder 约化", body: R`构造 $H$ 使 $H(2,2,1)^T$ 化为 $e_1$ 的倍数。`, solution: R`$\|x\|_2=3$，$\sigma=3$，$u=(5,2,1)^T$，$\beta=3\times5=15$，$H=I-\frac{1}{15}uu^T$。<br>验证：$u^Tx=10+4+1=15$，$Hx=x-\frac{15}{15}u=(2-5,2-2,1-1)^T=(-3,0,0)^T$。` },
          { type: "def", title: "Givens 变换（平面旋转）", body: R`$P(i,j)$ 在 $(i,i),(j,j)$ 位置为 $c$，$(i,j)$ 为 $s$，$(j,i)$ 为 $-s$，$c^2+s^2=1$。取 $c=\frac{x_i}{\sqrt{x_i^2+x_j^2}}$，$s=\frac{x_j}{\sqrt{x_i^2+x_j^2}}$ 可使 $y=Px$ 的第 $j$ 个分量为零。适合逐个消去元素（如 Hessenberg 矩阵的次对角元）。` },
          { type: "thm", title: "QR 分解与 Schur 分解", body: R`非奇异 $A$ 可分解为 $A=QR$（$Q$ 正交，$R$ 上三角，规定 $r_{ii}>0$ 时唯一），可用 $n-1$ 个 Householder 变换或一系列 Givens 变换实现。<br><b>实 Schur 分解</b>：存在正交阵 $Q$，使 $Q^TAQ$ 为拟上三角阵（对角线上为 $1\times1$ 块或对应复共轭特征值的 $2\times2$ 块）。` },
          { type: "formula", title: "约化为上 Hessenberg 矩阵", body: R`用 $n-2$ 个 Householder 变换 $H_k$ 作正交相似：$U_0^TAU_0=H$（$h_{ij}=0,\ i>j+1$）。若 $A$ 对称，结果是对称三对角阵。运算量 $O(n^3)$，但之后每步 QR 迭代只需 $O(n^2)$（三对角时 $O(n)$）。` }
        ]
      },
      {
        title: "8.4 QR 方法",
        items: [
          { type: "formula", title: "基本 QR 算法", body: R`$A_1=A$；对 $k=1,2,\dots$：
$$A_k=Q_kR_k,\qquad A_{k+1}=R_kQ_k=Q_k^TA_kQ_k.$$
所有 $A_k$ 与 $A$ 正交相似，保持 Hessenberg 形式。若特征值满足 $|\lambda_1|>|\lambda_2|>\cdots>|\lambda_n|>0$（及一定条件），$A_k$ 本质上收敛到上三角阵，对角元趋于特征值；$a_{ij}^{(k)}$（$i>j$）以 $|\lambda_i/\lambda_j|^k$ 的速度趋于 0。` },
          { type: "formula", title: "带原点位移的 QR 方法", body: R`$$A_k-s_kI=Q_kR_k,\qquad A_{k+1}=R_kQ_k+s_kI.$$
取 $s_k=a_{nn}^{(k)}$（Rayleigh 商位移）或 Wilkinson 位移（右下角 $2\times2$ 块中更接近 $a_{nn}^{(k)}$ 的特征值），$a_{n,n-1}^{(k)}$ 迅速（通常二次甚至三次）趋于 0，此时 $a_{nn}^{(k)}$ 即为一个特征值，<b>收缩</b>到 $n-1$ 阶继续。` },
          { type: "note", title: "实用 QR 算法的流程", body: R`<ol>
<li>Householder 变换把 $A$ 约化为上 Hessenberg 阵（对称时为三对角阵）。</li>
<li>对 Hessenberg 阵用 Givens 旋转做带位移的 QR 迭代。</li>
<li>次对角元足够小时置零并分裂、收缩问题。</li>
<li>实矩阵有复特征值时用<b>双步 QR（隐式 QR，Francis 位移）</b>，以一对共轭位移做两步，全程实运算。</li></ol>` }
        ]
      }
    ],
    quiz: [
      { q: R`幂法的收敛速度由什么决定？如何加速？`, a: R`由 $|\lambda_2/\lambda_1|$ 决定（线性收敛）。可用原点平移、Rayleigh 商（对称矩阵）、Aitken 外推加速。` },
      { q: R`已知 $A$ 有一个特征值在 $2.9$ 附近，用什么方法最快求出它和对应特征向量？`, a: R`取位移 $p=2.9$ 的反幂法：对 $(A-2.9I)$ 做一次 LU 分解，迭代解 $(A-2.9I)v_k=u_{k-1}$，收敛比为 $|\lambda-2.9|/\min|\lambda_i-2.9|$，很快收敛。` },
      { q: R`Householder 矩阵有哪些性质？`, a: R`对称 $H^T=H$、正交 $H^TH=I$、对合 $H^2=I$，$\det H=-1$，特征值为 $-1$（一重）和 $1$（$n-1$ 重）。` },
      { q: R`为什么 QR 算法前先把矩阵约化为上 Hessenberg 形？`, a: R`QR 迭代保持 Hessenberg 形，对 Hessenberg 阵一步 QR 只需 $O(n^2)$ 运算（满阵要 $O(n^3)$）；约化本身只做一次。` },
      { q: R`用 Gershgorin 定理说明严格对角占优矩阵非奇异。`, a: R`严格对角占优时 $|a_{ii}|>r_i$，每个圆盘都不含原点，所以 $0$ 不是特征值，$A$ 非奇异。` },
      { q: R`为什么不通过求特征多项式的根来求特征值？`, a: R`算特征多项式系数运算量大且有舍入误差，而高次多项式的根对系数极其敏感（如 Wilkinson 多项式），问题变得病态；而直接对矩阵做正交变换是稳定的。` }
    ]
  },

  // ───────────────────────── 第 9 章 ─────────────────────────
  {
    id: "ch9",
    num: "第9章",
    title: "常微分方程初值问题数值解法",
    summary: R`求 $y'=f(x,y),\ y(x_0)=y_0$ 在节点 $x_n$ 上的近似值：Euler 法、梯形法、改进 Euler 法，局部截断误差与阶，Runge–Kutta 方法，单步法的收敛性、相容性与绝对稳定性，线性多步法（Adams、Milne、Simpson、Hamming、预测–校正），多步法的收敛与稳定性，方程组与刚性问题。`,
    goals: [
      R`会推导 Euler、后退 Euler、梯形、改进 Euler 公式及其局部截断误差和阶`,
      R`会写出经典四阶 Runge–Kutta 公式并手算一步`,
      R`会用试验方程 $y'=\lambda y$ 求单步法的绝对稳定区间`,
      R`会用 Taylor 展开（或待定系数）构造线性多步公式并确定其阶`,
      R`能判断多步法的相容性、零稳定性（根条件），说明刚性问题需要什么样的方法`
    ],
    sections: [
      {
        title: "9.1–9.2 简单的数值方法",
        items: [
          { type: "thm", title: "解的存在唯一性", body: R`若 $f$ 在区域 $D=\{a\le x\le b,\ y\in\mathbb R\}$ 上连续，且关于 $y$ 满足 Lipschitz 条件 $|f(x,y_1)-f(x,y_2)|\le L|y_1-y_2|$，则初值问题在 $[a,b]$ 上有唯一连续可微解。若 $L$ 不大，问题对初值是良态的。` },
          { type: "formula", title: "Euler 法与后退 Euler 法", body: R`$$\text{Euler（显式）}:\ y_{n+1}=y_n+hf(x_n,y_n);\qquad\text{后退 Euler（隐式）}:\ y_{n+1}=y_n+hf(x_{n+1},y_{n+1}).$$
隐式公式需要迭代求解：$y_{n+1}^{(k+1)}=y_n+hf(x_{n+1},y_{n+1}^{(k)})$，$hL\lt 1$ 时收敛。两者都是一阶方法。` },
          { type: "formula", title: "梯形方法与改进 Euler 法", body: R`梯形方法（隐式，二阶）：
$$y_{n+1}=y_n+\frac h2[f(x_n,y_n)+f(x_{n+1},y_{n+1})].$$
改进 Euler 法（预测–校正，显式，二阶）：
$$\bar y_{n+1}=y_n+hf(x_n,y_n),\qquad y_{n+1}=y_n+\frac h2[f(x_n,y_n)+f(x_{n+1},\bar y_{n+1})].$$` },
          { type: "def", title: "局部截断误差与阶", body: R`对显式单步法 $y_{n+1}=y_n+h\varphi(x_n,y_n,h)$，假设 $y_n=y(x_n)$ 准确：
$$T_{n+1}=y(x_{n+1})-y(x_n)-h\varphi(x_n,y(x_n),h).$$
若 $T_{n+1}=O(h^{p+1})$，称方法为 <b>$p$ 阶</b>，其展开首项称为局部截断误差主项。<br>Euler：$T_{n+1}=\frac{h^2}{2}y''(x_n)+O(h^3)$（1 阶）；梯形：$-\frac{h^3}{12}y'''(x_n)+O(h^4)$（2 阶）。<b>整体误差</b>比局部截断误差低一阶：$e_n=O(h^p)$。` },
          { type: "example", title: "Euler 法与改进 Euler 法比较", body: R`$y'=y-\frac{2x}{y}$，$y(0)=1$，$h=0.1$，计算到 $x=0.5$。（精确解 $y=\sqrt{1+2x}$。）`, solution: R`<table><tr><th>$x_n$</th><th>Euler</th><th>改进 Euler</th><th>精确值</th></tr>
<tr><td>0.1</td><td>1.1000</td><td>1.0959</td><td>1.0954</td></tr>
<tr><td>0.2</td><td>1.1918</td><td>1.1841</td><td>1.1832</td></tr>
<tr><td>0.3</td><td>1.2774</td><td>1.2662</td><td>1.2649</td></tr>
<tr><td>0.4</td><td>1.3582</td><td>1.3434</td><td>1.3416</td></tr>
<tr><td>0.5</td><td>1.4351</td><td>1.4164</td><td>1.4142</td></tr></table>
$x=0.5$ 处误差：Euler $2.1\times10^{-2}$，改进 Euler $2.2\times10^{-3}$。<br>第一步：Euler $y_1=1+0.1(1-0)=1.1$；改进 Euler 预测 $\bar y_1=1.1$，$f(0.1,1.1)=1.1-\frac{0.2}{1.1}=0.91818$，$y_1=1+0.05(1+0.91818)=1.09591$。` }
        ]
      },
      {
        title: "9.3 Runge–Kutta 方法",
        items: [
          { type: "formula", title: "显式 R-K 方法的一般形式", body: R`$$y_{n+1}=y_n+h\sum_{i=1}^rc_iK_i,\quad K_1=f(x_n,y_n),\quad K_i=f\Big(x_n+\lambda_ih,\ y_n+h\sum_{j\lt i}\mu_{ij}K_j\Big).$$
用 Taylor 展开比较系数确定参数。二阶（$r=2$）条件：$c_1+c_2=1$，$c_2\lambda_2=c_2\mu_{21}=\frac12$。$c_1=c_2=\frac12$ 为改进 Euler 法，$c_2=1,\lambda_2=\frac12$ 为中点公式 $y_{n+1}=y_n+hf(x_n+\frac h2,y_n+\frac h2K_1)$。` },
          { type: "formula", title: "经典四阶 Runge–Kutta 方法", body: R`$$y_{n+1}=y_n+\frac h6(K_1+2K_2+2K_3+K_4),$$
$$K_1=f(x_n,y_n),\ K_2=f\Big(x_n+\frac h2,y_n+\frac h2K_1\Big),\ K_3=f\Big(x_n+\frac h2,y_n+\frac h2K_2\Big),\ K_4=f(x_n+h,y_n+hK_3).$$
每步算 4 次 $f$，整体误差 $O(h^4)$。$r$ 级显式 R-K 方法能达到的最高阶：$r=1,2,3,4$ 时为 $r$；$r=5,6,7$ 时为 $r-1$。` },
          { type: "example", title: "RK4 算一步", body: R`对上例 $y'=y-\frac{2x}y$，$y(0)=1$，$h=0.1$，用 RK4 求 $y(0.1)$。`, solution: R`$K_1=1$；$K_2=f(0.05,1.05)=1.05-\frac{0.1}{1.05}=0.954762$；$K_3=f(0.05,1.047738)=1.047738-0.095443=0.952295$；$K_4=f(0.1,1.095230)=1.095230-0.182610=0.912620$。<br>$y_1=1+\frac{0.1}{6}(1+2\times0.954762+2\times0.952295+0.912620)=1.0954455$，精确值 $1.0954451$，误差 $4\times10^{-7}$。到 $x=0.5$ 时 RK4 结果 $1.4142156$，误差 $2\times10^{-6}$。` },
          { type: "note", title: "变步长 R-K 方法", body: R`用步长 $h$ 算一步得 $y^{(h)}$，用 $h/2$ 算两步得 $y^{(h/2)}$。对 4 阶方法 $y(x_{n+1})-y^{(h/2)}\approx\frac1{15}(y^{(h/2)}-y^{(h)})$。以 $\Delta=|y^{(h/2)}-y^{(h)}|$ 与精度 $\varepsilon$ 比较：$\Delta>\varepsilon$ 则步长减半重算，$\Delta\ll\varepsilon$ 则加倍步长。` }
        ]
      },
      {
        title: "9.4 单步法的收敛性与稳定性",
        items: [
          { type: "thm", title: "收敛性与相容性", body: R`若单步法是 $p\ (\ge1)$ 阶的，增量函数 $\varphi$ 关于 $y$ 满足 Lipschitz 条件，且初值准确，则整体误差 $y(x_n)-y_n=O(h^p)$，方法收敛。<br><b>相容性</b>：$\varphi(x,y,0)=f(x,y)$。在 Lipschitz 条件下，单步法收敛 $\iff$ 相容。` },
          { type: "def", title: "绝对稳定性", body: R`用试验方程 $y'=\lambda y$（$\text{Re}\,\lambda\lt 0$）。单步法化为 $y_{n+1}=E(h\lambda)y_n$。若 $|E(h\lambda)|\lt 1$，误差不增长，称方法对 $h\lambda$ 绝对稳定；满足此条件的 $h\lambda$ 全体为<b>绝对稳定域</b>，与实轴的交为<b>绝对稳定区间</b>。<br>若绝对稳定域包含整个左半平面，称方法 <b>A-稳定</b>。` },
          { type: "formula", title: "常用方法的稳定函数与稳定区间", body: R`<table><tr><th>方法</th><th>$E(h\lambda)$</th><th>实稳定区间</th></tr>
<tr><td>Euler</td><td>$1+h\lambda$</td><td>$(-2,0)$</td></tr>
<tr><td>后退 Euler</td><td>$\frac1{1-h\lambda}$</td><td>$(-\infty,0)$，A-稳定</td></tr>
<tr><td>梯形</td><td>$\frac{1+h\lambda/2}{1-h\lambda/2}$</td><td>$(-\infty,0)$，A-稳定</td></tr>
<tr><td>二阶 R-K</td><td>$1+h\lambda+\frac{(h\lambda)^2}{2}$</td><td>$(-2,0)$</td></tr>
<tr><td>三阶 R-K</td><td>$\sum_{k\le3}\frac{(h\lambda)^k}{k!}$</td><td>$(-2.51,0)$</td></tr>
<tr><td>四阶 R-K</td><td>$\sum_{k\le4}\frac{(h\lambda)^k}{k!}$</td><td>$(-2.785,0)$</td></tr></table>
显式方法的稳定域都是有界的。` },
          { type: "example", title: "步长限制", body: R`用 Euler 法和经典 RK4 解 $y'=-100y$，步长各应满足什么条件？`, solution: R`$\lambda=-100$。Euler：$-2\lt -100h\lt 0\Rightarrow h\lt 0.02$。RK4：$-2.785\lt -100h\Rightarrow h\lt 0.02785$。若用后退 Euler 或梯形法，任何 $h>0$ 都稳定。` }
        ]
      },
      {
        title: "9.5 线性多步法",
        items: [
          { type: "formula", title: "一般形式与阶的条件", body: R`$$y_{n+k}=\sum_{i=0}^{k-1}\alpha_iy_{n+i}+h\sum_{i=0}^{k}\beta_if_{n+i}.$$
$\beta_k=0$ 为显式，否则隐式。将 $T_{n+k}$ 在 $x_n$ 处 Taylor 展开：$T_{n+k}=c_0y(x_n)+c_1hy'(x_n)+\cdots$。若 $c_0=c_1=\cdots=c_p=0$，$c_{p+1}\ne0$，则方法为 $p$ 阶，误差主项 $c_{p+1}h^{p+1}y^{(p+1)}(x_n)$。` },
          { type: "formula", title: "Adams 公式（四阶）", body: R`由对 $f$ 的插值多项式积分得到（$\alpha_{k-1}=1$，其他 $\alpha_i=0$）。<br><b>Adams 显式（4 步 4 阶）</b>：
$$y_{n+4}=y_{n+3}+\frac h{24}(55f_{n+3}-59f_{n+2}+37f_{n+1}-9f_n),\qquad T=\frac{251}{720}h^5y^{(5)}.$$
<b>Adams 隐式（3 步 4 阶）</b>：
$$y_{n+3}=y_{n+2}+\frac h{24}(9f_{n+3}+19f_{n+2}-5f_{n+1}+f_n),\qquad T=-\frac{19}{720}h^5y^{(5)}.$$
二阶显式：$y_{n+1}=y_n+\frac h2(3f_n-f_{n-1})$，$T=\frac5{12}h^3y'''$。` },
          { type: "formula", title: "Milne、Simpson、Hamming 方法", body: R`<b>Milne（显式 4 阶）</b>：$y_{n+4}=y_n+\frac{4h}{3}(2f_{n+3}-f_{n+2}+2f_{n+1})$，$T=\frac{14}{45}h^5y^{(5)}$。<br><b>Simpson（隐式 4 阶）</b>：$y_{n+2}=y_n+\frac h3(f_{n+2}+4f_{n+1}+f_n)$，$T=-\frac1{90}h^5y^{(5)}$。<br><b>Hamming（隐式 4 阶）</b>：$y_{n+3}=\frac18(9y_{n+2}-y_n)+\frac{3h}8(f_{n+3}+2f_{n+2}-f_{n+1})$，比 Simpson 方法稳定性好。` },
          { type: "formula", title: "预测–校正方法", body: R`用显式公式预测、隐式公式校正（各一次），如 Adams 四阶 PECE：
$$p_{n+4}=y_{n+3}+\frac h{24}(55f_{n+3}-59f_{n+2}+37f_{n+1}-9f_n),$$
$$y_{n+4}=y_{n+3}+\frac h{24}(9f(x_{n+4},p_{n+4})+19f_{n+3}-5f_{n+2}+f_{n+1}).$$
利用两者误差主项之比 $251:(-19)$ 可作事后估计与修正：$y(x_{n+4})-y_{n+4}\approx-\frac{19}{270}(y_{n+4}-p_{n+4})$。多步法的开始几个值需用同阶单步法（如 RK4）提供。` },
          { type: "example", title: "构造多步公式", body: R`确定 $y_{n+1}=y_n+h(\beta_0f_n+\beta_1f_{n-1})$ 的系数使阶最高，并求误差主项。`, solution: R`在 $x_n$ 展开：$y(x_{n+1})=y+hy'+\frac{h^2}2y''+\frac{h^3}6y'''+\cdots$，$f_{n-1}=y'(x_{n-1})=y'-hy''+\frac{h^2}2y'''-\cdots$。<br>比较 $h y'$：$\beta_0+\beta_1=1$；$h^2y''$：$-\beta_1=\frac12$。得 $\beta_1=-\frac12,\ \beta_0=\frac32$（二阶 Adams 显式）。<br>$h^3y'''$：$\frac16-\beta_1\cdot\frac12=\frac16+\frac14=\frac5{12}$，误差主项 $\frac5{12}h^3y'''(x_n)$，二阶方法。` }
        ]
      },
      {
        title: "9.6 线性多步法的收敛性与稳定性",
        items: [
          { type: "def", title: "特征多项式与相容性", body: R`第一、二特征多项式
$$\rho(\zeta)=\zeta^k-\sum_{i=0}^{k-1}\alpha_i\zeta^i,\qquad\sigma(\zeta)=\sum_{i=0}^k\beta_i\zeta^i.$$
<b>相容</b>（阶 $\ge1$）$\iff\rho(1)=0,\ \rho'(1)=\sigma(1)$。` },
          { type: "thm", title: "根条件与收敛性（Dahlquist）", body: R`<b>根条件</b>（零稳定）：$\rho(\zeta)$ 的根都在单位圆内或圆上，且圆上的根都是单根。<br>线性多步法<b>收敛 $\iff$ 相容且满足根条件</b>。<br><b>绝对稳定</b>：对试验方程，稳定多项式 $\pi(r,\bar h)=\rho(r)-\bar h\sigma(r)$（$\bar h=\lambda h$）的根全在单位圆内。` },
          { type: "formula", title: "Adams 方法的绝对稳定区间", body: R`<table><tr><th>步数 / 阶</th><th>显式</th><th>隐式</th></tr>
<tr><td>1 步</td><td>$(-2,0)$（1 阶）</td><td>$(-\infty,0)$（梯形，2 阶）</td></tr>
<tr><td>2 步</td><td>$(-1,0)$（2 阶）</td><td>$(-6,0)$（3 阶）</td></tr>
<tr><td>3 步</td><td>$(-\frac6{11},0)$（3 阶）</td><td>$(-3,0)$（4 阶）</td></tr>
<tr><td>4 步</td><td>$(-\frac3{10},0)$（4 阶）</td><td>$(-\frac{90}{49},0)$（5 阶）</td></tr></table>
同阶隐式公式的稳定区间比显式大得多，误差常数也更小。` },
          { type: "warn", title: "阶高不等于好：Simpson 方法和高阶零不稳定公式", body: R`Simpson 方法 $\rho(\zeta)=\zeta^2-1$ 的根 $\pm1$ 都在单位圆上，满足根条件（收敛），但对任何 $\bar h\lt 0$ 都<b>不绝对稳定</b>（寄生根 $\approx-1+\frac{\bar h}{3}$，模大于 1），长时间积分误差振荡增长。另外，任意提高阶数构造的多步公式可能违反根条件而<b>不收敛</b>（Dahlquist 第一障碍：零稳定的 $k$ 步法阶数至多 $k+2$）。` }
        ]
      },
      {
        title: "9.7 方程组与刚性问题",
        items: [
          { type: "formula", title: "一阶方程组与高阶方程", body: R`以上所有方法都可直接用于向量形式 $\boldsymbol y'=\boldsymbol f(x,\boldsymbol y)$。高阶方程 $y^{(m)}=f(x,y,\dots,y^{(m-1)})$ 令 $y_1=y,\ y_2=y',\dots,y_m=y^{(m-1)}$ 化为一阶方程组。<br>例：$y''=f(x,y,y')$ 化为 $y'=z,\ z'=f(x,y,z)$，RK4 中 $K_i$（对 $y$）与 $L_i$（对 $z$）交替计算。` },
          { type: "def", title: "刚性方程组", body: R`线性系统 $\boldsymbol y'=A\boldsymbol y+\boldsymbol g$，$A$ 的特征值 $\text{Re}\,\lambda_j\lt 0$。若
$$s=\frac{\max_j|\text{Re}\,\lambda_j|}{\min_j|\text{Re}\,\lambda_j|}\gg1,$$
称为刚性（Stiff）方程组，$s$ 为刚性比。快速衰减的分量早已消失，却迫使显式方法用极小步长（由 $\max|\lambda_j|$ 决定稳定性），而积分区间由 $\min|\lambda_j|$ 决定。` },
          { type: "note", title: "刚性问题的解法", body: R`应选绝对稳定域包含左半平面大部分的方法：后退 Euler、梯形法（A-稳定）、隐式 R-K 方法、Gear 方法（向后差分公式 BDF，刚性稳定）。隐式方程用 Newton 迭代求解（不能用简单迭代，因为它也要求 $h|\lambda|$ 小）。<br>例：$\lambda_1=-1,\ \lambda_2=-1000$，$s=1000$。用 Euler 需 $h\lt 0.002$，积分到 $x=10$ 要 5000 步以上；用后退 Euler，步长只受精度限制。` }
        ]
      }
    ],
    quiz: [
      { q: R`Euler 法的局部截断误差和整体误差分别是什么阶？`, a: R`局部截断误差 $\frac{h^2}2y''(\xi)=O(h^2)$；整体误差 $O(h)$，故称一阶方法。` },
      { q: R`对 $y'=\lambda y$（$\lambda\lt 0$），求改进 Euler 法的绝对稳定区间。`, a: R`$E=1+\bar h+\frac{\bar h^2}{2}$，$|E|\lt 1\iff-2\lt \bar h\lt 0$，即 $0\lt h\lt -\frac2\lambda$。` },
      { q: R`判断 $y_{n+1}=y_{n-1}+2hf_n$（中点公式 / 蛙跳格式）的阶与零稳定性。`, a: R`展开得 2 阶（$T=\frac{h^3}{3}y'''$）。$\rho=\zeta^2-1$，根 $\pm1$ 为单根，满足根条件，收敛。但同 Simpson 法一样对 $\bar h\lt 0$ 不绝对稳定。` },
      { q: R`为什么 Adams 隐式公式比同阶显式公式更常用于校正？`, a: R`误差常数小（四阶：$\frac{19}{720}$ vs $\frac{251}{720}$），绝对稳定区间大（$(-3,0)$ vs $(-0.3,0)$）。` },
      { q: R`把 $y''+3y'+2y=0$，$y(0)=1,\ y'(0)=0$ 化为一阶方程组。`, a: R`令 $z=y'$：$y'=z,\ z'=-2y-3z$，$y(0)=1,\ z(0)=0$。` },
      { q: R`什么是 A-稳定？显式 R-K 方法可能 A-稳定吗？`, a: R`绝对稳定域包含整个左半平面。显式 R-K 方法的 $E(\bar h)$ 是多项式，$|\bar h|\to\infty$ 时 $|E|\to\infty$，稳定域有界，不可能 A-稳定。` },
      { q: R`多步法为什么需要单步法"起步"？`, a: R`$k$ 步法需要 $y_0,\dots,y_{k-1}$ 才能开始，初值问题只给 $y_0$，其余的用同阶单步法（如 RK4）算出，以免降低整体精度。` },
      { q: R`刚性比为 $10^4$ 的问题用经典 RK4 求解，主要困难是什么？`, a: R`稳定性要求 $h\lt \frac{2.785}{\max|\lambda|}$，步长被最快衰减分量限制，而积分时长由最慢分量决定，步数约为刚性比量级以上，计算量巨大且舍入误差积累。应改用 A-稳定或刚性稳定的隐式方法。` }
    ]
  }
  ]
});
