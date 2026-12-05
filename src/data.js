export const navGroups = [
  { label: 'WORKSPACE', items: [
    ['Overview','/','LayoutDashboard'], ['Business intelligence','/intelligence','BrainCircuit'],
    ['Revenue analytics','/revenue','ChartNoAxesCombined'], ['Expense center','/expenses','Receipt'],
    ['Profit & forecast','/forecast','TrendingUp'], ['Decision simulator','/simulator','SlidersHorizontal']
  ]},
  { label: 'OPERATIONS', items: [
    ['Project control','/projects','BriefcaseBusiness'], ['Resource allocation','/resources','Boxes'],
    ['Client intelligence','/clients','UsersRound'], ['CRM pipeline','/crm','Workflow'],
    ['Team performance','/team','Users'], ['Workflow studio','/workflows','GitBranch'],
    ['Automation center','/automations','Zap']
  ]},
  { label: 'INSIGHTS', items: [
    ['Reports studio','/reports','FileChartColumn'],
    ['VORA AI assistant','/vora','Sparkles'], ['Settings','/settings','Settings']
  ]}
];

export const pageMeta = {
  '/': ['Good morning, Alex','Here is what is happening across your workspace today.','Overview'],
  '/intelligence':['Business intelligence','Understand the signals behind your business performance.','Intelligence'],
  '/revenue':['Revenue analytics','Explore income trends, sources and customer contribution.','Revenue'],
  '/expenses':['Expense center','Track spending and keep operational costs visible.','Expenses'],
  '/forecast':['Profit & forecast','Review profitability and model future performance.','Forecast'],
  '/simulator':['Decision simulator','Explore how business decisions could affect your numbers.','Simulator'],
  '/projects':['Project control','Keep delivery, ownership and project health in view.','Projects'],
  '/resources':['Resource allocation','See how capacity is distributed across your operation.','Resources'],
  '/clients':['Client intelligence','Understand relationships, value and account health.','Clients'],
  '/crm':['CRM pipeline','Move opportunities forward with a clear sales pipeline.','CRM'],
  '/team':['Team performance','Monitor team workload and delivery signals.','Team'],
  '/workflows':['Workflow studio','Map repeatable processes for consistent execution.','Workflows'],
  '/automations':['Automation center','Manage rules that reduce repetitive work.','Automations'],
  '/reports':['Reports studio','Build a useful view of the metrics that matter.','Reports'],
  '/vora':['Meet VORA AI','A built-in business knowledge assistant with 30 curated answers.','VORA AI'],
  '/settings':['Workspace settings','Personalize the way your workspace works.','Settings']
};

