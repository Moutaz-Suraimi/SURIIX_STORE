import React, { memo } from "react";

// A quiet, neutral canvas keeps attention on the store and its content.
const PageBackground = memo(({ children }: { children: React.ReactNode }) => (
  <div className="relative min-h-screen bg-[#fafafa] text-[#171717] dark:bg-[#111112] dark:text-[#ededed]">
    <div className="relative z-10">{children}</div>
  </div>
));

PageBackground.displayName = "PageBackground";
export default PageBackground;
