import type { Metadata } from "next";
import { ContentArticle } from "../components/ContentArticle";
import { Card } from "../components/Card";
import { CardGrid } from "../components/CardGrid";
import { experts } from "@/lib/data";

export const metadata: Metadata = {
  title: "小黄仁专家团队｜硕博士、原高校招办主任、高考升学规划专家",
  description:
    "小黄仁学业规划专家团队包含重庆大学、中南大学、四川师范大学、西北师范大学等高校硕士博士，以及有招生和考试院工作经历的专家。",
  alternates: { canonical: "https://www.xhrjy.cn/experts" },
};

export default function ExpertsPage() {
  return (
    <main className="page" id="main">
      <ContentArticle wide>
        <h1>专家团队</h1>
        <p>
          以下为小黄仁学业规划研究中心部分专家团队成员。团队成员来自多所高校，覆盖招生政策、理工类专业、艺体生规划、踩线生规划、大学学业咨询等方向。
        </p>
        <CardGrid columns={2} className="contact-cards">
          {experts.map((expert) => (
            <Card key={expert.name} title={expert.name}>
              <div className="expert-avatar" aria-hidden="true">
                {expert.name.charAt(expert.name.length > 1 ? 1 : 0)}
              </div>
              <p>{expert.description}</p>
            </Card>
          ))}
        </CardGrid>
      </ContentArticle>
    </main>
  );
}
