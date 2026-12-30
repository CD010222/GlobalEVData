import englishCover from './annual-report-2026-en.png'
import chineseCover from './annual-report-2026-zh.png'
import technicalCover from './annual-report-2026-technical.png'

const authors = 'Ruichen Ma, Dingkang Teng, Ding Chen, Xiong Yang, Tongzhou Bai*, Chengxiang Zhuge*'
const title = 'Global Public Electric Vehicle Charging Infrastructure Annual Report 2026'

export const resources = [
  {
    id: 'english-2026',
    label: 'Download English Report',
    href: 'https://www.researchgate.net/publication/419975126_Global_Public_Electric_Vehicle_Charging_Infrastructure_Annual_Report_2026',
    newTab: true,
    cover: englishCover,
    citation: `${authors}. ${title}.`,
    doi: '10.13140/RG.2.2.22688.62723'
  },
  {
    id: 'chinese-2026',
    label: 'Download Chinese Report',
    href: 'https://www.researchgate.net/publication/419974063_quanqiudiandongqichegonggongchongdianjichusheshiniandubaogao2026',
    newTab: true,
    cover: chineseCover,
    lang: 'zh',
    authors: '马瑞晨，滕定康，陈鼎，杨雄',
    correspondingAuthors: ['白同舟', '诸葛承祥'],
    citation: '全球电动汽车公共充电基础设施年度报告2026.',
    doi: '10.13140/RG.2.2.32754.95687'
  },
  {
    id: 'technical-2026',
    label: 'Download Technical Report',
    href: 'https://www.researchgate.net/publication/420017018_Global_Public_Electric_Vehicle_Charging_Infrastructure_Annual_Report_2026_Technical_Report',
    newTab: true,
    cover: technicalCover,
    citation: `${authors}. ${title}: Technical Report.`,
    doi: '10.13140/RG.2.2.32886.02881'
  },
  {
    label: 'Enter the website',
    href: 'https://cd010222.github.io/Charging_Infrastructure_Annual_Report_2026/',
    newTab: true,
    description: 'A quick introduction to the 2026 annual report and how to access the code for computing the key indicators in the report.'
  }
]
