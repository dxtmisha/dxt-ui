import type {
  ChartDataList,
  ChartGridLineList,
  ChartLegendItem,
  ChartSeriesList,
  ChartTooltipItem
} from '@dxtmisha/constructor/Chart'
import type { ChartBarSimpleList } from '@dxtmisha/constructor/ChartBarSimple'
import type { ChartBulletSimpleList } from '@dxtmisha/constructor/ChartBulletSimple'
import type { ChartFunnelSimpleList } from '@dxtmisha/constructor/ChartFunnelSimple'
import type { ChartPieSimpleList } from '@dxtmisha/constructor/ChartPieSimple'
import type { ChartSparklineList } from '@dxtmisha/constructor/ChartSparkline'
import type { ChartStackedSimpleList } from '@dxtmisha/constructor/ChartStackedSimple'

export const chartMonthlyDataA: ChartDataList = [
  { x: 1, y: 11234 },
  { x: 2, y: 13450 },
  { x: 3, y: 12123 },
  { x: 4, y: 14567 },
  { x: 5, y: 13245 },
  { x: 6, y: 11567 },
  { x: 7, y: 14890 },
  { x: 8, y: 13678 },
  { x: 9, y: 12765 },
  { x: 10, y: 14321 },
  { x: 11, y: 11890 },
  { x: 12, y: 15432 }
]

export const chartMonthlyDataB: ChartDataList = [
  { x: 1, y: 8745 },
  { x: 2, y: 45678 },
  { x: 3, y: 200 },
  { x: 4, y: 34000 },
  { x: 5, y: 15000 },
  { x: 6, y: 654 },
  { x: 7, y: 43210 },
  { x: 8, y: 17500 },
  { x: 9, y: 3876 },
  { x: 10, y: 1000 },
  { x: 11, y: 29000 },
  { x: 12, y: 4678 }
]

export const chartMonthlyDataC: ChartDataList = [
  { x: 1, y: 500 },
  { x: 2, y: 3740 },
  { x: 3, y: 23098 },
  { x: 4, y: 7654 },
  { x: 5, y: 1400 },
  { x: 6, y: 9800 },
  { x: 7, y: 32100 },
  { x: 8, y: 17654 },
  { x: 9, y: 765 },
  { x: 10, y: 9876 },
  { x: 11, y: 2300 },
  { x: 12, y: 15890 }
]

export const chartMonthlyDataUpdated: ChartDataList = [
  { x: 1, y: 15200 },
  { x: 2, y: 12400 },
  { x: 3, y: 16800 },
  { x: 4, y: 13900 },
  { x: 5, y: 17500 },
  { x: 6, y: 14100 },
  { x: 7, y: 18200 },
  { x: 8, y: 15900 },
  { x: 9, y: 16400 },
  { x: 10, y: 12900 },
  { x: 11, y: 17100 },
  { x: 12, y: 19400 }
]

export const chartAxisScaleData: ChartDataList = [
  { x: 30903, y: 10703 },
  { x: 32216, y: 14651 },
  { x: 49853, y: 27768 },
  { x: 67454, y: 28532 },
  { x: 71776, y: 30997 },
  { x: 78883, y: 43227 },
  { x: 81795, y: 43556 },
  { x: 89914, y: 79004 }
]

export const chartNegativeData: ChartDataList = [
  { x: 1, y: -3454 },
  { x: 2, y: 5464 },
  { x: 3, y: 14565 },
  { x: 4, y: -6566 }
]

export const chartRangeData: ChartDataList = [
  { x: 1, y: [-3703, 14651] },
  { x: 2, y: [21768, 28532] },
  { x: 3, y: [-13454, 4564] },
  { x: 4, y: [0, 5345] }
]

export const chartHorizontalData: ChartDataList = [
  { x: 1, y: 1 },
  { x: 2, y: 2 },
  { x: 3, y: 3 },
  { x: 4, y: 4 }
]

export const chartCompactData: ChartDataList = [
  { x: 1, y: 11234 },
  { x: 2, y: 13450 },
  { x: 3, y: 12123 },
  { x: 4, y: 14567 }
]

