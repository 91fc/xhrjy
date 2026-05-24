import type { Metadata } from "next";
import { ContentArticle } from "../components/ContentArticle";
import { ContactCard } from "../components/ContactCard";
import { CardGrid } from "../components/CardGrid";
import { locations } from "@/lib/data";

export const metadata: Metadata = {
  title: "小黄仁学业规划咨询预约｜达州、自贡、阆中、宣汉、遂宁校区",
  description:
    "小黄仁学业规划研究中心咨询预约电话和地址，覆盖达州、自贡、阆中、宣汉、遂宁等服务地点。",
  alternates: { canonical: "https://www.xhrjy.cn/contact" },
};

export default function ContactPage() {
  return (
    <main className="page" id="main">
      <ContentArticle wide>
        <h1>咨询预约</h1>
        <p>
          家长和考生可通过以下电话预约高考志愿填报、高中生涯规划、新高考选科规划、大学学业咨询等一对一服务。
        </p>
        <CardGrid columns={2} className="contact-cards">
          {locations.map((loc) => (
            <ContactCard key={loc.city} location={loc} />
          ))}
        </CardGrid>
      </ContentArticle>
    </main>
  );
}
