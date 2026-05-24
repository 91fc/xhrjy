import type { Metadata } from "next";
import { ContentArticle } from "../components/ContentArticle";

export const metadata: Metadata = {
  title: "关于小黄仁学业规划｜2012年成立的高考升学规划咨询机构",
  description:
    "了解小黄仁学业规划研究中心的成立背景、团队构成、服务理念和咨询方式。",
  alternates: { canonical: "https://www.xhrjy.cn/about" },
};

export default function AboutPage() {
  return (
    <main className="page" id="main">
      <ContentArticle>
        <h1>关于小黄仁学业规划研究中心</h1>
        <p>
          小黄仁学业规划研究中心成立于2012年，由来自985、211大学的硕博士组成专家团队。中心长期服务高中生、高考考生和大学生，围绕选科、志愿填报、专业选择和大学学业发展提供一对一咨询。
        </p>
        <p>
          我们做的事很直接，帮家庭把分数变成更合适的学校和专业选择。不是只看分数高低，而是结合考生兴趣、性格、能力特点、职业倾向、政策规则和录取风险，给出能落地的方案。
        </p>
        <h2>服务理念</h2>
        <ul className="feature-list">
          <li>先理解考生，再做规划。</li>
          <li>先看规则，再做判断。</li>
          <li>先给清楚方案，再谈执行。</li>
        </ul>
        <h2>三类核心服务对象</h2>
        <ul className="feature-list">
          <li>需要选科和升学方向建议的高中生。</li>
          <li>需要高考志愿填报支持的考生和家长。</li>
          <li>需要大学专业和发展路径建议的在校大学生。</li>
        </ul>
      </ContentArticle>
    </main>
  );
}