export const faq = [
{q:'How can I improve business profitability?',tags:['profit','profitability','margin','earnings'],a:'Start by separating revenue growth from cost control. Review gross margin by product or service, identify low-margin work, and compare delivery costs across clients. Set a monthly target, then track contribution margin and operating expenses together. Prioritize changes that improve margin without damaging customer experience.'},
{q:'How do I reduce operational costs?',tags:['operational costs','reduce costs','cut costs','expenses'],a:'Group expenses into fixed, variable and discretionary categories. Identify recurring costs with low usage, compare supplier terms, and map manual processes that consume staff time. Test one change at a time and monitor service quality alongside savings.'},
{q:'What is cash flow?',tags:['cash flow','cashflow'],a:'Cash flow is the movement of money into and out of a business over a period. Positive operating cash flow means core operations are bringing in more cash than they use. Forecast timing as well as totals, because profitable businesses can still face short-term cash pressure.'},
{q:'How can I attract more clients?',tags:['attract clients','get clients','new clients','acquire clients'],a:'Define a narrow ideal-customer profile, clarify the problem you solve, and build proof through case studies and useful content. Track leads by source, response time and conversion rate. Double down on channels that bring qualified customers rather than just traffic.'},
{q:'How do I improve conversion rates?',tags:['conversion','conversion rate'],a:'Find the step where prospects drop off. Make the value proposition clearer, reduce unnecessary form fields, respond quickly to enquiries and add relevant proof such as examples or testimonials. Compare conversion by channel and audience before changing the whole funnel.'},
{q:'How should I manage project deadlines?',tags:['deadlines','deadline','late project','schedule'],a:'Break deliverables into smaller milestones, assign one accountable owner to each, and make dependencies visible. Add realistic buffers for review and approval. Review risks weekly and raise blockers early instead of waiting until the final deadline.'},
{q:'How can I measure team productivity?',tags:['team productivity','productivity','team performance'],a:'Use a balanced set of measures: completed outcomes, cycle time, quality, reliability and workload sustainability. Avoid judging people by activity counts alone. Compare trends over time and discuss context with the team before drawing conclusions.'},
{q:'What is customer lifetime value?',tags:['lifetime value','clv','ltv'],a:'Customer lifetime value estimates the total value a customer may generate during the relationship. A simple model is average purchase value multiplied by purchase frequency and expected customer lifespan. Compare it with acquisition and service costs to understand account economics.'},
{q:'How do I create a business forecast?',tags:['forecast','forecasting','projection'],a:'Start with a baseline built from actual historical results. Document assumptions for volume, pricing, churn, costs and timing. Create base, optimistic and cautious scenarios, then update them as real results arrive. A forecast is a decision tool, not a promise.'},
{q:'How can I identify business risks?',tags:['business risks','risk','risks'],a:'Review risks across cash, customers, suppliers, people, operations, technology and compliance. For each risk, estimate likelihood and impact, assign an owner, and define an early warning signal plus a mitigation action. Revisit the register regularly.'},
{q:'How do I calculate profit margins?',tags:['profit margin','margin calculation','calculate margin'],a:'A common gross profit margin formula is (revenue minus cost of goods sold) divided by revenue, multiplied by 100. Net profit margin uses net profit instead. Be consistent about which costs are included when comparing periods or business lines.'},
{q:'How can I improve customer retention?',tags:['retention','keep customers','churn'],a:'Understand why customers leave by reviewing cancellations, support themes and usage patterns. Set an onboarding path, follow up after key milestones, resolve recurring friction and identify accounts whose engagement is falling. Measure retention by customer cohort.'},
{q:'How should I prioritize tasks?',tags:['prioritize','prioritise','prioritization','tasks'],a:'Prioritize tasks by business impact, urgency, effort and dependencies. Identify the few outcomes that matter most this week, then protect time for them. Make ownership and the definition of done clear so tasks do not remain indefinitely in progress.'},
{q:'What is ROI?',tags:['roi','return on investment'],a:'Return on investment compares the gain from an investment with its cost. A basic formula is (net gain divided by investment cost) multiplied by 100. State the time period and include relevant costs so comparisons are meaningful.'},
{q:'How can I optimize marketing expenses?',tags:['marketing expenses','marketing budget','ad spend'],a:'Connect spend to qualified leads, conversion, customer acquisition cost and customer value. Stop or revise campaigns that consistently underperform, but allow enough time and volume for a fair test. Track attribution assumptions and avoid optimizing only for clicks.'},
{q:'How do I manage multiple projects?',tags:['multiple projects','portfolio','project management'],a:'Use one portfolio view with owners, status, milestones, budget and risk. Limit work in progress, make dependencies visible and review resource conflicts regularly. Standardize reporting while allowing each project to keep its own delivery plan.'},
{q:'What are important business KPIs?',tags:['kpi','kpis','key performance indicators'],a:'Choose KPIs that connect to your strategy. Common examples include revenue growth, gross margin, cash runway, customer acquisition cost, retention, conversion rate, on-time delivery and customer satisfaction. Each KPI needs a clear definition, owner and review cadence.'},
{q:'How can I improve team collaboration?',tags:['collaboration','teamwork','communication'],a:'Agree on shared goals, clear decision owners and a reliable source of truth for work. Document decisions, make handoffs explicit and use focused check-ins to resolve blockers. Reduce duplicate tools and unnecessary meetings.'},
{q:'How do I set realistic business goals?',tags:['business goals','goal setting','objectives'],a:'Start with a measurable outcome and a defined time horizon. Check it against current capacity, historical performance and available resources. Break it into leading indicators and milestones, then review progress often enough to adjust the plan.'},
{q:'How can I analyze monthly performance?',tags:['monthly performance','monthly analysis','month'],a:'Compare actual results with the previous month, the same period last year and your target. Explain the largest variances, segment results by product or customer type, and connect numbers to operational causes. Finish with a short list of actions and owners.'},
{q:'What causes declining revenue?',tags:['declining revenue','revenue drop','sales decline'],a:'Potential causes include fewer leads, weaker conversion, lower average order value, customer churn, seasonality, pricing changes or delivery constraints. Break revenue into volume, price and mix, then inspect each segment to find the source of the change.'},
{q:'How do I manage business resources?',tags:['resources','resource management','capacity'],a:'List available people, time, budget and equipment, then compare capacity with committed demand. Assign resources according to priority and skills, keep some contingency for unexpected work and review allocation when project scope changes.'},
{q:'How can I improve sales performance?',tags:['sales performance','improve sales','sales'],a:'Define each stage of the sales process and measure conversion, time in stage, average deal size and win rate. Improve qualification, follow-up consistency and proposal clarity. Coach using real pipeline examples rather than relying only on aggregate targets.'},
{q:'What is a break-even point?',tags:['break even','break-even','breakeven'],a:'The break-even point is where total revenue equals total costs. In units, a basic formula is fixed costs divided by contribution per unit (selling price minus variable cost per unit). It helps estimate the sales volume needed to avoid an operating loss.'},
{q:'How do I evaluate project profitability?',tags:['project profitability','profitable project'],a:'Compare project revenue with direct labor, materials, external services and a fair share of overhead. Track scope changes and rework because they can quietly reduce margin. Review profitability at milestones, not only after delivery.'},
{q:'How can I reduce customer acquisition costs?',tags:['acquisition cost','cac','customer acquisition'],a:'Improve targeting, qualify leads earlier, strengthen referral and organic channels, and reduce friction in the conversion process. Calculate acquisition cost consistently across channels and compare it with customer value and payback period.'},
{q:'How do I create an effective workflow?',tags:['workflow','process','workflows'],a:'Start with the outcome and map the steps from trigger to completion. Identify owners, required inputs, decision points and exceptions. Remove unnecessary handoffs, document the standard path and test the workflow with the people who use it.'},
{q:'How can I identify growth opportunities?',tags:['growth opportunities','grow business','growth'],a:'Look for unmet customer needs, underserved segments, repeat purchase potential, adjacent services and operational capacity. Validate opportunities with customer conversations and small experiments before committing significant resources.'},
{q:'How should I manage business expenses?',tags:['manage expenses','business expenses','spending'],a:'Set categories and owners, record expenses consistently, reconcile regularly and compare actual spending with budget. Flag unusual changes early and distinguish one-off investments from recurring operating costs.'},
{q:'How do I make data-driven decisions?',tags:['data driven','data-driven','decisions','decision making'],a:'Define the decision first, then identify the smallest set of reliable metrics that can inform it. Check data quality, compare relevant time periods, state assumptions and consider alternative explanations. Use evidence alongside professional judgment, then measure the outcome.'}
];

