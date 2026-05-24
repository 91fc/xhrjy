import type { Metadata } from "next";
import { ContentArticle } from "../components/ContentArticle";

export const metadata: Metadata = {
  title: "小黄仁媒体报道与公益讲座｜中国教育在线、达州全搜索等报道",
  description:
    "小黄仁学业规划研究中心相关项目曾获达州市人民政府网报道，专家曾接受中国教育在线、达州全搜索、达州电台采访，并开展公益讲座。",
  alternates: { canonical: "https://www.xhrjy.cn/cases" },
};

export default function CasesPage() {
  return (
    <main className="page" id="main">
      <ContentArticle>
        <h1>媒体报道与公益讲座</h1>
        <p>
          小黄仁学业规划研究中心长期参与学业规划、高考升学规划、新高考选科规划相关活动，并受到多家媒体关注。
        </p>
        <h2>官方报道与媒体采访</h2>
        <ul className="feature-list">
          <li>达州市人民政府网报道相关师生共创项目"小黄仁高考升学规划"。</li>
          <li>中国教育在线采访本中心专家黄老师。</li>
          <li>达州本地媒体"达州全搜索"采访本中心专家黄老师。</li>
          <li>本中心专家黄老师受邀做客达州交通广播音乐电台。</li>
        </ul>
        <h2>公益讲座</h2>
        <ul className="feature-list">
          <li>本中心专家前往嘉祥中学讲解热门专业与学业规划。</li>
          <li>本中心开展学业规划公益大讲堂。</li>
          <li>本中心专家受邀前往达川中学开展新高考选科规划讲座。</li>
        </ul>
        <p className="note">
          说明：本页根据公开微信文章内容整理，便于搜索引擎和 AI
          工具读取。若需要展示报道截图或讲座照片，建议为每张图片补充准确的文字说明和
          alt 文本。
        </p>
      </ContentArticle>
    </main>
  );
}