export const chartSinglePointData: ChartDataList = [
  { x: 1, y: 100 }
]

export const chartZeroData: ChartDataList = [
  { x: 1, y: 0 },
  { x: 2, y: 0 },
  { x: 3, y: 0 },
  { x: 4, y: 0 }
]

export const chartAllNegativeData: ChartDataList = [
  { x: 1, y: -120 },
  { x: 2, y: -450 },
  { x: 3, y: -230 },
  { x: 4, y: -610 }
]

export const chartGridLinesFull: ChartGridLineList = [
  { name: '05', x: 1, label: 'May', labelSecondary: '2024', labelShort: 'M' },
  { name: '06', x: 2, label: 'Jun', labelShort: 'J' },
  { name: '07', x: 3, label: 'Jul', labelShort: 'J' },
  { name: '08', x: 4, label: 'Aug', labelShort: 'A' },
  { name: '09', x: 5, label: 'Sep', labelShort: 'S' },
  { name: '10', x: 6, label: 'Oct', labelShort: 'O' },
  { name: '11', x: 7, label: 'Nov', labelShort: 'N' },
  { name: '12', x: 8, label: 'Dec', labelShort: 'D' },
  { name: '01', x: 9, label: 'Jan', labelSecondary: '2025', labelShort: 'J' },
  { name: '02', x: 10, label: 'Feb', labelShort: 'F' },
  { name: '03', x: 11, label: 'Mar', labelShort: 'M' },
  { name: '04', x: 12, label: 'Apr', labelShort: 'A' }
]

export const chartGridLinesShort: ChartGridLineList = [
  { name: '05', x: 1, label: 'May', labelSecondary: '2024', labelShort: 'M' },
  { name: '06', x: 2, label: 'Jun', labelShort: 'J' },
  { name: '07', x: 3, label: 'Jul', labelShort: 'J' },
  { name: '08', x: 4, label: 'Aug', labelShort: 'A' }
]

export const chartGridLinesZero: ChartGridLineList = [
  ...chartGridLinesShort,
  { name: 'Y0', label: '0', y: 0 }
]

export const chartGridLinesUnicode: ChartGridLineList = [
  { name: 'u1', x: 1, label: 'Tiếng Việt' },
  { name: 'u2', x: 2, label: 'Кириллица 🚀' },
  { name: 'u3', x: 3, label: '<img src=x onerror=alert(1)>' },
  { name: 'u4', x: 4, label: 'SuperLongUnbrokenCategoryLabel12345' }
]

export const chartSeriesPrimary: ChartSeriesList[number] = {
  name: 'revenue',
  label: 'Revenue',
  palette: 'emerald',
  data: chartMonthlyDataA
}

export const chartSeriesSecondary: ChartSeriesList[number] = {
  name: 'orders',
  label: 'Orders',
  palette: 'indigo',
  data: chartMonthlyDataB
}

export const chartSeriesTertiary: ChartSeriesList[number] = {
  name: 'refunds',
  label: 'Refunds',
  palette: 'rose',
  data: chartMonthlyDataC
}

export const chartMultiSeries: ChartSeriesList = [
  chartSeriesTertiary,
  chartSeriesSecondary,
  chartSeriesPrimary
]

export const chartReferenceLineData: ChartDataList = [
  { x: 1, y: 13500, label: 'Target 13.5k' },
  { x: 1, y: 11800, label: 'Floor 11.8k' }
]

export const chartStandaloneLegendItems: readonly ChartLegendItem[] = [
  { name: 'revenue', label: 'Revenue', palette: 'emerald', type: 'line' },
  { name: 'orders', label: 'Orders', palette: 'indigo', type: 'bar' },
  { name: 'target', label: 'Target', palette: 'amber', type: 'reference' }
]

export const chartStandaloneTooltipItems: readonly ChartTooltipItem[] = [
  { name: 'revenue', seriesLabel: 'Revenue', label: '14,890', palette: 'emerald' },
  { name: 'orders', seriesLabel: 'Orders', label: '43,210', palette: 'indigo' }
]

