import { Sparkles } from "lucide-react";
import { parallax } from "../../../../lib/utils";

const QuestLog = () => {
  return (
    <div className="absolute left-10 bottom-6 w-75 animate-float-delayed">
      <div
        style={parallax(-28)}
        className="rounded-[1.5rem] bg-ink p-5 text-ink-foreground elevate-float"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="h-2.5 w-2.5 rounded-full bg-highlight" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
          <span className="ml-auto flex items-center gap-1.5 text-xs opacity-60">
            <Sparkles className="h-3 w-3" /> Button.tsx
          </span>
        </div>
        <pre className="mt-4 overflow-hidden font-mono text-[13px] leading-relaxed">
          <code>
            <span className="opacity-50">{"<"}</span>Button{"\n"}
            {"  "}variant=<span className="text-highlight">"brand"</span>
            {"\n"}
            {"  "}aria-label=<span className="text-highlight">"Ship it"</span>
            {"\n"}
            <span className="opacity-50">{"/>"}</span>
          </code>
        </pre>
      </div>
    </div>
  );
};

export default QuestLog;
