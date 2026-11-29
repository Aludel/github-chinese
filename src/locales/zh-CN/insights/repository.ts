import type { PageDictionary } from '../../../core/types'
import { translateDuration } from './pulse'

/** 存储库洞察概览（/:owner/:repo/insights）：拉取请求吞吐量与 Copilot 代码审查指标。 */
export default {
  static: {
    'Repository insights': '存储库洞察',
    'Repo insights': '存储库洞察',
    'How efficiently work moves through the repository, measured by pull request throughput and median time to merge.':
      '通过拉取请求吞吐量和合并耗时中位数衡量工作在存储库中的推进效率。',
    'No pull request data to show for this time period.': '此时间段内没有可显示的拉取请求数据。',
    'How developers act on Copilot code review feedback, across evaluated review comments.':
      '开发者如何处理评估范围内的 Copilot 代码审查评论反馈。',
    'No Copilot code review data to show for this time period.': '此时间段内没有可显示的 Copilot 代码审查数据。',
    'About Copilot code review metrics': '关于 Copilot 代码审查指标',
    'How to use these insights': '如何使用这些洞察',
    'Understand how Copilot code review is working in this repository: how often it reviews pull requests, which feedback developers address, and which comment categories appear most often. Address rate metrics are automated estimates and exclude comments the evaluator could not classify, so treat comparisons as directional rather than causal.':
      '了解 Copilot 代码审查在此存储库中的工作情况：审查拉取请求的频率、开发者处理了哪些反馈，以及最常出现的评论类别。处理率指标为自动估算值，不包括评估程序无法分类的评论，因此比较结果只能作为趋势参考而非因果依据。',
    'Learn about Copilot code review': '了解 Copilot 代码审查',
    'Pull request throughput': '拉取请求吞吐量',
    'Total PRs merged for the week, with daily breakdown.': '本周合并的 PR 总数，按天细分。',
    'Median time to merge': '合并耗时中位数',
    'Weekly trend for median time taken between opening and merging PRs.': '从创建到合并 PR 所用时间中位数的每周趋势。'
  },
  scoped: {
    'No data found': '未找到数据',
    'PRs merged': '已合并的 PR',
    'PRs merged ·': '个 PR 已合并 ·',
    'PRs merged:': '已合并的 PR：',
    'Merge time (days)': '合并耗时（天）',
    'Median time to merge:': '合并耗时中位数：'
  },
  regexp: [
    // 图表说明的两个数字可能在同一文本节点，也可能分别在 span 中。
    [
      /^(?:([\d,]+) )?PRs merged · ([\d,]+) opened$/,
      (_, merged, opened) => `${merged ? `${merged} ` : ''}个 PR 已合并 · ${opened} 个已创建`
    ],
    [/^PRs merged: ([\d,]+)$/, '已合并的 PR：$1'],
    [/^Median time to merge: ([\d,]+(?:\.\d+)?) days?$/, (_, amount) => `合并耗时中位数：${translateDuration(amount, 'day')}`],
    // 提示框的耗时在独立 strong 中，保留小数精度。
    [/^([\d,]+(?:\.\d+)?) days?$/, (_, amount) => translateDuration(amount, 'day')]
  ]
} satisfies PageDictionary
