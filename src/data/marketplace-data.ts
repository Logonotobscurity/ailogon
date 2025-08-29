
export type MarketplaceCategory = {
  value: string;
  label: string;
};

export type MarketplaceProduct = {
  id: string;
  name: string;
  description: string;
  category: string;
  industry?: string;
  tags: string[];
  isTrending?: boolean;
};

export const customMarketplaceCategories: MarketplaceCategory[] = [
    { value: 'automation-ops', label: 'Automation Ops' },
    { value: 'assistant-tools', label: 'Assistant Tools' },
    { value: 'process-mining', label: 'Process Mining' },
    { value: 'integration-services', label: 'Integration Services' },
    { value: 'agent-catalog', label: 'Agent Catalog' },
];

export const industryCategories: MarketplaceCategory[] = [
    { value: 'finance', label: 'Finance' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'retail', label: 'Retail' },
    { value: 'marketing', label: 'Marketing' },
];

export const marketplaceProducts: MarketplaceProduct[] = [
 // --- New placeholder agents (20) ---
 { id: 'ops-efficiency-optimizer', name: 'Ops Efficiency Optimizer', description: 'Detects process bottlenecks and suggests automations to improve throughput.', category: 'automation-ops', tags: ['Bottleneck Detection', 'Throughput', 'Automation Suggestions'], isTrending: true },
 { id: 'sales-enrichment-assistant', name: 'Sales Enrichment Assistant', description: 'Auto-enriches leads from public sources and prioritizes outreach.', category: 'assistant-tools', tags: ['Lead Enrichment', 'Scoring', 'Outreach'] },
 { id: 'bi-quickstart-analyst', name: 'BI Quickstart Analyst', description: 'Generates dashboards and KPIs from your CSV/DB with guided prompts.', category: 'agent-catalog', tags: ['Dashboarding', 'KPI', 'Guided Analysis'] },
 { id: 'customer-feedback-miner', name: 'Customer Feedback Miner', description: 'Clusters NPS/CSAT comments and recommends product improvements.', category: 'assistant-tools', tags: ['NLP', 'Clustering', 'Insights'] },
 { id: 'inventory-forecast-bot', name: 'Inventory Forecast Bot', description: 'Predicts stock requirements and flags supply risks.', category: 'automation-ops', tags: ['Forecasting', 'Supply Chain', 'Alerts'] },
 { id: 'policy-compliance-checker', name: 'Policy Compliance Checker', description: 'Scans processes and documents to highlight compliance gaps.', category: 'agent-catalog', tags: ['Compliance', 'Audit', 'Policy'] },
 { id: 'security-log-sentinel', name: 'Security Log Sentinel', description: 'Analyzes logs for anomalies and suggests actionable responses.', category: 'agent-catalog', tags: ['SIEM', 'Anomaly Detection', 'Response'] },
 { id: 'vendor-intake-orchestrator', name: 'Vendor Intake Orchestrator', description: 'Streamlines vendor onboarding and assessment workflows.', category: 'automation-ops', tags: ['Onboarding', 'Assessment', 'Workflow'] },
 { id: 'content-brief-generator', name: 'Content Brief Generator', description: 'Turns keywords into SEO-ready briefs with outline and references.', category: 'assistant-tools', tags: ['SEO', 'Brief', 'Content'] },
 { id: 'it-ops-auto-remediator', name: 'IT Ops Auto Remediator', description: 'Detects common infra issues and triggers pre-approved runbooks.', category: 'automation-ops', tags: ['Runbooks', 'Infra', 'Monitoring'] },
 { id: 'cost-optimization-advisor', name: 'Cost Optimization Advisor', description: 'Finds cloud/app waste and recommends savings actions.', category: 'assistant-tools', tags: ['FinOps', 'Savings', 'Recommendations'] },
 { id: 'contract-intelligence-agent', name: 'Contract Intelligence Agent', description: 'Extracts key terms from contracts and tracks obligations.', category: 'agent-catalog', tags: ['OCR', 'Extraction', 'Obligations'] },
 { id: 'recruiting-matcher', name: 'Recruiting Matcher', description: 'Matches candidates to roles and drafts outreach messages.', category: 'assistant-tools', tags: ['Matching', 'Outreach', 'HR'] },
 { id: 'support-auto-triage', name: 'Support Auto Triage', description: 'Routes tickets by intent, urgency and sentiment with summaries.', category: 'assistant-tools', tags: ['Routing', 'Summaries', 'Sentiment'] },
 { id: 'partner-program-manager', name: 'Partner Program Manager', description: 'Tracks partner leads, co-sell motions, and collateral requests.', category: 'automation-ops', tags: ['Partners', 'Pipeline', 'Enablement'] },
 { id: 'churn-prediction-analyst', name: 'Churn Prediction Analyst', description: 'Scores accounts at risk and suggests save plays.', category: 'agent-catalog', tags: ['Churn', 'Save Plays', 'Scoring'] },
 { id: 'finance-close-buddy', name: 'Finance Close Buddy', description: 'Automates close checklist and reconciliations.', category: 'automation-ops', tags: ['Close', 'Reconciliation', 'Checklists'] },
 { id: 'governance-drift-monitor', name: 'Governance Drift Monitor', description: 'Alerts on configuration drift vs. policy baselines.', category: 'agent-catalog', tags: ['Drift', 'Baseline', 'Alerts'] },
 { id: 'data-quality-guardian', name: 'Data Quality Guardian', description: 'Continuously checks data pipelines and flags quality issues.', category: 'process-mining', tags: ['DQ', 'Pipelines', 'Anomalies'] },
 { id: 'meeting-notes-synthesizer', name: 'Meeting Notes Synthesizer', description: 'Turns call recordings into action items and CRM updates.', category: 'assistant-tools', tags: ['Transcription', 'Actions', 'CRM'] },
 // --- End placeholders ---
 { id: 'hr-process-automation', name: 'HR Process Automation Accelerator', description: 'Automate HR workflows from onboarding to performance management.', category: 'automation-ops', tags: ['Employee Onboarding', 'Payroll Automation', 'Leave Management'] },
 { id: 'sap-integration-connector', name: 'SAP Integration Connector', description: 'Seamlessly integrate SAP systems with your automation infrastructure.', category: 'automation-ops', tags: ['ERP Integration', 'Data Synchronization', 'Business Process Automation'], isTrending: true },
 { id: 'aws-glue-etl', name: 'AWS Glue ETL Template', description: 'Build serverless ETL pipelines with AWS Glue for data integration.', category: 'automation-ops', tags: ['Data Integration', 'Serverless ETL', 'Cloud Data Processing'] },
 { id: 'document-processing-automation', name: 'Document Processing Automation Template', description: 'Automate document processing with OCR and intelligent data extraction.', category: 'automation-ops', tags: ['OCR', 'Document Classification', 'Data Extraction'] },
 { id: 'hyperscience-document', name: 'Hyperscience Document Automation Template', description: 'AI-powered document processing for claims and data extraction.', category: 'automation-ops', tags: ['AI Document Processing', 'Claims Automation', 'Data Extraction'] },
 { id: 'ai-automation-skill', name: 'AI Automation Skill Template', description: 'Build intelligent automation with machine learning capabilities.', category: 'automation-ops', tags: ['Machine Learning', 'Predictive Analytics', 'Task Automation'] },
 { id: 'blue-prism-ia', name: 'SS&C Blue Prism IA Template', description: 'Enterprise-grade intelligent automation platform for process optimization.', category: 'automation-ops', tags: ['Intelligent Automation', 'Process Optimization', 'RPA Governance'] },
 { id: 'business-process-bot', name: 'Business Process Automation Bot', description: 'Automate repetitive business processes with configurable bots.', category: 'automation-ops', tags: ['Workflow Automation', 'Task Management', 'Process Optimization'] },
 { id: 'automation-anywhere-enterprise', name: 'Automation Anywhere Enterprise Bot', description: 'Deploy enterprise-scale RPA with business rules and exception handling.', category: 'automation-ops', tags: ['Robotic Process Automation', 'Business Rules Engine', 'Exception Handling'] },
 { id: 'cloud-workflow-automation', name: 'Cloud Workflow Automation Template', description: 'Build cloud-native workflows with automated notifications and data sync.', category: 'automation-ops', tags: ['Cloud Integration', 'Data Sync', 'Automated Notifications'] },
 { id: 'azure-data-factory', name: 'Azure Data Factory Pipeline Template', description: 'Create data integration pipelines in the cloud with Azure.', category: 'automation-ops', tags: ['Cloud Data Orchestration', 'ETL Automation', 'Data Integration'] },
 { id: 'crm-workflow-automation', name: 'CRM Workflow Automation Template', description: 'Automate sales workflows from lead nurturing to pipeline management.', category: 'automation-ops', tags: ['Lead Nurturing', 'Customer Engagement', 'Sales Pipeline Management'] },
 { id: 'ecommerce-automation', name: 'E-commerce Automation Template', description: 'Streamline e-commerce operations from order processing to customer notifications.', category: 'automation-ops', industry: 'retail', tags: ['Order Processing', 'Inventory Management', 'Customer Notifications'] },
 { id: 'digital-worker-finance', name: 'Digital Worker for Finance', description: 'Deploy digital workers for financial process automation.', category: 'automation-ops', industry: 'finance', tags: ['Invoice Automation', 'Expense Management', 'Financial Reporting'] },
 { id: 'digital-worker-hr', name: 'Digital Worker for HR', description: 'Automate HR processes with intelligent digital workers.', category: 'automation-ops', industry: 'hr', tags: ['Recruitment Automation', 'Employee Data Management', 'Compliance Tracking'] },
 { id: 'aws-integration-automation', name: 'AWS Integration Automation Template', description: 'Build serverless automation workflows with AWS services.', category: 'automation-ops', tags: ['Cloud Service Integration', 'Data Migration', 'Serverless Automation'] },
 { id: 'streamsets-data-collector', name: 'StreamSets Data Collector Template', description: 'Build real-time data pipelines with monitoring capabilities.', category: 'automation-ops', tags: ['Real-Time Data Streaming', 'Pipeline Monitoring', 'Data Integration'] },

// Assistant Tools
 { id: 'clickup-task-automation', name: 'ClickUp Task Automation Template', description: 'Automate task assignment, deadline prediction, and team collaboration workflows.', category: 'assistant-tools', tags: ['Task Assignment', 'Deadline Prediction', 'Team Collaboration'] },
 { id: 'marketing-automation-workflow', name: 'Marketing Automation Workflow', description: 'Streamline marketing campaigns with automated email sequences and social scheduling.', category: 'assistant-tools', industry: 'marketing', tags: ['Campaign Management', 'Email Automation', 'Social Media Scheduling'], isTrending: true },
 { id: 'asana-workflow-automation', name: 'Asana Workflow Automation Template', description: 'Automate project tracking, task management, and team notifications in Asana.', category: 'assistant-tools', tags: ['Task Management', 'Notification Automation', 'Project Tracking'] },
 { id: 'business-optimization-automation', name: 'Business Optimization Automation Template', description: 'Optimize business operations with automated efficiency tracking and resource allocation.', category: 'assistant-tools', tags: ['Efficiency Improvement', 'Resource Allocation', 'Performance Tracking'] },
 { id: 'grammarly-writing-automation', name: 'Grammarly Writing Automation Template', description: 'Enhance content quality with automated grammar checking and tone analysis.', category: 'assistant-tools', tags: ['Grammar Checking', 'Tone Analysis', 'Content Enhancement'] },
 { id: 'social-media-automation-applet', name: 'Social Media Automation Applet', description: 'Schedule posts, curate content, and track engagement across social platforms.', category: 'assistant-tools', tags: ['Post Scheduling', 'Content Curation', 'Engagement Tracking'] },
 { id: 'taskade-productivity-template', name: 'Taskade Productivity Template', description: 'Collaborate on tasks with real-time updates and project management features.', category: 'assistant-tools', tags: ['Task Collaboration', 'Real-Time Updates', 'Project Management'] },
 { id: 'home-automation-applet', name: 'Home Automation Applet', description: 'Control smart devices, manage energy usage, and enhance home security.', category: 'assistant-tools', tags: ['Smart Device Control', 'Energy Management', 'Security Alerts'] },
 { id: 'work-productivity-automation', name: 'Work Productivity Automation Applet', description: 'Boost productivity with task prioritization, time tracking, and focus mode features.', category: 'assistant-tools', tags: ['Task Prioritization', 'Time Tracking', 'Focus Mode'] },
 { id: 'database-automation-template', name: 'Database Automation Template', description: 'Automate data entry, record management, and report generation tasks.', category: 'assistant-tools', tags: ['Data Entry Automation', 'Record Management', 'Report Generation'] },
 { id: 'notion-ai-notes-template', name: 'Notion AI Notes Template', description: 'Organize notes and tasks with AI-powered content creation and automation.', category: 'assistant-tools', tags: ['Note Automation', 'Task Organization', 'Content Creation'] },
 { id: 'productivity-automation-template', name: 'Productivity Automation Template', description: 'Streamline daily tasks with calendar integration and email management.', category: 'assistant-tools', tags: ['Task Automation', 'Calendar Integration', 'Email Management'] },
 { id: 'reclaim-ai-scheduling', name: 'Reclaim AI Scheduling Template', description: 'Optimize calendar with smart meeting scheduling and focus time management.', category: 'assistant-tools', tags: ['Calendar Optimization', 'Meeting Scheduling', 'Focus Time Management'] },
 { id: 'workflow-automation-template', name: 'Workflow Automation Template', description: 'Automate team processes with collaboration tools and file sharing integration.', category: 'assistant-tools', tags: ['Process Automation', 'Team Collaboration', 'File Sharing'] },
 { id: 'clockwise-scheduling-template', name: 'Clockwise Scheduling Template', description: 'Protect focus time and optimize meetings with intelligent calendar management.', category: 'assistant-tools', tags: ['Meeting Optimization', 'Focus Time Protection', 'Calendar Management'] },
 { id: 'community-workflow-automation', name: 'Community Workflow Automation Template', description: 'Engage community members with automated forum management and event scheduling.', category: 'assistant-tools', tags: ['User Engagement', 'Forum Management', 'Event Scheduling'] },
 { id: 'feedhive-social-media', name: 'FeedHive Social Media Template', description: 'Manage social media with AI-powered content suggestions and analytics.', category: 'assistant-tools', tags: ['Social Media Posting', 'Content Suggestions', 'Analytics Tracking'] },
 { id: 'business-blueprint-automation', name: 'Business Blueprint Automation Template', description: 'Plan and track business strategy with automated resource management.', category: 'assistant-tools', tags: ['Strategic Planning', 'Resource Management', 'Milestone Tracking'] },
 { id: 'airtable-data-automation', name: 'Airtable Data Automation Template', description: 'Organize data with automated workflows and integration actions.', category: 'assistant-tools', tags: ['Data Organization', 'Workflow Triggers', 'Integration Actions'] },
 { id: 'trengo-communication-template', name: 'Trengo Communication Template', description: 'Manage multi-channel communications with smart routing and engagement tools.', category: 'assistant-tools', tags: ['Multi-Channel Inbox', 'Smart Routing', 'Customer Engagement'] },

// Process Mining
 { id: 'apromore-process-mining', name: 'Apromore Process Mining Template', description: 'Visualize processes, identify bottlenecks, and integrate custom data sources.', category: 'process-mining', tags: ['Process Visualization', 'Bottleneck Identification', 'Custom Data Integration'] },
 { id: 'skan-ai-digital-twin', name: 'Skan AI Digital Twin Template', description: 'Create digital twins of processes with real-time insights and optimization.', category: 'process-mining', tags: ['Real-Time Insights', 'Human-System Integration', 'Process Optimization'] },
 { id: 'source-system-process', name: 'Source System Process Template', description: 'Integrate and analyze processes from multiple source systems.', category: 'process-mining', tags: ['Data Source Integration', 'Process Mapping', 'System Audit'] },
 { id: 'igrafx-process-optimization', name: 'iGrafx Process Optimization Template', description: 'Simulate processes and optimize workflows with analytics integration.', category: 'process-mining', tags: ['Process Simulation', 'Analytics Integration', 'Workflow Improvement'] },
 { id: 'actionable-process-blueprint', name: 'Actionable Process Blueprint', description: 'Transform process insights into actionable improvement plans.', category: 'process-mining', tags: ['Process Improvement', 'Automation Opportunities', 'KPI Tracking'] },
 { id: 'celonis-execution-management', name: 'Celonis Execution Management Template', description: 'Execute process improvements with data-driven decision making.', category: 'process-mining', tags: ['Process Execution', 'Performance Monitoring', 'Data-Driven Decisions'] },
 { id: 'process-connector-analysis', name: 'Process Connector Analysis Template', description: 'Analyze system integrations and data flows between process connectors.', category: 'process-mining', tags: ['System Integration', 'Data Flow Monitoring', 'Connector Performance'] },
 { id: 'minit-process-discovery', name: 'Minit Process Discovery Template', description: 'Discover and map processes with efficiency analysis and compliance tracking.', category: 'process-mining', tags: ['Process Mapping', 'Efficiency Analysis', 'Compliance Tracking'] },
 { id: 'use-case-process-template', name: 'Use Case Process Template', description: 'Industry-specific process analysis with benchmarking and best practices.', category: 'process-mining', tags: ['Industry-Specific Analysis', 'Process Benchmarking', 'Best Practices'] },
 { id: 'qpr-process-analyzer', name: 'QPR ProcessAnalyzer Template', description: 'Gain process insights with advanced visualization and performance tracking.', category: 'process-mining', tags: ['Process Insights', 'Visualization Tools', 'Performance Tracking'] },
 { id: 'data-transformation-process', name: 'Data Transformation Process Template', description: 'Transform and cleanse data for process mining with quality monitoring.', category: 'process-mining', tags: ['Data Cleansing', 'ETL Processes', 'Data Quality Monitoring'] },
 { id: 'signavio-process-intelligence', name: 'Signavio Process Intelligence Template', description: 'Detect bottlenecks and optimize processes with intelligent analytics.', category: 'process-mining', tags: ['Process Analytics', 'Bottleneck Detection', 'Optimization Insights'] },
 { id: 'process-data-extraction', name: 'Process Data Extraction Tool', description: 'Extract and analyze event logs for process mining inputs.', category: 'process-mining', tags: ['Log Analysis', 'Event Data Collection', 'Process Mining Input'] },
 { id: 'myinvenio-process-analysis', name: 'myInvenio Process Analysis Template', description: 'Simulate processes and optimize costs with workflow insights.', category: 'process-mining', tags: ['Process Simulation', 'Cost Optimization', 'Workflow Insights'] },
 { id: 'automation-opportunity-identification', name: 'Automation Opportunity Identification Template', description: 'Identify and prioritize automation opportunities with ROI analysis.', category: 'process-mining', tags: ['ROI Analysis', 'Automation Feasibility', 'Process Prioritization'] },
 { id: 'process-optimization-analysis', name: 'Process Optimization Analysis Template', description: 'Analyze processes for efficiency gains and resource optimization.', category: 'process-mining', tags: ['Efficiency Gains', 'Cost Reduction', 'Resource Allocation'] },
 { id: 'timeline-process-analysis', name: 'Timeline Process Analysis Tool', description: 'Analyze process timelines with event sequencing and duration tracking.', category: 'process-mining', tags: ['Event Sequencing', 'Duration Analysis', 'Process Visualization'] },
 { id: 'disco-process-mining', name: 'Disco Process Mining Template', description: 'Discover processes with performance analysis and visual mapping.', category: 'process-mining', tags: ['Process Discovery', 'Performance Analysis', 'Visual Mapping'] },
 { id: 'process-mining-insight', name: 'Process Mining Insight Template', description: 'Generate insights for decision support and continuous improvement.', category: 'process-mining', tags: ['Process Insights', 'Decision Support', 'Continuous Improvement'] },
 { id: 'logpickr-process-analytics', name: 'Logpickr Process Analytics Template', description: 'Real-time process monitoring with optimization and data integration.', category: 'process-mining', tags: ['Real-Time Monitoring', 'Process Optimization', 'Data Integration'] },

// Integration Services
 { id: 'informatica-ipaas', name: 'Informatica iPaaS Connector', description: 'Cloud Integration, Data Sync, Enterprise Connectivity.', category: 'integration-services', tags: ['Cloud Integration', 'Data Sync', 'Enterprise Connectivity'] },
 { id: 'crm-data-export', name: 'CRM Data Export Connector', description: 'Data Export, Reporting, Analytics Integration.', category: 'integration-services', tags: ['Data Export', 'Reporting', 'Analytics Integration'] },
 { id: 'ai-powered-automation-connector', name: 'AI-Powered Automation Connector', description: 'AI Integration, Automation, Decision Support.', category: 'integration-services', tags: ['AI Integration', 'Automation', 'Decision Support'] },
 { id: 'talend-integration', name: 'Talend Integration Connector', description: 'Data Integration, ETL Processes, Cloud Connectivity.', category: 'integration-services', tags: ['Data Integration', 'ETL Processes', 'Cloud Connectivity'] },
 { id: 'erp-system-connector', name: 'ERP System Connector', description: 'ERP Integration, Financial Data Sync, Inventory Management.', category: 'integration-services', tags: ['ERP Integration', 'Financial Data Sync', 'Inventory Management'] },
 { id: 'matillion-data', name: 'Matillion Data Connector', description: 'Cloud Data Integration, ETL Automation, Data Warehousing.', category: 'integration-services', tags: ['Cloud Data Integration', 'ETL Automation', 'Data Warehousing'] },
 { id: 'custom-integration', name: 'Custom Integration Connector', description: 'Custom API, Tailored Workflows, Flexible Integration.', category: 'integration-services', tags: ['Custom API', 'Tailored Workflows', 'Flexible Integration'] },
 { id: 'saas-application', name: 'SaaS Application Connector', description: 'Cloud App Integration, Data Sync, User Management.', category: 'integration-services', tags: ['Cloud App Integration', 'Data Sync', 'User Management'] },
 { id: 'database-integration', name: 'Database Integration Connector', description: 'SQL Integration, Data Warehousing, Real-Time Sync.', category: 'integration-services', tags: ['SQL Integration', 'Data Warehousing', 'Real-Time Sync'] },
 { id: 'fivetran-data-pipeline', name: 'Fivetran Data Pipeline Connector', description: 'Automated Data Sync, Cloud Integration, Data Warehousing.', category: 'integration-services', tags: ['Automated Data Sync', 'Cloud Integration', 'Data Warehousing'] },
 { id: 'community-built-connector', name: 'Community-Built Connector', description: 'Open-Source Integration, Custom Solutions, Community Support.', category: 'integration-services', tags: ['Open-Source Integration', 'Custom Solutions', 'Community Support'] },
 { id: 'data-source-integration', name: 'Data Source Integration Connector', description: 'Data Ingestion, ETL Processes, Data Pipeline Management.', category: 'integration-services', tags: ['Data Ingestion', 'ETL Processes', 'Data Pipeline Management'] },
 { id: 'secure-messaging', name: 'Secure Messaging Connector', description: 'Encrypted Communication, Secure Data Transfer, Compliance.', category: 'integration-services', tags: ['Encrypted Communication', 'Secure Data Transfer', 'Compliance'] },
 { id: 'workflow-automation-connector', name: 'Workflow Automation Connector', description: 'Task Automation, Process Orchestration, Event Triggers.', category: 'integration-services', tags: ['Task Automation', 'Process Orchestration', 'Event Triggers'] },
 { id: 'project-management-integration', name: 'Project Management Integration Connector', description: 'Task Sync, Milestone Tracking, Team Collaboration.', category: 'integration-services', tags: ['Task Sync', 'Milestone Tracking', 'Team Collaboration'] },
 { id: 'enterprise-integration', name: 'Enterprise Integration Connector', description: 'Large-Scale Integration, Multi-System Orchestration, API Management.', category: 'integration-services', tags: ['Large-Scale Integration', 'Multi-System Orchestration', 'API Management'] },
 { id: 'exalate-sync', name: 'Exalate Sync Connector', description: 'Cross-Platform Sync, ITSM Integration, Secure Data Transfer.', category: 'integration-services', tags: ['Cross-Platform Sync', 'ITSM Integration', 'Secure Data Transfer'] },
 { id: 'on-premise-system', name: 'On-Premise System Connector', description: 'Legacy System Integration, Data Migration, Hybrid Cloud.', category: 'integration-services', tags: ['Legacy System Integration', 'Data Migration', 'Hybrid Cloud'] },
 { id: 'cloud-business-app', name: 'Cloud Business App Connector', description: 'Cloud Service Integration, SaaS Management, User Provisioning.', category: 'integration-services', tags: ['Cloud Service Integration', 'SaaS Management', 'User Provisioning'] },
 { id: 'portable-long-tail', name: 'Portable Long-Tail Connector', description: 'Niche API Integration, Custom Data Sync, Flexible Connectivity.', category: 'integration-services', tags: ['Niche API Integration', 'Custom Data Sync', 'Flexible Connectivity'] },

// Agent Catalog
 { id: 'salesforce-agentforce', name: 'Salesforce Agentforce Sales Agent', description: 'Sales Automation, CRM Integration, Lead Management.', category: 'agent-catalog', tags: ['Sales Automation', 'CRM Integration', 'Lead Management'] },
 { id: 'data-analysis-ai', name: 'Data Analysis AI Agent', description: 'Data Insights, Predictive Analytics, Reporting Automation.', category: 'agent-catalog', tags: ['Data Insights', 'Predictive Analytics', 'Reporting Automation'] },
 { id: 'crm-ai-agent', name: 'CRM AI Agent', description: 'Customer Relationship Management, Lead Scoring, Sales Forecasting.', category: 'agent-catalog', tags: ['Customer Relationship Management', 'Lead Scoring', 'Sales Forecasting'] },
 { id: 'lindy-ai-meeting', name: 'Lindy AI Meeting Scheduler', description: 'Meeting Automation, Calendar Integration, Scheduling Efficiency.', category: 'agent-catalog', tags: ['Meeting Automation', 'Calendar Integration', 'Scheduling Efficiency'] },
 { id: 'workflow-automation-ai', name: 'Workflow Automation AI Agent', description: 'Process Automation, Task Scheduling, Resource Allocation.', category: 'agent-catalog', tags: ['Process Automation', 'Task Scheduling', 'Resource Allocation'] },
 { id: 'business-automation-ai', name: 'Business Automation AI Agent', description: 'Operational Efficiency, Process Optimization, Decision Support.', category: 'agent-catalog', tags: ['Operational Efficiency', 'Process Optimization', 'Decision Support'] },
 { id: 'marketing-ai-agent', name: 'Marketing AI Agent', description: 'Campaign Management, Audience Segmentation, Content Personalization.', category: 'agent-catalog', tags: ['Campaign Management', 'Audience Segmentation', 'Content Personalization'] },
 { id: 'data-extraction-ai', name: 'Data Extraction AI Agent', description: 'Document Parsing, Data Capture, Information Retrieval.', category: 'agent-catalog', tags: ['Document Parsing', 'Data Capture', 'Information Retrieval'] },
 { id: 'insurance-claims-ai', name: 'Insurance Claims AI Agent', description: 'Claims Processing, Fraud Detection, Policy Management.', category: 'agent-catalog', industry: 'insurance', tags: ['Claims Processing', 'Fraud Detection', 'Policy Management'] },
 { id: 'zendesk-ai-ticket', name: 'Zendesk AI Ticket Agent', description: 'Ticket Automation, Sentiment Analysis, Customer Support.', category: 'agent-catalog', tags: ['Ticket Automation', 'Sentiment Analysis', 'Customer Support'] },
 { id: 'property-management-ai', name: 'Property Management AI Agent', description: 'Lease Management, Maintenance Scheduling, Tenant Communication.', category: 'agent-catalog', industry: 'real-estate', tags: ['Lease Management', 'Maintenance Scheduling', 'Tenant Communication'] },
 { id: 'debt-collection-ai', name: 'Debt Collection AI Agent', description: 'Payment Reminders, Negotiation Support, Compliance Tracking.', category: 'agent-catalog', industry: 'finance', tags: ['Payment Reminders', 'Negotiation Support', 'Compliance Tracking'] },
 { id: 'decision-support-ai', name: 'Decision Support AI Agent', description: 'Business Intelligence, Scenario Analysis, Risk Assessment.', category: 'agent-catalog', tags: ['Business Intelligence', 'Scenario Analysis', 'Risk Assessment'] },
 { id: 'liveperson-conversational', name: 'LivePerson Conversational Agent', description: 'Omnichannel Messaging, Intent Recognition, Customer Engagement.', category: 'agent-catalog', tags: ['Omnichannel Messaging', 'Intent Recognition', 'Customer Engagement'] },
 { id: 'low-code-automation-ai', name: 'Low-Code Automation AI Agent', description: 'No-Code Development, Workflow Automation, User-Friendly Interface.', category: 'agent-catalog', tags: ['No-Code Development', 'Workflow Automation', 'User-Friendly Interface'] },
 { id: 'policy-management-ai', name: 'Policy Management AI Agent', description: 'Policy Compliance, Document Management, Approval Workflows.', category: 'agent-catalog', tags: ['Policy Compliance', 'Document Management', 'Approval Workflows'] },
 { id: 'maintenance-management-ai', name: 'Maintenance Management AI Agent', description: 'Preventive Maintenance, Asset Tracking, Work Order Automation.', category: 'agent-catalog', tags: ['Preventive Maintenance', 'Asset Tracking', 'Work Order Automation'] },
 { id: 'tenant-communication-ai', name: 'Tenant Communication AI Agent', description: 'Resident Engagement, Notification System, Feedback Collection.', category: 'agent-catalog', tags: ['Resident Engagement', 'Notification System', 'Feedback Collection'] },
 { id: 'partner-solution-ai', name: 'Partner Solution AI Agent', description: 'Collaborative Workflows, Partner Integration, Joint Venture Support.', category: 'agent-catalog', tags: ['Collaborative Workflows', 'Partner Integration', 'Joint Venture Support'] },
 { id: 'orby-ai-enterprise', name: 'Orby AI Enterprise Agent', description: 'Generative Process Automation, Workflow Efficiency, Scalable Deployment.', category: 'agent-catalog', tags: ['Generative Process Automation', 'Workflow Efficiency', 'Scalable Deployment'] },
 { id: 'logon-strategic-intelligence-agent', name: 'LOG_ON Strategic Intelligence Agent', description: 'Conversational, autonomous agent for business strategy and opportunity identification.', category: 'agent-catalog', tags: ['Strategic AI', 'Business Intelligence', 'Opportunity Identification', 'Conversational Agent'] },
 { id: 'ai-marketing-campaign-agent', name: 'AI Marketing Campaign Agent', description: 'Develops and optimizes marketing campaigns using advanced AI algorithms.', category: 'agent-catalog', tags: ['Marketing Automation', 'Campaign Optimization', 'AI Marketing'] }
];
