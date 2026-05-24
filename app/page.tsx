import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "./components/Hero";
import { Card } from "./components/Card";
import { CardGrid } from "./components/CardGrid";
import { SectionHeading } from "./components/SectionHeading";
import { CTABanner } from "./components/CTABanner";
import { experts } from "@/lib/data";

export const metadata: Metadata = {
  title: "小黄仁学业规划研究中心｜高考志愿填报与生涯规划一对一指导",
  description:
    "小黄仁学业规划研究中心成立于2012年，提供高考志愿填报、高中生涯规划、新高考选科规划、大学学业咨询等一对一个性化服务。",
  alternates: { canonical: "https://www.xhrjy.cn/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "小黄仁学业规划研究中心",
  alternateName: "小黄仁学业规划",
  url: "https://www.xhrjy.cn/",
  foundingDate: "2012",
  description:
    "小黄仁学业规划研究中心提供高中生涯规划、高考志愿填报、新高考选科规划、大学学业咨询等一对一个性化服务。",
  areaServed: ["四川", "达州", "自贡", "阆中", "宣汉", "遂宁"],
  telephone: [
    "18808187007",
    "18808180002",
    "13158816756",
    "17313891198",
    "18781835553",
    "18180717542",
    "19158845464",
  ],
  knowsAbout: [
    "高考志愿填报",
    "高中生涯规划",
    "新高考选科规划",
    "大学专业选择",
    "艺体生升学规划",
    "踩线生志愿填报",
  ],
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "达州",
      streetAddress: "达州市通川区塔石路519号图书馆万达开数字云创基地",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "达州",
      streetAddress: "达州市高新区秦巴智谷智造园科技企业孵化器9栋5层1号",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "自贡",
      streetAddress: "自贡市自流井区汇兴路519号四川轻化工大学汇东校区科学会堂二楼",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "阆中",
      streetAddress: "阆中市商城路东段9号阆中市良师益友培训学校",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "宣汉",
      streetAddress: "达州市宣汉县民歌广场凡客驿精品酒店2楼B01",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "遂宁",
      streetAddress: "射洪桂仙路210号锦绣鑫城西门二楼",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main">
        <Hero
          eyebrow="高考志愿填报 · 学业规划 · 一对一指导"
          title="小黄仁学业规划研究中心"
          lead="由985、211大学硕博士组成专家团队，基于高考志愿大数据分析和自研学业规划辅助系统，帮助考生认识兴趣、找准专业、充分使用高考分数。"
          primaryAction={{ label: "预约咨询", href: "/contact" }}
          secondaryAction={{ label: "查看服务流程", href: "/services" }}
          stats={[
            { value: "12+", label: "年行业经验" },
            { value: "985/211", label: "硕博士团队" },
            { value: "5", label: "城校区" },
            { value: "1对1", label: "个性化服务" },
          ]}
        />

        <section className="section grid two">
          <div>
            <h2>我们解决什么问题</h2>
            <p>
              高考志愿填报不是简单按分数选学校。真正难的是把考生的分数、兴趣、性格、专业方向、院校层次和录取风险放在一起判断。
            </p>
            <p>
              小黄仁学业规划研究中心通过一对一咨询，帮助家庭完成高中生涯规划、新高考选科规划、高考志愿填报、大学学业咨询等关键选择。
            </p>
          </div>
          <Card title="服务目标" highlight>
            <ul className="check-list">
              <li><strong style={{fontSize: 18}}>高分上名校</strong></li>
              <li><strong style={{fontSize: 18}}>中分选好专业</strong></li>
              <li><strong style={{fontSize: 18}}>低分不漏档</strong></li>
              <li><strong style={{fontSize: 18}}>艺体生、踩线生获得更合适的升学路径</strong></li>
            </ul>
          </Card>
        </section>

        <section className="section">
          <h2>中心优势</h2>
          <CardGrid columns={4}>
            <Card title="硕博士专家团队" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"/></svg>}>
              <p>专家团队来自985、211大学，包含硕士、博士、原高校招办负责人和长期一线咨询专家。</p>
            </Card>
            <Card title="自研辅助系统" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>}>
              <p>独家自研学业规划辅助系统，获得国家版权局软件著作权两项。</p>
            </Card>
            <Card title="一对一个性化服务" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}>
              <p>围绕考生分数、兴趣、性格、职业倾向、优势学科和家庭目标制定方案。</p>
            </Card>
            <Card title="覆盖三个阶段" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}>
              <p>服务涵盖高中生涯规划、高考学业规划、大学学业咨询。</p>
            </Card>
          </CardGrid>
        </section>

        <section className="section muted">
          <h2>主要服务</h2>
          <CardGrid columns={3}>
            <Card title="高中生涯规划">
              <p>帮助高中生认识兴趣、能力特点和职业倾向，为选科、专业方向和升学路径做准备。</p>
            </Card>
            <Card title="高考志愿填报">
              <p>结合分数、位次、院校、专业、地域和录取风险，进行一对一志愿填报指导。</p>
            </Card>
            <Card title="大学学业咨询">
              <p>围绕大学专业学习、发展方向、升学深造和职业规划提供咨询建议。</p>
            </Card>
          </CardGrid>
        </section>

        <section className="section">
          <SectionHeading
            title="专家团队部分成员"
            link={{ label: "查看完整介绍", href: "/experts" }}
          />
          <CardGrid columns={3}>
            {experts.slice(0, 3).map((e) => (
              <Card key={e.name} title={e.name}>
                <div className="expert-avatar" aria-hidden="true">
                  {e.name.charAt(e.name.length > 1 ? 1 : 0)}
                </div>
                <p>{e.description.split("。")[0]}。</p>
              </Card>
            ))}
          </CardGrid>
        </section>

        <section className="section muted">
          <h2>媒体报道与公益讲座</h2>
          <ul className="feature-list">
            <li>达州市人民政府网报道相关师生共创项目"小黄仁高考升学规划"。</li>
            <li>中国教育在线、达州全搜索、达州交通广播音乐电台等媒体曾采访或邀请本中心专家黄老师。</li>
            <li>本中心专家曾前往嘉祥中学、达川中学等学校开展热门专业、学业规划、新高考选科规划公益讲座。</li>
          </ul>
        </section>

        <CTABanner
          title="咨询预约"
          text="达州、自贡、阆中、宣汉、遂宁均设有咨询地点。家长和考生可电话预约一对一学业规划服务。"
          action={{ label: "查看电话与地址", href: "/contact" }}
        />
      </main>
    </>
  );
}
