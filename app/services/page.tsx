import type { Metadata } from "next";
import { ContentArticle } from "../components/ContentArticle";

export const metadata: Metadata = {
  title: "高考志愿填报、高中生涯规划、大学学业咨询服务流程",
  description:
    "小黄仁学业规划提供高中生涯规划、新高考选科规划、高考志愿填报、艺体生和踩线生升学规划、大学学业咨询等服务。",
  alternates: { canonical: "https://www.xhrjy.cn/services" },
};

export default function ServicesPage() {
  return (
    <main className="page" id="main">
      <ContentArticle>
        <h1>服务内容与流程</h1>
        <p>
          小黄仁学业规划研究中心的服务覆盖高中、高考、大学三个阶段。每个阶段的重点不同，但目标一致，帮助考生做出更适合自己的学业选择。
        </p>

        <section>
          <h2>高中生涯规划</h2>
          <p>
            面向高中阶段学生，帮助考生认识兴趣、能力特点、职业倾向和学科优势，为新高考选科、专业方向和升学目标做准备。
          </p>
        </section>

        <section>
          <h2>新高考选科规划</h2>
          <p>
            结合考生学科能力、未来专业要求和高校选科限制，给出更稳妥的选科建议，避免因为选科不当影响后续专业选择。
          </p>
        </section>

        <section>
          <h2>高考志愿填报一对一咨询</h2>
          <p>
            结合分数、位次、院校、专业、地域、招生计划和录取风险，为考生制定个性化志愿填报方案。
          </p>
        </section>

        <section>
          <h2>艺体生与踩线生升学规划</h2>
          <p>
            针对艺体生、踩线生等特殊情况，从院校层次、专业方向、录取风险和分数使用效率等角度制定方案。
          </p>
        </section>

        <section>
          <h2>大学学业咨询</h2>
          <p>
            围绕大学专业学习、转专业、升学深造、职业路径和能力建设，为大学生提供学业发展建议。
          </p>
        </section>

        <section>
          <h2>基础服务流程</h2>
          <ol className="steps">
            <li>
              <strong>预约咨询：</strong>家长或考生通过电话预约。
            </li>
            <li>
              <strong>信息收集：</strong>
              了解考生分数、位次、学科优势、兴趣、性格和家庭目标。
            </li>
            <li>
              <strong>系统分析：</strong>
              结合高考志愿大数据和学业规划辅助系统进行筛选。
            </li>
            <li>
              <strong>专家咨询：</strong>
              咨询专家一对一讲解学校、专业、风险和选择逻辑。
            </li>
            <li>
              <strong>形成方案：</strong>
              输出适合考生的学业规划或志愿填报建议。
            </li>
          </ol>
        </section>
      </ContentArticle>
    </main>
  );
}
