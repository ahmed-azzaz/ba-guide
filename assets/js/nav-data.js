// Central site map used by nav.js to build the sidebar and breadcrumbs on every page.
const NAV_SECTIONS = [
  {
    title: "Foundations",
    items: [
      { file: "requirements-gathering.html", title: "Requirements Gathering" },
      { file: "stakeholder-analysis.html", title: "Stakeholder Analysis" },
      { file: "decomposition-dependencies.html", title: "Decomposition & Dependency Mapping" },
      { file: "validation-verification.html", title: "Validation vs Verification" },
      { file: "traceability-rtm.html", title: "Traceability & RTM" },
    ],
  },
  {
    title: "Deliverables",
    items: [
      { file: "brd.html", title: "Business Requirements Document (BRD)" },
      { file: "user-stories.html", title: "User Stories" },
    ],
  },
  {
    title: "Modeling Tools",
    items: [
      { file: "context-diagram.html", title: "Context Diagram" },
      { file: "decision-table.html", title: "Decision Table" },
      { file: "process-map.html", title: "Process Map" },
      { file: "swimlane-diagram.html", title: "Swimlane Diagram" },
      { file: "activity-diagram.html", title: "Activity Diagram (UML)" },
      { file: "sequence-diagram.html", title: "Sequence Diagram (UML)" },
      { file: "bpmn.html", title: "BPMN" },
      { file: "uml-overview.html", title: "UML Overview" },
      { file: "use-case-diagram.html", title: "Use Case Diagram" },
      { file: "state-machine-diagram.html", title: "State Machine Diagram" },
      { file: "class-diagram.html", title: "Class Diagram" },
      { file: "component-diagram.html", title: "Component Diagram" },
      { file: "deployment-diagram.html", title: "Deployment Diagram" },
      { file: "data-model-erd.html", title: "Data Model (ERD)" },
    ],
  },
  {
    title: "Prioritization Techniques",
    items: [
      { file: "prioritization-overview.html", title: "Overview & Comparison" },
      { file: "moscow.html", title: "MoSCoW" },
      { file: "value-effort.html", title: "Value vs Effort" },
      { file: "kano.html", title: "Kano Model" },
      { file: "wsjf.html", title: "WSJF" },
      { file: "cost-of-delay.html", title: "Cost of Delay" },
      { file: "weighted-scoring.html", title: "Weighted Scoring" },
      { file: "hundred-dollar-test.html", title: "100-Dollar Test" },
      { file: "dot-voting.html", title: "Dot Voting" },
    ],
  },
  {
    title: "Reference",
    items: [
      { file: "glossary.html", title: "Glossary of Terms" },
    ],
  },
];