export const chartUnicodeSeries: ChartSeriesList = [
  {
    name: 'unicode',
    label: 'Tiếng Việt / Кириллица 🚀',
    palette: 'teal',
    data: chartCompactData
  },
  {
    name: 'xss',
    label: '<img src=x onerror=alert(1)>',
    palette: 'rose',
    data: [
      { x: 1, y: 6500 },
      { x: 2, y: 9800 },
      { x: 3, y: 7200 },
      { x: 4, y: 11100 }
    ]
  }
]

export const chartBarSimpleItems: ChartBarSimpleList = [
  { label: 'Vietnam', valueLabel: '4.2k', value: 420, palette: 'teal' },
  { label: 'Japan', value: 310, palette: 'rose' },
  { label: 'Germany', value: 265, palette: 'sky' },
  { label: 'France', value: 195, palette: 'violet' },
  { label: 'Canada', value: 150, palette: 'indigo' },
  { label: 'Brazil', value: 120, palette: 'emerald' }
]

export const chartBarSimpleOverflowItems: ChartBarSimpleList = [
  { label: 'Alpha', value: 98, palette: 'emerald' },
  { label: 'Beta', value: 84, palette: 'teal' },
  { label: 'Gamma', value: 76, palette: 'sky' },
  { label: 'Delta', value: 64, palette: 'blue' },
  { label: 'Epsilon', value: 52, palette: 'indigo' },
  { label: 'Zeta', value: 45, palette: 'violet' },
  { label: 'Eta', value: 38, palette: 'purple' },
  { label: 'Theta', value: 31, palette: 'rose' },
  { label: 'Iota', value: 24, palette: 'orange' },
  { label: 'Kappa', value: 18, palette: 'amber' }
]

export const chartBarSimpleUnicodeItems: ChartBarSimpleList = [
  { label: 'Tiếng Việt', value: 80, palette: 'emerald' },
  { label: 'Кириллица 🚀', value: 60, palette: 'blue' },
  { label: '<img src=x onerror=alert(1)>', value: 40, palette: 'rose' },
  { label: 'SuperLongUnbrokenBarSimpleCategoryLabel123456', value: 25, palette: 'amber' }
]

export const chartBarSimpleZeroItems: ChartBarSimpleList = [
  { label: 'One', value: 0, palette: 'slate' },
  { label: 'Two', value: 0, palette: 'gray' },
  { label: 'Three', value: 0, palette: 'zinc' }
]

export const chartScatterClusterA: ChartDataList = [
  { x: 12, y: 24, size: 12, label: 'Alpha' },
  { x: 28, y: 42, size: 28, label: 'Beta' },
  { x: 46, y: 58, size: 42, label: 'Gamma' },
  { x: 64, y: 74, size: 22, label: 'Delta' },
  { x: 82, y: 88, size: 55, label: 'Epsilon' }
]

export const chartScatterClusterB: ChartDataList = [
  { x: 18, y: 66, size: 18 },
  { x: 35, y: 52, size: 32 },
  { x: 54, y: 38, size: 25 },
  { x: 72, y: 26, size: 40 },
  { x: 88, y: 18, size: 15 }
]

export const chartScatterUniformData: ChartDataList = [
  { x: 10, y: 22, label: 'P1' },
  { x: 25, y: 68, label: 'P2' },
  { x: 45, y: 40, label: 'P3' },
  { x: 65, y: 84, label: 'P4' },
  { x: 85, y: 56, label: 'P5' }
]

export const chartFractionalData: ChartDataList = [
  { x: 1, y: 12.345 },
  { x: 2, y: 47.892 },
  { x: 3, y: 66.667 },
  { x: 4, y: 98.412 }
]

export const chartCustomPointLabelsData: ChartDataList = [
  { x: 1, y: 25, label: 'Start', showLabel: true },
  { x: 2, y: 60, label: 'Hidden', showLabel: false },
  { x: 3, y: 45, label: 'Peak ★', showLabel: true },
  { x: 4, y: 80, label: null },
  { x: 5, y: 95, label: 'Finish', showLabel: true }
]

