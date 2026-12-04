"use client";

import { useState } from "react";

type Tab = { key: string; label: string; content: React.ReactNode };

export const PostTabs = ({ tabs }: { tabs: Tab[] }) => {
  const [active, setActive] = useState(tabs[0]?.key);

  return (
    <>
      <div role="tablist" className="flex space-x-6 mb-4 border-b border-gray-800">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={active === tab.key}
            onClick={() => setActive(tab.key)}
            className={`pb-2 -mb-px border-b-2 ${
              active === tab.key
                ? "border-yellow-200 text-yellow-200"
                : "border-transparent text-gray-500 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.key} role="tabpanel" hidden={active !== tab.key}>
          {tab.content}
        </div>
      ))}
    </>
  );
};
