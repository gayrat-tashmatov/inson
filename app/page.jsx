'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Globe, MapPin, Clock, Users, TrendingUp, Shield, AlertTriangle,
  ChevronRight, ArrowRight, ArrowDown, Camera, QrCode, Wifi, WifiOff,
  CheckCircle2, Circle, FileText, Map as MapIcon, Activity, Bell,
  Calendar, Navigation, Mic, Eye, Lock, Database, Cpu, BookOpen,
  Phone, Home, ClipboardCheck, RefreshCw, Menu, X, Settings,
  ChevronDown, BarChart3, FileCheck, Briefcase, UserCheck, Layers,
  Workflow, Target, Microscope, Compass, Smartphone, Monitor,
  Building2, GraduationCap, CreditCard, Network, Banknote, PenLine
} from 'lucide-react';

// ============================================================
// THEME
// ============================================================
const C = {
  bg: '#F6F2E8',
  bgAlt: '#FFFFFF',
  bgWarm: '#EFE9DA',
  bgDark: '#0A1628',
  bgDarker: '#050B16',
  bgDarkAlt: '#101F36',
  ink: '#0F1A2E',
  ink2: '#1F2A3D',
  inkMuted: '#5C6577',
  inkLight: '#8A93A4',
  border: '#DDD6C4',
  borderDark: '#1F2A3D',
  borderSoft: '#E8E2D2',
  accent: '#B8842A',
  accentBright: '#D4A857',
  accentSoft: '#F2DFB6',
  success: '#2D6A4F',
  successSoft: '#D4E5DB',
  warning: '#BC4749',
  warningSoft: '#F5DCDC',
  info: '#3D6BB3',
  infoSoft: '#DCE5F2',
};

const F = {
  display: '"Fraunces", "Cormorant Garamond", "Times New Roman", serif',
  body: '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", monospace',
};

// Uzbekistan simplified silhouette (viewBox 0 0 100 80)
const UZ_PATH =
  'M 8 24 L 6 17 L 10 11 L 16 7 L 22 5 L 28 5 L 33 8 L 35 14 L 39 10 L 44 7 L 50 6 L 56 6 L 62 7 L 68 8 L 73 9 L 76 7 L 80 6 L 85 8 L 90 12 L 94 17 L 95 23 L 92 29 L 88 32 L 83 32 L 78 35 L 72 37 L 67 39 L 62 41 L 57 44 L 52 48 L 50 52 L 51 59 L 53 66 L 57 72 L 60 77 L 56 78 L 52 74 L 49 69 L 47 62 L 46 55 L 43 51 L 38 52 L 33 51 L 28 49 L 24 46 L 20 42 L 17 37 L 14 33 L 11 29 Z';

