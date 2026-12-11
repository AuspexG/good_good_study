COURSE({
  id: 'example',
  title: '示例课程',
  subtitle: 'review-kit 最小示例',
  source: '无',
  chapters: [
    { id: 'ch1', num: '第一章', title: '示例章', summary: R`欧拉公式 $e^{i\theta}=\cos\theta+i\sin\theta$。`,
      goals: [R`会用 $|z|$ 与 $\Arg z$`],
      sections: [{ title: '1.1 小节', items: [
        { type: 'def', title: '模', body: R`$$|z|=\sqrt{x^2+y^2}$$` },
        { type: 'example', title: '求 $|3+4i|$', body: R`计算。`, solution: R`$|3+4i|=5$。` },
        { type: 'warn', body: R`$\Arg z\in(-\pi,\pi]$。` },
      ]}],
      quiz: [{ q: R`$\Res_{z=0}\frac{1}{z}=?$`, a: R`$1$` }] },
    { id: 'ch2', title: '第二章', sections: [], quiz: [] },
  ],
});