export const initialData = {
  tasks: [
    {id:1,title:'Review Q4 acquisition plan',project:'Growth strategy',owner:'Alex Morgan',due:'Today',status:'In progress',priority:'High'},
    {id:2,title:'Approve onboarding flow',project:'Client portal',owner:'Mia Chen',due:'Tomorrow',status:'Review',priority:'Medium'},
    {id:3,title:'Prepare monthly report',project:'Operations',owner:'Noah Lee',due:'Dec 08',status:'To do',priority:'Low'}
  ],
  projects: [
    {id:1,name:'Customer portal redesign',client:'Northstar Co.',progress:78,status:'On track',due:'Dec 12',budget:24000},
    {id:2,name:'Growth analytics rollout',client:'Internal',progress:46,status:'At risk',due:'Dec 18',budget:18000},
    {id:3,name:'Operations refresh',client:'Meridian Labs',progress:92,status:'On track',due:'Dec 09',budget:12500}
  ],
  clients: [
    {id:1,name:'Northstar Co.',email:'hello@northstar.example',value:48500,status:'Active',health:'Strong'},
    {id:2,name:'Meridian Labs',email:'team@meridian.example',value:32700,status:'Active',health:'Healthy'},
    {id:3,name:'Juniper Studio',email:'ops@juniper.example',value:16800,status:'Prospect',health:'Needs attention'}
  ],
  expenses: [
    {id:1,name:'Software subscriptions',category:'Technology',amount:1240,date:'Dec 02'},
    {id:2,name:'Campaign production',category:'Marketing',amount:2850,date:'Dec 01'},
    {id:3,name:'Workspace services',category:'Operations',amount:960,date:'Nov 28'}
  ]
};