// ============================================================
// I18N
// ============================================================
const T = {
  en: {
    nav: {
      sections: ['Problem', 'AS-IS', 'TO-BE', 'Mobile', 'Dashboard', 'Architecture', 'Roadmap', 'Methods'],
      lang: 'RU',
    },
    hero: {
      tag: 'INSON · NASP · WORLD BANK — CONCEPTUAL PROTOTYPE',
      title1: 'Making the',
      title2: 'invisible work',
      title3: 'visible.',
      lede:
        'Three of five categories of social workers\' daily work — paperwork, field visits, and organizational coordination — currently leave no digital trace. This prototype shows how a Senior Business Analyst & Service Designer would re-design the operating model end-to-end.',
      cta: 'Explore the approach',
      author: 'Prepared by',
      role: 'Senior Business Analyst & Service Designer · Individual Consultant Application',
      stats: [
        { n: '12,000+', l: 'social workers across mahalla' },
        { n: '120+', l: 'service types delivered' },
        { n: '3 of 5', l: 'work categories not yet digitized' },
        { n: 'US$ 102M', l: 'World Bank financing' },
      ],
      meta: 'In response to ToR ref. UZ-INSON-CS-IC-1.1.3.1 — Senior Business Analyst / Service Designer (Monitoring & Digitalization of Social Services Workflows).',
    },
    problem: {
      number: '01',
      kicker: 'The Diagnosis',
      title: 'What gets measured today — and what does not.',
      lede:
        '"Inson" Centers operate at district level, with social workers reaching beneficiaries through the mahalla network. Five official categories of duty exist on paper. Only two of them are visible to information systems.',
      categories: [
        { id: 1, name: 'Application processing', status: 'tracked', note: 'Captured in existing IS' },
        { id: 2, name: 'Consultations', status: 'tracked', note: 'Captured in existing IS' },
        { id: 3, name: 'Paper-based administrative work', status: 'invisible', note: 'Documents, referrals, decisions, reports' },
        { id: 4, name: 'Field work', status: 'invisible', note: 'Home visits, monitoring, court hearings, outreach' },
        { id: 5, name: 'Organizational activities', status: 'invisible', note: 'Meetings, coordination, training, reporting' },
      ],
      consequence: 'Consequence',
      consequenceText:
        'No reliable workload data. No quality KPIs for fieldwork. No traceability of decisions. Performance evaluation depends on self-reporting and managerial intuition.',
    },
    asis: {
      number: '02',
      kicker: 'AS-IS — Today\'s Reality',
      title: 'The same home visit, as it happens today.',
      lede:
        'Before redesign, we have to see clearly. The scenario below — a social worker visiting a vulnerable elderly beneficiary — is reconstructed from the same five-lane structure as the TO-BE blueprint. Empty cells are not stylistic; they reflect what the system simply does not capture.',
      sceneLabel: 'Field reconstruction · indicative',
      cells: {
        '1-citizen': { text: 'Receives phone call about visit', icon: 'Phone', tone: 'neutral' },
        '2-citizen': { text: 'Worker arrives — verbal greeting', icon: 'Home', tone: 'neutral' },
        '3-citizen': { text: 'Shares needs verbally', icon: 'Users', tone: 'neutral' },
        '4-citizen': { text: 'Signs paper form, no copy retained', icon: 'PenLine', tone: 'warn' },
        '5-citizen': { text: 'No follow-up summary', icon: 'XIcon', tone: 'gap' },
        '1-frontstage': { text: 'Phone call from supervisor — no record', icon: 'Phone', tone: 'warn' },
        '2-frontstage': { text: 'Travel by memory; time not tracked', icon: 'Compass', tone: 'warn' },
        '3-frontstage': { text: 'Paper assessment; legibility issues', icon: 'FileText', tone: 'warn' },
        '4-frontstage': { text: 'Photos optional, on personal phone', icon: 'Camera', tone: 'warn' },
        '5-frontstage': { text: 'Returns to office; types report later', icon: 'Clock', tone: 'warn' },
        '1-backstage': { text: 'No system action', icon: 'XIcon', tone: 'gap' },
        '2-backstage': { text: 'No GPS, no validation', icon: 'XIcon', tone: 'gap' },
        '3-backstage': { text: 'No structured data', icon: 'XIcon', tone: 'gap' },
        '4-backstage': { text: 'Evidence scattered, unmanaged', icon: 'XIcon', tone: 'gap' },
        '5-backstage': { text: 'Manual data entry into Excel', icon: 'FileText', tone: 'warn' },
        '1-support': { text: 'Tasks via WhatsApp / phone', icon: 'Phone', tone: 'warn' },
        '2-support': { text: 'No real-time visibility', icon: 'XIcon', tone: 'gap' },
        '3-support': { text: 'No quality oversight', icon: 'XIcon', tone: 'gap' },
        '4-support': { text: 'No retention policy', icon: 'XIcon', tone: 'gap' },
        '5-support': { text: 'Monthly report compiled by hand', icon: 'FileText', tone: 'warn' },
        '1-evidence': { text: '—', icon: 'XIcon', tone: 'gap' },
        '2-evidence': { text: '—', icon: 'XIcon', tone: 'gap' },
        '3-evidence': { text: 'Paper form, often lost', icon: 'FileText', tone: 'warn' },
        '4-evidence': { text: 'Personal devices', icon: 'Smartphone', tone: 'warn' },
        '5-evidence': { text: 'Excel file, weekly', icon: 'BarChart3', tone: 'warn' },
      },
      gapsTitle: 'Five systemic gaps',
      gapsSub: 'Indicative figures from comparable digitalization audits in the region (Moldova SIAAS, Georgia SSA, Kazakhstan SP MIS). Will be quantified precisely in the AS-IS Report (Deliverable II).',
      gaps: [
        { n: '~70%', t: 'of fieldwork time', d: 'is not captured in any information system today.' },
        { n: '0', t: 'GPS / photo evidence', d: 'is retained for 3 of 5 task categories.' },
        { n: '4–8 h', t: 'reporting lag', d: 'between visit and data entry — retrospective bias unavoidable.' },
        { n: '100%', t: 'supervisor visibility', d: 'depends on self-reporting; no objective verification.' },
        { n: '2 / 5', t: 'task categories', d: 'have any quality KPIs at all; the rest are invisible.' },
      ],
      bridge: 'The redesign starts here.',
    },
    blueprint: {
      number: '03',
      kicker: 'TO-BE Service Blueprint',
      title: 'Home visit to a vulnerable elderly beneficiary.',
      lede:
        'A service blueprint maps people, processes, technology, and evidence simultaneously. This is the most-frequent field scenario — re-designed for full digital traceability while preserving the human judgement of the social worker.',
      legend: 'Click any cell to see methodology notes',
      lanes: [
        { id: 'citizen', name: 'Citizen Experience', sub: 'Frontstage of need' },
        { id: 'frontstage', name: 'Social Worker', sub: 'Visible actions' },
        { id: 'backstage', name: 'System & Backend', sub: 'Hidden orchestration' },
        { id: 'support', name: 'Support Processes', sub: 'Supervisor, IT, integrations' },
        { id: 'evidence', name: 'Evidence Captured', sub: 'Digital artifacts' },
      ],
      steps: [
        { id: 1, name: 'Task Assignment', time: 'T-1 day' },
        { id: 2, name: 'Travel & Arrival', time: 'T+0' },
        { id: 3, name: 'Engagement', time: '~45 min' },
        { id: 4, name: 'Evidence Capture', time: 'In-context' },
        { id: 5, name: 'Sync & Review', time: 'Same day' },
      ],
      cells: {
        '1-citizen': { text: 'Awaits scheduled visit', icon: 'Clock' },
        '2-citizen': { text: 'Receives worker at home', icon: 'Home' },
        '3-citizen': { text: 'Shares needs, signs consent', icon: 'UserCheck' },
        '4-citizen': { text: 'Confirms visit (signature/QR)', icon: 'CheckCircle2' },
        '5-citizen': { text: 'Receives follow-up summary', icon: 'FileText' },
        '1-frontstage': { text: 'Reviews task on mobile, plans route', icon: 'Calendar' },
        '2-frontstage': { text: 'GPS check-in at arrival', icon: 'MapPin' },
        '3-frontstage': { text: 'Conducts assessment via smart form', icon: 'ClipboardCheck' },
        '4-frontstage': { text: 'Captures photos / voice notes', icon: 'Camera' },
        '5-frontstage': { text: 'Submits report, syncs offline queue', icon: 'RefreshCw' },
        '1-backstage': { text: 'Auto-assigns by district + workload rules', icon: 'Cpu' },
        '2-backstage': { text: 'Validates GPS within 100m of beneficiary address', icon: 'Shield' },
        '3-backstage': { text: 'Conditional logic shapes form by case type', icon: 'Workflow' },
        '4-backstage': { text: 'Stores encrypted artifacts with metadata', icon: 'Lock' },
        '5-backstage': { text: 'Triggers supervisor review queue', icon: 'Bell' },
        '1-support': { text: 'Supervisor approves day-plan', icon: 'UserCheck' },
        '2-support': { text: 'Integration with mahalla registry (mahalla.uz)', icon: 'Database' },
        '3-support': { text: 'Reference to e-Notarius for legal documents', icon: 'FileCheck' },
        '4-support': { text: 'Audit log of every modification', icon: 'Eye' },
        '5-support': { text: 'Human-in-the-loop review of any flag', icon: 'Shield' },
        '1-evidence': { text: 'Task ID, planned route, ETA', icon: 'Compass' },
        '2-evidence': { text: 'GPS pin + timestamp + QR confirmation', icon: 'QrCode' },
        '3-evidence': { text: 'Structured assessment data', icon: 'Database' },
        '4-evidence': { text: 'Geotagged photos, voice transcript', icon: 'Camera' },
        '5-evidence': { text: 'Service record, KPI deltas, audit trail', icon: 'FileCheck' },
      },
      principleTitle: 'Methodology note',
      principles: [
        { t: 'Lynn Shostack service blueprint (1984) — adapted', d: 'Five lanes, with explicit Evidence row capturing every digital artifact for traceability.' },
        { t: 'IFSW + UNICEF case-management standards', d: 'Intake → assessment → planning → intervention → monitoring → closure aligned with international social work practice.' },
        { t: 'World Bank Sourcebook on SP Delivery Systems (2020)', d: 'Outreach, intake, assessment, enrollment, monitoring stages mapped to the delivery chain.' },
        { t: 'UK GDS Service Standard', d: 'Field-tested patterns for end-to-end public-service redesign and accessibility.' },
      ],
    },
    mobile: {
      number: '04',
      kicker: 'In Hand',
      title: 'Mobile app for the social worker.',
      lede:
        'Designed offline-first for mahalla conditions. Every task — visit, document, meeting — produces verifiable evidence without adding bureaucratic burden on the worker. Built around four flagship screens.',
      screens: [
        {
          title: 'Today\'s Plan',
          sub: 'Visits · Documents · Meetings',
          chip: 'Day-view',
          desc:
            'Auto-prioritized by urgency, geographic clustering, and supervisor approvals. Travel time estimated and counted toward workload.',
          tags: ['Geographic clustering', 'Auto-priority', 'Supervisor sign-off'],
        },
        {
          title: 'Active Visit · GPS Check-in',
          sub: 'Home of M. K. · 67y · low-income elderly',
          chip: 'Live',
          desc:
            'GPS validates arrival at the registered address (±100m). Optional QR sticker at home confirms identity. Time-stamped automatically — no manual entry.',
          tags: ['GPS ±100m', 'QR confirmation', 'Tamper-resistant timestamp'],
        },
        {
          title: 'Smart Assessment Form',
          sub: 'Adapted to case type · Russian / Uzbek',
          chip: 'Adaptive',
          desc:
            'Conditional logic shows only relevant questions. Voice-to-text supports field conditions. Photographic evidence attached inline. Validated against case-management standards.',
          tags: ['Conditional logic', 'Voice-to-text', 'In-line photo evidence'],
        },
        {
          title: 'Sync · Offline Queue',
          sub: 'Awaiting connectivity · 3 items pending',
          chip: 'Offline-first',
          desc:
            'All work is captured locally and synced when network returns — fundamental for rural mahalla. Status is transparent to both worker and supervisor.',
          tags: ['Offline-first', 'Conflict-free sync', 'Battery-aware'],
        },
      ],
      principles: 'Design principles',
      principlesList: [
        'Offline-first — never blocks the worker',
        'No double-entry — data captured once, surfaced everywhere',
        'Voice + photo as first-class inputs',
        'Russian, Uzbek (Latin & Cyrillic) localization',
        'Accessibility-aware (WCAG 2.1 AA target)',
      ],
    },
    dashboard: {
      number: '05',
      kicker: 'Supervisor & Manager View',
      title: 'Workload, quality, and exceptions — at a glance.',
      lede:
        'Supervisors see what was hidden before: where workers are, how long fieldwork takes, where quality is slipping, and which alerts need a human review. Every metric links back to underlying evidence — full traceability.',
      kpis: [
        { v: '247', l: 'Active in field now', d: 'across 14 districts', tone: 'info' },
        { v: '1,840', l: 'Visits today', d: '+12% vs. weekly avg', tone: 'success' },
        { v: '38m', l: 'Avg engagement time', d: 'within target band', tone: 'info' },
        { v: '94.2%', l: 'Quality checklist score', d: 'of 1,840 visits', tone: 'success' },
        { v: '12', l: 'Pending human review', d: 'auto-flagged for verification', tone: 'warning' },
      ],
      chartTitle: 'Workload distribution by category — past 7 days',
      chartLegend: ['Applications', 'Consultations', 'Paper work', 'Fieldwork', 'Organizational'],
      mapTitle: 'Live coverage by region',
      mapSub: 'Circle size = active visits · color = workload index',
      alertsTitle: 'Alerts requiring human review',
      alertsSub: 'Decision-support only — no automated action',
      alerts: [
        { sev: 'mid', t: 'GPS variance > 100m at 3 visits today', d: 'Worker B-227 · district Yangihayot', action: 'Review' },
        { sev: 'low', t: 'Average engagement below band (22m)', d: 'Worker A-104 · 4 visits this morning', action: 'Review' },
        { sev: 'high', t: 'Missing evidence for case #SC-9034', d: 'Submitted yesterday · no photo, no signature', action: 'Review' },
      ],
      hitlTitle: 'Human-in-the-loop',
      hitlText:
        'Every alert is a question for a person, not an instruction for the system. No worker is sanctioned, and no citizen receives or loses a benefit on the basis of an automated indicator alone.',
      regions: [
        { name: 'Tashkent City', abbr: 'TSH', x: 76, y: 28, size: 32, intensity: 0.85 },
        { name: 'Tashkent Region', abbr: '', x: 79, y: 24, size: 24, intensity: 0.72 },
        { name: 'Samarkand', abbr: 'SMR', x: 56, y: 42, size: 24, intensity: 0.68 },
        { name: 'Bukhara', abbr: 'BUH', x: 35, y: 48, size: 20, intensity: 0.55 },
        { name: 'Khorezm', abbr: '', x: 18, y: 38, size: 14, intensity: 0.42 },
        { name: 'Karakalpakstan', abbr: 'KKP', x: 18, y: 18, size: 18, intensity: 0.38 },
        { name: 'Andijan', abbr: 'AND', x: 91, y: 28, size: 22, intensity: 0.78 },
        { name: 'Fergana', abbr: 'FRG', x: 88, y: 32, size: 22, intensity: 0.81 },
        { name: 'Namangan', abbr: 'NMN', x: 86, y: 24, size: 18, intensity: 0.66 },
        { name: 'Kashkadarya', abbr: '', x: 50, y: 58, size: 16, intensity: 0.48 },
        { name: 'Surkhandarya', abbr: '', x: 55, y: 70, size: 12, intensity: 0.34 },
        { name: 'Navoi', abbr: '', x: 42, y: 40, size: 13, intensity: 0.39 },
        { name: 'Jizzakh', abbr: '', x: 64, y: 36, size: 12, intensity: 0.41 },
        { name: 'Sirdaryo', abbr: '', x: 70, y: 32, size: 11, intensity: 0.36 },
      ],
    },
    architecture: {
      number: '06',
      kicker: 'System Architecture',
      title: 'Fifteen modules, four layers, one platform.',
      lede:
        'The ToR enumerates fifteen modules. Listed in sequence, they overwhelm. Grouped by responsibility — channels, services, operations, integrations — they form a coherent reference architecture, API-first, modular, and mappable to the World Bank delivery-chain model.',
      layers: [
        { n: 'L1', name: 'Channels', sub: 'User-facing surfaces',
          modules: [
            { i: 'Smartphone', t: 'Mobile App', d: 'Social worker, offline-first' },
            { i: 'Monitor', t: 'Web · Worker', d: 'Office-day work' },
            { i: 'Monitor', t: 'Web · Supervisor', d: 'Workload, quality, reviews' },
            { i: 'Monitor', t: 'Web · Operator', d: 'Citizen-facing intake' },
            { i: 'BarChart3', t: 'Analytics Portal', d: 'Cross-program insights' },
          ] },
        { n: 'L2', name: 'Core Services', sub: 'Domain logic',
          modules: [
            { i: 'Briefcase', t: 'E-Case Management', d: 'Intake → closure' },
            { i: 'ClipboardCheck', t: 'Task Management', d: 'Assignment, priority' },
            { i: 'FileText', t: 'Document Management', d: 'Templates, e-signature' },
            { i: 'Bell', t: 'Situational Mgmt', d: 'Crisis, escalation' },
            { i: 'Users', t: 'Citizen CRM', d: 'Profile, history' },
          ] },
        { n: 'L3', name: 'Operational Platforms', sub: 'Cross-cutting capabilities',
          modules: [
            { i: 'Target', t: 'KPI Platform', d: 'Definition, calculation' },
            { i: 'Navigation', t: 'Tracking', d: 'Field activity, GPS, time' },
            { i: 'Activity', t: 'Monitoring', d: 'Quality, exceptions' },
            { i: 'Building2', t: 'ERP', d: 'Resources, HR support' },
            { i: 'GraduationCap', t: 'E-Learning', d: 'Worker capacity' },
          ] },
        { n: 'L4', name: 'Data & Integrations', sub: 'External systems via API gateway',
          modules: [
            { i: 'IdCard', t: 'OneID', d: 'National identity' },
            { i: 'Building2', t: 'Mahalla Registry', d: 'mahalla.uz' },
            { i: 'FileCheck', t: 'e-Notarius', d: 'Legal documents' },
            { i: 'Network', t: 'MyGov.uz', d: 'Government services' },
            { i: 'Banknote', t: 'Bank ID / NCB', d: 'Payments' },
            { i: 'Database', t: 'Pension Fund DB', d: 'Benefit eligibility' },
          ] },
      ],
      principlesTitle: 'Architectural principles',
      principles: [
        { t: 'API-first', d: 'Every module exposes a versioned REST/GraphQL contract. No direct database coupling between modules.' },
        { t: 'Layered, not monolithic', d: 'A change in one channel does not propagate down the stack; data semantics are owned by core services.' },
        { t: 'Human-in-the-loop by design', d: 'Automated indicators surface in dashboards as questions, not instructions. The architecture enforces this.' },
        { t: 'Data sovereignty', d: 'Personal data resides on government infrastructure; cross-border transfer is a deliberate, documented decision.' },
        { t: 'Auditability end-to-end', d: 'Every read and write is logged with actor, purpose, and time. Logs are queryable but immutable.' },
        { t: 'Open standards, not vendor lock', d: 'OpenAPI 3, OAuth 2.0, FHIR-compatible where applicable, BPMN 2.0 for processes.' },
      ],
    },
    roadmap: {
      number: '07',
      kicker: 'Delivery & Governance',
      title: 'Eighteen to twenty-two weeks. Six deliverables. One annex.',
      lede:
        'Sequenced to ToR §4. Each phase produces a discrete artifact, externally reviewable, with explicit acceptance criteria.',
      phases: [
        {
          n: 'I',
          weeks: 'W 0–2',
          title: 'Inception & Work Plan',
          deliverable: 'Inception Report',
          methods: 'Stakeholder mapping · ToR clarification · risk register',
        },
        {
          n: 'II',
          weeks: 'W 2–4',
          title: 'AS-IS Analysis',
          deliverable: 'AS-IS Process Report',
          methods: '20+ interviews · field shadowing · BPMN 2.0 maps · pain-point heatmap',
        },
        {
          n: 'III',
          weeks: 'W 4–8',
          title: 'TO-BE Design',
          deliverable: 'Service Design Blueprint',
          methods: 'Service blueprints (5 lanes) · user journeys · workshop validation',
        },
        {
          n: 'IV',
          weeks: 'W 8–14',
          title: 'FRS + Data & KPI Framework',
          deliverable: 'Functional Requirements + KPI Library',
          methods: 'User stories · ER diagrams · KPI catalogue · NFRs · API contracts',
        },
        {
          n: 'V',
          weeks: 'W 14–18',
          title: 'Vendor ToR',
          deliverable: 'Procurement-ready ToR',
          methods: 'Acceptance criteria · phasing · architecture spec · evaluation matrix',
        },
        {
          n: 'VI',
          weeks: 'W 18–22',
          title: 'Development Support',
          deliverable: 'PM & Troubleshooting',
          methods: 'Sprint reviews · UAT support · vendor steering · go-live readiness',
        },
      ],
      annexTitle: 'AI Readiness & Data Governance Annex',
      annexText:
        'Beyond the six deliverables, a standalone annex documents data inventory, indicator definitions, data-quality thresholds, and governance requirements for any future use of analytical or predictive features.',
      raiTitle: 'Responsible-use principles — embedded by design',
      raiSub: 'Aligned with OECD AI Principles, EU AI Act (high-risk classification of social-protection systems), and World Bank guidance for AI in government.',
      rai: [
        { t: 'Decision support, not replacement', d: 'Analytical features assist professional judgement; they never substitute it.' },
        { t: 'Human-in-the-loop verification', d: 'Every flag, alert, or recommendation requires a person to act.' },
        { t: 'No automated eligibility', d: 'The system never determines, alone, who receives or loses a benefit.' },
        { t: 'Purpose limitation', d: 'GPS, photos, timestamps used only for confirming service delivery — not for staff scoring.' },
        { t: 'Audit logging & traceability', d: 'Every access, modification, and automated indicator is logged and reviewable.' },
        { t: 'No personal data for ML training', d: 'Without explicit NASP authorization, valid legal basis, and anonymization safeguards.' },
      ],
      benchmarksTitle: 'International references applied',
      benchmarks: [
        { t: 'CommCare (Dimagi)', d: 'Open-source mobile platform for community workers — primary reference for offline-first, geo-tagged, smart-form mobile design.' },
        { t: 'OpenSPP / OpenG2P', d: 'Open social-protection platform backed by Gates Foundation — reference for registry, case management, and program-module architecture.' },
        { t: 'DHIS2', d: 'WHO district information system in 100+ countries — reference for KPI framework, dashboards, data-quality logic.' },
        { t: 'WB Sourcebook on SP Delivery Systems (Lindert et al., 2020)', d: 'Canonical delivery-chain model — guides AS-IS / TO-BE structure and architecture grouping.' },
        { t: 'UK Government Digital Service', d: 'Service Standard, Service Manual, and accessibility patterns for end-to-end public-service redesign.' },
        { t: 'Moldova SIAAS · Georgia SSA · Brazil CadÚnico/SUAS', d: 'Comparator case-management implementations in similar institutional contexts.' },
      ],
    },
    methodology: {
      number: '08',
      kicker: 'Methodology Library',
      title: 'The intellectual stack.',
      lede:
        'Every artifact in this engagement traces back to a specific framework, standard, or reference implementation. Listing them here is not decoration — it is how a Senior Business Analyst makes work auditable, comparable, and defensible to peer reviewers, the World Bank task team, and future maintainers.',
      categories: [
        { tag: 'I', name: 'Service Design & UX', items: [
          { t: 'Lynn Shostack — Service Blueprint (1984)', d: 'The five-lane structure used in §03. Originally proposed in Harvard Business Review.' },
          { t: 'UK Design Council — Double Diamond', d: 'Discover → Define → Develop → Deliver. Backbone of the 22-week sequencing.' },
          { t: 'IDEO — Human-Centred Design Toolkit', d: 'Field interview templates, journey maps, prototype-and-test loops.' },
          { t: 'UK GDS — Service Standard & Service Manual', d: 'Industry reference for end-to-end public-service redesign and accessibility.' },
          { t: 'Nielsen 10 Usability Heuristics', d: 'Applied during mobile and web panel design reviews.' },
        ]},
        { tag: 'II', name: 'Process & Architecture', items: [
          { t: 'OMG — BPMN 2.0', d: 'Formal notation for AS-IS and TO-BE process maps. Tooling-agnostic, vendor-neutral.' },
          { t: 'The Open Group — ArchiMate 3.2', d: 'Enterprise-architecture notation for the four-layer reference model.' },
          { t: 'Rummler-Brache — Value Stream Mapping', d: 'For end-to-end service flows across the delivery chain.' },
          { t: 'TOGAF 10 — ADM (Architecture Development Method)', d: 'Reference for FRS and vendor-ToR architecture sections.' },
        ]},
        { tag: 'III', name: 'Software Engineering', items: [
          { t: 'IIBA — BABOK v3 (Business Analysis Body of Knowledge)', d: 'Canonical reference for BA techniques and deliverable structure.' },
          { t: 'Mike Cohn — User Stories Applied', d: 'Format for FRS user stories with acceptance criteria.' },
          { t: 'IEEE 830 / ISO/IEC/IEEE 29148', d: 'Functional and non-functional requirements specification standard.' },
          { t: 'OpenAPI 3.1', d: 'API contract specification for inter-module communication.' },
          { t: 'ISTQB — Testing Standards', d: 'Acceptance criteria, test design, UAT protocols for the vendor ToR.' },
        ]},
        { tag: 'IV', name: 'Social Protection Domain', items: [
          { t: 'World Bank — Sourcebook on the Foundations of Social Protection Delivery Systems (Lindert, Karippacheril et al., 2020)', d: 'Canonical delivery-chain model for SP digitalization. Direct reference for AS-IS / TO-BE structuring.' },
          { t: 'IFSW — Global Definition of Social Work + Ethics in SW', d: 'Frames the social worker\'s role and the limits of digital monitoring.' },
          { t: 'UNICEF — Case Management Toolkit (2018)', d: 'Standards for child / vulnerable case management workflows.' },
          { t: 'ICM Council — Standards of Practice for Case Management', d: 'Intake → assessment → planning → intervention → monitoring → closure.' },
          { t: 'OECD — Social Protection Monitor & SOCX framework', d: 'KPI definitions and benchmarking categories.' },
        ]},
        { tag: 'V', name: 'Open-Source Reference Implementations', items: [
          { t: 'CommCare (Dimagi)', d: 'Mobile platform for community workers in 80+ countries. Primary reference for the offline-first mobile design.' },
          { t: 'OpenSPP (OpenG2P consortium, Gates Foundation)', d: 'Open social-protection platform. Reference for registry and case-management modules.' },
          { t: 'OpenIMIS', d: 'Open insurance/social-health management. Reference for benefit-administration patterns.' },
          { t: 'DHIS2 (HISP UiO)', d: 'WHO district information system in 100+ countries. Reference for KPI framework, dashboards, data quality.' },
          { t: 'OpenG2P', d: 'Government-to-Person services platform. Reference for payment integrations.' },
          { t: 'MOSIP', d: 'Modular Open-Source Identity Platform. Reference for OneID-style identity flows.' },
        ]},
        { tag: 'VI', name: 'AI & Data Governance', items: [
          { t: 'OECD AI Principles (2019, updated 2024)', d: 'Five values: inclusive growth, human-centred, transparency, robustness, accountability.' },
          { t: 'EU AI Act (Regulation 2024/1689)', d: 'Social-protection systems classified as high-risk. Conformity-assessment patterns adopted.' },
          { t: 'World Bank — Artificial Intelligence in the Public Sector (2020)', d: 'Reference for HITL design, transparency, and procurement of AI capabilities.' },
          { t: 'NIST AI Risk Management Framework (AI RMF 1.0)', d: 'Map–Measure–Manage–Govern cycle adopted in the AI Annex.' },
          { t: 'ISO/IEC 27001 + 27701', d: 'Information security and privacy information management.' },
          { t: 'GDPR principles (as guidance)', d: 'Lawfulness, purpose limitation, data minimization, accuracy, storage limitation.' },
        ]},
        { tag: 'VII', name: 'Comparator Implementations', items: [
          { t: 'Moldova — SIAAS (Social Assistance IS)', d: 'Closest geographic and institutional analog. Case management for social workers, World Bank-supported.' },
          { t: 'Georgia — Social Service Agency (SSA) digitalization', d: 'WB-supported transformation, comparable mahalla-equivalent geography.' },
          { t: 'Brazil — CadÚnico + SUAS / CRAS network', d: 'Comparable two-tier structure (district centres + community workers) at large scale.' },
          { t: 'Kenya — Inua Jamii', d: 'National cash-transfer and case-management programme reaching vulnerable elderly.' },
          { t: 'Estonia — X-Road interoperability', d: 'Reference for the integration bus connecting OneID, mahalla.uz, e-Notarius.' },
          { t: 'Singapore — SupportGoWhere', d: 'Citizen-centric integrated SP portal, reference for the future Citizen CRM module.' },
        ]},
      ],
      counterpartTitle: 'Why this catalogue exists',
      counterpartText:
        'A senior consultant\'s value lies not in inventing methods but in choosing them well, applying them consistently, and being able to defend each choice. This page is the audit trail.',
    },
    footer: {
      l1: 'Conceptual prototype prepared in response to Terms of Reference UZ-INSON-CS-IC-1.1.3.1.',
      l2: 'Not an official deliverable of NASP, INSON Project, or the World Bank. Illustrative data only.',
      l3: 'Senior Business Analyst & Service Designer · Individual Consultant Application',
    },
  },
  ru: {
    nav: {
      sections: ['Проблема', 'AS-IS', 'TO-BE', 'Мобайл', 'Кабинет', 'Архитектура', 'Этапы', 'Методы'],
      lang: 'EN',
    },
    hero: {
      tag: 'INSON · NASP · ВСЕМИРНЫЙ БАНК — КОНЦЕПТУАЛЬНЫЙ ПРОТОТИП',
      title1: 'Невидимую',
      title2: 'работу — сделать',
      title3: 'видимой.',
      lede:
        'Три из пяти категорий повседневной работы социальных работников — документооборот, выездные визиты и организационная координация — сегодня не оставляют цифрового следа. Этот прототип показывает, как Senior Business Analyst & Service Designer переосмыслил бы операционную модель сквозным образом.',
      cta: 'Изучить подход',
      author: 'Подготовлено',
      role: 'Senior Business Analyst & Service Designer · Заявка на Individual Consultant',
      stats: [
        { n: '12 000+', l: 'социальных работников на уровне махалли' },
        { n: '120+', l: 'видов услуг' },
        { n: '3 из 5', l: 'категорий работы не оцифрованы' },
        { n: '102 млн $', l: 'финансирование Всемирного банка' },
      ],
      meta: 'В ответ на ToR UZ-INSON-CS-IC-1.1.3.1 — Senior Business Analyst / Service Designer (мониторинг и цифровизация рабочих процессов социальных служб).',
    },
    problem: {
      number: '01',
      kicker: 'Диагностика',
      title: 'Что измеряется сегодня — и что нет.',
      lede:
        'Центры «Inson» работают на районном уровне, социальные работники достигают благополучателей через сеть махаллей. Пять официальных категорий обязанностей зафиксированы на бумаге. Только две из них видны информационным системам.',
      categories: [
        { id: 1, name: 'Обработка заявлений', status: 'tracked', note: 'Учитывается в существующей ИС' },
        { id: 2, name: 'Консультации', status: 'tracked', note: 'Учитывается в существующей ИС' },
        { id: 3, name: 'Документооборот', status: 'invisible', note: 'Документы, направления, решения, отчёты' },
        { id: 4, name: 'Полевая работа', status: 'invisible', note: 'Выезды, мониторинг, суды, выездные приёмы' },
        { id: 5, name: 'Организационные активности', status: 'invisible', note: 'Совещания, координация, обучение, отчётность' },
      ],
      consequence: 'Последствие',
      consequenceText:
        'Нет достоверных данных о нагрузке. Нет KPI качества полевой работы. Нет прослеживаемости решений. Оценка эффективности зависит от самоотчётов и управленческой интуиции.',
    },
    asis: {
      number: '02',
      kicker: 'AS-IS — Сегодняшняя реальность',
      title: 'Тот же визит — как это происходит сегодня.',
      lede:
        'Прежде чем перепроектировать, нужно увидеть честно. Сценарий ниже — социальный работник на дому у одинокого пожилого благополучателя — реконструирован в той же пятидорожечной структуре, что и TO-BE. Пустые ячейки — не стилистика; это то, что система просто не фиксирует.',
      sceneLabel: 'Полевая реконструкция · ориентировочно',
      cells: {
        '1-citizen': { text: 'Получает звонок о визите', icon: 'Phone', tone: 'neutral' },
        '2-citizen': { text: 'Соцработник прибывает — устное приветствие', icon: 'Home', tone: 'neutral' },
        '3-citizen': { text: 'Сообщает о потребностях устно', icon: 'Users', tone: 'neutral' },
        '4-citizen': { text: 'Подписывает бумагу — копия не остаётся', icon: 'PenLine', tone: 'warn' },
        '5-citizen': { text: 'Резюме по итогам не предоставляется', icon: 'XIcon', tone: 'gap' },
        '1-frontstage': { text: 'Звонок от супервизора — без записи', icon: 'Phone', tone: 'warn' },
        '2-frontstage': { text: 'Дорога по памяти; время не считается', icon: 'Compass', tone: 'warn' },
        '3-frontstage': { text: 'Бумажная анкета; проблемы с разборчивостью', icon: 'FileText', tone: 'warn' },
        '4-frontstage': { text: 'Фото опционально, на личном телефоне', icon: 'Camera', tone: 'warn' },
        '5-frontstage': { text: 'Возвращается в офис; печатает отчёт позже', icon: 'Clock', tone: 'warn' },
        '1-backstage': { text: 'Системные действия отсутствуют', icon: 'XIcon', tone: 'gap' },
        '2-backstage': { text: 'Нет GPS, нет валидации', icon: 'XIcon', tone: 'gap' },
        '3-backstage': { text: 'Нет структурированных данных', icon: 'XIcon', tone: 'gap' },
        '4-backstage': { text: 'Доказательства разрознены', icon: 'XIcon', tone: 'gap' },
        '5-backstage': { text: 'Ручной ввод в Excel', icon: 'FileText', tone: 'warn' },
        '1-support': { text: 'Задачи через WhatsApp / телефон', icon: 'Phone', tone: 'warn' },
        '2-support': { text: 'Нет realtime-видимости', icon: 'XIcon', tone: 'gap' },
        '3-support': { text: 'Нет надзора за качеством', icon: 'XIcon', tone: 'gap' },
        '4-support': { text: 'Нет политики хранения', icon: 'XIcon', tone: 'gap' },
        '5-support': { text: 'Месячный отчёт собирается вручную', icon: 'FileText', tone: 'warn' },
        '1-evidence': { text: '—', icon: 'XIcon', tone: 'gap' },
        '2-evidence': { text: '—', icon: 'XIcon', tone: 'gap' },
        '3-evidence': { text: 'Бумажная форма, часто теряется', icon: 'FileText', tone: 'warn' },
        '4-evidence': { text: 'На личных устройствах', icon: 'Smartphone', tone: 'warn' },
        '5-evidence': { text: 'Excel, раз в неделю', icon: 'BarChart3', tone: 'warn' },
      },
      gapsTitle: 'Пять системных разрывов',
      gapsSub: 'Ориентировочные значения по сопоставимым аудитам цифровизации в регионе (Молдова SIAAS, Грузия SSA, Казахстан SP MIS). Будут точно квантифицированы в AS-IS отчёте (Deliverable II).',
      gaps: [
        { n: '~70%', t: 'времени полевой работы', d: 'не фиксируется ни в одной информационной системе.' },
        { n: '0', t: 'GPS / фото-evidence', d: 'сохраняется для 3 из 5 категорий задач.' },
        { n: '4–8 ч', t: 'отставание отчётности', d: 'между визитом и вводом данных — ретроспективное искажение неизбежно.' },
        { n: '100%', t: 'видимость супервизора', d: 'опирается на самоотчёт; нет объективной верификации.' },
        { n: '2 / 5', t: 'категорий задач', d: 'имеют какие-либо KPI качества; остальные — невидимы.' },
      ],
      bridge: 'Редизайн начинается отсюда.',
    },
    blueprint: {
      number: '03',
      kicker: 'TO-BE Сервис-блюпринт',
      title: 'Выезд к одинокому пожилому благополучателю.',
      lede:
        'Сервис-блюпринт одновременно описывает людей, процессы, технологии и доказательства. Это самый частый полевой сценарий — переосмыслен для полной цифровой прослеживаемости при сохранении профессионального суждения соцработника.',
      legend: 'Кликните по ячейке для методологического комментария',
      lanes: [
        { id: 'citizen', name: 'Опыт гражданина', sub: 'Сцена нужды' },
        { id: 'frontstage', name: 'Социальный работник', sub: 'Видимые действия' },
        { id: 'backstage', name: 'Система и бэкенд', sub: 'Скрытая оркестрация' },
        { id: 'support', name: 'Поддерживающие процессы', sub: 'Супервизор, ИТ, интеграции' },
        { id: 'evidence', name: 'Захваченные данные', sub: 'Цифровые артефакты' },
      ],
      steps: [
        { id: 1, name: 'Назначение задачи', time: 'T-1 день' },
        { id: 2, name: 'Дорога и прибытие', time: 'T+0' },
        { id: 3, name: 'Взаимодействие', time: '~45 мин' },
        { id: 4, name: 'Сбор доказательств', time: 'В контексте' },
        { id: 5, name: 'Синхронизация и ревью', time: 'В тот же день' },
      ],
      cells: {
        '1-citizen': { text: 'Ожидает запланированный визит', icon: 'Clock' },
        '2-citizen': { text: 'Принимает соцработника дома', icon: 'Home' },
        '3-citizen': { text: 'Сообщает о потребностях, подписывает согласие', icon: 'UserCheck' },
        '4-citizen': { text: 'Подтверждает визит (подпись/QR)', icon: 'CheckCircle2' },
        '5-citizen': { text: 'Получает резюме по итогам визита', icon: 'FileText' },
        '1-frontstage': { text: 'Видит задачу в мобиле, планирует маршрут', icon: 'Calendar' },
        '2-frontstage': { text: 'GPS чек-ин при прибытии', icon: 'MapPin' },
        '3-frontstage': { text: 'Проводит оценку через smart-форму', icon: 'ClipboardCheck' },
        '4-frontstage': { text: 'Делает фото / голосовые заметки', icon: 'Camera' },
        '5-frontstage': { text: 'Отправляет отчёт, синхронизирует очередь', icon: 'RefreshCw' },
        '1-backstage': { text: 'Авто-назначение по району и нагрузке', icon: 'Cpu' },
        '2-backstage': { text: 'Проверка GPS в радиусе 100м от адреса', icon: 'Shield' },
        '3-backstage': { text: 'Conditional logic формы по типу кейса', icon: 'Workflow' },
        '4-backstage': { text: 'Хранение зашифрованных артефактов с метаданными', icon: 'Lock' },
        '5-backstage': { text: 'Триггер очереди ревью у супервизора', icon: 'Bell' },
        '1-support': { text: 'Супервизор утверждает дневной план', icon: 'UserCheck' },
        '2-support': { text: 'Интеграция с реестром махаллей (mahalla.uz)', icon: 'Database' },
        '3-support': { text: 'Связь с e-Notarius для юр. документов', icon: 'FileCheck' },
        '4-support': { text: 'Аудит-лог любого изменения', icon: 'Eye' },
        '5-support': { text: 'Human-in-the-loop ревью каждого флага', icon: 'Shield' },
        '1-evidence': { text: 'ID задачи, маршрут, ETA', icon: 'Compass' },
        '2-evidence': { text: 'GPS-метка + временная отметка + QR', icon: 'QrCode' },
        '3-evidence': { text: 'Структурированные данные оценки', icon: 'Database' },
        '4-evidence': { text: 'Гео-фото, расшифровка голоса', icon: 'Camera' },
        '5-evidence': { text: 'Запись услуги, дельты KPI, аудит-trail', icon: 'FileCheck' },
      },
      principleTitle: 'Методологическая основа',
      principles: [
        { t: 'Lynn Shostack service blueprint (1984), адаптированный', d: 'Пять «дорожек», с явным рядом Evidence для всех цифровых артефактов и прослеживаемости.' },
        { t: 'IFSW + UNICEF case-management standards', d: 'Intake → assessment → planning → intervention → monitoring → closure в соответствии с международной практикой социальной работы.' },
        { t: 'World Bank Sourcebook on SP Delivery Systems (2020)', d: 'Этапы outreach, intake, assessment, enrollment, monitoring отображены на delivery chain.' },
        { t: 'UK GDS Service Standard', d: 'Проверенные шаблоны сквозного редизайна госуслуг и стандарты доступности.' },
      ],
    },
    mobile: {
      number: '04',
      kicker: 'В руке',
      title: 'Мобильное приложение для социального работника.',
      lede:
        'Спроектировано offline-first под условия махалли. Каждая задача — визит, документ, совещание — формирует верифицируемое доказательство, не увеличивая бюрократическую нагрузку. Построено вокруг четырёх флагманских экранов.',
      screens: [
        {
          title: 'План на сегодня',
          sub: 'Визиты · Документы · Совещания',
          chip: 'День',
          desc:
            'Авто-приоритизация по срочности, географической кластеризации и одобрениям супервизора. Время в дороге оценивается и засчитывается в нагрузку.',
          tags: ['Гео-кластеризация', 'Авто-приоритет', 'Утверждение супервизором'],
        },
        {
          title: 'Активный визит · GPS чек-ин',
          sub: 'Дом М. К. · 67 лет · одинокая пожилая',
          chip: 'Live',
          desc:
            'GPS подтверждает прибытие на зарегистрированный адрес (±100м). Опциональный QR-стикер дома подтверждает идентичность. Время фиксируется автоматически — без ручного ввода.',
          tags: ['GPS ±100м', 'QR-подтверждение', 'Защищённая отметка времени'],
        },
        {
          title: 'Smart-форма оценки',
          sub: 'Адаптируется к типу кейса · Русский / Узбекский',
          chip: 'Адаптивная',
          desc:
            'Conditional logic показывает только релевантные вопросы. Voice-to-text работает в полевых условиях. Фото-доказательства прикрепляются inline. Соответствует стандартам case-management.',
          tags: ['Conditional logic', 'Voice-to-text', 'Inline фото-evidence'],
        },
        {
          title: 'Синхронизация · Offline-очередь',
          sub: 'Ожидает связь · 3 элемента в очереди',
          chip: 'Offline-first',
          desc:
            'Вся работа сохраняется локально и синхронизируется при появлении сети — критично для сельских махаллей. Статус прозрачен и для работника, и для супервизора.',
          tags: ['Offline-first', 'Conflict-free sync', 'Учёт батареи'],
        },
      ],
      principles: 'Принципы дизайна',
      principlesList: [
        'Offline-first — никогда не блокирует работника',
        'Никакого двойного ввода — данные собираются один раз',
        'Голос и фото — first-class inputs',
        'Локализация: русский, узбекский (латиница и кириллица)',
        'Учёт доступности (целевой стандарт WCAG 2.1 AA)',
      ],
    },
    dashboard: {
      number: '05',
      kicker: 'Кабинет супервизора и руководителя',
      title: 'Нагрузка, качество, исключения — на одном экране.',
      lede:
        'Супервизор видит то, что раньше было скрыто: где находятся работники, сколько длится полевая работа, где проседает качество, какие алерты требуют человеческого ревью. Каждая метрика связана с базовыми данными — полная прослеживаемость.',
      kpis: [
        { v: '247', l: 'Активны в поле сейчас', d: 'в 14 районах', tone: 'info' },
        { v: '1 840', l: 'Визитов сегодня', d: '+12% к недельному ср.', tone: 'success' },
        { v: '38 мин', l: 'Среднее время взаимодействия', d: 'в целевом коридоре', tone: 'info' },
        { v: '94,2%', l: 'Quality checklist score', d: 'из 1 840 визитов', tone: 'success' },
        { v: '12', l: 'Ожидают человеческого ревью', d: 'авто-флаги для верификации', tone: 'warning' },
      ],
      chartTitle: 'Распределение нагрузки по категориям — за 7 дней',
      chartLegend: ['Заявления', 'Консультации', 'Документооборот', 'Полевая работа', 'Организационные'],
      mapTitle: 'Покрытие в реальном времени по регионам',
      mapSub: 'Размер круга = активные визиты · цвет = индекс нагрузки',
      alertsTitle: 'Алерты, требующие человеческого ревью',
      alertsSub: 'Только decision-support — никаких автоматических действий',
      alerts: [
        { sev: 'mid', t: 'Расхождение GPS > 100м в 3 визитах сегодня', d: 'Сотрудник B-227 · Янгихаёт', action: 'Ревью' },
        { sev: 'low', t: 'Среднее время взаимодействия ниже коридора (22 мин)', d: 'Сотрудник A-104 · 4 визита утром', action: 'Ревью' },
        { sev: 'high', t: 'Отсутствует evidence по делу #SC-9034', d: 'Подано вчера · нет фото, нет подписи', action: 'Ревью' },
      ],
      hitlTitle: 'Human-in-the-loop',
      hitlText:
        'Каждый алерт — это вопрос для человека, а не команда для системы. Ни один сотрудник не наказан, и ни один гражданин не получает или не теряет пособие на основе только автоматического индикатора.',
      regions: [
        { name: 'г. Ташкент', abbr: 'TSH', x: 76, y: 28, size: 32, intensity: 0.85 },
        { name: 'Ташкентская обл.', abbr: '', x: 79, y: 24, size: 24, intensity: 0.72 },
        { name: 'Самарканд', abbr: 'SMR', x: 56, y: 42, size: 24, intensity: 0.68 },
        { name: 'Бухара', abbr: 'BUH', x: 35, y: 48, size: 20, intensity: 0.55 },
        { name: 'Хорезм', abbr: '', x: 18, y: 38, size: 14, intensity: 0.42 },
        { name: 'Каракалпакстан', abbr: 'KKP', x: 18, y: 18, size: 18, intensity: 0.38 },
        { name: 'Андижан', abbr: 'AND', x: 91, y: 28, size: 22, intensity: 0.78 },
        { name: 'Фергана', abbr: 'FRG', x: 88, y: 32, size: 22, intensity: 0.81 },
        { name: 'Наманган', abbr: 'NMN', x: 86, y: 24, size: 18, intensity: 0.66 },
        { name: 'Кашкадарья', abbr: '', x: 50, y: 58, size: 16, intensity: 0.48 },
        { name: 'Сурхандарья', abbr: '', x: 55, y: 70, size: 12, intensity: 0.34 },
        { name: 'Навои', abbr: '', x: 42, y: 40, size: 13, intensity: 0.39 },
        { name: 'Джизак', abbr: '', x: 64, y: 36, size: 12, intensity: 0.41 },
        { name: 'Сырдарья', abbr: '', x: 70, y: 32, size: 11, intensity: 0.36 },
      ],
    },
    architecture: {
      number: '06',
      kicker: 'Архитектура системы',
      title: 'Пятнадцать модулей. Четыре слоя. Одна платформа.',
      lede:
        'ToR перечисляет пятнадцать модулей. В виде списка они подавляют. Сгруппированные по ответственности — каналы, сервисы, операции, интеграции — они формируют связную референсную архитектуру: API-first, модульную, отображаемую на delivery chain Всемирного банка.',
      layers: [
        { n: 'L1', name: 'Каналы', sub: 'Пользовательские интерфейсы',
          modules: [
            { i: 'Smartphone', t: 'Мобильное приложение', d: 'Соцработник, offline-first' },
            { i: 'Monitor', t: 'Web · Соцработник', d: 'Кабинетная работа' },
            { i: 'Monitor', t: 'Web · Супервизор', d: 'Нагрузка, качество' },
            { i: 'Monitor', t: 'Web · Оператор', d: 'Приём граждан' },
            { i: 'BarChart3', t: 'Аналитический портал', d: 'Кросс-программная аналитика' },
          ] },
        { n: 'L2', name: 'Базовые сервисы', sub: 'Доменная логика',
          modules: [
            { i: 'Briefcase', t: 'E-Case Management', d: 'Intake → закрытие' },
            { i: 'ClipboardCheck', t: 'Управление задачами', d: 'Назначение, приоритет' },
            { i: 'FileText', t: 'Документооборот', d: 'Шаблоны, e-подпись' },
            { i: 'Bell', t: 'Ситуационное упр.', d: 'Кризис, эскалация' },
            { i: 'Users', t: 'Citizen CRM', d: 'Профиль, история' },
          ] },
        { n: 'L3', name: 'Операционные платформы', sub: 'Сквозные возможности',
          modules: [
            { i: 'Target', t: 'KPI-платформа', d: 'Определения, расчёт' },
            { i: 'Navigation', t: 'Tracking', d: 'Полевая активность, GPS' },
            { i: 'Activity', t: 'Мониторинг', d: 'Качество, исключения' },
            { i: 'Building2', t: 'ERP', d: 'Ресурсы, HR' },
            { i: 'GraduationCap', t: 'E-Learning', d: 'Обучение работников' },
          ] },
        { n: 'L4', name: 'Данные и интеграции', sub: 'Внешние системы через API gateway',
          modules: [
            { i: 'IdCard', t: 'OneID', d: 'Национальная идентификация' },
            { i: 'Building2', t: 'Реестр махаллей', d: 'mahalla.uz' },
            { i: 'FileCheck', t: 'e-Notarius', d: 'Юр. документы' },
            { i: 'Network', t: 'MyGov.uz', d: 'Госуслуги' },
            { i: 'Banknote', t: 'Bank ID / NCB', d: 'Платежи' },
            { i: 'Database', t: 'БД Пенсионного фонда', d: 'Eligibility пособий' },
          ] },
      ],
      principlesTitle: 'Архитектурные принципы',
      principles: [
        { t: 'API-first', d: 'Каждый модуль предоставляет версионированный REST/GraphQL контракт. Без прямой связности баз данных.' },
        { t: 'Слоистость, не монолит', d: 'Изменение в одном канале не распространяется вниз по стеку; семантика данных принадлежит сервисам.' },
        { t: 'Human-in-the-loop by design', d: 'Автоматические индикаторы появляются в дашбордах как вопросы, не как инструкции.' },
        { t: 'Суверенитет данных', d: 'Персональные данные хранятся на госинфраструктуре; трансграничная передача — осознанное и документированное решение.' },
        { t: 'Сквозная аудируемость', d: 'Каждое чтение и запись логируется с актором, целью и временем. Логи queryable, но immutable.' },
        { t: 'Открытые стандарты, без vendor lock', d: 'OpenAPI 3, OAuth 2.0, FHIR-совместимость где применимо, BPMN 2.0 для процессов.' },
      ],
    },
    roadmap: {
      number: '07',
      kicker: 'Реализация и управление',
      title: 'Восемнадцать-двадцать две недели. Шесть deliverables. Один annex.',
      lede:
        'Соответствует ToR §4. Каждая фаза производит дискретный артефакт, внешне проверяемый, с явными критериями приёмки.',
      phases: [
        { n: 'I', weeks: 'Нед. 0–2', title: 'Inception и план работ', deliverable: 'Inception Report', methods: 'Stakeholder map · уточнение ToR · реестр рисков' },
        { n: 'II', weeks: 'Нед. 2–4', title: 'AS-IS анализ', deliverable: 'Отчёт AS-IS процессов', methods: '20+ интервью · полевое наблюдение · BPMN 2.0 · heatmap проблем' },
        { n: 'III', weeks: 'Нед. 4–8', title: 'TO-BE дизайн', deliverable: 'Service Design Blueprint', methods: 'Сервис-блюпринты (5 lanes) · user journeys · валидационные воркшопы' },
        { n: 'IV', weeks: 'Нед. 8–14', title: 'FRS + Data & KPI', deliverable: 'Functional Requirements + KPI Library', methods: 'User stories · ER-диаграммы · KPI каталог · NFR · API контракты' },
        { n: 'V', weeks: 'Нед. 14–18', title: 'Vendor ToR', deliverable: 'ToR готовый к закупке', methods: 'Acceptance criteria · фазы · архитектурный спек · evaluation matrix' },
        { n: 'VI', weeks: 'Нед. 18–22', title: 'Поддержка разработки', deliverable: 'PM и troubleshooting', methods: 'Sprint reviews · UAT · стиринг вендора · go-live readiness' },
      ],
      annexTitle: 'AI Readiness & Data Governance — Annex',
      annexText:
        'В дополнение к шести deliverables — отдельный annex с инвентаризацией данных, определениями индикаторов, порогами качества данных и требованиями governance для будущего использования аналитических или предиктивных функций.',
      raiTitle: 'Принципы ответственного использования — встроены by design',
      raiSub: 'Соответствуют OECD AI Principles, EU AI Act (high-risk классификация систем социальной защиты) и World Bank guidance для AI в госсекторе.',
      rai: [
        { t: 'Decision support, не замещение', d: 'Аналитические функции помогают профессиональному суждению; никогда не заменяют его.' },
        { t: 'Human-in-the-loop верификация', d: 'Каждый флаг, алерт или рекомендация требует действий человека.' },
        { t: 'Никакого автоматического определения eligibility', d: 'Система никогда сама не решает, кто получит или потеряет пособие.' },
        { t: 'Purpose limitation', d: 'GPS, фото, временные отметки используются только для подтверждения оказания услуг — не для оценки сотрудников.' },
        { t: 'Аудит-логи и прослеживаемость', d: 'Каждый доступ, изменение и автоматический индикатор фиксируется и доступен для ревью.' },
        { t: 'Никаких персональных данных для обучения ML', d: 'Без явного согласия NASP, валидной правовой основы и мер анонимизации.' },
      ],
      benchmarksTitle: 'Применённые международные референсы',
      benchmarks: [
        { t: 'CommCare (Dimagi)', d: 'Open-source мобильная платформа для community workers — основной референс для offline-first, geo-tagged, smart-form мобильного дизайна.' },
        { t: 'OpenSPP / OpenG2P', d: 'Open social-protection платформа при поддержке Gates Foundation — референс для архитектуры реестра, case management и программных модулей.' },
        { t: 'DHIS2', d: 'WHO district information system в 100+ странах — референс для KPI-фреймворка, дашбордов, логики качества данных.' },
        { t: 'WB Sourcebook on SP Delivery Systems (Lindert et al., 2020)', d: 'Канонический delivery-chain — направляет структуру AS-IS / TO-BE и группировку архитектуры.' },
        { t: 'UK Government Digital Service', d: 'Service Standard, Service Manual и шаблоны доступности для сквозного редизайна госуслуг.' },
        { t: 'Молдова SIAAS · Грузия SSA · Бразилия CadÚnico/SUAS', d: 'Сопоставимые внедрения case management в схожих институциональных контекстах.' },
      ],
    },
    methodology: {
      number: '08',
      kicker: 'Methodology Library',
      title: 'Интеллектуальный стек.',
      lede:
        'Каждый артефакт этого проекта восходит к конкретному фреймворку, стандарту или референсной реализации. Перечисление их здесь — не декорация: это то, как Senior Business Analyst делает свою работу проверяемой, сопоставимой и защищаемой перед peer-ревьюерами, World Bank task team и будущими сопровождающими.',
      categories: [
        { tag: 'I', name: 'Service Design & UX', items: [
          { t: 'Lynn Shostack — Service Blueprint (1984)', d: 'Пятидорожечная структура из §03. Изначально предложена в Harvard Business Review.' },
          { t: 'UK Design Council — Double Diamond', d: 'Discover → Define → Develop → Deliver. Каркас 22-недельного плана.' },
          { t: 'IDEO — Human-Centred Design Toolkit', d: 'Шаблоны полевых интервью, journey maps, prototype-and-test циклы.' },
          { t: 'UK GDS — Service Standard & Service Manual', d: 'Отраслевой референс для сквозного редизайна госуслуг и доступности.' },
          { t: 'Nielsen 10 Usability Heuristics', d: 'Применяются при ревью мобильного и веб-приложений.' },
        ]},
        { tag: 'II', name: 'Процессы и архитектура', items: [
          { t: 'OMG — BPMN 2.0', d: 'Формальная нотация для AS-IS и TO-BE процессов. Tooling-agnostic, vendor-neutral.' },
          { t: 'The Open Group — ArchiMate 3.2', d: 'Enterprise-architecture нотация для четырёхслойной модели.' },
          { t: 'Rummler-Brache — Value Stream Mapping', d: 'Для сквозных потоков обслуживания по delivery chain.' },
          { t: 'TOGAF 10 — ADM (Architecture Development Method)', d: 'Референс для разделов архитектуры в FRS и Vendor ToR.' },
        ]},
        { tag: 'III', name: 'Software Engineering', items: [
          { t: 'IIBA — BABOK v3', d: 'Канонический референс по техникам бизнес-анализа и структуре deliverables.' },
          { t: 'Mike Cohn — User Stories Applied', d: 'Формат user stories с критериями приёмки для FRS.' },
          { t: 'IEEE 830 / ISO/IEC/IEEE 29148', d: 'Стандарт спецификации функциональных и нефункциональных требований.' },
          { t: 'OpenAPI 3.1', d: 'Спецификация API для межмодульного взаимодействия.' },
          { t: 'ISTQB — Testing Standards', d: 'Acceptance criteria, дизайн тестов, UAT-протоколы для Vendor ToR.' },
        ]},
        { tag: 'IV', name: 'Социальная защита — домен', items: [
          { t: 'World Bank — Sourcebook on the Foundations of Social Protection Delivery Systems (Lindert et al., 2020)', d: 'Канонический delivery-chain для цифровизации СЗ. Прямой референс структурирования AS-IS / TO-BE.' },
          { t: 'IFSW — Global Definition of Social Work + Этика', d: 'Определяет роль соцработника и границы цифрового мониторинга.' },
          { t: 'UNICEF — Case Management Toolkit (2018)', d: 'Стандарты для case management уязвимых групп и детей.' },
          { t: 'ICM Council — Standards of Practice for Case Management', d: 'Intake → assessment → planning → intervention → monitoring → closure.' },
          { t: 'OECD — Social Protection Monitor & SOCX', d: 'Определения KPI и категории benchmark.' },
        ]},
        { tag: 'V', name: 'Open-Source референсы', items: [
          { t: 'CommCare (Dimagi)', d: 'Мобильная платформа для community workers в 80+ странах. Главный референс для offline-first мобайла.' },
          { t: 'OpenSPP (OpenG2P, Gates Foundation)', d: 'Open social-protection платформа. Референс для регистра и case-management.' },
          { t: 'OpenIMIS', d: 'Open insurance/social-health management. Референс для администрирования пособий.' },
          { t: 'DHIS2 (HISP UiO)', d: 'WHO district information system в 100+ странах. Референс KPI-фреймворка и дашбордов.' },
          { t: 'OpenG2P', d: 'Government-to-Person платформа. Референс платёжных интеграций.' },
          { t: 'MOSIP', d: 'Modular Open-Source Identity Platform. Референс для OneID-style потоков.' },
        ]},
        { tag: 'VI', name: 'AI и Data Governance', items: [
          { t: 'OECD AI Principles (2019, обновлены 2024)', d: 'Пять ценностей: inclusive growth, human-centred, transparency, robustness, accountability.' },
          { t: 'EU AI Act (Regulation 2024/1689)', d: 'Системы социальной защиты классифицированы как high-risk. Шаблоны conformity-assessment адаптированы.' },
          { t: 'World Bank — Artificial Intelligence in the Public Sector (2020)', d: 'Референс для HITL-дизайна, transparency и закупки AI-возможностей.' },
          { t: 'NIST AI Risk Management Framework (AI RMF 1.0)', d: 'Цикл Map–Measure–Manage–Govern в основе AI Annex.' },
          { t: 'ISO/IEC 27001 + 27701', d: 'Информационная безопасность и управление приватностью.' },
          { t: 'GDPR principles (как guidance)', d: 'Lawfulness, purpose limitation, data minimization, accuracy, storage limitation.' },
        ]},
        { tag: 'VII', name: 'Сравнительные внедрения', items: [
          { t: 'Молдова — SIAAS (Social Assistance IS)', d: 'Ближайший географический и институциональный аналог. Case management при поддержке Всемирного банка.' },
          { t: 'Грузия — Social Service Agency (SSA)', d: 'WB-проект цифровизации, сопоставимая mahalla-equivalent география.' },
          { t: 'Бразилия — CadÚnico + SUAS / CRAS', d: 'Сопоставимая двухуровневая структура (районные центры + community workers) в большом масштабе.' },
          { t: 'Кения — Inua Jamii', d: 'Национальная программа cash-transfer и case management для уязвимых пожилых.' },
          { t: 'Эстония — X-Road', d: 'Референс для интеграционной шины OneID, mahalla.uz, e-Notarius.' },
          { t: 'Сингапур — SupportGoWhere', d: 'Citizen-centric интегрированный SP-портал, референс для будущего Citizen CRM.' },
        ]},
      ],
      counterpartTitle: 'Зачем этот каталог существует',
      counterpartText:
        'Ценность senior consultant\'а — не в изобретении методов, а в том, чтобы выбирать их хорошо, применять последовательно и уметь защитить каждый выбор. Эта страница — audit trail.',
    },
    footer: {
      l1: 'Концептуальный прототип, подготовленный в ответ на Terms of Reference UZ-INSON-CS-IC-1.1.3.1.',
      l2: 'Не является официальным deliverable NASP, INSON Project или Всемирного банка. Все данные иллюстративные.',
      l3: 'Senior Business Analyst & Service Designer · Заявка на Individual Consultant',
    },
  },
};

