// 常微分方程（第四版，王高雄 等）复习内容
// 格式见 review-kit/AUTHORING.md
COURSE({
  id: "ode",
  title: "常微分方程 复习",
  subtitle: "解法 · 存在唯一性 · 例题 · 自测",
  source: "王高雄、周之铭、朱思铭、王寿松《常微分方程》第四版（高等教育出版社，2020）",
  chapters: [
    // ───────────────────────── 第一章 ─────────────────────────
    {
      id: "ch1",
      num: "第一章",
      title: "绪论",
      summary: R`常微分方程模型（人口模型、单摆、RLC 电路等）与基本概念：阶、线性与非线性、解、通解、特解、初值问题、积分曲线与方向场。`,
      goals: [R`能说出常微分方程的阶、线性与非线性、解与通解等基本概念`, R`会判断一族函数是否为通解（常数独立性）`, R`会由曲线族消去参数建立微分方程`, R`能写出马尔萨斯、Logistic、单摆、RLC 电路等基本模型`],
      sections: [
        {
          title: "1.1 常微分方程模型",
          items: [
            { type: "formula", title: "马尔萨斯（Malthus）人口模型", body: R`设人口增长率为常数 $r$，则 $$\frac{dN}{dt}=rN,\qquad N(t_0)=N_0\ \Rightarrow\ N(t)=N_0e^{r(t-t_0)}.$$ 只适合短期预测，长期会无限增长。` },
            { type: "formula", title: "逻辑斯谛（Logistic）模型", body: R`考虑环境容纳量 $N_m$：$$\frac{dN}{dt}=rN\Big(1-\frac{N}{N_m}\Big),\qquad N(t)=\frac{N_m}{1+\big(\frac{N_m}{N_0}-1\big)e^{-r(t-t_0)}}.$$ 当 $t\to+\infty$ 时 $N(t)\to N_m$；$N=N_m/2$ 处增长最快。` },
            { type: "formula", title: "数学单摆", body: R`摆长 $l$，摆角 $\varphi$：$$\frac{d^2\varphi}{dt^2}+\frac{g}{l}\sin\varphi=0.$$ 微小摆动时 $\sin\varphi\approx\varphi$，线性化为 $\varphi''+\frac{g}{l}\varphi=0$；有阻尼、强迫力时分别添加 $\frac{\mu}{m}\varphi'$ 与 $\frac{F(t)}{ml}$ 项。` },
            { type: "formula", title: "RLC 电路", body: R`由基尔霍夫定律：$$L\frac{d^2I}{dt^2}+R\frac{dI}{dt}+\frac{1}{C}I=\frac{dE}{dt}.$$` },
            { type: "note", title: "其他模型", body: R`传染病 SIR 模型、捕食者-被捕食者（Volterra）模型 $\dot x=x(a-by),\ \dot y=y(-c+dx)$、物体冷却（牛顿冷却定律）、放射性衰变等，都化为一阶或二阶常微分方程（组）。` }
          ]
        },
        {
          title: "1.2 基本概念",
          items: [
            { type: "def", title: "常微分方程与阶", body: R`联系自变量 $x$、未知函数 $y(x)$ 及其导数的关系式 $$F\big(x,y,y',\dots,y^{(n)}\big)=0$$ 称为 $n$ 阶常微分方程；出现的最高阶导数的阶数为方程的阶。未知函数是多元函数且含偏导数时为偏微分方程。` },
            { type: "def", title: "线性与非线性", body: R`若 $F$ 关于 $y,y',\dots,y^{(n)}$ 是一次有理整式，即 $$y^{(n)}+a_1(x)y^{(n-1)}+\cdots+a_n(x)y=f(x),$$ 则称为 $n$ 阶线性方程，否则为非线性方程。例如 $y''+\frac gl\sin y=0$ 是非线性的。` },
            { type: "def", title: "解、通解与特解", body: R`若 $y=\varphi(x)$ 在区间 $I$ 上 $n$ 阶可导并使方程恒成立，则称为方程的解（关系式 $\Phi(x,y)=0$ 确定的解称为隐式解）。含 $n$ 个<b>独立</b>任意常数 $c_1,\dots,c_n$ 的解 $y=\varphi(x,c_1,\dots,c_n)$ 称为通解，独立性指 Jacobi 行列式 $$\frac{\partial(\varphi,\varphi',\dots,\varphi^{(n-1)})}{\partial(c_1,\dots,c_n)}\ne0.$$ 确定了常数值的解称为特解。` },
            { type: "def", title: "初值问题（Cauchy 问题）", body: R`求满足 $y(x_0)=y_0,\ y'(x_0)=y_0^{(1)},\dots,y^{(n-1)}(x_0)=y_0^{(n-1)}$ 的解。一阶情形：$$\frac{dy}{dx}=f(x,y),\qquad y(x_0)=y_0.$$` },
            { type: "def", title: "积分曲线与方向场", body: R`一阶方程 $y'=f(x,y)$ 的解的图像称为积分曲线。在区域 $D$ 每点 $(x,y)$ 画出斜率为 $f(x,y)$ 的小线段，得到方向场。积分曲线处处与方向场相切；$f(x,y)=k$ 的曲线称为等斜线。` },
            { type: "warn", title: "易错：通解不一定包含全部解", body: R`通解是含 $n$ 个独立常数的解族，但不一定包含方程的所有解。例如 $y\'=2\sqrt{y}$ 的通解 $y=(x+c)^2\ (x\ge-c)$ 不包含解 $y=0$。另外，判断通解时必须检查常数独立：$y=c_1e^{x+c_2}$ 实际上只有一个独立常数。` },
            { type: "example", title: "验证通解", body: R`验证 $y=c_1e^{x}+c_2e^{-x}$ 是 $y''-y=0$ 的通解。`, solution: R`$y''=c_1e^x+c_2e^{-x}=y$，故为解。又 $$\frac{\partial(y,y')}{\partial(c_1,c_2)}=\begin{vmatrix}e^x&e^{-x}\\ e^x&-e^{-x}\end{vmatrix}=-2\ne0,$$ 两常数独立，所以是通解。` },
            { type: "example", title: "由曲线族求微分方程", body: R`求以 $y=cx^2$ 为通解的微分方程。`, solution: R`对 $x$ 求导得 $y'=2cx$，与 $y=cx^2$ 联立消去 $c$：$c=y/x^2$，所以 $$xy'=2y.$$ 一般地，$n$ 参数曲线族求导 $n$ 次后消去参数，得 $n$ 阶方程。` },
            { type: "note", title: "驻定（自治）方程与相空间", body: R`右端不显含 $t$ 的方程组 $\dot{\boldsymbol x}=\boldsymbol f(\boldsymbol x)$ 称为驻定（自治）方程组。解在 $\boldsymbol x$ 空间中的曲线叫轨线，$\boldsymbol x$ 空间叫相空间；$\boldsymbol f(\boldsymbol x^*)=0$ 的点称为平衡点（奇点），对应常数解。` }
          ]
        }
      ],
      quiz: [
        { q: R`指出方程 $\frac{d^2y}{dx^2}+x\big(\frac{dy}{dx}\big)^3=y$ 的阶数，并判断是否线性。`, a: R`二阶；含 $(y')^3$，非线性。` },
        { q: R`$y=\sin x$ 是否为 $y''+y=0$ 的通解？`, a: R`不是。它是解，但不含任意常数，只是特解；通解为 $y=c_1\cos x+c_2\sin x$。` },
        { q: R`求以 $(x-c)^2+y^2=1$ 为通解的方程。`, a: R`求导：$(x-c)+yy'=0$，即 $x-c=-yy'$，代回得 $y^2(y')^2+y^2=1$。` },
        { q: R`写出 Logistic 方程 $N'=rN(1-N/N_m)$ 的平衡点，并说明哪个是稳定的。`, a: R`平衡点 $N=0$ 与 $N=N_m$。$0\lt N\lt N_m$ 时 $N'\gt 0$，$N\gt N_m$ 时 $N'\lt 0$，所以 $N=N_m$ 稳定，$N=0$ 不稳定。` },
        { q: R`方程 $y'=y^{2}$ 过点 $(0,1)$ 的解是什么？其存在区间是什么？`, a: R`分离变量得 $y=\frac{1}{1-x}$，存在区间 $(-\infty,1)$。即使方程右端光滑，解也可能在有限处趋于无穷。` }
      ]
    },

    // ───────────────────────── 第二章 ─────────────────────────
    {
      id: "ch2",
      num: "第二章",
      title: "一阶微分方程的初等解法",
      summary: R`五类基本可积方程（变量分离、齐次、线性、伯努利、恰当）及其变换关系；积分因子；一阶隐式方程的参数解法（含克莱罗方程）。核心思想：通过变量变换或积分因子化为恰当方程或可积方程。`,
      goals: [R`能快速识别变量分离、齐次、线性、伯努利、恰当方程`, R`会用变量变换把方程化为可积类型`, R`会用常数变易法与线性方程通解公式`, R`会判断恰当方程并求积分因子（只依赖 $x$ 或 $y$）`, R`会用参数法求解一阶隐式方程，求克莱罗方程的通解与奇解`],
      sections: [
        {
          title: "2.1 变量分离方程与变量变换",
          items: [
            { type: "formula", title: "变量分离方程", body: R`$$\frac{dy}{dx}=f(x)\varphi(y).$$ 当 $\varphi(y)\ne0$：$\displaystyle\int\frac{dy}{\varphi(y)}=\int f(x)\,dx+c$。<br>若 $\varphi(y_0)=0$，则 $y=y_0$ 也是解，常常不包含在通解中，<b>不要遗漏</b>。` },
            { type: "formula", title: "齐次方程", body: R`$$\frac{dy}{dx}=g\Big(\frac yx\Big).$$ 令 $u=\dfrac yx$，即 $y=ux$，$\dfrac{dy}{dx}=x\dfrac{du}{dx}+u$，化为变量分离方程 $$\frac{du}{dx}=\frac{g(u)-u}{x}.$$` },
            { type: "formula", title: R`分式线性型 $\frac{dy}{dx}=\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}$`, body: R`<ol><li>$c_1=c_2=0$：齐次方程。</li><li>$\Delta=\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}\ne0$：解 $a_1x+b_1y+c_1=0,\ a_2x+b_2y+c_2=0$ 得交点 $(\alpha,\beta)$，令 $X=x-\alpha,\ Y=y-\beta$ 化为齐次方程。</li><li>$\Delta=0$：$\frac{a_2}{a_1}=\frac{b_2}{b_1}=k$，令 $u=a_1x+b_1y$ 化为变量分离方程。</li></ol>更一般地 $\frac{dy}{dx}=f\big(\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\big)$ 同法处理。` },
            { type: "example", title: "例：变量分离", body: R`求解 $\dfrac{dy}{dx}=y^2\cos x$。`, solution: R`$y\ne0$ 时 $\dfrac{dy}{y^2}=\cos x\,dx$，积分得 $-\dfrac1y=\sin x+c$，即 $$y=-\frac{1}{\sin x+c}.$$ 另外 $y=0$ 也是解（不在通解中）。` },
            { type: "example", title: "例：齐次方程", body: R`求解 $\dfrac{dy}{dx}=\dfrac yx+\tan\dfrac yx$。`, solution: R`令 $u=y/x$，得 $x\dfrac{du}{dx}=\tan u$。$\tan u\ne0$ 时 $\dfrac{\cos u}{\sin u}du=\dfrac{dx}{x}$，积分 $\ln|\sin u|=\ln|x|+\tilde c$，即 $\sin u=cx$。又 $\tan u=0$ 即 $\sin u=0$ 对应 $c=0$。故通解 $$\sin\frac yx=cx.$$` },
            { type: "example", title: "例：平移化齐次", body: R`求解 $\dfrac{dy}{dx}=\dfrac{x-y+1}{x+y-3}$。`, solution: R`解 $x-y+1=0,\ x+y-3=0$ 得 $(1,2)$。令 $X=x-1,\ Y=y-2$：$\dfrac{dY}{dX}=\dfrac{X-Y}{X+Y}$。再令 $u=Y/X$：$X\dfrac{du}{dX}=\dfrac{1-2u-u^2}{1+u}$，分离积分得 $u^2+2u-1=\dfrac{c}{X^2}$，即 $Y^2+2XY-X^2=c$。回代：$$y^2+2xy-x^2-6y-2x=c.$$` }
          ]
        },
        {
          title: "2.2 线性微分方程与常数变易法",
          items: [
            { type: "formula", title: "一阶线性方程通解公式", body: R`$$\frac{dy}{dx}=P(x)y+Q(x)$$ 的通解为 $$y=e^{\int P(x)dx}\Big(\int Q(x)e^{-\int P(x)dx}dx+c\Big).$$ 推导（常数变易法）：先求齐次方程得 $y=ce^{\int Pdx}$，再令 $c\to c(x)$ 代入原方程求 $c(x)$。` },
            { type: "formula", title: "初值问题的解", body: R`满足 $y(x_0)=y_0$ 的解：$$y=e^{\int_{x_0}^{x}P(t)dt}\Big(y_0+\int_{x_0}^{x}Q(s)e^{-\int_{x_0}^{s}P(t)dt}ds\Big).$$` },
            { type: "formula", title: "伯努利（Bernoulli）方程", body: R`$$\frac{dy}{dx}=P(x)y+Q(x)y^n\quad(n\ne0,1).$$ 两边乘 $y^{-n}$ 并令 $z=y^{1-n}$，化为线性方程 $$\frac{dz}{dx}=(1-n)P(x)z+(1-n)Q(x).$$ $n\gt 0$ 时还有解 $y=0$。` },
            { type: "formula", title: "里卡蒂（Riccati）方程", body: R`$$\frac{dy}{dx}=P(x)y^2+Q(x)y+R(x).$$ 一般不能用初等积分法求解（刘维尔 1841 年证明）。若已知一个特解 $\tilde y$，令 $y=z+\tilde y$ 化为伯努利方程（$n=2$）。` },
            { type: "example", title: "例：线性方程", body: R`求解 $(x+1)\dfrac{dy}{dx}-2y=(x+1)^4$。`, solution: R`化为 $y'=\dfrac{2}{x+1}y+(x+1)^3$。$e^{\int P}=(x+1)^2$，所以 $$y=(x+1)^2\Big(\int(x+1)\,dx+c\Big)=(x+1)^2\Big(\frac{(x+1)^2}{2}+c\Big).$$` },
            { type: "example", title: "例：伯努利方程", body: R`求解 $\dfrac{dy}{dx}=\dfrac{6y}{x}-xy^2$。`, solution: R`$n=2$，令 $z=y^{-1}$：$\dfrac{dz}{dx}=-\dfrac{6}{x}z+x$。解得 $z=\dfrac{c}{x^6}+\dfrac{x^2}{8}$，即 $$\frac{x^6}{y}-\frac{x^8}{8}=c,$$ 另有解 $y=0$。` },
            { type: "warn", title: R`易错：以 $x$ 为未知函数`, body: R`方程 $\dfrac{dy}{dx}=\dfrac{y}{2x-y^2}$ 关于 $y$ 不是线性的，但写成 $\dfrac{dx}{dy}=\dfrac{2}{y}x-y$ 关于 $x(y)$ 是线性的，解得 $x=y^2(c-\ln|y|)$，另有 $y=0$。` }
          ]
        },
        {
          title: "2.3 恰当微分方程与积分因子",
          items: [
            { type: "def", title: "恰当方程", body: R`若 $M(x,y)dx+N(x,y)dy$ 恰为某函数 $u(x,y)$ 的全微分 $du$，则 $Mdx+Ndy=0$ 称为恰当方程，通解 $u(x,y)=c$。` },
            { type: "thm", title: "定理（恰当的充要条件）", body: R`设 $M,N$ 在单连通区域内连续可微，则 $Mdx+Ndy=0$ 为恰当方程的充要条件是 $$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.$$ 此时 $$u(x,y)=\int_{x_0}^{x}M(x,y_0)dx+\int_{y_0}^{y}N(x,y)dy.$$` },
            { type: "note", title: "分项组合法常用全微分", body: R`$ydx+xdy=d(xy)$；$\dfrac{ydx-xdy}{y^2}=d\big(\frac xy\big)$；$\dfrac{-ydx+xdy}{x^2}=d\big(\frac yx\big)$；$\dfrac{ydx-xdy}{xy}=d\big(\ln\big|\frac xy\big|\big)$；$\dfrac{ydx-xdy}{x^2+y^2}=d\big(\arctan\frac xy\big)$；$\dfrac{ydx-xdy}{x^2-y^2}=\frac12d\big(\ln\big|\frac{x-y}{x+y}\big|\big)$。` },
            { type: "def", title: "积分因子", body: R`若存在连续可微 $\mu(x,y)\ne0$ 使 $\mu Mdx+\mu Ndy=0$ 为恰当方程，则 $\mu$ 称为积分因子。条件：$$N\frac{\partial\mu}{\partial x}-M\frac{\partial\mu}{\partial y}=\Big(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\Big)\mu.$$` },
            { type: "thm", title: R`只与 $x$ 或 $y$ 有关的积分因子`, body: R`<ul><li>$Mdx+Ndy=0$ 有只与 $x$ 有关的积分因子 $\iff \dfrac{M_y-N_x}{N}=\psi(x)$，此时 $\mu=e^{\int\psi(x)dx}$。</li><li>有只与 $y$ 有关的积分因子 $\iff \dfrac{N_x-M_y}{M}=\varphi(y)$，此时 $\mu=e^{\int\varphi(y)dy}$。</li></ul>例如线性方程 $dy=(P(x)y+Q(x))dx$ 有积分因子 $\mu=e^{-\int P(x)dx}$。` },
            { type: "example", title: "例：恰当方程", body: R`求解 $(3x^2+6xy^2)dx+(6x^2y+4y^3)dy=0$。`, solution: R`$M_y=12xy=N_x$，是恰当方程。取 $(x_0,y_0)=(0,0)$：$u=\int_0^x3x^2dx+\int_0^y(6x^2y+4y^3)dy=x^3+3x^2y^2+y^4$。通解 $$x^3+3x^2y^2+y^4=c.$$` },
            { type: "example", title: "例：求积分因子", body: R`求解 $ydx+(y-x)dy=0$。`, solution: R`$M_y=1,\ N_x=-1$，不恰当。$\dfrac{N_x-M_y}{M}=-\dfrac2y$ 只与 $y$ 有关，$\mu=e^{\int-\frac2ydy}=\dfrac1{y^2}$。乘以后：$\dfrac{ydx-xdy}{y^2}+\dfrac{dy}{y}=0$，即 $d\big(\frac xy+\ln|y|\big)=0$。通解 $$\frac xy+\ln|y|=c,$$ 另有解 $y=0$。` }
          ]
        },
        {
          title: "2.4 一阶隐式方程与参数表示",
          items: [
            { type: "formula", title: R`可解出 $y$：$y=f(x,p)$，$p=y'$`, body: R`两边对 $x$ 求导：$p=\dfrac{\partial f}{\partial x}+\dfrac{\partial f}{\partial p}\dfrac{dp}{dx}$，这是关于 $x,p$ 的一阶显式方程。若其通解为 $\Phi(x,p,c)=0$，则与 $y=f(x,p)$ 联立给出原方程的参数形式通解。可解出 $x=f(y,p)$ 时类似，对 $y$ 求导并用 $\frac{dx}{dy}=\frac1p$。` },
            { type: "formula", title: "克莱罗（Clairaut）方程", body: R`$$y=xp+f(p).$$ 求导得 $\big(x+f'(p)\big)\dfrac{dp}{dx}=0$。<ul><li>$\frac{dp}{dx}=0$：$p=c$，通解为直线族 $y=cx+f(c)$；</li><li>$x+f'(p)=0$：与原方程联立消去 $p$ 得奇解，它是直线族的包络。</li></ul>` },
            { type: "formula", title: R`不显含 $y$（或 $x$）：$F(x,y')=0$`, body: R`引入参数 $t$，把曲线 $F(x,p)=0$ 参数化为 $x=\varphi(t),\ p=\psi(t)$，则 $dy=pdx=\psi(t)\varphi'(t)dt$，故 $$y=\int\psi(t)\varphi'(t)dt+c.$$ $F(y,y')=0$ 时用 $dx=\frac{dy}{p}$ 类似处理。` },
            { type: "example", title: "例：克莱罗方程", body: R`求解 $y=xy'+(y')^2$。`, solution: R`通解 $y=cx+c^2$。由 $x+2p=0$ 得 $p=-\frac x2$，代回：$y=-\frac{x^2}{2}+\frac{x^2}{4}=-\frac{x^2}{4}$，这是奇解（直线族的包络）。` },
            { type: "example", title: "例：参数法", body: R`求解 $x^3+(y')^3-3xy'=0$。`, solution: R`令 $p=tx$，代入得 $x=\dfrac{3t}{1+t^3},\ p=\dfrac{3t^2}{1+t^3}$。则 $$dy=p\,dx=\frac{9t^2(1-2t^3)}{(1+t^3)^3}dt,\qquad y=\frac{3}{2}\cdot\frac{1+4t^3}{(1+t^3)^2}+c,$$ 与 $x=\frac{3t}{1+t^3}$ 一起给出参数形式通解。` },
            { type: "note", title: "本章方法总图（图 2.7 思路）", body: R`变量分离 ← 齐次（$u=y/x$）、分式线性（平移）；线性 ← 伯努利（$z=y^{1-n}$）；线性 → 恰当（$\mu=e^{-\int Pdx}$）；变量分离 → 恰当（$\mu=\frac1{\varphi(y)}$）。拿到方程先判类型，判不出就试变换或找积分因子。` }
          ]
        }
      ],
      quiz: [
        { q: R`求解 $\dfrac{dy}{dx}=\dfrac{1+y^2}{xy(1+x^2)}$。`, a: R`分离：$\dfrac{y\,dy}{1+y^2}=\dfrac{dx}{x(1+x^2)}$，积分得 $\frac12\ln(1+y^2)=\ln|x|-\frac12\ln(1+x^2)+\tilde c$，即 $(1+x^2)(1+y^2)=cx^2$。` },
        { q: R`求解 $\dfrac{dy}{dx}+y=e^{-x}$，$y(0)=1$。`, a: R`$y=e^{-x}\big(\int e^{-x}e^{x}dx+c\big)=e^{-x}(x+c)$，由 $y(0)=1$ 得 $c=1$，$y=(x+1)e^{-x}$。` },
        { q: R`判断 $(x^2+y)dx+(x-2y)dy=0$ 是否恰当，若是求通解。`, a: R`$M_y=1=N_x$，恰当。$u=\frac{x^3}{3}+xy-y^2$，通解 $\frac{x^3}{3}+xy-y^2=c$。` },
        { q: R`为 $(x^2+y^2+x)dx+xy\,dy=0$ 求积分因子。`, a: R`$\dfrac{M_y-N_x}{N}=\dfrac{2y-y}{xy}=\dfrac1x$，$\mu=x$。乘后恰当，$u=\frac{x^4}{4}+\frac{x^2y^2}{2}+\frac{x^3}{3}$，通解 $3x^4+6x^2y^2+4x^3=c$。` },
        { q: R`求解伯努利方程 $y'-y=xy^2$。`, a: R`令 $z=y^{-1}$：$z'=-z-x$，$z=ce^{-x}-x+1$，即 $\dfrac1y=ce^{-x}-x+1$；另有 $y=0$。` },
        { q: R`求 $y=xp+\dfrac1p$ 的通解与奇解。`, a: R`克莱罗方程：通解 $y=cx+\frac1c$；由 $x-\frac{1}{p^2}=0$ 得 $p=\pm\frac1{\sqrt x}$，代回得奇解 $y^2=4x$。` },
        { q: R`为什么变量分离方程会"丢解"？举例说明。`, a: R`两边除以 $\varphi(y)$ 时排除了 $\varphi(y)=0$ 的情形。如 $y'=y$ 的分离积分得 $y=ce^x\ (c\ne0)$，需补上 $y=0$（对应 $c=0$）；而 $y'=\sqrt{y}$ 的解 $y=0$ 则无法由通解 $y=\frac14(x+c)^2$ 取常数得到。` }
      ]
    },

    // ───────────────────────── 第三章 ─────────────────────────
    {
      id: "ch3",
      num: "第三章",
      title: "一阶微分方程的解的存在定理",
      summary: R`皮卡（Picard）存在唯一性定理与逐步逼近法、误差估计；解的延拓；解对初值的连续性与可微性；包络与奇解（克莱罗方程）；数值解（欧拉方法、龙格-库塔方法）。本章重点是理解并会证明存在唯一性定理。`,
      goals: [R`能准确叙述皮卡定理的条件与结论，会计算 $h=\min(a,b/M)$`, R`会写出皮卡迭代序列并做误差估计`, R`理解延拓定理，能判断解的最大存在区间`, R`会计算解对初值的偏导数`, R`会用 C-判别式与 p-判别式求奇解`, R`了解欧拉法与四阶龙格-库塔法`],
      sections: [
        {
          title: "3.1 解的存在唯一性定理与逐步逼近法",
          items: [
            { type: "def", title: "利普希茨（Lipschitz）条件", body: R`若存在常数 $L\gt 0$，使对 $R$ 内任意 $(x,y_1),(x,y_2)$ 都有 $$|f(x,y_1)-f(x,y_2)|\le L|y_1-y_2|,$$ 则称 $f$ 在 $R$ 上关于 $y$ 满足利普希茨条件。<b>充分条件</b>：$\partial f/\partial y$ 在 $R$ 上连续（于是有界），可取 $L=\max_R|f_y|$。` },
            { type: "thm", title: "定理 1（皮卡存在唯一性定理）", body: R`设 $f(x,y)$ 在矩形域 $$R:\ |x-x_0|\le a,\ |y-y_0|\le b$$ 上连续，且关于 $y$ 满足利普希茨条件，则初值问题 $y'=f(x,y),\ y(x_0)=y_0$ 在区间 $|x-x_0|\le h$ 上存在唯一的解，其中 $$h=\min\Big(a,\frac bM\Big),\qquad M=\max_{(x,y)\in R}|f(x,y)|.$$` },
            { type: "formula", title: "证明的五个命题（逐步逼近法）", body: R`<ol><li>初值问题等价于积分方程 $y=y_0+\int_{x_0}^{x}f(t,y)dt$；</li><li>构造皮卡序列 $\varphi_0=y_0,\ \varphi_n(x)=y_0+\int_{x_0}^{x}f(t,\varphi_{n-1}(t))dt$，它们在 $|x-x_0|\le h$ 上有定义、连续且 $|\varphi_n-y_0|\le b$（这正是取 $h\le b/M$ 的原因）；</li><li>由归纳估计 $|\varphi_{n}-\varphi_{n-1}|\le\dfrac{ML^{n-1}}{n!}|x-x_0|^n$，级数 $\varphi_0+\sum(\varphi_n-\varphi_{n-1})$ 一致收敛；</li><li>极限 $\varphi(x)$ 是积分方程的连续解；</li><li>唯一性：若 $\psi$ 是另一解，同法估计 $|\varphi_n-\psi|\le\dfrac{ML^n}{(n+1)!}|x-x_0|^{n+1}\to0$（或用 Gronwall 不等式）。</li></ol>` },
            { type: "formula", title: "误差估计", body: R`第 $n$ 次近似解与真解的误差 $$|\varphi_n(x)-\varphi(x)|\le\frac{ML^n}{(n+1)!}h^{n+1}.$$` },
            { type: "thm", title: "Gronwall（格朗沃尔）不等式", body: R`若 $u(x)\ge0$ 连续且 $u(x)\le\delta+L\Big|\int_{x_0}^{x}u(s)ds\Big|$，则 $u(x)\le\delta e^{L|x-x_0|}$。取 $\delta=0$ 可直接得出唯一性。` },
            { type: "warn", title: R`易错：$h$ 的取法`, body: R`存在区间是 $h=\min(a,b/M)$ 而不是 $a$：取 $h\le b/M$ 是为了保证逐步逼近的函数不跑出矩形 $R$。$M$ 是 $|f|$ 在<b>整个</b>矩形上的最大值，$L$ 是 $|f_y|$ 的上界，两者不要混淆。` },
            { type: "note", title: "注意", body: R`<ul><li>只要求 $f$ 连续而不要求利普希茨条件时，由皮亚诺（Peano）定理解仍存在，但未必唯一。</li><li>定理是局部的：$h$ 可能比 $a$ 小。</li><li>对线性方程 $y'=P(x)y+Q(x)$（$P,Q$ 在 $[\alpha,\beta]$ 连续），解在整个 $[\alpha,\beta]$ 上存在唯一。</li></ul>` },
            { type: "example", title: "例：皮卡迭代与误差", body: R`对 $\dfrac{dy}{dx}=x^2+y^2$，$R:\ -1\le x\le1,\ -1\le y\le1$，求过 $(0,0)$ 的解的存在区间，求第二次近似解并估计误差。`, solution: R`$M=\max_R|x^2+y^2|=2$，$h=\min(1,\frac12)=\frac12$，解在 $|x|\le\frac12$ 上存在唯一。<br>$\varphi_0=0$，$\varphi_1=\int_0^x t^2dt=\dfrac{x^3}{3}$，$\varphi_2=\int_0^x\Big(t^2+\dfrac{t^6}{9}\Big)dt=\dfrac{x^3}{3}+\dfrac{x^7}{63}$。<br>$|f_y|=2|y|\le2$，取 $L=2$：$$|\varphi_2-\varphi|\le\frac{ML^2}{3!}h^3=\frac{2\cdot4}{6}\cdot\frac18=\frac16.$$` },
            { type: "example", title: "例：唯一性失效", body: R`说明 $y'=\sqrt{|y|}$，$y(0)=0$ 的解不唯一。`, solution: R`$y\equiv0$ 是解；$y=\begin{cases}0,&x\lt 0\\ \frac{x^2}{4},&x\ge0\end{cases}$ 也是解（实际上有无穷多个）。原因：$\sqrt{|y|}$ 在 $y=0$ 附近不满足利普希茨条件（$|\sqrt{|y|}-0|/|y|\to\infty$）。` }
          ]
        },
        {
          title: "3.2 解的延拓与解对初值的连续性和可微性",
          items: [
            { type: "thm", title: "解的延拓定理", body: R`若 $f(x,y)$ 在区域 $G$ 内连续，且关于 $y$ 满足<b>局部</b>利普希茨条件，则过 $G$ 内任一点 $(x_0,y_0)$ 的解 $y=\varphi(x)$ 可以延拓，直到点 $(x,\varphi(x))$ 任意接近 $G$ 的边界（$G$ 无界时可延拓到无穷，或 $\varphi$ 无界）。` },
            { type: "note", title: "推论", body: R`<ul><li>若 $G$ 是带域 $\alpha\lt x\lt \beta$，则解要么延拓到整个区间，要么在有限处趋于无穷。</li><li>若 $|f(x,y)|\le A(x)|y|+B(x)$（线性增长），解在整个区间上存在。</li></ul>` },
            { type: "thm", title: "解对初值的连续依赖性", body: R`设 $f$ 在 $G$ 内连续且关于 $y$ 满足局部利普希茨条件，$y=\varphi(x,x_0,y_0)$ 是过 $(x_0,y_0)$ 的解，在 $[a,b]$ 上有定义。则对任意 $\varepsilon\gt 0$，存在 $\delta\gt 0$，当 $(\bar x_0-x_0)^2+(\bar y_0-y_0)^2\le\delta^2$ 时，过 $(\bar x_0,\bar y_0)$ 的解也在 $[a,b]$ 上有定义，且 $|\varphi(x,\bar x_0,\bar y_0)-\varphi(x,x_0,y_0)|\lt \varepsilon$。函数 $\varphi(x,x_0,y_0)$ 在其存在范围内是三元连续函数。` },
            { type: "thm", title: "解对初值的可微性", body: R`若 $f$ 及 $\partial f/\partial y$ 在 $G$ 内连续，则 $\varphi(x,x_0,y_0)$ 对 $x,x_0,y_0$ 连续可微，且 $$\frac{\partial\varphi}{\partial y_0}=\exp\Big(\int_{x_0}^{x}\frac{\partial f(t,\varphi)}{\partial y}dt\Big),\qquad \frac{\partial\varphi}{\partial x_0}=-f(x_0,y_0)\exp\Big(\int_{x_0}^{x}\frac{\partial f(t,\varphi)}{\partial y}dt\Big).$$ 它们满足变分方程 $z'=f_y(x,\varphi)z$。` },
            { type: "example", title: "例：初值导数", body: R`设 $y=\varphi(x,x_0,y_0)$ 是 $y'=\sin(xy)$ 的解，求 $\dfrac{\partial\varphi}{\partial x_0},\dfrac{\partial\varphi}{\partial y_0}$ 在 $x_0=0,y_0=0$ 处的表达式。`, solution: R`过 $(0,0)$ 的解是 $\varphi\equiv0$。$f_y=x\cos(xy)$，沿 $\varphi\equiv0$ 为 $x$。所以 $$\frac{\partial\varphi}{\partial y_0}\Big|_{(0,0)}=e^{\int_0^x t\,dt}=e^{x^2/2},\qquad\frac{\partial\varphi}{\partial x_0}\Big|_{(0,0)}=-\sin0\cdot e^{x^2/2}=0.$$` },
            { type: "example", title: "例：有限时刻爆破", body: R`讨论 $y'=y^2$，$y(0)=y_0\gt 0$ 解的最大存在区间。`, solution: R`$y=\dfrac{y_0}{1-y_0x}$，最大存在区间为 $\big(-\infty,\frac1{y_0}\big)$。$f=y^2$ 在全平面局部利普希茨，但增长超线性，解在 $x\to\frac{1}{y_0}^-$ 时趋于 $+\infty$，符合延拓定理的结论。` }
          ]
        },
        {
          title: "3.3 奇解",
          items: [
            { type: "def", title: "包络与奇解", body: R`曲线族 $\Phi(x,y,c)=0$ 的包络是这样一条曲线：它本身不属于该族，但过它的每一点都有族中一条曲线与它相切。若方程的某解上每一点都破坏唯一性，则称为奇解。一阶方程通解族的包络是奇解。` },
            { type: "formula", title: "C-判别式", body: R`包络满足 $$\Phi(x,y,c)=0,\qquad\Phi_c'(x,y,c)=0$$ 消去 $c$ 得到的曲线（C-判别曲线）中。但 C-判别曲线还可能包含尖点轨迹、结点轨迹等，必须验证。` },
            { type: "formula", title: "p-判别式", body: R`对 $F(x,y,p)=0$，奇解满足 $$F(x,y,p)=0,\qquad F_p'(x,y,p)=0$$ 消去 $p$ 后的曲线（p-判别曲线），再验证其是否为解以及是否破坏唯一性。` },
            { type: "example", title: "例：C-判别式求包络", body: R`求圆族 $(x-c)^2+y^2=1$ 的包络。`, solution: R`$\Phi_c=-2(x-c)=0$ 得 $c=x$，代回得 $y^2=1$，即 $y=\pm1$。验证它们与每个圆相切，故 $y=\pm1$ 是包络，也是方程 $y^2(y')^2+y^2=1$ 的奇解。` },
            { type: "example", title: "例：p-判别式", body: R`求 $(y')^2+y^2-1=0$ 的奇解。`, solution: R`$F_p=2p=0$ 得 $p=0$，代回 $y=\pm1$。它们满足方程，并且通解 $y=\sin(x+c)$ 与之相切，所以 $y=\pm1$ 是奇解。` }
          ]
        },
        {
          title: "3.4 数值解",
          items: [
            { type: "formula", title: "欧拉（Euler）方法", body: R`步长 $h$，$x_{n+1}=x_n+h$：$$y_{n+1}=y_n+hf(x_n,y_n).$$ 局部截断误差 $O(h^2)$，整体误差 $O(h)$，是一阶方法。改进欧拉法（梯形预报-校正）：$$\bar y_{n+1}=y_n+hf(x_n,y_n),\quad y_{n+1}=y_n+\frac h2\big[f(x_n,y_n)+f(x_{n+1},\bar y_{n+1})\big],$$ 为二阶方法。` },
            { type: "formula", title: "四阶龙格-库塔（Runge-Kutta）方法", body: R`$$y_{n+1}=y_n+\frac h6(K_1+2K_2+2K_3+K_4),$$ $K_1=f(x_n,y_n)$，$K_2=f\big(x_n+\frac h2,y_n+\frac h2K_1\big)$，$K_3=f\big(x_n+\frac h2,y_n+\frac h2K_2\big)$，$K_4=f(x_n+h,y_n+hK_3)$。整体误差 $O(h^4)$。` },
            { type: "note", title: "刚性问题", body: R`方程组线性近似的特征值实部绝对值相差悬殊（刚性比大）时，显式方法需要极小步长才稳定，应选隐式方法或专用求解器（如 MATLAB 的 ode15s）。` },
            { type: "example", title: "例：欧拉法一步", body: R`用欧拉法、步长 $h=0.1$，求 $y'=x+y,\ y(0)=1$ 在 $x=0.2$ 处的近似值。`, solution: R`$y_1=1+0.1(0+1)=1.1$；$y_2=1.1+0.1(0.1+1.1)=1.22$。精确解 $y=2e^x-x-1$ 给出 $y(0.2)\approx1.2428$，误差约 $0.023$。` }
          ]
        }
      ],
      quiz: [
        { q: R`对 $y'=x^2-y^2$，$R:\ |x+1|\le1,\ |y|\le1$，求过 $(-1,0)$ 的解的存在区间。`, a: R`$M=\max|x^2-y^2|=4$，$h=\min(1,\frac14)=\frac14$，存在区间 $-\frac54\le x\le-\frac34$。` },
        { q: R`求 $y'=y$，$y(0)=1$ 的皮卡迭代序列，并说明其极限。`, a: R`$\varphi_n(x)=\sum_{k=0}^{n}\frac{x^k}{k!}$，极限是 $e^x$。` },
        { q: R`$f(x,y)=|y|$ 是否满足利普希茨条件？这对 $y'=|y|$ 的解有何结论？`, a: R`满足，$\big||y_1|-|y_2|\big|\le|y_1-y_2|$，$L=1$（尽管 $f_y$ 在 $y=0$ 处不存在）。所以初值问题的解存在唯一。可见 $f_y$ 连续只是充分条件。` },
        { q: R`叙述 Gronwall 不等式，并用它证明皮卡定理的唯一性部分。`, a: R`若两解 $\varphi,\psi$，令 $u=|\varphi-\psi|$，则 $u(x)\le L\big|\int_{x_0}^{x}u\,ds\big|$，Gronwall 不等式（$\delta=0$）给出 $u\equiv0$。` },
        { q: R`求 $y'=\frac{y}{x}+x$ 的解 $\varphi(x,x_0,y_0)$ 对 $y_0$ 的偏导数（$x_0\gt 0$）。`, a: R`$f_y=\frac1x$，$\dfrac{\partial\varphi}{\partial y_0}=\exp\int_{x_0}^{x}\frac{dt}{t}=\dfrac{x}{x_0}$。` },
        { q: R`为什么 C-判别曲线未必是包络？`, a: R`它还可能包含尖点轨迹、结点轨迹等。如半立方抛物线族 $y^3=(x-c)^2$ 的 C-判别曲线 $y=0$ 是各曲线尖点的轨迹，曲线在尖点处切线竖直，与 $y=0$ 不相切，所以它不是包络。必须逐一验证相切性。` }
      ]
    },

    // ───────────────────────── 第四章 ─────────────────────────
    {
      id: "ch4",
      num: "第四章",
      title: "高阶微分方程",
      summary: R`线性方程的一般理论（叠加原理、朗斯基行列式、基本解组、解空间维数、刘维尔公式、常数变易法）；常系数方程的特征根法、欧拉方程、比较系数法（待定系数法）、复数法与质点振动；降阶法与幂级数解法（贝塞尔方程）。`,
      goals: [R`掌握齐次与非齐次线性方程解的结构、朗斯基行列式与刘维尔公式`, R`会用特征根法求常系数齐次方程的通解`, R`会用比较系数法写出特解形式并求系数，会用常数变易法`, R`会解欧拉方程`, R`会用降阶法与幂级数法求解`],
      sections: [
        {
          title: "4.1 线性微分方程的一般理论",
          items: [
            { type: "def", title: R`$n$ 阶线性方程`, body: R`$$\frac{d^nx}{dt^n}+a_1(t)\frac{d^{n-1}x}{dt^{n-1}}+\cdots+a_{n-1}(t)\frac{dx}{dt}+a_n(t)x=f(t),\tag{4.1}$$ $f\equiv0$ 时为齐次方程（4.2）。若 $a_i,f$ 在 $[a,b]$ 上连续，则对任意初值，解在整个 $[a,b]$ 上存在唯一。` },
            { type: "def", title: "线性相关与朗斯基（Wronski）行列式", body: R`$$W(t)=W[x_1,\dots,x_n](t)=\begin{vmatrix}x_1&x_2&\cdots&x_n\\x_1'&x_2'&\cdots&x_n'\\ \vdots&\vdots&&\vdots\\x_1^{(n-1)}&x_2^{(n-1)}&\cdots&x_n^{(n-1)}\end{vmatrix}.$$` },
            { type: "thm", title: "定理 3–4（朗斯基判别）", body: R`<ul><li>若 $x_1,\dots,x_n$ 在 $[a,b]$ 上线性相关，则 $W(t)\equiv0$。</li><li>若 $x_1,\dots,x_n$ 是齐次方程（4.2）的 $n$ 个<b>解</b>，则它们线性无关 $\iff$ 存在一点 $t_0$ 使 $W(t_0)\ne0$ $\iff$ $W(t)$ 处处不为零。</li></ul>注意：对任意函数组，$W\equiv0$ 不能推出线性相关（如 $t^2$ 与 $t|t|$）。` },
            { type: "warn", title: R`易错：比较系数法的 $t^k$ 因子`, body: R`设特解时先看 $\lambda$（或 $\alpha+i\beta$）是不是特征根、几重根，必须乘 $t^k$；类型 II 中即使右端只有 $\cos\beta t$，特解也要同时设 $\cos\beta t$ 与 $\sin\beta t$ 两项。欧拉方程的特征方程是 $K(K-1)+\cdots$，不是 $K^2+\cdots$。` },
            { type: "thm", title: "解空间结构", body: R`<ul><li>（叠加原理）齐次方程的解的线性组合仍是解。</li><li>齐次方程一定存在 $n$ 个线性无关解（基本解组），通解为 $x=c_1x_1+\cdots+c_nx_n$；齐次方程的解集是 $n$ 维线性空间。</li><li>非齐次方程的通解 = 对应齐次方程的通解 + 非齐次方程的一个特解。</li></ul>` },
            { type: "formula", title: "刘维尔（Liouville）公式", body: R`$$W(t)=W(t_0)\exp\Big(-\int_{t_0}^{t}a_1(s)ds\Big).$$ 二阶时可用于降阶：已知 $x''+p(t)x'+q(t)x=0$ 的非零解 $x_1$，则 $$x_2=x_1\int\frac{1}{x_1^2}e^{-\int p(t)dt}dt$$ 是与之线性无关的解。` },
            { type: "formula", title: "常数变易法", body: R`已知齐次基本解组 $x_1,\dots,x_n$，令 $x=\sum c_i(t)x_i(t)$，要求 $$\sum c_i'x_i^{(k)}=0\ (k=0,\dots,n-2),\qquad\sum c_i'x_i^{(n-1)}=f(t),$$ 由克拉默法则解出 $c_i'(t)=\dfrac{W_i(t)}{W(t)}f(t)$（$W_i$ 为 $W$ 中第 $n$ 行第 $i$ 列的代数余子式）。二阶时 $$\tilde x(t)=\int_{t_0}^{t}\frac{x_1(s)x_2(t)-x_1(t)x_2(s)}{W[x_1,x_2](s)}f(s)ds.$$` },
            { type: "example", title: "例：常数变易法", body: R`求解 $x''+x=\dfrac1{\cos t}$。`, solution: R`齐次基本解组 $\cos t,\sin t$，$W=1$。设 $x=c_1(t)\cos t+c_2(t)\sin t$，$$c_1'\cos t+c_2'\sin t=0,\quad -c_1'\sin t+c_2'\cos t=\frac1{\cos t}.$$ 得 $c_1'=-\tan t,\ c_2'=1$，$c_1=\ln|\cos t|+\gamma_1,\ c_2=t+\gamma_2$。通解 $$x=\gamma_1\cos t+\gamma_2\sin t+\cos t\ln|\cos t|+t\sin t.$$` }
          ]
        },
        {
          title: "4.2 常系数线性微分方程的解法",
          items: [
            { type: "formula", title: "特征方程法", body: R`$L[x]=x^{(n)}+a_1x^{(n-1)}+\cdots+a_nx=0$（$a_i$ 为常数），令 $x=e^{\lambda t}$ 得特征方程 $$F(\lambda)=\lambda^n+a_1\lambda^{n-1}+\cdots+a_n=0.$$ <ul><li>单实根 $\lambda$：$e^{\lambda t}$；</li><li>$k$ 重实根 $\lambda$：$e^{\lambda t},te^{\lambda t},\dots,t^{k-1}e^{\lambda t}$；</li><li>单复根 $\alpha\pm i\beta$：$e^{\alpha t}\cos\beta t,\ e^{\alpha t}\sin\beta t$；</li><li>$k$ 重复根 $\alpha\pm i\beta$：$t^je^{\alpha t}\cos\beta t,\ t^je^{\alpha t}\sin\beta t$，$j=0,\dots,k-1$。</li></ul>总共恰有 $n$ 个线性无关的实解。` },
            { type: "formula", title: "欧拉（Euler）方程", body: R`$$x^ny^{(n)}+a_1x^{n-1}y^{(n-1)}+\cdots+a_{n-1}xy'+a_ny=0.$$ 令 $x=e^t$（$x\lt 0$ 时 $x=-e^t$），化为常系数方程。或直接令 $y=x^K$，得特征方程 $$K(K-1)\cdots(K-n+1)+a_1K(K-1)\cdots(K-n+2)+\cdots+a_n=0.$$ $k$ 重根 $K_0$ 对应 $x^{K_0},x^{K_0}\ln|x|,\dots,x^{K_0}\ln^{k-1}|x|$；复根 $\alpha\pm i\beta$ 对应 $x^\alpha\cos(\beta\ln|x|),\ x^\alpha\sin(\beta\ln|x|)$。` },
            { type: "formula", title: R`比较系数法 类型 I：$f(t)=P_m(t)e^{\lambda t}$`, body: R`$P_m$ 为 $m$ 次多项式。若 $\lambda$ 是特征方程的 $k$ 重根（不是根时 $k=0$），则特解形如 $$\tilde x=t^kQ_m(t)e^{\lambda t},$$ $Q_m$ 为待定的 $m$ 次多项式，代入比较系数。` },
            { type: "formula", title: R`比较系数法 类型 II：$f(t)=[A(t)\cos\beta t+B(t)\sin\beta t]e^{\alpha t}$`, body: R`$A,B$ 为多项式，$m=\max(\deg A,\deg B)$。若 $\alpha+i\beta$ 是 $k$ 重特征根，则 $$\tilde x=t^k\big[P(t)\cos\beta t+Q(t)\sin\beta t\big]e^{\alpha t},$$ $P,Q$ 为待定的 $m$ 次多项式。也可用复数法：求 $L[z]=(A-iB)e^{(\alpha+i\beta)t}$ 型方程的复特解再取实部或虚部。` },
            { type: "formula", title: "质点振动", body: R`$$\ddot x+2n\dot x+k^2x=\frac{p(t)}{m}.$$ <ul><li>无阻尼自由振动 $n=0$：$x=A\sin(kt+\varphi)$，周期 $2\pi/k$；</li><li>有阻尼：$n\lt k$ 小阻尼（衰减振动），$n=k$ 临界阻尼，$n\gt k$ 大阻尼（非振动）；</li><li>无阻尼强迫振动 $p=H\sin\omega t$：$\omega\ne k$ 时出现拍；$\omega=k$ 时特解 $-\frac{H}{2mk}t\cos kt$ 振幅无界增长，称为共振。</li></ul>` },
            { type: "example", title: "例：重根与复根", body: R`求 $x^{(4)}-x=0$ 与 $x'''-3x''+3x'-x=0$ 的通解。`, solution: R`(1) $\lambda^4-1=0$，$\lambda=\pm1,\pm i$：$x=c_1e^t+c_2e^{-t}+c_3\cos t+c_4\sin t$。<br>(2) $(\lambda-1)^3=0$，三重根 1：$x=(c_1+c_2t+c_3t^2)e^t$。` },
            { type: "example", title: "例：比较系数法", body: R`求 $x''-2x'-3x=3t+1$ 的通解。`, solution: R`特征根 $3,-1$；$\lambda=0$ 不是特征根，设 $\tilde x=At+B$，代入：$-2A-3At-3B=3t+1$，得 $A=-1,B=\frac13$。通解 $$x=c_1e^{3t}+c_2e^{-t}-t+\frac13.$$` },
            { type: "example", title: "例：右端指数是特征根", body: R`求 $x''-2x'-3x=e^{-t}$ 的一个特解。`, solution: R`$-1$ 是单特征根，设 $\tilde x=Ate^{-t}$，$\tilde x''-2\tilde x'-3\tilde x=A[(t-2)-2(1-t)-3t]e^{-t}=-4Ae^{-t}$，得 $A=-\frac14$，$\tilde x=-\frac14te^{-t}$。` },
            { type: "example", title: "例：欧拉方程", body: R`求解 $x^2y''-xy'+y=0$。`, solution: R`令 $y=x^K$：$K(K-1)-K+1=(K-1)^2=0$，二重根 $K=1$。通解 $y=x(c_1+c_2\ln|x|)$。` }
          ]
        },
        {
          title: "4.3 高阶方程的降阶和幂级数解法",
          items: [
            { type: "formula", title: "可降阶的类型", body: R`<ol><li>不显含 $x,x',\dots,x^{(k-1)}$：$F(t,x^{(k)},\dots,x^{(n)})=0$，令 $y=x^{(k)}$ 降为 $n-k$ 阶。</li><li>不显含自变量 $t$：$F(x,x',\dots,x^{(n)})=0$，令 $x'=y$ 并以 $x$ 为新自变量，$x''=y\dfrac{dy}{dx}$，降低一阶。</li><li>齐次线性方程已知 $k$ 个线性无关解：可降低 $k$ 阶（二阶时见刘维尔公式）。</li></ol>` },
            { type: "thm", title: "幂级数解定理", body: R`对 $y''+p(x)y'+q(x)y=0$：<ul><li>若 $p,q$ 在 $|x-x_0|\lt R$ 内可展为幂级数，则方程有形如 $y=\sum_{n\ge0}a_n(x-x_0)^n$ 的解，在 $|x-x_0|\lt R$ 内收敛；</li><li>若 $x_0$ 是正则奇点，即 $(x-x_0)p(x)$ 与 $(x-x_0)^2q(x)$ 可展为幂级数，则方程有广义幂级数解 $y=(x-x_0)^\alpha\sum_{n\ge0}a_n(x-x_0)^n$（$a_0\ne0$，$\alpha$ 由指标方程决定）。</li></ul>` },
            { type: "formula", title: "贝塞尔（Bessel）方程", body: R`$$x^2y''+xy'+(x^2-n^2)y=0.$$ $x=0$ 为正则奇点，指标 $\alpha=\pm n$。第一类贝塞尔函数 $$J_n(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(n+k+1)}\Big(\frac x2\Big)^{2k+n}.$$ $n$ 非整数时 $J_n,J_{-n}$ 线性无关，通解 $y=c_1J_n+c_2J_{-n}$；$n$ 为整数时需引入第二类函数 $Y_n$。$J_{1/2}(x)=\sqrt{\frac{2}{\pi x}}\sin x$。` },
            { type: "example", title: "例：不显含自变量", body: R`求解 $xx''+(x')^2=0$。`, solution: R`令 $x'=y$，$x''=y\frac{dy}{dx}$：$xy\frac{dy}{dx}+y^2=0$。$y\ne0$ 时 $\frac{dy}{y}=-\frac{dx}{x}$，$y=\frac{c_1}{x}$，即 $xx'=c_1$，积分得 $x^2=c_1t+c_2$（$y=0$ 给出 $x=c$，已包含在内）。` },
            { type: "example", title: "例：幂级数解", body: R`求 $y''-2xy'-4y=0$ 满足 $y(0)=0,\ y'(0)=1$ 的解。`, solution: R`设 $y=\sum a_nx^n$，$a_0=0,a_1=1$。比较系数得 $a_{n+2}=\dfrac{2a_n}{n+1}$。于是偶次系数全为 0，$a_3=1,\ a_5=\frac12,\ a_{2k+1}=\frac1{k!}$。 $$y=\sum_{k\ge0}\frac{x^{2k+1}}{k!}=xe^{x^2}.$$` },
            { type: "example", title: "例：已知一个解降阶", body: R`已知 $x_1=\dfrac{\sin t}{t}$ 是 $x''+\dfrac2tx'+x=0$ 的解，求通解。`, solution: R`$p=\frac2t$，$e^{-\int p}=t^{-2}$。$$x_2=\frac{\sin t}{t}\int\frac{t^2}{\sin^2t}\cdot\frac{1}{t^2}dt=\frac{\sin t}{t}(-\cot t)=-\frac{\cos t}{t}.$$ 通解 $x=\dfrac{c_1\sin t+c_2\cos t}{t}$。` },
            { type: "note", title: "第二宇宙速度（选学）", body: R`由 $\ddot r=-\frac{gR^2}{r^2}$，不显含 $t$，令 $v=\dot r$，$v\frac{dv}{dr}=-\frac{gR^2}{r^2}$，积分得 $v^2=v_0^2-2gR+\frac{2gR^2}{r}$。要求 $r\to\infty$ 时 $v^2\ge0$，得 $v_0\ge\sqrt{2gR}\approx11.2\ \text{km/s}$。` }
          ]
        }
      ],
      quiz: [
        { q: R`求 $x''+4x'+4x=0$ 的通解。`, a: R`$(\lambda+2)^2=0$，$x=(c_1+c_2t)e^{-2t}$。` },
        { q: R`写出 $x''+x=t\sin t$ 的特解形式（不必求系数）。`, a: R`$i$ 是单特征根，$\tilde x=t\big[(A_1t+A_0)\cos t+(B_1t+B_0)\sin t\big]$。` },
        { q: R`已知 $x''+p(t)x'+q(t)x=0$ 的两个解的朗斯基行列式 $W(0)=2$，且 $p(t)=2t$，求 $W(t)$。`, a: R`刘维尔公式：$W(t)=2e^{-\int_0^t2s\,ds}=2e^{-t^2}$。` },
        { q: R`$t$ 与 $t^2$ 能否是某个在 $(-1,1)$ 上系数连续的二阶齐次线性方程的基本解组？`, a: R`不能。$W=t^2$ 在 $t=0$ 为零而在别处不为零，与"解的朗斯基行列式要么恒为零要么处处不为零"矛盾。` },
        { q: R`求解欧拉方程 $x^2y''+3xy'+5y=0$。`, a: R`$K(K-1)+3K+5=K^2+2K+5=0$，$K=-1\pm2i$，$y=\dfrac{1}{x}\big[c_1\cos(2\ln|x|)+c_2\sin(2\ln|x|)\big]$。` },
        { q: R`求 $x''+x=\cos t$ 的特解，并说明物理含义。`, a: R`设 $\tilde x=t(A\cos t+B\sin t)$，代入得 $A=0,B=\frac12$，$\tilde x=\frac12t\sin t$。外力频率等于固有频率，振幅随 $t$ 线性增长，即共振。` },
        { q: R`求 $y''=\dfrac{1}{x}y'$ 的通解。`, a: R`令 $p=y'$：$p'=p/x$，$p=c_1x$，$y=\frac{c_1}{2}x^2+c_2$。` }
      ]
    },

    // ───────────────────────── 第五章 ─────────────────────────
    {
      id: "ch5",
      num: "第五章",
      title: "线性微分方程组",
      summary: R`向量-矩阵记号下的存在唯一性；齐次线性方程组的基解矩阵、刘维尔公式；非齐次方程组的常数变易公式；常系数方程组的基解矩阵 $\exp At$ 及其计算（特征向量法、广义特征向量公式、若尔当形）；拉普拉斯变换法。`,
      goals: [R`理解基解矩阵及其判别，会用刘维尔公式`, R`会用常数变易公式求非齐次方程组的解`, R`会计算 $\exp At$（特征向量法、重特征值、复特征值）`, R`会用拉普拉斯变换解常系数方程（组）的初值问题`],
      sections: [
        {
          title: "5.1 线性微分方程组的一般理论",
          items: [
            { type: "def", title: "线性方程组的矩阵形式", body: R`$$\boldsymbol x'=A(t)\boldsymbol x+\boldsymbol f(t),\tag{5.14}$$ $A(t)$ 为 $n\times n$ 矩阵，$\boldsymbol f$ 为 $n$ 维向量。$n$ 阶线性方程可令 $x_1=x,\ x_2=x',\dots,x_n=x^{(n-1)}$ 化为方程组（友矩阵形式）。` },
            { type: "thm", title: "存在唯一性定理", body: R`若 $A(t),\boldsymbol f(t)$ 在 $[a,b]$ 上连续，则对任意 $t_0\in[a,b]$ 和 $\boldsymbol\eta$，初值问题 $\boldsymbol x'=A(t)\boldsymbol x+\boldsymbol f(t),\ \boldsymbol x(t_0)=\boldsymbol\eta$ 在整个 $[a,b]$ 上存在唯一解（证明同第三章皮卡逐步逼近，用向量范数）。` },
            { type: "def", title: "基解矩阵", body: R`齐次方程组 $\boldsymbol x'=A(t)\boldsymbol x$ 的 $n$ 个线性无关解为列构成的矩阵 $\Phi(t)$ 称为基解矩阵，满足 $\Phi'=A(t)\Phi$。$\Phi(t_0)=E$ 时称为标准基解矩阵。通解 $\boldsymbol x=\Phi(t)\boldsymbol c$。` },
            { type: "warn", title: "易错：矩阵指数不能随意拆分", body: R`只有 $AB=BA$ 时才有 $e^{A+B}=e^Ae^B$。一般 $\exp At$ 也不是对 $A$ 的每个元素取指数。$\Phi C$ 是基解矩阵，但 $C\Phi$ 一般不是。` },
            { type: "thm", title: "刘维尔公式与判别", body: R`$$\det\Phi(t)=\det\Phi(t_0)\exp\Big(\int_{t_0}^{t}\operatorname{tr}A(s)ds\Big).$$ 所以解矩阵 $\Phi$ 是基解矩阵 $\iff$ 某一点 $\det\Phi(t_0)\ne0$ $\iff$ 处处 $\det\Phi(t)\ne0$。若 $\Phi$ 是基解矩阵，则 $\Psi$ 也是基解矩阵 $\iff\Psi=\Phi C$（$C$ 为非奇异常数矩阵）。` },
            { type: "formula", title: "常数变易公式", body: R`非齐次方程组满足 $\boldsymbol x(t_0)=\boldsymbol\eta$ 的解：$$\boldsymbol\varphi(t)=\Phi(t)\Phi^{-1}(t_0)\boldsymbol\eta+\Phi(t)\int_{t_0}^{t}\Phi^{-1}(s)\boldsymbol f(s)ds.$$ 通解 = 齐次通解 $\Phi(t)\boldsymbol c$ + 特解 $\Phi(t)\int_{t_0}^{t}\Phi^{-1}(s)\boldsymbol f(s)ds$。` },
            { type: "example", title: "例：验证基解矩阵", body: R`验证 $\Phi(t)=\begin{pmatrix}e^t&te^t\\0&e^t\end{pmatrix}$ 是 $\boldsymbol x'=\begin{pmatrix}1&1\\0&1\end{pmatrix}\boldsymbol x$ 的基解矩阵。`, solution: R`$\Phi'=\begin{pmatrix}e^t&(1+t)e^t\\0&e^t\end{pmatrix}$，$A\Phi=\begin{pmatrix}e^t&te^t+e^t\\0&e^t\end{pmatrix}$，相等，故为解矩阵；$\det\Phi=e^{2t}\ne0$，是基解矩阵。且 $\Phi(0)=E$，所以 $\Phi=\exp At$。` }
          ]
        },
        {
          title: "5.2 常系数线性微分方程组",
          items: [
            { type: "def", title: "矩阵指数", body: R`$$\exp A=\sum_{k=0}^{\infty}\frac{A^k}{k!},\qquad\exp At=E+At+\frac{A^2t^2}{2!}+\cdots$$ 性质：$AB=BA$ 时 $\exp(A+B)=\exp A\exp B$；$(\exp A)^{-1}=\exp(-A)$；$\exp(TAT^{-1})=T\exp(A)T^{-1}$；$\frac{d}{dt}\exp At=A\exp At$。` },
            { type: "thm", title: "定理 9", body: R`$\Phi(t)=\exp At$ 是 $\boldsymbol x'=A\boldsymbol x$ 的标准基解矩阵（$\Phi(0)=E$）。初值问题 $\boldsymbol x(t_0)=\boldsymbol\eta$ 的解为 $\boldsymbol x=\exp A(t-t_0)\,\boldsymbol\eta$。` },
            { type: "formula", title: "对角形与若尔当块", body: R`$\exp\big(\operatorname{diag}(\lambda_1,\dots,\lambda_n)t\big)=\operatorname{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt})$。若尔当块 $J=\lambda E+Z$（$Z$ 为幂零上移矩阵，$k$ 阶）：$$\exp Jt=e^{\lambda t}\begin{pmatrix}1&t&\frac{t^2}{2!}&\cdots&\frac{t^{k-1}}{(k-1)!}\\&1&t&\cdots&\vdots\\&&\ddots&\ddots&\\&&&1&t\\&&&&1\end{pmatrix}.$$` },
            { type: "thm", title: "特征向量法", body: R`若 $A$ 有 $n$ 个线性无关的特征向量 $\boldsymbol v_1,\dots,\boldsymbol v_n$（对应特征值 $\lambda_1,\dots,\lambda_n$，不必互异），则 $$\Phi(t)=\big[e^{\lambda_1t}\boldsymbol v_1,\dots,e^{\lambda_nt}\boldsymbol v_n\big]$$ 是基解矩阵，且 $\exp At=\Phi(t)\Phi^{-1}(0)$。复特征值 $\alpha\pm i\beta$ 的复解 $e^{(\alpha+i\beta)t}\boldsymbol v$ 取实部、虚部得两个实解。` },
            { type: "formula", title: "一般情形：广义特征空间公式", body: R`设 $A$ 的互异特征值为 $\lambda_1,\dots,\lambda_k$，重数 $n_1,\dots,n_k$，$\mathbb R^n$（或 $\mathbb C^n$）分解为 $U_j=\ker(A-\lambda_jE)^{n_j}$ 的直和，$\boldsymbol\eta=\sum\boldsymbol v_j$，$\boldsymbol v_j\in U_j$。则 $$\exp At\,\boldsymbol\eta=\sum_{j=1}^{k}e^{\lambda_jt}\Big[\sum_{i=0}^{n_j-1}\frac{t^i}{i!}(A-\lambda_jE)^i\Big]\boldsymbol v_j.$$ 特别地，只有一个特征值 $\lambda$（$n$ 重）时 $\exp At=e^{\lambda t}\sum_{i=0}^{n-1}\frac{t^i}{i!}(A-\lambda E)^i$。` },
            { type: "formula", title: "Putzer 公式（不求特征向量）", body: R`设 $\lambda_1,\dots,\lambda_n$ 为 $A$ 的特征值（按任意顺序、含重数），$P_0=E,\ P_j=\prod_{k=1}^{j}(A-\lambda_kE)$，则 $$\exp At=\sum_{j=0}^{n-1}r_{j+1}(t)P_j,$$ 其中 $r_1'=\lambda_1r_1,\ r_1(0)=1$；$r_j'=\lambda_jr_j+r_{j-1},\ r_j(0)=0\ (j\ge2)$。` },
            { type: "example", title: "例：互异实特征值", body: R`求 $\boldsymbol x'=\begin{pmatrix}1&1\\4&1\end{pmatrix}\boldsymbol x$ 的基解矩阵。`, solution: R`$\det(\lambda E-A)=(\lambda-1)^2-4=0$，$\lambda_1=3,\lambda_2=-1$。特征向量 $\boldsymbol v_1=(1,2)^T$，$\boldsymbol v_2=(1,-2)^T$。$$\Phi(t)=\begin{pmatrix}e^{3t}&e^{-t}\\2e^{3t}&-2e^{-t}\end{pmatrix}.$$` },
            { type: "example", title: "例：复特征值", body: R`求 $\exp At$，$A=\begin{pmatrix}3&5\\-5&3\end{pmatrix}$。`, solution: R`$A=3E+5J$，$J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，且 $3E$ 与 $5J$ 可交换。$J^2=-E$，故 $\exp(5Jt)=\cos5t\,E+\sin5t\,J$。$$\exp At=e^{3t}\begin{pmatrix}\cos5t&\sin5t\\-\sin5t&\cos5t\end{pmatrix}.$$` },
            { type: "example", title: "例：重特征值", body: R`求 $\exp At$，$A=\begin{pmatrix}2&1\\-1&4\end{pmatrix}$。`, solution: R`$\det(\lambda E-A)=(\lambda-3)^2$，$\lambda=3$ 二重。$A-3E=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}$，$(A-3E)^2=0$。$$\exp At=e^{3t}\big[E+t(A-3E)\big]=e^{3t}\begin{pmatrix}1-t&t\\-t&1+t\end{pmatrix}.$$` }
          ]
        },
        {
          title: "5.3 拉普拉斯变换",
          items: [
            { type: "def", title: "拉普拉斯变换", body: R`$$F(s)=\mathcal L[f(t)]=\int_0^{\infty}e^{-st}f(t)dt.$$ 常用：$\mathcal L[1]=\frac1s$，$\mathcal L[t^n]=\frac{n!}{s^{n+1}}$，$\mathcal L[e^{at}]=\frac1{s-a}$，$\mathcal L[\sin\omega t]=\frac{\omega}{s^2+\omega^2}$，$\mathcal L[\cos\omega t]=\frac{s}{s^2+\omega^2}$，$\mathcal L[e^{at}f(t)]=F(s-a)$。` },
            { type: "formula", title: "微分性质", body: R`$$\mathcal L[f'(t)]=sF(s)-f(0),\qquad\mathcal L[f^{(n)}]=s^nF(s)-s^{n-1}f(0)-\cdots-f^{(n-1)}(0).$$ 对方程组：$\mathcal L[\boldsymbol x']=s\boldsymbol X(s)-\boldsymbol\eta$，于是 $(sE-A)\boldsymbol X(s)=\boldsymbol\eta+\boldsymbol F(s)$，且 $\mathcal L[\exp At]=(sE-A)^{-1}$。` },
            { type: "note", title: "解题步骤", body: R`① 对方程两边取变换，初值自动代入；② 解代数方程求 $X(s)$；③ 部分分式分解；④ 查表求反变换。只适用于常系数方程，并要求右端函数的变换存在。` },
            { type: "example", title: "例：拉普拉斯变换求初值问题", body: R`求 $x''+x=0$，$x(0)=0,\ x'(0)=1$ 和 $x'-x=e^{2t},\ x(0)=0$。`, solution: R`(1) $s^2X-1+X=0$，$X=\frac1{s^2+1}$，$x=\sin t$。<br>(2) $(s-1)X=\frac1{s-2}$，$X=\frac{1}{(s-1)(s-2)}=\frac1{s-2}-\frac1{s-1}$，$x=e^{2t}-e^t$。` },
            { type: "example", title: "例：方程组", body: R`解 $x_1'=x_2,\ x_2'=x_1$，$x_1(0)=1,\ x_2(0)=0$。`, solution: R`$sX_1-1=X_2$，$sX_2=X_1$，得 $X_1=\dfrac{s}{s^2-1}=\dfrac12\Big(\dfrac1{s-1}+\dfrac1{s+1}\Big)$，$X_2=\dfrac{1}{s^2-1}$。所以 $x_1=\cosh t,\ x_2=\sinh t$。` }
          ]
        }
      ],
      quiz: [
        { q: R`若 $\Phi(t)$ 是基解矩阵，$C$ 为非奇异常数矩阵，$C\Phi(t)$ 一定是基解矩阵吗？`, a: R`不一定。$(C\Phi)'=CA\Phi$，只有当 $CA=AC$ 时才等于 $A(C\Phi)$。而 $\Phi C$ 一定是基解矩阵。` },
        { q: R`求 $\exp At$，$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$。`, a: R`$A^2=-E$，$\exp At=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$。` },
        { q: R`设 $\operatorname{tr}A=0$，$\Phi$ 为 $\boldsymbol x'=A\boldsymbol x$ 的基解矩阵，问 $\det\Phi(t)$ 有何特点？`, a: R`由刘维尔公式，$\det\Phi(t)=\det\Phi(0)$ 为常数（相流保持体积）。` },
        { q: R`用常数变易公式写出 $\boldsymbol x'=A\boldsymbol x+\boldsymbol f(t),\ \boldsymbol x(0)=\boldsymbol\eta$（$A$ 为常数矩阵）的解。`, a: R`$\boldsymbol x(t)=e^{At}\boldsymbol\eta+\int_0^te^{A(t-s)}\boldsymbol f(s)ds$。` },
        { q: R`求 $\exp At$，$A=\begin{pmatrix}1&0&0\\1&1&0\\0&1&1\end{pmatrix}$。`, a: R`$A=E+N$，$N^3=0$。$\exp At=e^t\big(E+tN+\frac{t^2}{2}N^2\big)=e^t\begin{pmatrix}1&0&0\\t&1&0\\\frac{t^2}{2}&t&1\end{pmatrix}$。` },
        { q: R`用拉普拉斯变换解 $x''-3x'+2x=0,\ x(0)=0,\ x'(0)=1$。`, a: R`$(s^2-3s+2)X=1$，$X=\frac1{s-2}-\frac1{s-1}$，$x=e^{2t}-e^t$。` }
      ]
    },

    // ───────────────────────── 第六章 ─────────────────────────
    {
      id: "ch6",
      num: "第六章",
      title: "非线性微分方程",
      summary: R`李雅普诺夫稳定性，按线性近似判定稳定性，V 函数（第二）方法；平面自治系统的奇点分类、极限环与平面图貌；哈密顿方程、孤立子、洛伦茨方程与混沌（选学）。思路：从局部（奇点附近）到全局（极限环、相图）。`,
      goals: [R`能叙述李雅普诺夫稳定、渐近稳定的定义`, R`会用线性近似与赫尔维茨判据判断稳定性，知道临界情形失效`, R`会构造简单的 V 函数判断稳定性`, R`会按 $p,q,\Delta$ 判定平面奇点类型`, R`会用极坐标、本迪克松判据讨论极限环与闭轨`],
      sections: [
        {
          title: "6.1 稳定性",
          items: [
            { type: "def", title: "李雅普诺夫稳定性", body: R`考虑 $\boldsymbol x'=\boldsymbol f(t,\boldsymbol x)$，$\boldsymbol f(t,\boldsymbol 0)=\boldsymbol 0$（零解）。<ul><li><b>稳定</b>：对任意 $\varepsilon\gt 0$，存在 $\delta\gt 0$，当 $\|\boldsymbol x_0\|\lt \delta$ 时，解对一切 $t\ge t_0$ 有 $\|\boldsymbol x(t)\|\lt \varepsilon$。</li><li><b>渐近稳定</b>：稳定且存在 $\delta_0$，$\|\boldsymbol x_0\|\lt \delta_0$ 时 $\boldsymbol x(t)\to\boldsymbol 0\ (t\to+\infty)$。</li><li><b>不稳定</b>：不稳定即存在 $\varepsilon_0$，对任意 $\delta$ 都有初值在 $\delta$ 内的解跑出 $\varepsilon_0$ 球。</li></ul>研究任一解 $\boldsymbol\varphi(t)$ 的稳定性可令 $\boldsymbol y=\boldsymbol x-\boldsymbol\varphi$ 化为零解问题。` },
            { type: "thm", title: "常系数线性系统", body: R`$\boldsymbol x'=A\boldsymbol x$ 的零解：<ul><li>渐近稳定 $\iff$ $A$ 的所有特征值实部为负；</li><li>稳定 $\iff$ 所有特征值实部 $\le0$，且实部为零的特征值对应的若尔当块都是一阶；</li><li>否则不稳定。</li></ul>` },
            { type: "thm", title: "按线性近似决定稳定性", body: R`设 $\boldsymbol x'=A\boldsymbol x+\boldsymbol R(t,\boldsymbol x)$，$\|\boldsymbol R\|/\|\boldsymbol x\|\to0$（一致于 $t$）。<ul><li>$A$ 的特征值实部全为负 $\Rightarrow$ 零解渐近稳定；</li><li>$A$ 有特征值实部为正 $\Rightarrow$ 零解不稳定；</li><li>有实部为零的特征值（临界情形）时，线性近似<b>不能</b>判定，需用 V 函数等方法。</li></ul>` },
            { type: "thm", title: "赫尔维茨（Hurwitz）判据", body: R`$\lambda^n+a_1\lambda^{n-1}+\cdots+a_n=0$（$a_i$ 实数）的根实部全负 $\iff$ 赫尔维茨行列式 $\Delta_1,\dots,\Delta_n$ 全正。常用：<ul><li>$n=2$：$a_1\gt 0,\ a_2\gt 0$；</li><li>$n=3$：$a_1\gt 0,\ a_3\gt 0,\ a_1a_2\gt a_3$。</li></ul>必要条件：所有 $a_i\gt 0$。` },
            { type: "thm", title: "李雅普诺夫第二方法（V 函数）", body: R`对自治系统 $\boldsymbol x'=\boldsymbol f(\boldsymbol x)$，设 $V(\boldsymbol x)$ 在原点邻域内连续可微，$V(\boldsymbol 0)=0$，沿轨线导数 $\dfrac{dV}{dt}=\nabla V\cdot\boldsymbol f$。<ul><li>$V$ 正定，$\frac{dV}{dt}$ 常负（$\le0$）$\Rightarrow$ 零解稳定；</li><li>$V$ 正定，$\frac{dV}{dt}$ 定负 $\Rightarrow$ 零解渐近稳定；</li><li>$V(\boldsymbol 0)=0$，在原点任意邻域内 $V$ 可取正值，且 $\frac{dV}{dt}$ 定正 $\Rightarrow$ 零解不稳定。</li></ul>构造 $V$ 常试 $ax^2+by^2$、$ax^2+bxy+cy^2$ 或能量函数。` },
            { type: "warn", title: "易错：临界情形与「找不到 V」", body: R`线性部分有零实部特征值时，线性近似既不能说明稳定也不能说明不稳定。V 函数定理是充分条件：找不到合适的 $V$ 不代表零解不稳定。稳定 ≠ 渐近稳定（中心是稳定的，但不渐近稳定）。` },
            { type: "example", title: "例：临界情形用 V 函数", body: R`判断 $x'=y-x^3,\ y'=-x-y^3$ 零解的稳定性。`, solution: R`线性部分 $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ 特征值 $\pm i$，临界情形，线性近似失效。取 $V=x^2+y^2$（正定）：$$\frac{dV}{dt}=2x(y-x^3)+2y(-x-y^3)=-2(x^4+y^4),$$ 定负，所以零解渐近稳定。` },
            { type: "example", title: "例：线性近似", body: R`判断 $x'=-x+y+x^2,\ y'=-2y+xy$ 零解的稳定性。`, solution: R`线性部分 $A=\begin{pmatrix}-1&1\\0&-2\end{pmatrix}$，特征值 $-1,-2$，实部全负，余项为二次，零解渐近稳定。` }
          ]
        },
        {
          title: "6.2 定性：奇点、极限环及平面图貌",
          items: [
            { type: "formula", title: "平面线性系统的奇点分类", body: R`$\dfrac{dx}{dt}=ax+by,\ \dfrac{dy}{dt}=cx+dy$，$q=\det A=ad-bc\ne0$，$p=-(a+d)=-\operatorname{tr}A$，特征方程 $\lambda^2+p\lambda+q=0$，$\Delta=p^2-4q$。<ul><li>$q\lt 0$：<b>鞍点</b>（不稳定）；</li><li>$q\gt 0,\ \Delta\gt 0$：<b>结点</b>（两相异同号实根），$p\gt 0$ 稳定，$p\lt 0$ 不稳定；</li><li>$q\gt 0,\ \Delta=0$：<b>退化结点 / 临界结点</b>（重根）；</li><li>$q\gt 0,\ \Delta\lt 0,\ p\ne0$：<b>焦点</b>（复根），$p\gt 0$ 稳定，$p\lt 0$ 不稳定；</li><li>$q\gt 0,\ p=0$：<b>中心</b>（纯虚根），稳定但非渐近稳定。</li></ul>` },
            { type: "note", title: "非线性系统的奇点", body: R`对 $x'=ax+by+\varphi(x,y),\ y'=cx+dy+\psi(x,y)$，若 $\varphi,\psi$ 是高阶小量（如满足 $\varphi,\psi=O(r^{1+\varepsilon})$），则线性部分为鞍点、结点、焦点时，非线性系统的奇点类型与稳定性相同；线性部分为<b>中心</b>时，非线性系统可能是中心也可能是焦点（中心焦点判定问题）。` },
            { type: "def", title: "极限环", body: R`平面自治系统的孤立闭轨线称为极限环。附近轨线都趋于它时为稳定极限环，都远离时为不稳定，一侧趋于一侧远离为半稳定。闭轨对应周期解。` },
            { type: "thm", title: "本迪克松（Bendixson）判据", body: R`若在单连通区域 $G$ 内 $\dfrac{\partial X}{\partial x}+\dfrac{\partial Y}{\partial y}$ 不变号且不在任何子区域内恒为零，则系统 $x'=X,\ y'=Y$ 在 $G$ 内无闭轨线。推广（杜拉克 Dulac）：若存在 $B(x,y)\gt 0$ 使 $\frac{\partial(BX)}{\partial x}+\frac{\partial(BY)}{\partial y}$ 不变号，结论同样成立。` },
            { type: "thm", title: "庞加莱-本迪克松（Poincaré–Bendixson）环域定理", body: R`若环域 $D$ 内无奇点，且从 $D$ 边界出发的轨线都进入（或都离开）$D$，则 $D$ 内至少有一个闭轨线（极限环）。` },
            { type: "example", title: "例：奇点分类", body: R`判断 $x'=2x+y,\ y'=x+2y$ 与 $x'=x-y,\ y'=x+y$ 的奇点类型。`, solution: R`(1) $q=3\gt 0$，$p=-4\lt 0$，$\Delta=16-12=4\gt 0$：不稳定结点（$\lambda=1,3$）。<br>(2) $q=2\gt 0$，$p=-2$，$\Delta=4-8\lt 0$：不稳定焦点（$\lambda=1\pm i$）。` },
            { type: "example", title: "例：极限环", body: R`讨论 $x'=-y+x(1-x^2-y^2),\ y'=x+y(1-x^2-y^2)$。`, solution: R`用极坐标 $x=r\cos\theta,\ y=r\sin\theta$：$$\frac{dr}{dt}=r(1-r^2),\qquad\frac{d\theta}{dt}=1.$$ $r\lt 1$ 时 $r$ 增，$r\gt 1$ 时 $r$ 减，所以 $r=1$ 是稳定极限环；原点是不稳定焦点。` },
            { type: "example", title: "例：无闭轨", body: R`证明 $x'=y,\ y'=-x-y-y^3$ 无闭轨线。`, solution: R`$\frac{\partial X}{\partial x}+\frac{\partial Y}{\partial y}=0+(-1-3y^2)\lt 0$ 在全平面成立，由本迪克松判据，系统无闭轨线。` }
          ]
        },
        {
          title: "6.3 哈密顿方程、孤立子与混沌（选学）",
          items: [
            { type: "formula", title: "哈密顿系统", body: R`$$\frac{dx}{dt}=\frac{\partial H}{\partial y},\qquad\frac{dy}{dt}=-\frac{\partial H}{\partial x}.$$ $H(x,y)$ 沿轨线为常数（首次积分），轨线就是等高线 $H=c$。散度为零，相流保面积，因此不可能有渐近稳定的奇点或极限环。单摆 $\ddot\varphi+\omega^2\sin\varphi=0$：$H=\frac12y^2-\omega^2\cos x$。` },
            { type: "note", title: "孤立子", body: R`KdV 方程 $u_t+6uu_x+u_{xxx}=0$ 的行波解 $u=\varphi(x-ct)$ 化为常微分方程，相平面上同宿轨对应孤立波解 $u=\frac c2\operatorname{sech}^2\big(\frac{\sqrt c}{2}(x-ct)\big)$。` },
            { type: "formula", title: "洛伦茨（Lorenz）方程与混沌", body: R`$$\dot x=\sigma(y-x),\quad\dot y=rx-y-xz,\quad\dot z=xy-bz.$$ 取 $\sigma=10,\ b=\frac83,\ r=28$ 时出现奇怪吸引子：解有界但对初值极度敏感（蝴蝶效应）。三维以上自治系统才可能出现混沌，平面自治系统不会（庞加莱-本迪克松定理）。` },
            { type: "note", title: "虫口模型与李-约克定理", body: R`离散模型 $x_{n+1}=\mu x_n(1-x_n)$，随 $\mu$ 增大经倍周期分岔进入混沌。李-约克定理："周期 3 蕴含混沌"。` }
          ]
        }
      ],
      quiz: [
        { q: R`判断 $x'=-x+2y,\ y'=-2x-y$ 的奇点类型与稳定性。`, a: R`$\operatorname{tr}A=-2$（$p=2$），$q=5$，$\Delta=4-20\lt 0$：稳定焦点，零解渐近稳定（$\lambda=-1\pm2i$）。` },
        { q: R`$x''+x+x^3=0$ 的零解是否稳定？`, a: R`化为 $x'=y,\ y'=-x-x^3$，能量 $V=\frac{y^2}{2}+\frac{x^2}{2}+\frac{x^4}{4}$ 正定，$\frac{dV}{dt}=0$，故稳定（但非渐近稳定，原点是中心）。` },
        { q: R`用赫尔维茨判据判断 $\lambda^3+2\lambda^2+3\lambda+4=0$ 的根是否实部全负。`, a: R`$a_1=2\gt 0,\ a_3=4\gt 0,\ a_1a_2=6\gt 4$，满足条件，根实部全负。` },
        { q: R`为什么 $x'=y-x^3,\ y'=-x-y^3$ 不能用线性近似判稳定性？`, a: R`线性部分特征值 $\pm i$，实部为零，属临界情形，非线性项会决定稳定性，需用 V 函数。` },
        { q: R`说明 $x'=x+y^2,\ y'=-y+x^2$ 在原点附近的奇点类型。`, a: R`线性部分 $\operatorname{diag}(1,-1)$，$q=-1\lt 0$，鞍点，零解不稳定；非线性项为二次小量，不改变鞍点类型。` },
        { q: R`系统 $x'=-y+x(x^2+y^2-1),\ y'=x+y(x^2+y^2-1)$ 的闭轨 $r=1$ 是否稳定？`, a: R`极坐标 $r'=r(r^2-1)$：$r\lt 1$ 时 $r$ 减小，$r\gt 1$ 时 $r$ 增大，所以 $r=1$ 是不稳定极限环，原点是稳定焦点。` }
      ]
    },

    // ───────────────────────── 第七章 ─────────────────────────
    {
      id: "ch7",
      num: "第七章",
      title: "一阶线性偏微分方程",
      summary: R`首次积分及用首次积分求解常微分方程组；一阶齐次线性与拟线性偏微分方程的解法（特征方程组）；柯西问题；李群分析与对称（选学）。关键：一阶线性偏微分方程的通解由对应常微分方程组（特征方程）的首次积分构成。`,
      goals: [R`理解首次积分的定义与判别式`, R`会用比例法求对称形式方程组的首次积分`, R`会求一阶齐次线性与拟线性偏微分方程的通解`, R`会求解柯西问题`],
      sections: [
        {
          title: "7.1 首次积分",
          items: [
            { type: "def", title: "首次积分", body: R`对方程组 $\dfrac{dx_i}{dt}=X_i(t,x_1,\dots,x_n)$，若连续可微且不恒为常数的函数 $\Phi(t,x_1,\dots,x_n)$ 沿任一解取常数，则 $\Phi=c$ 称为首次积分。判别：$$\frac{\partial\Phi}{\partial t}+\sum_{i=1}^{n}X_i\frac{\partial\Phi}{\partial x_i}\equiv0.$$` },
            { type: "thm", title: "首次积分的个数与通积分", body: R`$n$ 维方程组恰有 $n$ 个独立的首次积分 $\Phi_1,\dots,\Phi_n$（独立指 Jacobi 矩阵 $\frac{\partial(\Phi_1,\dots,\Phi_n)}{\partial(x_1,\dots,x_n)}$ 满秩）。$n$ 个独立首次积分 $\Phi_i=c_i$ 构成方程组的通积分；任何首次积分都是它们的函数。已知 $k$ 个独立首次积分可使方程组降低 $k$ 阶。` },
            { type: "warn", title: "易错：首次积分个数", body: R`对 $n$ 个自变量的齐次线性偏微分方程，特征方程组 $\frac{dx_1}{X_1}=\cdots=\frac{dx_n}{X_n}$ 只有 $n-1$ 个独立首次积分，通解是 $n-1$ 元任意函数；拟线性方程要把 $u$ 也作为变量，求 $n$ 个首次积分。求得的首次积分必须检验独立性。` },
            { type: "formula", title: "对称形式与比例法", body: R`$$\frac{dx_1}{X_1}=\frac{dx_2}{X_2}=\cdots=\frac{dx_n}{X_n}.$$ 利用比例性质：$\dfrac{dx_1}{X_1}=\cdots=\dfrac{\sum\lambda_idx_i}{\sum\lambda_iX_i}$。若选 $\lambda_i$ 使 $\sum\lambda_iX_i=0$ 且 $\sum\lambda_idx_i=d\Phi$，则 $\Phi=c$ 是首次积分。` },
            { type: "example", title: "例：求首次积分", body: R`求 $\dfrac{dx}{y-z}=\dfrac{dy}{z-x}=\dfrac{dz}{x-y}$ 的通积分。`, solution: R`取 $\lambda=(1,1,1)$：分母和 $(y-z)+(z-x)+(x-y)=0$，所以 $dx+dy+dz=0$，$x+y+z=c_1$。<br>取 $\lambda=(x,y,z)$：$x(y-z)+y(z-x)+z(x-y)=0$，所以 $xdx+ydy+zdz=0$，$x^2+y^2+z^2=c_2$。两者独立，构成通积分。` },
            { type: "example", title: "例：用首次积分降阶", body: R`求 $\dfrac{dx}{dt}=y,\ \dfrac{dy}{dt}=x$ 的首次积分。`, solution: R`$\dfrac{dx}{y}=\dfrac{dy}{x}$，得 $x^2-y^2=c_1$；又 $\dfrac{d(x+y)}{dt}=x+y$，得 $(x+y)e^{-t}=c_2$。` }
          ]
        },
        {
          title: "7.2 一阶线性偏微分方程的解法",
          items: [
            { type: "formula", title: "一阶齐次线性偏微分方程", body: R`$$\sum_{i=1}^{n}X_i(x_1,\dots,x_n)\frac{\partial u}{\partial x_i}=0\tag{7.20}$$ 其特征方程组为 $\dfrac{dx_1}{X_1}=\cdots=\dfrac{dx_n}{X_n}$。$u=\psi(x)$ 是解 $\iff$ $\psi=c$ 是特征方程组的首次积分。若 $\psi_1,\dots,\psi_{n-1}$ 是独立的首次积分，则通解 $$u=\Phi\big(\psi_1(x),\dots,\psi_{n-1}(x)\big),$$ $\Phi$ 为任意连续可微函数。` },
            { type: "formula", title: "一阶拟线性偏微分方程", body: R`$$\sum_{i=1}^{n}X_i(x,u)\frac{\partial u}{\partial x_i}=Y(x,u).$$ 把解写成隐式 $V(x_1,\dots,x_n,u)=0$，化为齐次线性方程 $\sum X_iV_{x_i}+YV_u=0$。求特征方程组 $$\frac{dx_1}{X_1}=\cdots=\frac{dx_n}{X_n}=\frac{du}{Y}$$ 的 $n$ 个独立首次积分 $\psi_1,\dots,\psi_n$，通解为 $\Phi(\psi_1,\dots,\psi_n)=0$。` },
            { type: "example", title: "例：齐次线性方程", body: R`求 $(y-z)\dfrac{\partial u}{\partial x}+(z-x)\dfrac{\partial u}{\partial y}+(x-y)\dfrac{\partial u}{\partial z}=0$ 的通解。`, solution: R`由 7.1 的例题，特征方程组的独立首次积分为 $x+y+z$ 与 $x^2+y^2+z^2$。通解 $$u=\Phi(x+y+z,\ x^2+y^2+z^2).$$` },
            { type: "example", title: "例：拟线性方程", body: R`求 $x\dfrac{\partial u}{\partial x}+y\dfrac{\partial u}{\partial y}=u$ 的通解。`, solution: R`特征方程组 $\dfrac{dx}{x}=\dfrac{dy}{y}=\dfrac{du}{u}$，首次积分 $\dfrac yx=c_1,\ \dfrac ux=c_2$。通解 $\Phi\big(\frac yx,\frac ux\big)=0$，即 $u=xF\big(\frac yx\big)$（一次齐次函数）。` }
          ]
        },
        {
          title: "7.3 柯西问题",
          items: [
            { type: "note", title: "几何解释", body: R`拟线性方程 $X(x,y,u)u_x+Y(x,y,u)u_y=Z$ 的解曲面 $u=u(x,y)$ 在每点的法向 $(u_x,u_y,-1)$ 与向量 $(X,Y,Z)$ 正交，即解曲面由特征曲线 $\frac{dx}{X}=\frac{dy}{Y}=\frac{du}{Z}$ 织成。` },
            { type: "formula", title: "柯西问题的求解步骤", body: R`求方程满足 $u|_{x=x_0}=\varphi(y)$（或沿给定曲线取值）的解：<ol><li>求特征方程组的独立首次积分 $\psi_1=c_1,\ \psi_2=c_2$；</li><li>在初始曲线上（令 $x=x_0$）由 $\psi_1(x_0,y,u)=\bar c_1,\ \psi_2(x_0,y,u)=\bar c_2$ 与 $u=\varphi(y)$ 消去 $y,u$，得 $\bar c_1,\bar c_2$ 的关系 $\Omega(\bar c_1,\bar c_2)=0$；</li><li>把 $\bar c_i$ 换回 $\psi_i$：$\Omega(\psi_1,\psi_2)=0$ 即为所求解。</li></ol>要求初始曲线不是特征曲线。` },
            { type: "example", title: "例：输运方程", body: R`求 $u_t+au_x=0$（$a$ 为常数），$u(0,x)=\varphi(x)$。`, solution: R`特征方程 $\dfrac{dt}{1}=\dfrac{dx}{a}$，首次积分 $x-at=c$。通解 $u=F(x-at)$，令 $t=0$ 得 $F=\varphi$，所以 $$u(t,x)=\varphi(x-at),$$ 即初始波形以速度 $a$ 向右平移。` },
            { type: "example", title: "例：柯西问题", body: R`求 $\sqrt x\,u_x+\sqrt y\,u_y+\sqrt z\,u_z=0$ 满足 $u|_{z=1}=x-y$ 的解。`, solution: R`特征方程 $\frac{dx}{\sqrt x}=\frac{dy}{\sqrt y}=\frac{dz}{\sqrt z}$，首次积分 $\psi_1=\sqrt x-\sqrt z,\ \psi_2=\sqrt y-\sqrt z$。$z=1$ 时 $\sqrt x=\psi_1+1,\ \sqrt y=\psi_2+1$，$u=x-y=(\psi_1+1)^2-(\psi_2+1)^2$。所以 $$u=(\sqrt x-\sqrt z+1)^2-(\sqrt y-\sqrt z+1)^2.$$` }
          ]
        },
        {
          title: "7.4 李群分析与对称（选学）",
          items: [
            { type: "def", title: "单参数变换群与生成元", body: R`变换 $\bar x=f(x,y,\varepsilon),\ \bar y=g(x,y,\varepsilon)$ 构成单参数李群，其无穷小变换 $\xi=\frac{\partial f}{\partial\varepsilon}\big|_{\varepsilon=0},\ \eta=\frac{\partial g}{\partial\varepsilon}\big|_{\varepsilon=0}$，生成元（算子） $$X=\xi(x,y)\frac{\partial}{\partial x}+\eta(x,y)\frac{\partial}{\partial y}.$$ 不变量 $I$ 满足 $XI=0$，即 $\frac{dx}{\xi}=\frac{dy}{\eta}$ 的首次积分。` },
            { type: "note", title: "对称与积分因子", body: R`若方程 $Mdx+Ndy=0$ 在生成元为 $X=\xi\partial_x+\eta\partial_y$ 的群下不变，则 $\mu=\dfrac{1}{\xi M+\eta N}$ 是积分因子（只要分母不为零）。例：齐次方程在伸缩群 $X=x\partial_x+y\partial_y$ 下不变，给出积分因子 $\frac{1}{xM+yN}$。` },
            { type: "example", title: "例：旋转群", body: R`求旋转群 $\bar x=x\cos\varepsilon-y\sin\varepsilon,\ \bar y=x\sin\varepsilon+y\cos\varepsilon$ 的生成元与不变量。`, solution: R`$\xi=-y,\ \eta=x$，$X=-y\partial_x+x\partial_y$。由 $\frac{dx}{-y}=\frac{dy}{x}$ 得不变量 $I=x^2+y^2$。` }
          ]
        }
      ],
      quiz: [
        { q: R`验证 $x^2+y^2=c$ 是 $x'=y,\ y'=-x$ 的首次积分。`, a: R`$\frac{d}{dt}(x^2+y^2)=2xy+2y(-x)=0$。` },
        { q: R`求 $x\dfrac{\partial u}{\partial x}+y\dfrac{\partial u}{\partial y}+z\dfrac{\partial u}{\partial z}=0$ 的通解。`, a: R`首次积分 $\frac yx,\ \frac zx$，$u=\Phi\big(\frac yx,\frac zx\big)$，即零次齐次函数。` },
        { q: R`求 $u_x+u_y=u$ 满足 $u(x,0)=\varphi(x)$ 的解。`, a: R`特征 $\frac{dx}{1}=\frac{dy}{1}=\frac{du}{u}$，首次积分 $x-y$ 与 $ue^{-y}$。通解 $u=e^yF(x-y)$，由初值 $F=\varphi$，$u=e^y\varphi(x-y)$。` },
        { q: R`一阶齐次线性偏微分方程（$n$ 个自变量）的通解中含几个首次积分？`, a: R`$n-1$ 个独立首次积分（特征方程组对称形式有 $n-1$ 个独立首次积分），通解是它们的任意函数。` },
        { q: R`求伸缩群 $\bar x=e^{\varepsilon}x,\ \bar y=e^{2\varepsilon}y$ 的生成元和不变量。`, a: R`$X=x\partial_x+2y\partial_y$，不变量 $I=\frac{y}{x^2}$。` }
      ]
    },

    // ───────────────────────── 第八章 ─────────────────────────
    {
      id: "ch8",
      num: "第八章",
      title: "边值问题",
      summary: R`二阶线性方程的边值问题：可解性（与初值问题不同，可能无解或有无穷多解）与待定系数法；格林函数；本征值（特征值）问题与施图姆-刘维尔（Sturm–Liouville）理论、自伴边值问题。`,
      goals: [R`理解边值问题与初值问题的区别，会判断可解性`, R`会用待定系数法求边值问题的解`, R`会构造简单边值问题的格林函数`, R`会求 $y''+\lambda y=0$ 型本征值问题，了解 S-L 理论的基本性质`],
      sections: [
        {
          title: "8.1 边值问题的可解性和待定系数法",
          items: [
            { type: "def", title: "二阶线性边值问题", body: R`$$y''+p(x)y'+q(x)y=f(x),\quad a\lt x\lt b,$$ 边值条件 $$\alpha_1y(a)+\alpha_2y'(a)=A,\qquad\beta_1y(b)+\beta_2y'(b)=B.$$ $A=B=0$ 且 $f=0$ 时为齐次边值问题。常见：第一类（$y(a)=A,y(b)=B$）、第二类（导数值）、第三类（混合）及周期边值条件 $y(a)=y(b),\ y'(a)=y'(b)$。` },
            { type: "thm", title: "可解性（择一原理）", body: R`设 $y_1,y_2$ 是对应齐次方程的基本解组。非齐次边值问题有唯一解 $\iff$ 齐次方程配齐次边值条件只有零解 $\iff$ $$\begin{vmatrix}U_a[y_1]&U_a[y_2]\\U_b[y_1]&U_b[y_2]\end{vmatrix}\ne0,$$ 其中 $U_a[y]=\alpha_1y(a)+\alpha_2y'(a)$，$U_b[y]=\beta_1y(b)+\beta_2y'(b)$。若该行列式为零，则非齐次问题或者无解，或者有无穷多解。` },
            { type: "formula", title: "待定系数法", body: R`求出方程通解 $y=c_1y_1+c_2y_2+\tilde y$，代入两个边值条件得到关于 $c_1,c_2$ 的线性方程组，由其解的情况决定边值问题的解。` },
            { type: "warn", title: "易错：边值问题不一定有唯一解", body: R`初值问题在系数连续时总有唯一解，但边值问题可能无解或有无穷多解（取决于齐次问题是否有非零解）。另外，求本征值时要分别讨论 $\lambda\lt 0$、$\lambda=0$、$\lambda\gt 0$ 三种情形，不能漏掉 $\lambda=0$。` },
            { type: "example", title: "例：唯一解", body: R`求解 $y''+y=x$，$y(0)=0,\ y\big(\frac\pi2\big)=0$。`, solution: R`通解 $y=c_1\cos x+c_2\sin x+x$。$y(0)=c_1=0$；$y(\frac\pi2)=c_2+\frac\pi2=0$，$c_2=-\frac\pi2$。唯一解 $$y=x-\frac\pi2\sin x.$$` },
            { type: "example", title: "例：无解与无穷多解", body: R`讨论 $y''+y=f(x)$，$y(0)=y(\pi)=0$，分别取 $f=0$ 与 $f=1$。`, solution: R`$f=0$：通解 $c_1\cos x+c_2\sin x$，$c_1=0$，$y(\pi)=0$ 自动成立，所以有无穷多解 $y=c\sin x$。<br>$f=1$：通解 $1+c_1\cos x+c_2\sin x$，$y(0)=0\Rightarrow c_1=-1$，$y(\pi)=1-c_1=2\ne0$，无解。<br>这正是齐次问题有非零解时的情形。` }
          ]
        },
        {
          title: "8.2 格林函数",
          items: [
            { type: "def", title: "格林（Green）函数", body: R`对边值问题 $L[y]=(p(x)y')'+q(x)y=-f(x)$ 加齐次边值条件，若齐次问题只有零解，则存在格林函数 $G(x,s)$，使唯一解可写成 $$y(x)=\int_a^bG(x,s)f(s)ds.$$ $G$ 的性质：关于 $x$ 在 $x\ne s$ 时满足齐次方程与边值条件；在 $x=s$ 处连续；$\frac{\partial G}{\partial x}$ 在 $x=s$ 处跳跃 $-\frac{1}{p(s)}$；自伴情形 $G(x,s)=G(s,x)$。` },
            { type: "formula", title: "构造方法", body: R`取 $y_1$ 满足左端边值条件、$y_2$ 满足右端边值条件的齐次方程解，则 $$G(x,s)=\begin{cases}\dfrac{y_1(x)y_2(s)}{c},&a\le x\le s,\\[2mm]\dfrac{y_1(s)y_2(x)}{c},&s\le x\le b,\end{cases}\qquad c=-p(x)W[y_1,y_2](x)\ (\text{常数}).$$` },
            { type: "example", title: "例：最简单的格林函数", body: R`求 $-y''=f(x)$，$y(0)=y(1)=0$ 的格林函数。`, solution: R`$y_1=x$（满足 $y(0)=0$），$y_2=1-x$（满足 $y(1)=0$），$p=1$，$W=x(-1)-(1-x)=-1$，$c=1$。$$G(x,s)=\begin{cases}x(1-s),&0\le x\le s,\\s(1-x),&s\le x\le1.\end{cases}$$ 例如 $f=1$ 时 $y=\int_0^1G\,ds=\frac{x(1-x)}{2}$，可直接验证。` }
          ]
        },
        {
          title: "8.3 本征值和本征函数",
          items: [
            { type: "def", title: "本征值问题", body: R`含参数 $\lambda$ 的齐次边值问题，如 $y''+\lambda y=0,\ y(0)=y(l)=0$。使其有非零解的 $\lambda$ 称为本征值（特征值），对应非零解称为本征函数。` },
            { type: "formula", title: "基本例子", body: R`<ul><li>$y(0)=y(l)=0$：$\lambda_n=\big(\frac{n\pi}{l}\big)^2$，$y_n=\sin\frac{n\pi x}{l}$，$n=1,2,\dots$</li><li>$y'(0)=y'(l)=0$：$\lambda_n=\big(\frac{n\pi}{l}\big)^2$，$y_n=\cos\frac{n\pi x}{l}$，$n=0,1,2,\dots$</li><li>$y(0)=0,\ y'(l)=0$：$\lambda_n=\big(\frac{(2n-1)\pi}{2l}\big)^2$，$y_n=\sin\frac{(2n-1)\pi x}{2l}$。</li><li>周期条件（周期 $2l$）：$\lambda_n=\big(\frac{n\pi}{l}\big)^2$，$n\ge1$ 时有两个本征函数 $\cos\frac{n\pi x}{l},\sin\frac{n\pi x}{l}$。</li></ul>` },
            { type: "formula", title: "施图姆-刘维尔（Sturm–Liouville）型方程", body: R`$$L[y]=-\frac{d}{dx}\Big[p(x)\frac{dy}{dx}\Big]+q(x)y=\lambda r(x)y,\qquad p\gt 0,\ r\gt 0,$$ 配分离型边值条件 $\alpha_1y(a)+\alpha_2y'(a)=0,\ \beta_1y(b)+\beta_2y'(b)=0$ 或周期条件（还要求 $p(a)=p(b)$）。这样的问题是自伴的：$\int_a^b\big(\bar uL[v]-v\overline{L[u]}\big)dx=0$。` },
            { type: "thm", title: "S-L 本征值问题的性质", body: R`<ol><li>本征值都是实数，可排成 $\lambda_1\lt \lambda_2\lt \cdots\lt \lambda_n\lt \cdots\to+\infty$（分离型条件下每个本征值是单的）；</li><li>不同本征值对应的本征函数带权 $r$ 正交：$\int_a^br(x)y_m(x)y_n(x)dx=0\ (m\ne n)$；</li><li>第 $n$ 个本征函数在 $(a,b)$ 内恰有 $n-1$ 个零点（振荡定理）；</li><li>本征函数系完备，平方可积函数可按其展开（广义傅里叶级数）。</li></ol>` },
            { type: "example", title: "例：求本征值", body: R`求 $y''+\lambda y=0,\ y(0)=0,\ y(\pi)=0$ 的本征值和本征函数，并说明 $\lambda\le0$ 时无非零解。`, solution: R`$\lambda\lt 0$：$y=c_1e^{\sqrt{-\lambda}x}+c_2e^{-\sqrt{-\lambda}x}$，由边值得 $c_1=c_2=0$。$\lambda=0$：$y=c_1+c_2x$，也只有零解。$\lambda\gt 0$：$y=c_1\cos\sqrt\lambda x+c_2\sin\sqrt\lambda x$，$c_1=0$，$c_2\sin\sqrt\lambda\pi=0$，非零解要求 $\sqrt\lambda=n$。本征值 $\lambda_n=n^2$，本征函数 $\sin nx$，$n=1,2,\dots$` },
            { type: "note", title: "与偏微分方程的联系", body: R`分离变量法求解弦振动 $u_{tt}=a^2u_{xx}$、热传导方程时，空间部分就是本征值问题；勒让德方程 $\big((1-x^2)y'\big)'+\lambda y=0$、贝塞尔方程也都可化为 S-L 型问题。` }
          ]
        }
      ],
      quiz: [
        { q: R`求 $y''+4y=0$，$y(0)=0,\ y\big(\frac\pi4\big)=1$ 的解。`, a: R`$y=c_1\cos2x+c_2\sin2x$，$c_1=0$，$c_2=1$，$y=\sin2x$（唯一）。` },
        { q: R`$y''+4y=0$，$y(0)=0,\ y\big(\frac\pi2\big)=1$ 是否有解？`, a: R`$y=c_2\sin2x$，$y(\frac\pi2)=c_2\sin\pi=0\ne1$，无解。原因：齐次问题有非零解 $\sin2x$。` },
        { q: R`求 $y''+\lambda y=0,\ y'(0)=0,\ y'(l)=0$ 的本征值与本征函数。`, a: R`$\lambda_n=\big(\frac{n\pi}{l}\big)^2$，$y_n=\cos\frac{n\pi x}{l}$，$n=0,1,2,\dots$（$\lambda_0=0$ 对应常数）。` },
        { q: R`写出 $-y''=f$，$y(0)=0,\ y'(1)=0$ 的格林函数。`, a: R`$y_1=x$，$y_2=1$，$W=x\cdot0-1\cdot1=-1$，$c=1$。$G(x,s)=\min(x,s)$。` },
        { q: R`为什么 S-L 问题不同本征值的本征函数正交？`, a: R`由自伴性：$\int(\bar y_mL[y_n]-y_n\overline{L[y_m]})dx=0$，即 $(\lambda_n-\lambda_m)\int ry_my_ndx=0$（本征值为实数），$\lambda_m\ne\lambda_n$ 时积分为零。` }
      ]
    }
  ]
});
