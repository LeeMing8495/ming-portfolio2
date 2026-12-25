import {
  Bot,
  Database,
  FileSearch,
  MessageSquare,
  Wrench,
  ArrowDown,
  Check,
} from "lucide-react";
import { BorderBeam } from "@/components/magicui/magic-card";
export function AIWorkflow() {
  return (
    <div className="workflow">
      <div className="workflow-grid" aria-hidden="true" />
      <div className="workflow-caption">
        <span className="status-dot" /> FROM REQUEST TO RESPONSE{" "}
        <span>01 — 05</span>
      </div>
      <div className="flow-node request">
        <MessageSquare size={17} />
        <span>
          User request<small>A question. A task. A starting point.</small>
        </span>
      </div>
      <div className="flow-line" />
      <div className="flow-branches">
        <div className="flow-node">
          <FileSearch size={18} />
          <span>
            Retrieval<small>Relevant context</small>
          </span>
        </div>
        <div className="flow-node">
          <Database size={18} />
          <span>
            Knowledge<small>Approved sources</small>
          </span>
        </div>
      </div>
      <div className="flow-merge" />
      <div className="flow-node agent">
        <span className="agent-icon">
          <Bot size={27} />
        </span>
        <span>
          AI agent<small>Reason · Retrieve · Act</small>
        </span>
        <BorderBeam />
      </div>
      <div className="flow-line" />
      <div className="flow-node tools">
        <Wrench size={16} />
        <span>Tool calling</span>
        <span className="tool-tag">APIs & functions</span>
      </div>
      <div className="flow-line" />
      <div className="flow-node response">
        <Check size={17} />
        <span>Useful response</span>
        <ArrowDown size={15} />
      </div>
      <p className="workflow-note">
        Conceptual workflow · Built around real problems
      </p>
    </div>
  );
}
export function ProjectDiagram({
  steps,
  index = 0,
  label = "CONCEPTUAL WORKFLOW",
}: {
  steps: string[];
  index?: number;
  label?: string;
}) {
  return (
    <div className={`project-diagram diagram-${index}`} aria-label={label}>
      <div className="diagram-label">
        <span>{label}</span>
        <span>0{index + 1}</span>
      </div>
      <div className="diagram-nodes">
        {steps.map((step, i) => (
          <div key={step} className="diagram-node">
            <span>
              {i === 0 ? (
                <MessageSquare size={19} />
              ) : i === steps.length - 1 ? (
                <Check size={19} />
              ) : i === 1 ? (
                <Database size={19} />
              ) : (
                <Bot size={19} />
              )}
            </span>
            <small>{step}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
