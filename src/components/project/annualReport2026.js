import englishCover from './annual-report-2026-en.png'
import chineseCover from './annual-report-2026-zh.png'
import technicalCover from './annual-report-2026-technical.png'

const authors = 'Ruichen Ma, Dingkang Teng, Ding Chen, Xiong Yang, Tongzhou Bai*, Chengxiang Zhuge*'
const title = 'Global Public Electric Vehicle Charging Infrastructure Annual Report 2026'

// The three report downloads point to the home page until the files are available.
export const resources = [
  {
    id: 'english-2026',
    label: 'Download English Report',
    href: '/',
    cover: englishCover,
    citation: `${authors}. ${title}.`,
    doi: 'XXX'
  },
  {
    id: 'chinese-2026',
    label: 'Download Chinese Report',
    href: '/',
    cover: chineseCover,
    lang: 'zh',
    citation: '马瑞晨，滕定康，陈鼎，杨雄，白同舟，诸葛承祥. 全球电动汽车公共充电基础设施年度报告2026.',
    doi: 'XXX'
  },
  {
    id: 'technical-2026',
    label: 'Download Technical Report',
    href: '/',
    cover: technicalCover,
    citation: `${authors}. ${title}: Technical Report.`,
    doi: 'XXX'
  },
  {
    label: 'Enter the website',
    href: 'https://cd010222.github.io/Charging_Infrastructure_Annual_Report_2026/',
    newTab: true,
    description: 'A quick introduction to the 2026 annual report and how to access the code for computing the key indicators in the report.'
  }
]