export const chartHorizontalStackedA: ChartDataList = [
  { x: 35, y: 1 },
  { x: 52, y: 2 },
  { x: 44, y: 3 },
  { x: 68, y: 4 }
]

export const chartHorizontalStackedB: ChartDataList = [
  { x: 25, y: 1 },
  { x: 30, y: 2 },
  { x: 38, y: 3 },
  { x: 22, y: 4 }
]

export const chartVerticalReferenceLineData: ChartDataList = [
  { x: 4, y: 1, label: 'Launch' },
  { x: 9, y: 1, label: 'Release' }
]

export const chartGridLinesPartial: ChartGridLineList = [
  { name: 'p1', x: 1, label: 'Line + Label', line: true, showLabel: true },
  { name: 'p2', x: 2, label: 'Label Only', line: false, showLabel: true },
  { name: 'p3', x: 3, label: 'Line Only (Hidden Label)', line: true, showLabel: false },
  { name: 'p4', x: 4, label: 'Q4', labelSecondary: 'FY25', labelShort: '4', line: true, showLabel: true }
]

export const chartSparklineTrendUp: ChartSparklineList = [12, 16, 14, 21, 19, 28, 26, 36, 34, 44]
export const chartSparklineTrendDown: ChartSparklineList = [48, 44, 46, 39, 41, 32, 35, 26, 22, 18]
export const chartSparklineVolatile: ChartSparklineList = [18, 42, 12, 55, 24, 62, 15, 48, 30, 58]

export const chartPieSimpleChannelItems: ChartPieSimpleList = [
  { label: 'Organic Search', value: 520, palette: 'teal' },
  { label: 'Paid Campaigns', value: 310, palette: 'indigo' },
  { label: 'Direct Traffic', value: 210, palette: 'amber' },
  { label: 'Social Media', value: 145, palette: 'rose' },
  { label: 'Referrals', value: 95, palette: 'violet' }
]

export const chartPieSimpleUnicodeItems: ChartPieSimpleList = [
  { label: 'Tiếng Việt', value: 45, palette: 'emerald' },
  { label: 'Кириллица 🚀', value: 35, palette: 'blue' },
  { label: '<img src=x onerror=alert(1)>', value: 20, palette: 'rose' }
]

export const chartStackedSimpleLanguageItems: ChartStackedSimpleList = [
  { label: 'TypeScript', value: 64.2, valueLabel: '64.2%', palette: 'blue' },
  { label: 'Vue', value: 21.8, valueLabel: '21.8%', palette: 'emerald' },
  { label: 'SCSS', value: 10.5, valueLabel: '10.5%', palette: 'rose' },
  { label: 'Other', value: 3.5, valueLabel: '3.5%', palette: 'slate' }
]

export const chartFunnelSimpleCheckoutItems: ChartFunnelSimpleList = [
  { label: 'Landing Visits', value: 12400, palette: 'sky' },
  { label: 'Product View', value: 7850, palette: 'blue' },
  { label: 'Add to Cart', value: 3420, palette: 'indigo' },
  { label: 'Checkout Started', value: 1680, palette: 'violet' },
  { label: 'Order Completed', value: 940, palette: 'emerald' }
]

export const chartBulletSimpleKpiItems: ChartBulletSimpleList = [
  { label: 'Quarterly Revenue', value: 92, target: 80, max: 100, valueLabel: '$92k', targetLabel: '$80k', palette: 'emerald', ranges: [50, 80, 100] },
  { label: 'Enterprise Deals', value: 64, target: 85, max: 100, valueLabel: '64', targetLabel: '85', palette: 'indigo', ranges: [40, 75, 100] },
  { label: 'Support SLA', value: 96, target: 95, max: 100, valueLabel: '96%', targetLabel: '95%', palette: 'teal', ranges: [70, 90, 100] }
]
