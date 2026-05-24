export interface Expert {
  name: string;
  description: string;
}

export interface Location {
  city: string;
  addresses: string[];
  phones: { number: string; display: string }[];
}

export const experts: Expert[] = [
  {
    name: "黄老师",
    description:
      "小黄仁高考升学规划研究中心首席特邀专家，重庆大学计算机专业硕士研究生，原高校招办主任，拥有17年大学招生工作经验。长期奋战于大学招生工作一线，清晰掌握高考发展动态，指导数千名考生走入心仪大学。中国教育在线、达州全搜索、达州电台等媒体曾进行专题报道。",
  },
  {
    name: "姜老师",
    description:
      "重庆大学博士研究生，理工类填报专家。拥有丰富的学业规划经验，对理工类前沿学科发展方向把握精准，擅长将前沿领域发展方向与考生未来发展相结合。",
  },
  {
    name: "陈老师",
    description:
      "中南大学博士研究生。咨询时长超18000小时，工作经验丰富，对中学学业规划最新动态把握准确，擅长将有限分数用到极致，在大学和专业选择上有独到见解。",
  },
  {
    name: "涂老师",
    description:
      "西北师范大学博士研究生，理工类学业规划专家。擅长将考生个体性格特质与生涯规划相结合，为考生提供科学、权威的学业规划指导意见。",
  },
  {
    name: "邹老师",
    description:
      "四川师范大学博士研究生，专攻艺体生、踩线生学业规划。擅长从多维度为考生解决学业规划难题，其指导的考生平均浪费分数低于2分，填报质量高，达到低分走好学校的目的。",
  },
  {
    name: "邓老师",
    description:
      "兰州交通大学计算机硕士研究生，拥有多年四川省教育考试院工作经历。对大学招生工作流程掌握充分，擅长利用各类政策规则、流程及技巧，为考生科学规划学业。",
  },
  {
    name: "梁老师",
    description:
      "西华师范大学计算机硕士研究生，拥有多年四川省教育考试院工作经历。全面分析考生性格特点、兴趣爱好、职业倾向、优劣学科、能力特点、职业性格等，从六个维度深度分析适合专业，为考生制定个性化规划方案。",
  },
];

export const locations: Location[] = [
  {
    city: "达州",
    addresses: [
      "达州市通川区塔石路519号，塔石路519号图书馆万达开数字云创基地",
      "达州市高新区秦巴智谷智造园科技企业孵化器9栋5层1号",
    ],
    phones: [
      { number: "18808187007", display: "18808187007" },
      { number: "18808180002", display: "18808180002" },
    ],
  },
  {
    city: "自贡",
    addresses: [
      "自贡市自流井区汇兴路519号，四川轻化工大学汇东校区科学会堂二楼",
    ],
    phones: [{ number: "13158816756", display: "13158816756" }],
  },
  {
    city: "阆中",
    addresses: ["阆中市商城路东段9号，阆中市良师益友培训学校"],
    phones: [{ number: "17313891198", display: "17313891198" }],
  },
  {
    city: "宣汉",
    addresses: ["达州市宣汉县民歌广场，凡客驿精品酒店2楼B01"],
    phones: [{ number: "18781835553", display: "18781835553" }],
  },
  {
    city: "遂宁",
    addresses: ["射洪桂仙路210号，锦绣鑫城西门二楼"],
    phones: [
      { number: "18180717542", display: "18180717542" },
      { number: "19158845464", display: "19158845464" },
    ],
  },
];

export const navLinks = [
  { href: "/about", label: "中心简介" },
  { href: "/services", label: "服务内容" },
  { href: "/experts", label: "专家团队" },
  { href: "/cases", label: "媒体公益" },
  { href: "/contact", label: "咨询预约" },
];