const ICON_MAP = {
  Clock, Home, UserCheck, CheckCircle2, FileText, Calendar, MapPin, ClipboardCheck,
  Camera, RefreshCw, Cpu, Shield, Workflow, Lock, Bell, Database, FileCheck, Eye,
  QrCode, Compass, Phone, Users, PenLine, XIcon: X, Smartphone, BarChart3, Briefcase,
  Monitor, Target, Navigation, Activity, Building2, GraduationCap, IdCard: CreditCard,
  Network, Banknote,
};

// ============================================================
// SHARED COMPONENTS
// ============================================================

const SectionNumber = ({ n, kicker }) => (
  <div className="flex items-baseline gap-4 mb-4">
    <span style={{ fontFamily: F.display, color: C.accent, fontSize: 56, lineHeight: 1, fontWeight: 300, fontStyle: 'italic' }}>
      {n}
    </span>
    <span
      style={{
        fontFamily: F.mono,
        color: C.inkMuted,
        fontSize: 11,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
      }}
    >
      / {kicker}
    </span>
  </div>
);

const SectionTitle = ({ children, dark = false }) => (
  <h2
    style={{
      fontFamily: F.display,
      fontWeight: 400,
      fontSize: 'clamp(28px, 4.2vw, 56px)',
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
      color: dark ? '#F6F2E8' : C.ink,
      maxWidth: '20ch',
    }}
  >
    {children}
  </h2>
);

