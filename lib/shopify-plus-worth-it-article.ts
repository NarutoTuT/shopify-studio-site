import type { LearnArticle } from "@/components/learn-article-page"

export const shopifyPlusWorthItArticle: LearnArticle = {
  slug: "shopify-plus-worth-it",
  eyebrow: "SHOPIFY PLUS DECISION GUIDE",
  title: "Shopify Plus 值得上吗？先算这 5 笔账",
  description: "Shopify Plus 值得吗？先看 Shopify Plus 多少钱，再用自己的账单算清交易费、结账定制、人力、B2B 多店和支持值不值这笔月费。",
  intro: "独立站升级 Plus 之后，每个月都要多付一笔钱。你真正想知道的是，这笔钱能不能从手续费里省回来，或者解决一个现有套餐一直做不到的问题。先拿最近三个月的账单和运营记录，把下面五笔账过一遍。",
  published: "2026-12-03",
  modified: "2026-12-03",
  readingTime: "约 8 分钟",
  about: ["Shopify Plus 值得吗", "Shopify Plus 多少钱", "Shopify Plus vs Shopify", "Shopify Plus 费用", "独立站升级 Plus"],
  sections: [
    {
      title: "一句话结论：什么规模的店才需要考虑 Plus",
      lead: "平月的实际节省能覆盖升级差价，或者已经有明确的业务非用 Plus 功能不可，并且算得过来，才值得认真谈升级。",
      blocks: [
        { title: "用平月流水算自己的判断线", paragraphs: ["先把 Plus 比当前套餐多付的钱、开发费按预计使用期摊下来的金额，以及每月维护费加起来。如果只靠费率省钱，用这个每月增量除以实际能省的费率差，就能得到需要达到的月交易额。只算适用这档费率的交易，几个支付渠道费率不同就分开算。"] },
        { title: "有明确业务需要，也值得单独算", paragraphs: ["比如批发已经签下客户，需要按公司显示不同价格，现有方案很难长期维护。把这项业务能贡献的毛利、替代方案的成本和上线时间列出来。单月大促冲高、或者明年可能用到某个功能，都不足以支撑一笔长期月费。"] },
      ],
    },
    {
      title: "Plus 多出来的东西一张表",
      lead: "这里的标准版指 Basic、Grow 和 Advanced。价格按 2026 年 12 月 3 日核对的 Shopify 官方说明，实际费用以店铺计费币种、支付地区和签约报价为准。",
      blocks: [],
      table: {
        headers: ["看什么", "Shopify 标准版", "Shopify Plus"],
        rows: [
          ["费用结构", "套餐订阅费、支付处理费，以及适用时由 Shopify 收取的第三方交易费。", "标准配置按美元计费，3 年期每月 2,300 美元起，1 年期每月 2,500 美元起。部分复杂或高交易量商家采用浮动平台费。支付和实施成本另外算。"],
          ["功能", "可用基础结账样式、部分结账应用、Shopify Flow 和基础 B2B。", "可用符合条件的应用扩展结账的信息、配送和付款页面。支持向指定公司或公司地点直接分配 B2B 商品目录，也可按条件开设扩展店。"],
          ["权限", "Basic 不含额外员工账号，Grow 最多 5 个，Advanced 最多 15 个。", "不限员工账号数量，可给团队成员分别分配所需权限。"],
          ["支持", "全天在线聊天，Advanced 提供增强聊天支持。", "Plus 优先支持，提供电话、邮件和聊天渠道。"],
        ],
      },
    },
    {
      title: "5 笔账：Plus 的钱花得值不值",
      lead: "先算账单上真实会少付的钱，再算有依据的业务收益。把节省和新增成本放在同一个月度口径里，也要看首年现金支出。",
      blocks: [
        { title: "交易费差：先把两种费用拆开", paragraphs: ["用现有账单和 Plus 书面报价分别对比支付服务商的处理费，以及 Shopify 收的第三方交易费。官方 Plus 定价页列出的口径是，第三方支付作为主网关时，另向 Shopify 支付 0.20% 的交易费，支付服务商收费仍要另算。会不会省、省多少，要看你的主体地区、支付方式和实际计费基数。把同一批交易分别按两份费率算一遍，才能看见真正的差额。"] },
        { title: "结账定制：这处改动能解决什么问题？", paragraphs: ["只有问题确实出在买家填写信息、选择配送或付款的环节，而且改动需要 Plus 的扩展能力，这笔账才值得单独算。用受影响订单的数量、每单毛利、人工处理成本，以及开发和维护费做保守估算。没验证过的转化提升可以放进乐观情景，别拿它付固定月费。"] },
        { title: "自动化：省下的工时，现有套餐能不能先省？", paragraphs: ["给订单打标签、提醒团队处理异常，这些工作可以先看当前套餐的 Shopify Flow 能否完成。只把 Plus 才能解决的那部分计入收益，用每月节省的工时乘实际人力成本，再扣掉搭建、维护和人工处理异常的时间。"] },
        { title: "B2B 和多店：确实需要分开经营吗？", paragraphs: ["常规批发可以先看现有套餐的 B2B 能力。客户需要公司专属目录价，或同一个品牌确实需要独立站点运营不同市场时，再算 Plus 的价值。除了合同包含的扩展店额度，也要把每家店的主题授权、应用、内容更新和对账成本算进去。"] },
        { title: "支持和上线：关键时段有人负责，值多少钱？", paragraphs: ["电话和优先支持对大促或多市场运营有价值，前提是团队知道什么情况找 Shopify，什么情况要找支付商或开发商。上线前把待命时间、处理范围、紧急联系人和回退责任写进实施计划。把这部分单独核价，平台支持渠道和项目交付是两笔支出。"] },
      ],
    },
    {
      title: "不值得上的 4 种情况",
      lead: "如果升级理由主要来自未来的期待，先看现在能不能省下钱，或者有没有一件明确的事必须靠 Plus 才能做。",
      blocks: [
        { title: "销量还没稳定到能覆盖增量成本", paragraphs: ["旺季勉强打平，平月明显亏，签长约后每个淡月仍然要按合同付费。"] },
        { title: "功能暂时用不上", paragraphs: ["眼下只有常规零售，现有结账、批发目录和自动化能跑通，Plus 功能就很难在近期变成收益。"] },
        { title: "团队接不住", paragraphs: ["没人负责结账扩展、批发价格或多个站点的测试维护，项目成本容易在上线后继续往上走。"] },
        { title: "只是想让店铺显得更专业", paragraphs: ["买家感受到的是页面好不好用、配送承诺清不清楚、付款顺不顺。把预算花在眼下最影响购买的问题上。"] },
      ],
    },
    {
      title: "升级前检查清单",
      lead: "签约前把这些事项写进同一份验收单，逐项确认负责人和切换条件。",
      blocks: [
        { title: "追踪", paragraphs: ["订单统计、广告转化、计量口径及同意设置。"] },
        { title: "主题", paragraphs: ["当前主题、关键购买页面、保留的定制及可回退的版本。"] },
        { title: "App 兼容", paragraphs: ["支付、配送、订阅、ERP 及结账相关 App 的套餐兼容性、授权和费用。"] },
        { title: "数据", paragraphs: ["商品、客户、订单、批发价格、应用数据的保留范围与备份责任。"] },
        { title: "切换窗口", paragraphs: ["上线时间、业务低峰窗口、验收人、值班安排和回退条件。"] },
      ],
    },
    {
      title: "决策自测：5 个问题，答完就知道现在该不该上",
      lead: "第 1 或第 3 题能拿出足够覆盖差价的节省，或者第 2 题有确定的业务需求且 Plus 算下来比可行的替代方案更划算，再看第 4、5 题是否都能答「是」。条件都满足，可以谈正式报价。关键数字缺失就先核价，预算或人手接不住就暂缓。",
      blocks: [
        { title: "平月的费率节省算清了吗？", paragraphs: ["用最近三个月的账单核对实际支付渠道和计费范围，单独标出大促月份。"] },
        { title: "有哪一项现有套餐做不到、今年确定要做？", paragraphs: ["写清要用的结账、B2B 或多店能力，以及不用 Plus 时的替代方案。"] },
        { title: "除了手续费，能列出有依据的额外收益吗？", paragraphs: ["例如每月可以省几小时，或已有多少批发订单需要专属目录。收益还没验证的，用保守估算。"] },
        { title: "按保守情况算，首年总账和淡季现金流都扛得住吗？", paragraphs: ["把月费差、实施、App 和维护一起算进来，再看合同期限和退出条件。"] },
        { title: "验收和上线后的维护都有人负责吗？", paragraphs: ["给结账、数据追踪以及多店或批发流程定负责人，提前说清出问题时怎么处理。"] },
      ],
    },
  ],
  faqs: [
    { q: "Shopify Plus 一个月多少钱？", a: "截至 2026 年 12 月 3 日，Shopify 官方公布的标准美元起价为 3 年期每月 2,300 美元，1 年期每月 2,500 美元。复杂或高交易量业务可能采用浮动平台费。最终看合同、计费币种和支付成本，项目实施费另算。" },
    { q: "标准版升级 Plus 要重做店铺吗？", a: "在同一家 Shopify 店升级套餐，通常可以继续用原店铺和主题。若计划改结账、开扩展店或改变批发流程，再按新增功能确定要开发和验证的范围。" },
    { q: "Plus 的 checkout 定制能带来多少转化提升？", a: "没有适用于每家店的提升比例。先找到实际掉单的环节，再根据改动覆盖的订单、测试结果和每单毛利来评估。若主要问题在商品、运费或支付失败，要把对应问题单独解决。" },
    { q: "小品牌用 Plus 是不是浪费？", a: "看这笔钱解决什么问题。如果已有确定的批发或结账需求，而且收益能覆盖全部成本，小团队也可能用得值。常规零售能靠现有套餐跑顺时，先把预算留给眼下的业务。" },
    { q: "升级 Plus 后还能降回来吗？", a: "符合条件的店铺可在临近续约时选择降级，实际时间和费用看合同。签约前问清退出条款，并盘点 Plus 专属结账扩展、B2B 目录和扩展店在降级后怎么处理。" },
  ],
  related: [
    { title: "Shopify 定制开发多少钱", text: "把结账扩展、应用集成和后续维护拆开比价。", href: "/learn/shopify-custom-development-cost" },
    { title: "Shopify 开发者怎么选", text: "核对实施方的测试、上线和交接责任。", href: "/learn/hire-shopify-developer" },
    { title: "Shopify 定制开发服务", text: "查看店铺定制和上线实施的交付范围。", href: "/services/shopify-website-build" },
  ],
  sources: [
    { label: "Plus 定价", href: "https://www.shopify.com/plus/pricing" },
    { label: "各套餐价格与权限", href: "https://www.shopify.com/pricing" },
    { label: "结账定制权限", href: "https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations" },
    { label: "Shopify Flow", href: "https://help.shopify.com/en/manual/shopify-flow" },
    { label: "B2B 套餐对比", href: "https://help.shopify.com/en/manual/b2b/getting-started/plan-features" },
    { label: "扩展店规则", href: "https://help.shopify.com/en/manual/organization-settings/expansion-stores" },
    { label: "支持渠道", href: "https://help.shopify.com/en/manual/your-account/contact-shopify-support" },
    { label: "续约与降级", href: "https://help.shopify.com/en/manual/your-account/manage-orgs-and-stores/manage-pricing-plan" },
  ],
  ctaTitle: "不确定你的店现在上 Plus 划不划算？",
  ctaNote: "把店铺链接和最近的月流水区间发给我们，我们先按你的业务情况判断 Plus 值不值得上。",
  ctas: [{ label: "免费 Shopify 店铺检查", href: "/diagnosis", primary: true }],
}
