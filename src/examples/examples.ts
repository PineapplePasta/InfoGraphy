export interface Example {
  id: string
  name: string
  description: string
  userMessage: string
  slides: string
}

export const examples: Example[] = [
  {
    id: 'tech-evolution',
    name: 'Technology Evolution History',
    description: 'Showcasing the development of internet technologies',
    userMessage: 'Please generate a presentation on the history of internet technology evolution, covering key milestones from Web 1.0 to the AI era.',
    slides: `infographic list-row-horizontal-icon-arrow
data
  title Internet Technology Evolution
  desc Key milestones from Web 1.0 to the AI era
  items
    - time 1991
      label Web 1.0
      desc Tim Berners-Lee publishes the first website, starting the internet age
      icon mdi/web
    - time 2004
      label Web 2.0
      desc Social media and user-generated content become mainstream
      icon mdi/account-multiple
    - time 2007
      label Mobile Internet
      desc iPhone launch changes the world with smartphones
      icon mdi/cellphone
    - time 2015
      label Cloud Native Era
      desc Widespread use of containerization and microservices architecture
      icon mdi/cloud
    - time 2020
      label Low-Code Platforms
      desc Visual development lowers technical barriers
      icon mdi/application-brackets
    - time 2023
      label Large AI Models
      desc ChatGPT ignites the generative AI revolution
      icon mdi/brain
theme
  palette #3b82f6 #8b5cf6 #f97316`
  },
  {
    id: 'swot-analysis',
    name: 'SWOT Analysis',
    description: 'Strategic analysis framework',
    userMessage: 'Please generate a SWOT analysis slide for strategic planning.',
    slides: `infographic compare-swot
data
  title SWOT Analysis
  desc Strategic planning technique
  items
    - label Strengths
      desc Internal positive factors
      icon mdi/arm-flex
    - label Weaknesses
      desc Internal negative factors
      icon mdi/alert-circle-outline
    - label Opportunities
      desc External positive factors
      icon mdi/lightbulb-on-outline
    - label Threats
      desc External negative factors
      icon mdi/skull-outline
theme
  palette #10b981 #f59e0b #3b82f6 #ef4444`
  },
  {
    id: 'project-roadmap',
    name: 'Project Roadmap',
    description: 'Project phases and milestones',
    userMessage: 'Please generate a project roadmap showing key phases and timelines.',
    slides: `infographic sequence-roadmap-vertical-simple
data
  title Project Roadmap
  desc Key phases and milestones
  items
    - label Phase 1
      desc Q1 2024 - Requirements gathering
      icon mdi/clipboard-text-outline
    - label Phase 2
      desc Q2 2024 - UI/UX and Architecture
      icon mdi/pencil-ruler
    - label Phase 3
      desc Q3 2024 - Implementation
      icon mdi/code-tags
    - label Phase 4
      desc Q4 2024 - Go live
      icon mdi/rocket-launch
theme
  palette #8b5cf6 #06b6d4 #10b981 #f59e0b`
  },
  {
    id: 'market-share',
    name: 'Market Share',
    description: 'Market share analysis',
    userMessage: 'Please generate a market share analysis chart showing brand percentages.',
    slides: `infographic chart-pie-donut-plain-text
data
  title Market Share
  desc Global Smartphone Market 2023
  items
    - label Apple
      value 20
      desc Premium segment leader
    - label Samsung
      value 19
      desc Broad portfolio
    - label Xiaomi
      value 13
      desc Value champion
    - label Others
      value 48
      desc Diverse players
theme
  palette #3b82f6 #8b5cf6 #ec4899 #94a3b8`
  },
  {
    id: 'core-values',
    name: 'Core Values',
    description: 'Showcasing corporate culture',
    userMessage: 'Please generate a slide showing our core values.',
    slides: `infographic list-grid-badge-card
data
  title Core Values
  desc What drives our culture
  items
    - label Innovation
      desc Constantly pushing boundaries
      icon mdi/lightbulb
    - label Integrity
      desc Doing the right thing
      icon mdi/shield-check
    - label Teamwork
      desc Stronger together
      icon mdi/account-group
    - label Customer Focus
      desc Putting users first
      icon mdi/heart
theme
  palette #f97316 #10b981 #3b82f6 #ec4899`
  },
  {
    id: 'timeline-history',
    name: 'Historical Timeline',
    description: 'Company development history',
    userMessage: 'Please generate a timeline of our company history.',
    slides: `infographic sequence-color-snake-steps-horizontal-icon-line
data
  title Our Journey
  desc Company milestones over the years
  items
    - label 2015
      desc Company founded
      icon mdi/rocket
    - label 2017
      desc First major client
      icon mdi/handshake
    - label 2019
      desc Expanded to 3 countries
      icon mdi/earth
    - label 2021
      desc Reached 100 employees
      icon mdi/account-multiple
    - label 2023
      desc IPO successful
      icon mdi/chart-line
theme
  palette #06b6d4 #3b82f6 #8b5cf6 #ec4899 #f59e0b`
  },
  {
    id: 'process-flow',
    name: 'Process Flow',
    description: 'Business process overview',
    userMessage: 'Please generate a business process flow diagram showing the workflow.',
    slides: `infographic sequence-zigzag-steps-underline-text
data
  title Workflow Process
  desc Step by step guide
  items
    - label Plan
      desc Define objectives
      icon mdi/clipboard-text
    - label Design
      desc Create blueprint
      icon mdi/palette
    - label Build
      desc Develop solution
      icon mdi/hammer
    - label Test
      desc Quality check
      icon mdi/test-tube
    - label Deploy
      desc Go to production
      icon mdi/rocket-launch
theme
  palette #3b82f6 #06b6d4 #10b981 #f59e0b #ec4899`
  },
  {
    id: 'comparison',
    name: 'Comparison Analysis',
    description: 'Product or solution comparison',
    userMessage: 'Please generate a product comparison analysis chart.',
    slides: `infographic compare-binary-horizontal-badge-card-arrow
data
  title Product Comparison
  desc Feature by feature
  items
    - label Product A
      desc Basic features
      icon mdi/package-variant
    - label Product B
      desc Standard features
      icon mdi/package-variant-closed
    - label Product C
      desc Premium features
      icon mdi/star-circle
theme
  palette #3b82f6 #8b5cf6 #f59e0b`
  },
  {
    id: 'data-statistics',
    name: 'Data Statistics',
    description: 'Displaying key metrics',
    userMessage: 'Please generate a data statistics chart showing key business metrics.',
    slides: `infographic chart-bar-plain-text
data
  title Key Metrics
  desc Performance overview
  items
    - label Revenue
      value 850
      unit K
      icon mdi/currency-usd
    - label Users
      value 1200
      unit K
      icon mdi/account-group
    - label Orders
      value 4500
      unit 
      icon mdi/cart
    - label Growth
      value 35
      unit %
      icon mdi/trending-up
theme
  palette #10b981 #3b82f6 #f59e0b #ec4899`
  },
  {
    id: 'organization',
    name: 'Organization Chart',
    description: 'Team structure overview',
    userMessage: 'Please generate an organization chart.',
    slides: `infographic hierarchy-tree-tech-style-badge-card
data
  title Organization Structure
  desc Team hierarchy
  items
    - label CEO
      icon mdi/account-tie
      children
        - label CTO
          icon mdi/code-braces
        - label CMO
          icon mdi/bullhorn
        - label CFO
          icon mdi/cash
theme
  palette #3b82f6 #8b5cf6 #10b981 #f59e0b`
  },
  {
    id: 'growth-trend',
    name: 'Growth Trend',
    description: 'Line chart showing trends',
    userMessage: 'Please generate a sales growth trend line chart.',
    slides: `infographic chart-line-plain-text
data
  title Sales Growth Trend
  desc Monthly sales data for 2024
  items
    - label Jan
      value 120
      icon mdi/trending-up
    - label Feb
      value 150
      icon mdi/trending-up
    - label Mar
      value 180
      icon mdi/trending-up
    - label Apr
      value 220
      icon mdi/trending-up
    - label May
      value 280
      icon mdi/trending-up
    - label Jun
      value 350
      icon mdi/trending-up
theme
  palette #10b981 #3b82f6 #8b5cf6`
  },
  {
    id: 'circular-process',
    name: 'Circular Process',
    description: 'Circular cycle demonstration',
    userMessage: 'Please generate a product development circular process diagram.',
    slides: `infographic sequence-circular-simple
data
  title Product Development Cycle
  desc Iterative process for continuous improvement
  items
    - label Requirement Analysis
      desc Understand user needs
      icon mdi/book-open
    - label Product Design
      desc Create prototypes and design
      icon mdi/palette
    - label Development
      desc Write code to implement features
      icon mdi/code-braces
    - label Testing
      desc Quality assurance and fixes
      icon mdi/test-tube
    - label Deployment
      desc Deploy to production environment
      icon mdi/rocket-launch
theme
  palette #3b82f6 #06b6d4 #10b981 #ec4899 #f59e0b`
  },
  {
    id: 'product-compare',
    name: 'Product Comparison',
    description: 'Either-or comparison analysis',
    userMessage: 'Please generate a comparison analysis between two products.',
    slides: `infographic compare-binary-horizontal-simple-fold
data
  title Product Features Comparison
  desc Core functionality analysis
  items
    - label Product A
      desc The affordable choice
      icon mdi/star
    - label Product B
      desc The premium professional choice
      icon mdi/star-circle
theme
  palette #3b82f6 #8b5cf6`
  },
  {
    id: 'quadrant-analysis',
    name: 'Quadrant Analysis',
    description: 'Strategic matrix analysis',
    userMessage: 'Please generate a four-quadrant strategic analysis diagram.',
    slides: `infographic quadrant-quarter-simple-card
data
  title Strategic Quadrant Analysis
  desc Market opportunity assessment
  items
    - label High Growth - High Share
      desc Star Business
      icon mdi/star
    - label High Growth - Low Share
      desc Question Mark
      icon mdi/help-circle
    - label Low Growth - High Share
      desc Cash Cow
      icon mdi/cash
    - label Low Growth - Low Share
      desc Dog Business
      icon mdi/paw
theme
  palette #10b981 #3b82f6 #f59e0b #ef4444`
  },
  {
    id: 'column-chart',
    name: 'Column Chart',
    description: 'Data comparison display',
    userMessage: 'Please generate a quarterly performance comparison column chart.',
    slides: `infographic chart-column-simple
data
  title Quarterly Performance Comparison
  desc Performance across quarters in 2024
  items
    - label Q1
      value 450
      icon mdi/chart-line
    - label Q2
      value 580
      icon mdi/chart-line
    - label Q3
      value 720
      icon mdi/trending-up
    - label Q4
      value 890
      icon mdi/trending-up
theme
  palette #06b6d4 #10b981 #8b5cf6 #ec4899`
  },
  {
    id: 'pyramid-structure',
    name: 'Pyramid Structure',
    description: 'Hierarchical relationship display',
    userMessage: 'Please generate a needs pyramid structure diagram.',
    slides: `infographic sequence-pyramid-simple
data
  title User Needs Pyramid
  desc From basic to advanced needs
  items
    - label Security Needs
      desc The most fundamental guarantee
      icon mdi/shield-check
    - label Functional Needs
      desc Core feature implementation
      icon mdi/cog
    - label Usability
      desc Good user experience
      icon mdi/thumb-up
    - label Personalization
      desc Customized services
      icon mdi/account-circle
    - label Self actualization
      desc Maximizing user value
      icon mdi/star
theme
  palette #3b82f6 #8b5cf6 #f59e0b #ec4899 #ef4444`
  },
  {
    id: 'step-process',
    name: 'Step Process',
    description: 'Ascending step demonstration',
    userMessage: 'Please generate an ascending step process diagram.',
    slides: `infographic sequence-ascending-steps
data
  title Project Implementation Steps
  desc From planning to completion
  items
    - label Step 1
      desc Project Planning
      icon mdi/clipboard-text
    - label Step 2
      desc Resource Preparation
      icon mdi/package
    - label Step 3
      desc Execution
      icon mdi/play-circle
    - label Step 4
      desc Quality Check
      icon mdi/check-circle
    - label Step 5
      desc Project Delivery
      icon mdi/rocket
theme
  palette #06b6d4 #10b981 #3b82f6 #8b5cf6 #f59e0b`
  }
]