const Lede = ({ children, dark = false }) => (
  <p
    style={{
      fontFamily: F.body,
      fontSize: 18,
      lineHeight: 1.6,
      color: dark ? '#C9CFD9' : C.inkMuted,
      maxWidth: '60ch',
      fontWeight: 300,
    }}
  >
    {children}
  </p>
);

// ============================================================
// REVEAL — IntersectionObserver-based scroll animation
// ============================================================

const Reveal = ({ children, delay = 0, y = 24, threshold = 0.12, className = '', style = {} }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [delay, threshold]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        transition: 'opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
    </div>
  );
};

// ============================================================
// NAV
// ============================================================

const Nav = ({ lang, setLang, t }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const sectionIds = ['problem', 'asis', 'blueprint', 'mobile', 'dashboard', 'architecture', 'roadmap', 'methodology'];

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: scrolled ? 'rgba(246, 242, 232, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? `1px solid ${C.borderSoft}` : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5"
        >
          <div
            style={{
              width: 32,
              height: 32,
              backgroundColor: C.ink,
              color: C.accentBright,
              fontFamily: F.display,
              fontStyle: 'italic',
              fontSize: 18,
              fontWeight: 500,
            }}
            className="flex items-center justify-center rounded-sm"
          >
            G
          </div>
          <div className="text-left leading-tight">
            <div style={{ fontFamily: F.display, fontSize: 16, color: C.ink, fontWeight: 500 }}>
              Gayrat&nbsp;Tashmatov
            </div>
            <div style={{ fontFamily: F.mono, fontSize: 9, color: C.inkLight, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              IC&nbsp;Application · INSON
            </div>
          </div>
        </button>

        <nav className="hidden xl:flex items-center gap-5">
          {sectionIds.map((id, i) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              style={{
                fontFamily: F.body,
                fontSize: 12.5,
                color: C.ink2,
                fontWeight: 400,
                letterSpacing: '0.01em',
              }}
              className="hover:opacity-60 transition-opacity whitespace-nowrap"
            >
              <span style={{ fontFamily: F.mono, fontSize: 9.5, color: C.inkLight, marginRight: 5 }}>
                0{i + 1}
              </span>
              {t.nav.sections[i]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              border: `1px solid ${C.border}`,
              fontFamily: F.mono,
              fontSize: 11,
              letterSpacing: '0.1em',
              color: C.ink,
              backgroundColor: C.bgAlt,
            }}
          >
            <Globe size={12} strokeWidth={1.5} />
            {t.nav.lang}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden p-2"
            style={{ color: C.ink }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="xl:hidden border-t"
          style={{ borderColor: C.borderSoft, backgroundColor: C.bgAlt }}
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
            {sectionIds.map((id, i) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className="text-left py-2"
                style={{ fontFamily: F.body, fontSize: 14, color: C.ink }}
              >
                <span style={{ fontFamily: F.mono, fontSize: 10, color: C.inkLight, marginRight: 8 }}>
                  0{i + 1}
                </span>
                {t.nav.sections[i]}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

// ============================================================
// HERO
// ============================================================

const Hero = ({ t }) => (
  <section
    className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden"
    style={{ backgroundColor: C.bg }}
  >
    {/* Decorative grain / lines */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, rgba(15,26,46,0.02) 0px, rgba(15,26,46,0.02) 1px, transparent 1px, transparent 60px)',
      }}
    />
    <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
      <div
        style={{
          fontFamily: F.mono,
          fontSize: 11,
          letterSpacing: '0.2em',
          color: C.accent,
          textTransform: 'uppercase',
          marginBottom: 28,
        }}
      >
        {t.hero.tag}
      </div>

      <h1
        style={{
          fontFamily: F.display,
          fontSize: 'clamp(48px, 9vw, 128px)',
          lineHeight: 0.95,
          letterSpacing: '-0.035em',
          color: C.ink,
          fontWeight: 300,
          maxWidth: '14ch',
        }}
      >
        <span>{t.hero.title1}</span>
        <br />
        <span style={{ fontStyle: 'italic', color: C.accent }}>{t.hero.title2}</span>
        <br />
        <span>{t.hero.title3}</span>
      </h1>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7">
          <Lede>{t.hero.lede}</Lede>
          <button
            onClick={() => document.getElementById('problem').scrollIntoView({ behavior: 'smooth' })}
            className="mt-8 inline-flex items-center gap-3 group"
            style={{
              fontFamily: F.body,
              fontSize: 14,
              color: C.ink,
              borderBottom: `1px solid ${C.ink}`,
              paddingBottom: 6,
              fontWeight: 500,
            }}
          >
            {t.hero.cta}
            <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
        <div className="lg:col-span-5">
          <div
            style={{
              border: `1px solid ${C.border}`,
              padding: 24,
              backgroundColor: C.bgAlt,
            }}
          >
            <div
              style={{
                fontFamily: F.mono,
                fontSize: 10,
                letterSpacing: '0.2em',
                color: C.inkMuted,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              {t.hero.author}
            </div>
            <div style={{ fontFamily: F.display, fontSize: 22, color: C.ink, fontWeight: 500, lineHeight: 1.2 }}>
              Gayrat Tashmatov
            </div>
            <div style={{ fontFamily: F.body, fontSize: 13, color: C.inkMuted, marginTop: 6, lineHeight: 1.5 }}>
              {t.hero.role}
            </div>
            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: `1px solid ${C.borderSoft}`,
                fontFamily: F.body,
                fontSize: 11,
                color: C.inkLight,
                lineHeight: 1.6,
              }}
            >
              {t.hero.meta}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: C.border }}>
        {t.hero.stats.map((s, i) => (
          <div key={i} className="p-6 lg:p-8" style={{ backgroundColor: C.bg }}>
            <div
              style={{
                fontFamily: F.display,
                fontSize: 'clamp(32px, 4vw, 52px)',
                color: C.ink,
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              {s.n}
            </div>
            <div
              style={{
                fontFamily: F.body,
                fontSize: 12,
                color: C.inkMuted,
                marginTop: 12,
                lineHeight: 1.4,
              }}
            >
              {s.l}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============================================================
// PROBLEM
// ============================================================

const Problem = ({ t }) => (
  <section id="problem" className="py-24 lg:py-32" style={{ backgroundColor: C.bgAlt }}>
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <SectionNumber n={t.problem.number} kicker={t.problem.kicker} />
      <SectionTitle>{t.problem.title}</SectionTitle>
      <div className="mt-8 mb-14 max-w-3xl">
        <Lede>{t.problem.lede}</Lede>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-px" style={{ backgroundColor: C.border }}>
        {t.problem.categories.map((cat) => (
          <div
            key={cat.id}
            className="p-6 lg:p-7"
            style={{ backgroundColor: C.bgAlt, position: 'relative', minHeight: 220 }}
          >
            <div className="flex items-start justify-between mb-5">
              <div
                style={{
                  fontFamily: F.mono,
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  color: C.inkLight,
                }}
              >
                CAT&nbsp;0{cat.id}
              </div>
              {cat.status === 'tracked' ? (
                <div className="flex items-center gap-1.5" style={{ color: C.success }}>
                  <CheckCircle2 size={14} strokeWidth={1.8} />
                  <span style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Tracked
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5" style={{ color: C.warning }}>
                  <AlertTriangle size={14} strokeWidth={1.8} />
                  <span style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Invisible
                  </span>
                </div>
              )}
            </div>
            <div
              style={{
                fontFamily: F.display,
                fontSize: 22,
                color: C.ink,
                fontWeight: 500,
                lineHeight: 1.2,
                marginBottom: 10,
              }}
            >
              {cat.name}
            </div>
            <div style={{ fontFamily: F.body, fontSize: 12, color: C.inkMuted, lineHeight: 1.55 }}>
              {cat.note}
            </div>
            {cat.status === 'invisible' && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  height: 3,
                  width: '100%',
                  background: `repeating-linear-gradient(90deg, ${C.warning} 0, ${C.warning} 6px, transparent 6px, transparent 12px)`,
                }}
              />
            )}
            {cat.status === 'tracked' && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  height: 3,
                  width: '100%',
                  backgroundColor: C.success,
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div
        className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6"
        style={{ borderTop: `1px solid ${C.border}`, paddingTop: 32 }}
      >
        <div className="lg:col-span-3">
          <div
            style={{
              fontFamily: F.mono,
              fontSize: 10,
              letterSpacing: '0.2em',
              color: C.warning,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            ↳ {t.problem.consequence}
          </div>
        </div>
        <div className="lg:col-span-9">
          <p
            style={{
              fontFamily: F.display,
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(20px, 2.4vw, 28px)',
              lineHeight: 1.4,
              color: C.ink,
              maxWidth: '40ch',
            }}
          >
            {t.problem.consequenceText}
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ============================================================
// AS-IS
// ============================================================

const ASIS = ({ t }) => {
  const stepIds = [1, 2, 3, 4, 5];
  const laneIds = ['citizen', 'frontstage', 'backstage', 'support', 'evidence'];
  const laneNames = t.blueprint.lanes;
  const stepNames = t.blueprint.steps;

  const renderCell = (stepId, laneId) => {
    const key = `${stepId}-${laneId}`;
    const cell = t.asis.cells[key];
    if (!cell) return null;
    const Ico = ICON_MAP[cell.icon] || Circle;
    const isGap = cell.tone === 'gap';
    const isWarn = cell.tone === 'warn';

    return (
      <div
        className="p-3 lg:p-4"
        style={{
          backgroundColor: isGap ? 'transparent' : C.bgAlt,
          border: isGap
            ? `1.5px dashed ${C.faded || '#A39B85'}`
            : `1px solid ${isWarn ? 'rgba(188,71,73,0.25)' : C.borderSoft}`,
          minHeight: 96,
          width: '100%',
          position: 'relative',
        }}
      >
        <div className="flex items-start justify-between">
          <Ico size={15} strokeWidth={1.4} color={isGap ? (C.faded || '#A39B85') : isWarn ? '#7A2A2C' : C.inkMuted} />
          {isWarn && (
            <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.warning, marginTop: 4 }} />
          )}
        </div>
        <div
          style={{
            fontFamily: F.body,
            fontSize: 11.5,
            color: isGap ? '#A39B85' : C.ink2,
            marginTop: 8,
            lineHeight: 1.4,
            fontStyle: isGap ? 'italic' : 'normal',
            fontWeight: 400,
          }}
        >
          {cell.text}
        </div>
      </div>
    );
  };

  return (
    <section id="asis" className="py-24 lg:py-32" style={{ backgroundColor: '#EDE6D2' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber n={t.asis.number} kicker={t.asis.kicker} />
        <SectionTitle>{t.asis.title}</SectionTitle>
        <div className="mt-8 mb-10 max-w-3xl">
          <Lede>{t.asis.lede}</Lede>
        </div>

        <Reveal delay={100}>
          <div
            style={{
              fontFamily: F.mono, fontSize: 10, letterSpacing: '0.15em',
              color: '#7A2A2C', textTransform: 'uppercase', marginBottom: 16,
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', backgroundColor: 'rgba(188,71,73,0.08)',
              border: `1px solid rgba(188,71,73,0.2)`,
            }}
          >
            <AlertTriangle size={11} />
            {t.asis.sceneLabel}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="overflow-x-auto -mx-6 lg:mx-0 px-6 lg:px-0">
            <div style={{ minWidth: 920 }}>
              <div className="grid gap-2" style={{ gridTemplateColumns: `200px repeat(${stepIds.length}, 1fr)`, marginBottom: 6 }}>
                <div />
                {stepNames.map((step) => (
                  <div key={step.id} className="px-2">
                    <div style={{ fontFamily: F.mono, fontSize: 10, color: '#A39B85', letterSpacing: '0.12em' }}>
                      STEP&nbsp;0{step.id} · {step.time}
                    </div>
                    <div style={{ fontFamily: F.display, fontWeight: 500, fontSize: 16, color: C.ink2, marginTop: 4 }}>
                      {step.name}
                    </div>
                  </div>
                ))}
              </div>

              {laneIds.map((laneId, idx) => {
                const lane = laneNames[idx];
                return (
                  <div key={laneId} className="grid gap-2 mb-2" style={{ gridTemplateColumns: `200px repeat(${stepIds.length}, 1fr)` }}>
                    <div
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#3F3424' : '#4A3D2C',
                        color: '#E8E2D2',
                        padding: '14px 16px',
                        display: 'flex', flexDirection: 'column', justifyContent: 'center',
                      }}
                    >
                      <div style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: '0.18em', color: '#C9A96E', textTransform: 'uppercase' }}>
                        Lane&nbsp;{idx + 1}
                      </div>
                      <div style={{ fontFamily: F.display, fontSize: 15, fontWeight: 500, lineHeight: 1.2, marginTop: 4 }}>
                        {lane.name}
                      </div>
                      <div style={{ fontFamily: F.body, fontSize: 10.5, color: '#A8A192', marginTop: 2 }}>
                        {lane.sub}
                      </div>
                    </div>
                    {stepIds.map((stepId) => (
                      <div key={stepId}>{renderCell(stepId, laneId)}</div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <Reveal>
            <div style={{ fontFamily: F.mono, fontSize: 10, letterSpacing: '0.2em', color: C.warning, textTransform: 'uppercase', marginBottom: 16 }}>
              ✕ {t.asis.gapsTitle}
            </div>
            <p style={{ fontFamily: F.body, fontSize: 13, color: C.inkMuted, lineHeight: 1.55, maxWidth: '60ch', marginBottom: 28 }}>
              {t.asis.gapsSub}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px" style={{ backgroundColor: C.border }}>
            {t.asis.gaps.map((g, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="p-5 lg:p-6" style={{ backgroundColor: C.bgAlt, height: '100%', minHeight: 180 }}>
                  <div style={{ fontFamily: F.display, fontSize: 'clamp(28px, 3.4vw, 40px)', color: C.warning, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.02em' }}>
                    {g.n}
                  </div>
                  <div style={{ fontFamily: F.mono, fontSize: 10.5, color: '#7A2A2C', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 10, paddingTop: 10, borderTop: `1px solid rgba(188,71,73,0.18)` }}>
                    {g.t}
                  </div>
                  <div style={{ fontFamily: F.body, fontSize: 12, color: C.inkMuted, marginTop: 8, lineHeight: 1.5 }}>
                    {g.d}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="mt-10 flex justify-end items-baseline gap-4">
              <span style={{ fontFamily: F.display, fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(20px, 2.2vw, 26px)', color: C.ink2 }}>
                {t.asis.bridge}
              </span>
              <ArrowDown size={18} color={C.accent} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// BLUEPRINT
// ============================================================

const Blueprint = ({ t }) => {
  const [active, setActive] = useState(null);

  const renderCell = (stepId, laneId) => {
    const key = `${stepId}-${laneId}`;
    const cell = t.blueprint.cells[key];
    if (!cell) return null;
    const Ico = ICON_MAP[cell.icon] || Circle;
    const isActive = active === key;
    return (
      <button
        onClick={() => setActive(isActive ? null : key)}
        className="text-left p-3 lg:p-4 transition-all"
        style={{
          backgroundColor: isActive ? C.bgWarm : C.bgAlt,
          border: `1px solid ${isActive ? C.accent : C.borderSoft}`,
          minHeight: 100,
          width: '100%',
          cursor: 'pointer',
        }}
      >
        <Ico size={16} strokeWidth={1.6} color={isActive ? C.accent : C.inkMuted} />
        <div
          style={{
            fontFamily: F.body,
            fontSize: 11.5,
            color: C.ink,
            marginTop: 8,
            lineHeight: 1.4,
            fontWeight: 400,
          }}
        >
          {cell.text}
        </div>
      </button>
    );
  };

  return (
    <section id="blueprint" className="py-24 lg:py-32" style={{ backgroundColor: C.bg }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber n={t.blueprint.number} kicker={t.blueprint.kicker} />
        <SectionTitle>{t.blueprint.title}</SectionTitle>
        <div className="mt-8 mb-10 max-w-3xl">
          <Lede>{t.blueprint.lede}</Lede>
        </div>

        <div
          style={{
            fontFamily: F.mono,
            fontSize: 10,
            letterSpacing: '0.15em',
            color: C.inkLight,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          ↻ {t.blueprint.legend}
        </div>

        {/* Blueprint grid */}
        <div className="overflow-x-auto -mx-6 lg:mx-0 px-6 lg:px-0">
          <div style={{ minWidth: 920 }}>
            {/* Step header row */}
            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: `200px repeat(${t.blueprint.steps.length}, 1fr)`,
                marginBottom: 6,
              }}
            >
              <div />
              {t.blueprint.steps.map((step) => (
                <div key={step.id} className="px-2">
                  <div style={{ fontFamily: F.mono, fontSize: 10, color: C.accent, letterSpacing: '0.12em' }}>
                    STEP&nbsp;0{step.id} · {step.time}
                  </div>
                  <div
                    style={{
                      fontFamily: F.display,
                      fontWeight: 500,
                      fontSize: 16,
                      color: C.ink,
                      marginTop: 4,
                    }}
                  >
                    {step.name}
                  </div>
                </div>
              ))}
            </div>

            {/* Lanes */}
            {t.blueprint.lanes.map((lane, idx) => (
              <div
                key={lane.id}
                className="grid gap-2 mb-2"
                style={{
                  gridTemplateColumns: `200px repeat(${t.blueprint.steps.length}, 1fr)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: idx % 2 === 0 ? C.ink : C.ink2,
                    color: '#F6F2E8',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: F.mono,
                      fontSize: 9,
                      letterSpacing: '0.18em',
                      color: C.accentBright,
                      textTransform: 'uppercase',
                    }}
                  >
                    Lane&nbsp;{idx + 1}
                  </div>
                  <div
                    style={{
                      fontFamily: F.display,
                      fontSize: 15,
                      fontWeight: 500,
                      lineHeight: 1.2,
                      marginTop: 4,
                    }}
                  >
                    {lane.name}
                  </div>
                  <div
                    style={{
                      fontFamily: F.body,
                      fontSize: 10.5,
                      color: '#9DA7BA',
                      marginTop: 2,
                    }}
                  >
                    {lane.sub}
                  </div>
                </div>
                {t.blueprint.steps.map((step) => (
                  <div key={step.id}>{renderCell(step.id, lane.id)}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Methodology */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8" style={{ borderTop: `1px solid ${C.border}`, paddingTop: 28 }}>
          <div className="lg:col-span-3">
            <div
              style={{
                fontFamily: F.mono,
                fontSize: 10,
                letterSpacing: '0.2em',
                color: C.accent,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              ✦ {t.blueprint.principleTitle}
            </div>
          </div>
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.blueprint.principles.map((p, i) => (
              <div key={i}>
                <div
                  style={{
                    fontFamily: F.display,
                    fontSize: 16,
                    fontWeight: 500,
                    color: C.ink,
                    lineHeight: 1.3,
                    marginBottom: 6,
                  }}
                >
                  {p.t}
                </div>
                <div
                  style={{
                    fontFamily: F.body,
                    fontSize: 13,
                    color: C.inkMuted,
                    lineHeight: 1.55,
                  }}
                >
                  {p.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// MOBILE APP PREVIEW
// ============================================================

const PhoneFrame = ({ children, label }) => (
  <div className="flex flex-col items-center">
    <div
      style={{
        width: 270,
        height: 560,
        borderRadius: 36,
        backgroundColor: C.ink,
        padding: 8,
        boxShadow: '0 30px 60px -20px rgba(15,26,46,0.35), 0 12px 24px -10px rgba(15,26,46,0.2)',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          backgroundColor: C.bgAlt,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 80,
            height: 22,
            backgroundColor: C.ink,
            borderRadius: 11,
            zIndex: 5,
          }}
        />
        {children}
      </div>
    </div>
    {label && (
      <div
        style={{
          fontFamily: F.mono,
          fontSize: 10,
          letterSpacing: '0.15em',
          color: C.inkLight,
          marginTop: 16,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    )}
  </div>
);

const StatusBar = () => (
  <div
    style={{
      paddingTop: 14,
      paddingLeft: 22,
      paddingRight: 22,
      paddingBottom: 6,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontFamily: F.body,
      fontSize: 11,
      fontWeight: 600,
      color: C.ink,
    }}
  >
    <span>9:41</span>
    <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <Wifi size={11} />
      <span style={{ fontSize: 10 }}>5G</span>
      <span style={{ display: 'inline-block', width: 18, height: 9, border: `1.2px solid ${C.ink}`, borderRadius: 2, position: 'relative' }}>
        <span style={{ position: 'absolute', inset: 1, width: 12, backgroundColor: C.ink, borderRadius: 1 }} />
      </span>
    </span>
  </div>
);

// Mobile Screen 1 — Today's Plan
const Screen1 = ({ t, lang }) => {
  const visits = lang === 'ru'
    ? [
        { time: '09:00', name: 'М. Каримова', note: 'Одинокая, 67л', type: 'visit', urgent: true },
        { time: '10:30', name: 'Семья А. Юлдашева', note: 'Соц. сопровождение', type: 'visit' },
        { time: '12:00', name: 'Махалля 17', note: 'Координация', type: 'meeting' },
        { time: '14:00', name: 'Х. Тошматов', note: 'Подача документов', type: 'visit' },
      ]
    : [
        { time: '09:00', name: 'M. Karimova', note: 'Single, age 67', type: 'visit', urgent: true },
        { time: '10:30', name: 'A. Yuldashev family', note: 'Case mgmt', type: 'visit' },
        { time: '12:00', name: 'Mahalla 17', note: 'Coordination', type: 'meeting' },
        { time: '14:00', name: 'Kh. Toshmatov', note: 'Document filing', type: 'visit' },
      ];

  return (
    <div className="h-full flex flex-col">
      <StatusBar />
      <div style={{ padding: '8px 22px 12px' }}>
        <div style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: '0.18em', color: C.inkLight, textTransform: 'uppercase' }}>
          {lang === 'ru' ? 'Сегодня · 25 апр.' : 'Today · 25 Apr'}
        </div>
        <div style={{ fontFamily: F.display, fontSize: 22, color: C.ink, fontWeight: 500, marginTop: 4, lineHeight: 1.2 }}>
          {lang === 'ru' ? 'Ваш план' : 'Your plan'}
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
          {[
            { n: '4', l: lang === 'ru' ? 'визита' : 'visits' },
            { n: '1', l: lang === 'ru' ? 'встр.' : 'meet' },
            { n: '2h', l: lang === 'ru' ? 'дорога' : 'travel' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '8px 6px', backgroundColor: C.bgWarm, borderRadius: 8 }}>
              <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600, color: C.ink, lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontFamily: F.body, fontSize: 9, color: C.inkMuted, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, padding: '0 14px', overflow: 'hidden' }}>
        {visits.map((v, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 10,
              padding: '12px 8px',
              borderBottom: i < visits.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
            }}
          >
            <div style={{ width: 44, flexShrink: 0 }}>
              <div style={{ fontFamily: F.mono, fontSize: 11, color: v.urgent ? C.warning : C.ink, fontWeight: 600 }}>
                {v.time}
              </div>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  backgroundColor: v.type === 'visit' ? C.accentSoft : C.infoSoft,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 6,
                }}
              >
                {v.type === 'visit' ? <Home size={11} color={C.accent} /> : <Users size={11} color={C.info} />}
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: F.body, fontSize: 12.5, fontWeight: 500, color: C.ink, lineHeight: 1.2 }}>
                {v.name}
              </div>
              <div style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted, marginTop: 2 }}>
                {v.note}
              </div>
              {v.urgent && (
                <div
                  style={{
                    display: 'inline-block',
                    fontFamily: F.mono,
                    fontSize: 8,
                    letterSpacing: '0.1em',
                    color: C.warning,
                    backgroundColor: C.warningSoft,
                    padding: '2px 6px',
                    borderRadius: 3,
                    marginTop: 4,
                    textTransform: 'uppercase',
                  }}
                >
                  {lang === 'ru' ? 'Приоритет' : 'Priority'}
                </div>
              )}
            </div>
            <ChevronRight size={14} color={C.inkLight} style={{ marginTop: 4 }} />
          </div>
        ))}
      </div>
    </div>
  );
};

// Mobile Screen 2 — Active Visit / GPS
const Screen2 = ({ t, lang }) => (
  <div className="h-full flex flex-col">
    <StatusBar />
    <div style={{ padding: '4px 22px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <ChevronRight size={12} color={C.inkLight} style={{ transform: 'rotate(180deg)' }} />
        <span style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted }}>
          {lang === 'ru' ? 'Назад' : 'Back'}
        </span>
      </div>
      <div style={{ fontFamily: F.display, fontSize: 18, color: C.ink, fontWeight: 500, marginTop: 8, lineHeight: 1.2 }}>
        {lang === 'ru' ? 'М. Каримова' : 'M. Karimova'}
      </div>
      <div style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted, marginTop: 2 }}>
        {lang === 'ru' ? 'ул. Чиланзар, 14, кв. 23' : '14 Chilanzar st., apt. 23'}
      </div>
    </div>

    {/* Map */}
    <div
      style={{
        flex: '0 0 180px',
        margin: '0 14px',
        borderRadius: 12,
        backgroundColor: '#E8E4D8',
        position: 'relative',
        overflow: 'hidden',
        backgroundImage:
          'repeating-linear-gradient(45deg, transparent 0, transparent 12px, rgba(184,132,42,0.08) 12px, rgba(184,132,42,0.08) 13px), repeating-linear-gradient(-45deg, transparent 0, transparent 14px, rgba(15,26,46,0.04) 14px, rgba(15,26,46,0.04) 15px)',
      }}
    >
      <svg viewBox="0 0 200 180" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <path d="M 0 100 Q 50 80, 100 90 T 200 100" stroke={C.inkLight} strokeWidth="0.6" fill="none" strokeDasharray="3,2" opacity="0.5" />
        <path d="M 30 30 Q 100 60, 170 50" stroke={C.inkLight} strokeWidth="0.6" fill="none" strokeDasharray="3,2" opacity="0.5" />
        {/* Route line */}
        <path d="M 40 40 Q 80 70, 100 90" stroke={C.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Start */}
        <circle cx="40" cy="40" r="5" fill={C.ink} />
        {/* End / Current */}
        <circle cx="100" cy="90" r="14" fill={C.accent} opacity="0.18" />
        <circle cx="100" cy="90" r="8" fill={C.accent} opacity="0.32" />
        <circle cx="100" cy="90" r="4" fill={C.accent} />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          backgroundColor: C.bgAlt,
          padding: '4px 8px',
          borderRadius: 6,
          fontFamily: F.mono,
          fontSize: 9,
          color: C.success,
          letterSpacing: '0.08em',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.success }} />
        GPS · ±12m
      </div>
    </div>

    <div style={{ padding: '14px 22px', flex: 1 }}>
      <div
        style={{
          padding: '12px 14px',
          backgroundColor: C.successSoft,
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <CheckCircle2 size={20} color={C.success} strokeWidth={2} />
        <div>
          <div style={{ fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.ink }}>
            {lang === 'ru' ? 'Прибытие подтверждено' : 'Arrival confirmed'}
          </div>
          <div style={{ fontFamily: F.body, fontSize: 10.5, color: C.inkMuted, marginTop: 1 }}>
            09:03 · {lang === 'ru' ? 'GPS совпал с адресом' : 'GPS matches address'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button
          style={{
            flex: 1,
            padding: '12px 8px',
            backgroundColor: C.bgWarm,
            borderRadius: 10,
            border: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <QrCode size={14} color={C.ink} />
          <span style={{ fontFamily: F.body, fontSize: 11, color: C.ink, fontWeight: 500 }}>
            {lang === 'ru' ? 'Скан QR' : 'Scan QR'}
          </span>
        </button>
        <button
          style={{
            flex: 1,
            padding: '12px 8px',
            backgroundColor: C.ink,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <ArrowRight size={14} color={C.accentBright} />
          <span style={{ fontFamily: F.body, fontSize: 11, color: '#F6F2E8', fontWeight: 500 }}>
            {lang === 'ru' ? 'Начать' : 'Start'}
          </span>
        </button>
      </div>
    </div>
  </div>
);

// Mobile Screen 3 — Smart Form
const Screen3 = ({ t, lang }) => {
  const fields = lang === 'ru'
    ? [
        { l: 'Состояние здоровья', v: 'Стабильное', sel: true },
        { l: 'Самообслуживание', v: 'С трудом', sel: true, alert: true },
        { l: 'Социальная сеть', v: 'Изолирована', sel: true, alert: true },
        { l: 'Питание', v: '—', sel: false },
        { l: 'Жилищные условия', v: '—', sel: false },
      ]
    : [
        { l: 'Health status', v: 'Stable', sel: true },
        { l: 'Self-care ability', v: 'Limited', sel: true, alert: true },
        { l: 'Social network', v: 'Isolated', sel: true, alert: true },
        { l: 'Nutrition', v: '—', sel: false },
        { l: 'Housing conditions', v: '—', sel: false },
      ];
  return (
    <div className="h-full flex flex-col">
      <StatusBar />
      <div style={{ padding: '4px 22px 8px' }}>
        <div style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: '0.15em', color: C.accent, textTransform: 'uppercase' }}>
          {lang === 'ru' ? 'Smart-форма · ID кейса 9034' : 'Smart form · Case ID 9034'}
        </div>
        <div style={{ fontFamily: F.display, fontSize: 17, color: C.ink, fontWeight: 500, marginTop: 4, lineHeight: 1.2 }}>
          {lang === 'ru' ? 'Оценка нуждаемости' : 'Needs assessment'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <div style={{ flex: 1, height: 4, backgroundColor: C.borderSoft, borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ width: '60%', height: '100%', backgroundColor: C.accent }} />
          </div>
          <span style={{ fontFamily: F.mono, fontSize: 9, color: C.inkMuted }}>3/5</span>
        </div>
      </div>

      <div style={{ flex: 1, padding: '0 14px', overflow: 'hidden' }}>
        {fields.map((f, i) => (
          <div
            key={i}
            style={{
              padding: '11px 10px',
              borderRadius: 8,
              backgroundColor: f.sel ? C.bgWarm : C.bgAlt,
              border: `1px solid ${f.sel ? (f.alert ? C.warning : C.borderSoft) : C.borderSoft}`,
              marginBottom: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                border: `1.5px solid ${f.sel ? (f.alert ? C.warning : C.success) : C.inkLight}`,
                backgroundColor: f.sel ? (f.alert ? C.warning : C.success) : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {f.sel && <CheckCircle2 size={9} color="white" />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.body, fontSize: 11.5, color: C.ink, fontWeight: 500 }}>{f.l}</div>
              <div style={{ fontFamily: F.body, fontSize: 10, color: C.inkMuted, marginTop: 1 }}>{f.v}</div>
            </div>
            {f.alert && <AlertTriangle size={12} color={C.warning} />}
          </div>
        ))}
      </div>

      <div style={{ padding: '10px 14px', borderTop: `1px solid ${C.borderSoft}` }}>
        <button
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: C.bgWarm,
            borderRadius: 10,
            border: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Mic size={13} color={C.ink} />
          <span style={{ fontFamily: F.body, fontSize: 11, color: C.ink, fontWeight: 500 }}>
            {lang === 'ru' ? 'Голосовая заметка' : 'Voice note'}
          </span>
        </button>
      </div>
    </div>
  );
};

// Mobile Screen 4 — Sync
const Screen4 = ({ t, lang }) => {
  const queue = lang === 'ru'
    ? [
        { t: 'Визит #SC-9034', s: 'Загружено', done: true },
        { t: 'Фото-evidence (3)', s: 'Загрузка...', progress: 0.6 },
        { t: 'Голосовая заметка', s: 'Ожидает' },
      ]
    : [
        { t: 'Visit #SC-9034', s: 'Uploaded', done: true },
        { t: 'Photo evidence (3)', s: 'Uploading...', progress: 0.6 },
        { t: 'Voice note', s: 'Waiting' },
      ];

  return (
    <div className="h-full flex flex-col">
      <StatusBar />
      <div style={{ padding: '4px 22px 8px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 10px',
            backgroundColor: C.warningSoft,
            borderRadius: 6,
            width: 'fit-content',
          }}
        >
          <WifiOff size={11} color={C.warning} />
          <span style={{ fontFamily: F.mono, fontSize: 9, color: C.warning, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {lang === 'ru' ? 'Offline режим' : 'Offline mode'}
          </span>
        </div>
        <div style={{ fontFamily: F.display, fontSize: 18, color: C.ink, fontWeight: 500, marginTop: 12, lineHeight: 1.2 }}>
          {lang === 'ru' ? 'Очередь синхронизации' : 'Sync queue'}
        </div>
        <div style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted, marginTop: 2 }}>
          {lang === 'ru' ? '3 элемента · 2,4 МБ' : '3 items · 2.4 MB'}
        </div>
      </div>

      <div style={{ flex: 1, padding: '4px 14px' }}>
        {queue.map((it, i) => (
          <div
            key={i}
            style={{
              padding: '12px',
              borderRadius: 10,
              backgroundColor: C.bgAlt,
              border: `1px solid ${C.borderSoft}`,
              marginBottom: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {it.done ? (
                  <CheckCircle2 size={14} color={C.success} />
                ) : it.progress ? (
                  <RefreshCw size={14} color={C.accent} className="animate-spin" />
                ) : (
                  <Clock size={14} color={C.inkLight} />
                )}
                <span style={{ fontFamily: F.body, fontSize: 12, color: C.ink, fontWeight: 500 }}>
                  {it.t}
                </span>
              </div>
              <span style={{ fontFamily: F.mono, fontSize: 9, color: C.inkMuted, letterSpacing: '0.05em' }}>
                {it.s}
              </span>
            </div>
            {it.progress !== undefined && (
              <div style={{ marginTop: 8, height: 3, backgroundColor: C.borderSoft, borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${it.progress * 100}%`, height: '100%', backgroundColor: C.accent }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ padding: '12px 14px', borderTop: `1px solid ${C.borderSoft}` }}>
        <div
          style={{
            fontFamily: F.body,
            fontSize: 10.5,
            color: C.inkMuted,
            lineHeight: 1.4,
            textAlign: 'center',
            paddingBottom: 4,
          }}
        >
          {lang === 'ru'
            ? 'Авто-синхронизация при появлении сети'
            : 'Auto-sync when network returns'}
        </div>
      </div>
    </div>
  );
};

const MobileApp = ({ t, lang }) => {
  const screens = [<Screen1 t={t} lang={lang} />, <Screen2 t={t} lang={lang} />, <Screen3 t={t} lang={lang} />, <Screen4 t={t} lang={lang} />];
  const [active, setActive] = useState(0);

  return (
    <section id="mobile" className="py-24 lg:py-32" style={{ backgroundColor: C.bgDark, color: '#F6F2E8' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber n={t.mobile.number} kicker={t.mobile.kicker} />
        <SectionTitle dark>{t.mobile.title}</SectionTitle>
        <div className="mt-8 mb-12 max-w-3xl">
          <Lede dark>{t.mobile.lede}</Lede>
        </div>

        {/* Phones */}
        <div className="hidden lg:flex justify-between items-start gap-6 mt-10">
          {t.mobile.screens.map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div
                style={{
                  fontFamily: F.mono,
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  color: C.accentBright,
                  textTransform: 'uppercase',
                  marginBottom: 14,
                }}
              >
                · {String(i + 1).padStart(2, '0')} ·
              </div>
              <PhoneFrame>{screens[i]}</PhoneFrame>
              <div className="mt-6 text-center" style={{ maxWidth: 250 }}>
                <div
                  style={{
                    display: 'inline-block',
                    fontFamily: F.mono,
                    fontSize: 9,
                    letterSpacing: '0.15em',
                    color: C.bgDark,
                    backgroundColor: C.accentBright,
                    padding: '3px 8px',
                    borderRadius: 3,
                    textTransform: 'uppercase',
                    marginBottom: 8,
                  }}
                >
                  {s.chip}
                </div>
                <div style={{ fontFamily: F.display, fontSize: 17, fontWeight: 500, color: '#F6F2E8', lineHeight: 1.25 }}>
                  {s.title}
                </div>
                <div style={{ fontFamily: F.body, fontSize: 12, color: '#9DA7BA', marginTop: 4, lineHeight: 1.5 }}>
                  {s.desc}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', marginTop: 10 }}>
                  {s.tags.map((tag, j) => (
                    <span
                      key={j}
                      style={{
                        fontFamily: F.mono,
                        fontSize: 9,
                        color: C.accentBright,
                        backgroundColor: 'rgba(212,168,87,0.08)',
                        padding: '2px 6px',
                        borderRadius: 3,
                        border: `1px solid rgba(212,168,87,0.2)`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden mt-10">
          <div className="flex justify-center mb-6">
            <PhoneFrame>{screens[active]}</PhoneFrame>
          </div>
          <div className="flex justify-center gap-2 mb-6">
            {t.mobile.screens.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: i === active ? 22 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: i === active ? C.accentBright : 'rgba(212,168,87,0.3)',
                  transition: 'all 0.3s',
                }}
              />
            ))}
          </div>
          <div className="text-center" style={{ maxWidth: 380, margin: '0 auto' }}>
            <div
              style={{
                display: 'inline-block',
                fontFamily: F.mono,
                fontSize: 10,
                letterSpacing: '0.15em',
                color: C.bgDark,
                backgroundColor: C.accentBright,
                padding: '3px 8px',
                borderRadius: 3,
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              {t.mobile.screens[active].chip}
            </div>
            <div style={{ fontFamily: F.display, fontSize: 19, fontWeight: 500, color: '#F6F2E8', lineHeight: 1.25 }}>
              {t.mobile.screens[active].title}
            </div>
            <div style={{ fontFamily: F.body, fontSize: 13, color: '#9DA7BA', marginTop: 6, lineHeight: 1.5 }}>
              {t.mobile.screens[active].desc}
            </div>
          </div>
        </div>

        {/* Design principles */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-10" style={{ borderTop: `1px solid rgba(255,255,255,0.1)` }}>
          <div className="lg:col-span-3">
            <div
              style={{
                fontFamily: F.mono,
                fontSize: 10,
                letterSpacing: '0.2em',
                color: C.accentBright,
                textTransform: 'uppercase',
              }}
            >
              ✦ {t.mobile.principles}
            </div>
          </div>
          <div className="lg:col-span-9">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {t.mobile.principlesList.map((p, i) => (
                <li
                  key={i}
                  style={{
                    fontFamily: F.display,
                    fontSize: 'clamp(18px, 2vw, 24px)',
                    color: '#F6F2E8',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    lineHeight: 1.4,
                    paddingLeft: 32,
                    paddingBottom: 12,
                    paddingTop: 12,
                    borderBottom: i < t.mobile.principlesList.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 14,
                      fontFamily: F.mono,
                      fontSize: 11,
                      color: C.accent,
                      fontStyle: 'normal',
                      fontWeight: 400,
                    }}
                  >
                    0{i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// SUPERVISOR DASHBOARD
// ============================================================

const Dashboard = ({ t, lang }) => {
  // Bar chart sample data — 7 days, 5 categories
  const days = lang === 'ru'
    ? ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
    : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const data = [
    [120, 80, 95, 180, 60],
    [135, 95, 105, 200, 55],
    [110, 90, 100, 175, 70],
    [140, 100, 110, 210, 65],
    [125, 85, 90, 195, 60],
    [70, 50, 40, 90, 30],
    [40, 30, 25, 50, 20],
  ];
  const catColors = [C.info, C.success, C.accent, C.warning, '#5C6577'];
  const max = Math.max(...data.map((d) => d.reduce((a, b) => a + b, 0)));

  return (
    <section id="dashboard" className="py-24 lg:py-32" style={{ backgroundColor: C.bgAlt }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber n={t.dashboard.number} kicker={t.dashboard.kicker} />
        <SectionTitle>{t.dashboard.title}</SectionTitle>
        <div className="mt-8 mb-12 max-w-3xl">
          <Lede>{t.dashboard.lede}</Lede>
        </div>

        {/* Dashboard frame */}
        <div
          style={{
            border: `1px solid ${C.border}`,
            borderRadius: 4,
            backgroundColor: C.bg,
            overflow: 'hidden',
            boxShadow: '0 24px 48px -24px rgba(15,26,46,0.15)',
          }}
        >
          {/* Window chrome */}
          <div
            style={{
              padding: '12px 16px',
              borderBottom: `1px solid ${C.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: C.bgAlt,
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              {['#FB6B5B', '#FDBC40', '#34C84A'].map((c, i) => (
                <span key={i} style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: c }} />
              ))}
            </div>
            <div
              style={{
                flex: 1,
                fontFamily: F.mono,
                fontSize: 11,
                color: C.inkLight,
                textAlign: 'center',
              }}
            >
              inson-supervisor.nasp.uz / dashboard
            </div>
            <div style={{ fontFamily: F.mono, fontSize: 10, color: C.success, letterSpacing: '0.1em' }}>
              ● LIVE
            </div>
          </div>

          {/* Top header */}
          <div style={{ padding: '20px 24px 14px', borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontFamily: F.mono, fontSize: 10, letterSpacing: '0.18em', color: C.inkLight, textTransform: 'uppercase' }}>
                  {lang === 'ru' ? 'Кабинет супервизора · Тошкент шахар' : 'Supervisor view · Tashkent City'}
                </div>
                <div style={{ fontFamily: F.display, fontSize: 24, color: C.ink, fontWeight: 500, marginTop: 2, lineHeight: 1.1 }}>
                  {lang === 'ru' ? 'Сегодня · 25 апреля 2026' : 'Today · 25 April 2026'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { l: lang === 'ru' ? 'Сегодня' : 'Today', active: true },
                  { l: lang === 'ru' ? 'Неделя' : 'Week' },
                  { l: lang === 'ru' ? 'Месяц' : 'Month' },
                ].map((b, i) => (
                  <button
                    key={i}
                    style={{
                      padding: '6px 14px',
                      fontFamily: F.body,
                      fontSize: 12,
                      backgroundColor: b.active ? C.ink : 'transparent',
                      color: b.active ? '#F6F2E8' : C.ink,
                      border: `1px solid ${b.active ? C.ink : C.border}`,
                      borderRadius: 999,
                      fontWeight: 500,
                    }}
                  >
                    {b.l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* KPI tiles */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5" style={{ borderBottom: `1px solid ${C.border}` }}>
            {t.dashboard.kpis.map((k, i) => {
              const tone =
                k.tone === 'success' ? C.success : k.tone === 'warning' ? C.warning : C.info;
              return (
                <div
                  key={i}
                  className="p-5 lg:p-6"
                  style={{
                    borderRight: i < t.dashboard.kpis.length - 1 ? `1px solid ${C.border}` : 'none',
                    backgroundColor: C.bgAlt,
                    minHeight: 120,
                  }}
                >
                  <div
                    style={{
                      fontFamily: F.body,
                      fontSize: 10.5,
                      color: C.inkMuted,
                      lineHeight: 1.3,
                      marginBottom: 10,
                    }}
                  >
                    {k.l}
                  </div>
                  <div
                    style={{
                      fontFamily: F.display,
                      fontSize: 'clamp(28px, 2.6vw, 36px)',
                      color: C.ink,
                      fontWeight: 500,
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {k.v}
                  </div>
                  <div
                    style={{
                      fontFamily: F.mono,
                      fontSize: 9.5,
                      color: tone,
                      marginTop: 8,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {k.d}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chart + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12" style={{ borderBottom: `1px solid ${C.border}` }}>
            {/* Chart */}
            <div className="lg:col-span-7 p-5 lg:p-6" style={{ borderRight: `1px solid ${C.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: F.display, fontSize: 17, color: C.ink, fontWeight: 500 }}>
                    {t.dashboard.chartTitle}
                  </div>
                </div>
              </div>
              {/* Stacked bars */}
              <div style={{ height: 220, display: 'flex', alignItems: 'flex-end', gap: 12, paddingTop: 16 }}>
                {data.map((d, i) => {
                  const total = d.reduce((a, b) => a + b, 0);
                  const heightPct = (total / max) * 100;
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                      <div
                        style={{
                          flex: 1,
                          width: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                        }}
                      >
                        <div
                          style={{
                            height: `${heightPct}%`,
                            display: 'flex',
                            flexDirection: 'column-reverse',
                            borderRadius: '3px 3px 0 0',
                            overflow: 'hidden',
                          }}
                        >
                          {d.map((v, j) => (
                            <div
                              key={j}
                              style={{
                                height: `${(v / total) * 100}%`,
                                backgroundColor: catColors[j],
                                opacity: 0.92,
                              }}
                              title={`${t.dashboard.chartLegend[j]}: ${v}`}
                            />
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          fontFamily: F.mono,
                          fontSize: 10,
                          color: C.inkMuted,
                          marginTop: 6,
                        }}
                      >
                        {days[i]}
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Legend */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 18 }}>
                {t.dashboard.chartLegend.map((l, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 10, height: 10, backgroundColor: catColors[i], borderRadius: 2 }} />
                    <span style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-5 p-5 lg:p-6">
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontFamily: F.display, fontSize: 17, color: C.ink, fontWeight: 500 }}>
                  {t.dashboard.mapTitle}
                </div>
                <div style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted, marginTop: 4 }}>
                  {t.dashboard.mapSub}
                </div>
              </div>
              <div
                style={{
                  position: 'relative',
                  height: 260,
                  backgroundColor: C.bgWarm,
                  borderRadius: 6,
                  border: `1px solid ${C.border}`,
                  overflow: 'hidden',
                }}
              >
                <svg viewBox="0 0 100 80" style={{ width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                      <path d="M 5 0 L 0 0 0 5" fill="none" stroke={C.border} strokeWidth="0.15" />
                    </pattern>
                    <pattern id="hatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="2" stroke={C.ink2} strokeWidth="0.15" opacity="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100" height="80" fill="url(#grid)" />
                  {/* Uzbekistan silhouette */}
                  <path d={UZ_PATH} fill="rgba(15,26,46,0.05)" stroke={C.ink2} strokeWidth="0.45" strokeLinejoin="round" />
                  <path d={UZ_PATH} fill="url(#hatch)" opacity="0.4" />
                  {/* Aral Sea hint (small notch indicator) */}
                  <ellipse cx="34" cy="9" rx="3" ry="2" fill={C.bgWarm} stroke={C.ink2} strokeWidth="0.2" opacity="0.7" />
                  {t.dashboard.regions.map((r, i) => {
                    const intensity = r.intensity;
                    const radius = (r.size / 32) * 4 + 1;
                    return (
                      <g key={i}>
                        <circle cx={r.x} cy={r.y} r={radius * 1.6} fill={C.accent} opacity={intensity * 0.18} />
                        <circle cx={r.x} cy={r.y} r={radius} fill={C.accent} opacity={0.55 + intensity * 0.4} />
                        {r.abbr && (
                          <text
                            x={r.x}
                            y={r.y + 0.7}
                            textAnchor="middle"
                            style={{
                              fontFamily: F.mono,
                              fontSize: radius > 3 ? 1.8 : 1.4,
                              fontWeight: 600,
                              fill: '#FFFFFF',
                              letterSpacing: '0.02em',
                              pointerEvents: 'none',
                            }}
                          >
                            {r.abbr}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
                <div
                  style={{
                    position: 'absolute',
                    bottom: 8,
                    right: 10,
                    fontFamily: F.mono,
                    fontSize: 8.5,
                    color: C.inkMuted,
                    letterSpacing: '0.08em',
                  }}
                >
                  {lang === 'ru' ? 'Условная схема · 14 регионов' : 'Schematic · 14 regions'}
                </div>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="p-5 lg:p-6">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ fontFamily: F.display, fontSize: 17, color: C.ink, fontWeight: 500 }}>
                  {t.dashboard.alertsTitle}
                </div>
                <div style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted, marginTop: 4 }}>
                  {t.dashboard.alertsSub}
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 10px',
                  backgroundColor: C.warningSoft,
                  borderRadius: 4,
                  fontFamily: F.mono,
                  fontSize: 9,
                  color: C.warning,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                <Shield size={11} />
                {t.dashboard.hitlTitle}
              </div>
            </div>

            <div className="grid gap-2">
              {t.dashboard.alerts.map((a, i) => {
                const sevColor = a.sev === 'high' ? C.warning : a.sev === 'mid' ? C.accent : C.info;
                const sevSoft = a.sev === 'high' ? C.warningSoft : a.sev === 'mid' ? C.accentSoft : C.infoSoft;
                return (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'auto 1fr auto',
                      gap: 16,
                      padding: '14px 16px',
                      backgroundColor: C.bgAlt,
                      border: `1px solid ${C.borderSoft}`,
                      borderLeft: `3px solid ${sevColor}`,
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                        backgroundColor: sevSoft,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <AlertTriangle size={14} color={sevColor} />
                    </div>
                    <div>
                      <div style={{ fontFamily: F.body, fontSize: 13.5, color: C.ink, fontWeight: 500, lineHeight: 1.3 }}>
                        {a.t}
                      </div>
                      <div style={{ fontFamily: F.body, fontSize: 11.5, color: C.inkMuted, marginTop: 2 }}>
                        {a.d}
                      </div>
                    </div>
                    <button
                      style={{
                        padding: '7px 14px',
                        fontFamily: F.body,
                        fontSize: 11.5,
                        fontWeight: 500,
                        color: C.ink,
                        backgroundColor: 'transparent',
                        border: `1px solid ${C.border}`,
                        borderRadius: 4,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {a.action} →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* HITL emphasis */}
        <div
          className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6"
          style={{ borderTop: `1px solid ${C.border}`, paddingTop: 28 }}
        >
          <div className="lg:col-span-3">
            <div
              style={{
                fontFamily: F.mono,
                fontSize: 10,
                letterSpacing: '0.2em',
                color: C.accent,
                textTransform: 'uppercase',
              }}
            >
              ✦ {t.dashboard.hitlTitle}
            </div>
          </div>
          <div className="lg:col-span-9">
            <p
              style={{
                fontFamily: F.display,
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(20px, 2.4vw, 28px)',
                lineHeight: 1.4,
                color: C.ink,
                maxWidth: '50ch',
              }}
            >
              {t.dashboard.hitlText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// ARCHITECTURE
// ============================================================

const Architecture = ({ t }) => {
  const layerAccent = ['#B8842A', '#3D6BB3', '#2D6A4F', '#5C6577'];

  return (
    <section id="architecture" className="py-24 lg:py-32" style={{ backgroundColor: C.bgAlt }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber n={t.architecture.number} kicker={t.architecture.kicker} />
        <SectionTitle>{t.architecture.title}</SectionTitle>
        <div className="mt-8 mb-14 max-w-3xl">
          <Lede>{t.architecture.lede}</Lede>
        </div>

        {/* Layered diagram */}
        <Reveal delay={100}>
          <div
            style={{
              border: `1px solid ${C.border}`,
              backgroundColor: C.bg,
              padding: '8px',
              boxShadow: '0 24px 48px -24px rgba(15,26,46,0.15)',
            }}
          >
            {t.architecture.layers.map((layer, idx) => {
              const accent = layerAccent[idx];
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: C.bgAlt,
                    padding: '20px 18px',
                    marginBottom: idx < t.architecture.layers.length - 1 ? 8 : 0,
                    position: 'relative',
                    borderLeft: `3px solid ${accent}`,
                  }}
                >
                  {/* Layer label */}
                  <div className="flex items-baseline justify-between flex-wrap gap-3 mb-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        style={{
                          fontFamily: F.mono, fontSize: 11, letterSpacing: '0.18em',
                          color: accent, fontWeight: 600,
                        }}
                      >
                        {layer.n}
                      </span>
                      <span style={{ fontFamily: F.display, fontSize: 20, fontWeight: 500, color: C.ink, lineHeight: 1.1 }}>
                        {layer.name}
                      </span>
                      <span style={{ fontFamily: F.body, fontSize: 12, color: C.inkMuted }}>
                        — {layer.sub}
                      </span>
                    </div>
                    <span style={{ fontFamily: F.mono, fontSize: 10, color: C.inkLight, letterSpacing: '0.1em' }}>
                      {layer.modules.length}&nbsp;MODULES
                    </span>
                  </div>

                  {/* Modules */}
                  <div
                    className="grid gap-2"
                    style={{
                      gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                    }}
                  >
                    {layer.modules.map((m, j) => {
                      const Ico = ICON_MAP[m.i] || Circle;
                      return (
                        <Reveal key={j} delay={idx * 80 + j * 40}>
                          <div
                            style={{
                              padding: '12px 14px',
                              backgroundColor: C.bgWarm,
                              border: `1px solid ${C.borderSoft}`,
                              minHeight: 78,
                            }}
                          >
                            <Ico size={15} strokeWidth={1.6} color={accent} />
                            <div
                              style={{
                                fontFamily: F.body, fontSize: 13, fontWeight: 500,
                                color: C.ink, marginTop: 6, lineHeight: 1.25,
                              }}
                            >
                              {m.t}
                            </div>
                            <div
                              style={{
                                fontFamily: F.body, fontSize: 11, color: C.inkMuted,
                                marginTop: 2, lineHeight: 1.4,
                              }}
                            >
                              {m.d}
                            </div>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Architectural principles */}
        <div className="mt-20">
          <Reveal>
            <div
              style={{
                fontFamily: F.mono, fontSize: 10, letterSpacing: '0.2em',
                color: C.accent, textTransform: 'uppercase', marginBottom: 16,
              }}
            >
              ✦ {t.architecture.principlesTitle}
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {t.architecture.principles.map((p, i) => (
              <Reveal key={i} delay={i * 60}>
                <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 16 }}>
                  <div style={{ fontFamily: F.display, fontSize: 17, fontWeight: 500, color: C.ink, lineHeight: 1.25, marginBottom: 6 }}>
                    {p.t}
                  </div>
                  <div style={{ fontFamily: F.body, fontSize: 13, color: C.inkMuted, lineHeight: 1.55 }}>
                    {p.d}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// ROADMAP & RESPONSIBLE AI
// ============================================================

const Roadmap = ({ t }) => (
  <section id="roadmap" className="py-24 lg:py-32" style={{ backgroundColor: C.bg }}>
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <SectionNumber n={t.roadmap.number} kicker={t.roadmap.kicker} />
      <SectionTitle>{t.roadmap.title}</SectionTitle>
      <div className="mt-8 mb-14 max-w-3xl">
        <Lede>{t.roadmap.lede}</Lede>
      </div>

      {/* Timeline */}
      <div className="overflow-x-auto -mx-6 lg:mx-0 px-6 lg:px-0 mb-16">
        <div style={{ minWidth: 980 }}>
          <div className="grid gap-px" style={{ gridTemplateColumns: 'repeat(6, 1fr)', backgroundColor: C.border }}>
            {t.roadmap.phases.map((p, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: C.bgAlt,
                  padding: '20px 18px',
                  position: 'relative',
                  minHeight: 220,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span
                    style={{
                      fontFamily: F.display,
                      fontSize: 36,
                      fontWeight: 300,
                      fontStyle: 'italic',
                      color: C.accent,
                      lineHeight: 1,
                    }}
                  >
                    {p.n}
                  </span>
                  <span
                    style={{
                      fontFamily: F.mono,
                      fontSize: 9,
                      letterSpacing: '0.15em',
                      color: C.inkLight,
                      textTransform: 'uppercase',
                    }}
                  >
                    {p.weeks}
                  </span>
                </div>
                <div style={{ fontFamily: F.display, fontSize: 16, color: C.ink, fontWeight: 500, lineHeight: 1.25, marginBottom: 8 }}>
                  {p.title}
                </div>
                <div
                  style={{
                    fontFamily: F.body,
                    fontSize: 11.5,
                    color: C.accent,
                    fontWeight: 500,
                    marginBottom: 8,
                  }}
                >
                  ↳ {p.deliverable}
                </div>
                <div style={{ fontFamily: F.body, fontSize: 11, color: C.inkMuted, lineHeight: 1.5 }}>
                  {p.methods}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Annex */}
      <div
        className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-6"
        style={{ padding: '24px', backgroundColor: C.ink, color: '#F6F2E8' }}
      >
        <div className="lg:col-span-3">
          <div
            style={{
              fontFamily: F.mono,
              fontSize: 10,
              letterSpacing: '0.2em',
              color: C.accentBright,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            + Annex
          </div>
          <div style={{ fontFamily: F.display, fontSize: 22, fontWeight: 500, lineHeight: 1.2 }}>
            {t.roadmap.annexTitle}
          </div>
        </div>
        <div className="lg:col-span-9">
          <p
            style={{
              fontFamily: F.body,
              fontSize: 15,
              color: '#C9CFD9',
              lineHeight: 1.65,
              fontWeight: 300,
            }}
          >
            {t.roadmap.annexText}
          </p>
        </div>
      </div>

      {/* Responsible AI */}
      <div className="mb-20">
        <div
          style={{
            fontFamily: F.mono,
            fontSize: 10,
            letterSpacing: '0.2em',
            color: C.accent,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          ✦ {t.roadmap.raiTitle}
        </div>
        <div className="max-w-3xl mb-10">
          <p style={{ fontFamily: F.body, fontSize: 14.5, color: C.inkMuted, lineHeight: 1.6 }}>
            {t.roadmap.raiSub}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: C.border }}>
          {t.roadmap.rai.map((p, i) => (
            <div
              key={i}
              style={{
                backgroundColor: C.bgAlt,
                padding: '24px',
                minHeight: 180,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: C.accentSoft,
                    color: C.accent,
                    fontFamily: F.mono,
                    fontSize: 11,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Shield size={14} color={C.accent} strokeWidth={1.6} />
              </div>
              <div style={{ fontFamily: F.display, fontSize: 17, color: C.ink, fontWeight: 500, lineHeight: 1.25, marginBottom: 8 }}>
                {p.t}
              </div>
              <div style={{ fontFamily: F.body, fontSize: 12.5, color: C.inkMuted, lineHeight: 1.55 }}>
                {p.d}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* International benchmarks */}
      <div>
        <div
          style={{
            fontFamily: F.mono,
            fontSize: 10,
            letterSpacing: '0.2em',
            color: C.accent,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          ✦ {t.roadmap.benchmarksTitle}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
          {t.roadmap.benchmarks.map((b, i) => (
            <div key={i} style={{ borderTop: `1px solid ${C.border}`, paddingTop: 16 }}>
              <div style={{ fontFamily: F.display, fontSize: 17, color: C.ink, fontWeight: 500, lineHeight: 1.25, marginBottom: 6 }}>
                {b.t}
              </div>
              <div style={{ fontFamily: F.body, fontSize: 13, color: C.inkMuted, lineHeight: 1.6 }}>
                {b.d}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ============================================================
// METHODOLOGY LIBRARY
// ============================================================

const Methodology = ({ t }) => (
  <section id="methodology" className="py-24 lg:py-32" style={{ backgroundColor: C.bgWarm }}>
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <SectionNumber n={t.methodology.number} kicker={t.methodology.kicker} />
      <SectionTitle>{t.methodology.title}</SectionTitle>
      <div className="mt-8 mb-14 max-w-3xl">
        <Lede>{t.methodology.lede}</Lede>
      </div>

      <div className="space-y-2">
        {t.methodology.categories.map((cat, idx) => (
          <Reveal key={idx} delay={idx * 50}>
            <div
              style={{
                backgroundColor: C.bgAlt,
                border: `1px solid ${C.borderSoft}`,
                padding: '24px 28px',
              }}
            >
              <div className="flex items-baseline gap-4 mb-5 pb-3" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <span
                  style={{
                    fontFamily: F.display, fontStyle: 'italic',
                    fontSize: 28, color: C.accent, fontWeight: 400, lineHeight: 1,
                    minWidth: 36,
                  }}
                >
                  {cat.tag}
                </span>
                <span
                  style={{
                    fontFamily: F.display, fontSize: 22, fontWeight: 500,
                    color: C.ink, lineHeight: 1.1,
                  }}
                >
                  {cat.name}
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontFamily: F.mono, fontSize: 10, color: C.inkLight,
                    letterSpacing: '0.12em',
                  }}
                >
                  {String(cat.items.length).padStart(2, '0')}&nbsp;ENTRIES
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                {cat.items.map((it, j) => (
                  <div key={j} className="flex gap-3">
                    <span
                      style={{
                        fontFamily: F.mono, fontSize: 10, color: C.accent,
                        letterSpacing: '0.05em', minWidth: 22, marginTop: 2,
                      }}
                    >
                      {String(j + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div
                        style={{
                          fontFamily: F.display, fontSize: 14.5, fontWeight: 500,
                          color: C.ink, lineHeight: 1.3, marginBottom: 4,
                        }}
                      >
                        {it.t}
                      </div>
                      <div style={{ fontFamily: F.body, fontSize: 12, color: C.inkMuted, lineHeight: 1.55 }}>
                        {it.d}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Counterpart note */}
      <Reveal delay={300}>
        <div
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6"
          style={{ borderTop: `1px solid ${C.border}`, paddingTop: 28 }}
        >
          <div className="lg:col-span-3">
            <div
              style={{
                fontFamily: F.mono, fontSize: 10, letterSpacing: '0.2em',
                color: C.accent, textTransform: 'uppercase',
              }}
            >
              ✦ {t.methodology.counterpartTitle}
            </div>
          </div>
          <div className="lg:col-span-9">
            <p
              style={{
                fontFamily: F.display, fontStyle: 'italic', fontWeight: 300,
                fontSize: 'clamp(20px, 2.4vw, 28px)', lineHeight: 1.4,
                color: C.ink, maxWidth: '50ch',
              }}
            >
              {t.methodology.counterpartText}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

// ============================================================
// FOOTER
// ============================================================

const Footer = ({ t }) => (
  <footer style={{ backgroundColor: C.bgDarker, color: '#9DA7BA', padding: '60px 0 40px' }}>
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-5">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                backgroundColor: C.accent,
                color: C.bgDarker,
                fontFamily: F.display,
                fontStyle: 'italic',
                fontSize: 22,
                fontWeight: 500,
              }}
              className="flex items-center justify-center rounded-sm"
            >
              G
            </div>
            <div>
              <div style={{ fontFamily: F.display, fontSize: 19, color: '#F6F2E8', fontWeight: 500 }}>
                Gayrat Tashmatov
              </div>
              <div style={{ fontFamily: F.mono, fontSize: 10, color: C.accentBright, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                IC Application · INSON
              </div>
            </div>
          </div>
          <p style={{ fontFamily: F.body, fontSize: 13, lineHeight: 1.6, color: '#9DA7BA', maxWidth: '40ch' }}>
            {t.footer.l3}
          </p>
        </div>
        <div className="lg:col-span-7">
          <div style={{ fontFamily: F.body, fontSize: 12, lineHeight: 1.7, color: '#9DA7BA' }}>
            <p style={{ marginBottom: 8 }}>{t.footer.l1}</p>
            <p>{t.footer.l2}</p>
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ fontFamily: F.mono, fontSize: 10, color: '#5A6172', letterSpacing: '0.1em' }}>
          UZ-INSON-CS-IC-1.1.3.1 · CONCEPTUAL PROTOTYPE · v0.1
        </div>
        <div style={{ fontFamily: F.mono, fontSize: 10, color: '#5A6172', letterSpacing: '0.1em' }}>
          © 2026 · TASHKENT
        </div>
      </div>
    </div>
  </footer>
);

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [lang, setLang] = useState('en');
  const t = T[lang];

  // Inject Google Fonts
  useEffect(() => {
    const id = 'inson-fonts';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(link);
  }, []);

  return (
    <div
      style={{
        backgroundColor: C.bg,
        fontFamily: F.body,
        color: C.ink,
        minHeight: '100vh',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      }}
    >
      <Nav lang={lang} setLang={setLang} t={t} />
      <Hero t={t} />
      <Problem t={t} />
      <ASIS t={t} />
      <Blueprint t={t} />
      <MobileApp t={t} lang={lang} />
      <Dashboard t={t} lang={lang} />
      <Architecture t={t} />
      <Roadmap t={t} />
      <Methodology t={t} />
      <Footer t={t} />
    </div>
  );
}
