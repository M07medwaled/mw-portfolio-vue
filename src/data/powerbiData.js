// Power BI section content
// Edit the values below to update the Power BI page — no need to touch the .vue files.

export const powerbiSkills = [
  { name: 'Power BI', level: 'Advanced', percent: 88 },
  { name: 'DAX', level: 'Intermediate', percent: 65 },
  { name: 'SQL', level: 'Intermediate', percent: 65 },
  { name: 'Excel', level: 'Advanced', percent: 88 },
  { name: 'MySQL', level: 'Intermediate', percent: 65 },
  { name: 'Data Cleaning', level: 'Advanced', percent: 85 },
  { name: 'Data Modeling', level: 'Intermediate', percent: 65 },
  { name: 'JSON', level: 'Intermediate', percent: 65 },
]

export const powerbiServices = [
  {
    title: 'Dashboard Design',
    description: 'Designing clear, decision-ready dashboards that surface the KPIs that matter, without overwhelming the reader.',
    icon: 'bi-speedometer2',
  },
  {
    title: 'Data Cleaning & Modeling',
    description: 'Structuring messy, raw data into clean, reliable models ready for fast, accurate analysis.',
    icon: 'bi-database',
  },
  {
    title: 'DAX & Calculations',
    description: 'Writing efficient DAX measures and calculated columns to power dynamic, business-relevant metrics.',
    icon: 'bi-calculator',
  },
  {
    title: 'Business Insights',
    description: 'Translating raw numbers into a clear narrative that supports faster, more confident decisions.',
    icon: 'bi-graph-up-arrow',
  },
]

export const powerbiCertificates = [
  {
    title: 'Power BI Data Analyst — In Progress',
    issuer: 'Self-directed & academic training',
    period: '2025 — Present',
  },
]

export const powerbiCaseStudies = [
  {
    title: 'Retail Sales Performance Dashboard',
    businessProblem: 'A multi-branch retail business needed visibility into which branches and product categories were underperforming quarter over quarter.',
    dataCleaning: 'Consolidated raw sales exports across branches, standardized date formats, removed duplicate transactions, and mapped inconsistent product category labels.',
    kpis: ['Revenue by branch', 'Month-over-month growth', 'Top & bottom 10 products', 'Average basket size'],
    insights: 'Identified two branches with declining basket size despite stable footfall, pointing to a merchandising rather than traffic problem.',
    tools: ['Power BI', 'DAX', 'Excel'],
  },
  {
    title: 'Household Energy Usage Analysis',
    businessProblem: 'Understanding how energy consumption patterns differ across household income tiers to support a renewable-energy access initiative.',
    dataCleaning: 'Cleaned time-series consumption logs, handled missing meter readings, and normalized usage per household size for fair comparison.',
    kpis: ['Average daily consumption', 'Peak usage hours', 'Cost per kWh by tier', 'Estimated solar offset potential'],
    insights: 'Lower-income households showed higher relative energy cost burden, reinforcing the case for tiered, accessible solar solutions.',
    tools: ['Power BI', 'SQL', 'Excel'],
  },
]

export const powerbiProjects = [
  {
    title: 'Retail Sales Performance Dashboard',
    description: 'An interactive Power BI dashboard tracking branch-level sales, product performance, and growth trends for a multi-location retailer.',
    image: '/images/retail-dashboard.jpg',
    tech: ['Power BI', 'DAX', 'Excel'],
    features: ['Branch comparison view', 'Dynamic date-range filtering', 'Product performance drill-down'],
  },
  {
    title: 'Household Energy Insights',
    description: 'A data analysis project examining household energy consumption across economic tiers to support renewable-energy planning.',
    tech: ['Power BI', 'SQL', 'Excel'],
    features: ['Consumption by income tier', 'Peak-hour usage patterns', 'Solar offset estimation model'],
  },
  {
    title: 'Student Performance Tracker',
    description: 'An academic dashboard visualizing coursework and exam performance trends to help identify students who may need early support.',
    tech: ['Power BI', 'DAX', 'MySQL'],
    features: ['Cohort performance trends', 'At-risk student flagging', 'Subject-level breakdowns'],
  },
]
