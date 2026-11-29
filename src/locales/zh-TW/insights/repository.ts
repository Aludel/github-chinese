import type { PageDictionary } from '../../../core/types'
import { translateDuration } from './pulse'

/** 存储库洞察概览（/:owner/:repo/insights）：拉取请求吞吐量与 Copilot 代码审查指标。 */
export default {
  static: {
    'Repository insights': '存放庫見解',
    'Repo insights': '存放庫見解',
    'How efficiently work moves through the repository, measured by pull request throughput and median time to merge.':
      '透過拉取請求輸送量和合併耗時中位數衡量工作在存放庫中的推進效率。',
    'No pull request data to show for this time period.': '此時段內沒有可顯示的拉取請求資料。',
    'How developers act on Copilot code review feedback, across evaluated review comments.':
      '開發人員如何處理評估範圍內的 Copilot 程式碼檢閱留言意見反應。',
    'No Copilot code review data to show for this time period.': '此時段內沒有可顯示的 Copilot 程式碼檢閱資料。',
    'About Copilot code review metrics': '關於 Copilot 程式碼檢閱計量',
    'How to use these insights': '如何使用這些見解',
    'Understand how Copilot code review is working in this repository: how often it reviews pull requests, which feedback developers address, and which comment categories appear most often. Address rate metrics are automated estimates and exclude comments the evaluator could not classify, so treat comparisons as directional rather than causal.':
      '瞭解 Copilot 程式碼檢閱在此存放庫中的運作情形：檢閱拉取請求的頻率、開發人員處理了哪些意見反應，以及最常出現的留言類別。處理率計量為自動估算值，不包含評估工具無法分類的留言，因此比較結果僅可作為趨勢參考而非因果依據。',
    'Learn about Copilot code review': '瞭解 Copilot 程式碼檢閱',
    'Pull request throughput': '拉取請求輸送量',
    'Total PRs merged for the week, with daily breakdown.': '本週合併的 PR 總數，按天細分。',
    'Median time to merge': '合併耗時中位數',
    'Weekly trend for median time taken between opening and merging PRs.': '從建立到合併 PR 所需時間中位數的每週趨勢。'
  },
  scoped: {
    'No data found': '找不到資料',
    'PRs merged': '已合併的 PR',
    'PRs merged ·': '個 PR 已合併 ·',
    'PRs merged:': '已合併的 PR：',
    'Merge time (days)': '合併耗時（天）',
    'Median time to merge:': '合併耗時中位數：'
  },
  regexp: [
    // 图表说明的两个数字可能在同一文本节点，也可能分别在 span 中。
    [
      /^(?:([\d,]+) )?PRs merged · ([\d,]+) opened$/,
      (_, merged, opened) => `${merged ? `${merged} ` : ''}個 PR 已合併 · ${opened} 個已建立`
    ],
    [/^PRs merged: ([\d,]+)$/, '已合併的 PR：$1'],
    [/^Median time to merge: ([\d,]+(?:\.\d+)?) days?$/, (_, amount) => `合併耗時中位數：${translateDuration(amount, 'day')}`],
    // 提示框的耗时在独立 strong 中，保留小数精度。
    [/^([\d,]+(?:\.\d+)?) days?$/, (_, amount) => translateDuration(amount, 'day')]
  ]
} satisfies PageDictionary
