import { Star, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { NAV_TABS } from "@/src/libs/navigation";

const Navbar = ({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (t: string) => void;
}) => {
  const [stars, setStars] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/repos/Md-Zainulabdin/gatelabs")
      .then((res) => res.json())
      .then((data) => setStars(data.stargazers_count))
      .catch(() => setStars(0));
  }, []);

  const handleTab = (tab: string) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  return (
    <nav className="border-b border-[#e6e4df] bg-[#faf9f7]/95 backdrop-blur-sm text-[#141413] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex justify-between h-14 items-center">
          {/* Left: Brand */}
          <button
            onClick={() => handleTab("hero")}
            className="flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer"
          >
            <span className="w-6 h-6 rounded-[4px] bg-[#475bff] flex items-center justify-center shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 5H5M2 11H5M5 3.5H8.5C11 3.5 13 5.5 13 8C13 10.5 11 12.5 8.5 12.5H5V3.5ZM13 8H15"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[15px] font-medium tracking-[-0.01em] text-[#141413]">
              GateLabs
            </span>
          </button>

          {/* Right: Desktop nav + GitHub + mobile menu */}
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6">
              {NAV_TABS.map((tab) =>
                tab.disabled ? (
                  <div key={tab.id} className="flex items-center gap-1.5">
                    <button
                      disabled
                      className="text-[13.5px] font-normal text-[#9e9c96] cursor-not-allowed"
                    >
                      {tab.label}
                    </button>
                    {tab.badge && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9e9c96] bg-[#f2f0eb] px-1.5 py-0.5 rounded-[3px]">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                ) : (
                  <button
                    key={tab.id}
                    onClick={() => handleTab(tab.id)}
                    className={`text-[13.5px] transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? "text-[#475bff] font-medium"
                        : "text-[#5c5b57] hover:text-[#141413]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ),
              )}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Md-Zainulabdin/gatelabs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GateLabs on GitHub"
                className="inline-flex gap-2 items-center h-8 px-2.5 bg-white border border-[#e6e4df] hover:border-[#141413] rounded-[4px] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 30 30"
                  fill="currentColor"
                  className="text-[#141413]"
                >
                  <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z" />
                </svg>
                {stars === null ? (
                  <span className="font-mono text-[11px] text-[#9e9c96]">
                    ...
                  </span>
                ) : stars === 0 ? (
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[#5c5b57]">
                    <Star className="w-3 h-3 text-[#475bff]" />
                    Star
                  </span>
                ) : (
                  <span className="font-mono text-[11px] font-medium text-[#141413]">
                    {stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars}
                  </span>
                )}
              </a>

              {/* Hamburger: mobile only */}
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="md:hidden h-8 w-8 inline-flex items-center justify-center bg-white border border-[#e6e4df] rounded-[4px] hover:border-[#141413] transition-colors"
              >
                {menuOpen ? (
                  <X className="w-4 h-4 text-[#141413]" />
                ) : (
                  <Menu className="w-4 h-4 text-[#141413]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden border-t border-[#e6e4df] bg-[#faf9f7] overflow-hidden transition-all duration-200 ease-in-out ${
          menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-3.5">
          {NAV_TABS.map((tab) =>
            tab.disabled ? (
              <div key={tab.id} className="flex items-center gap-2">
                <button
                  disabled
                  className="text-sm text-[#9e9c96] cursor-not-allowed"
                >
                  {tab.label}
                </button>
                {tab.badge && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9e9c96] bg-[#f2f0eb] px-1.5 py-0.5 rounded-[3px]">
                    {tab.badge}
                  </span>
                )}
              </div>
            ) : (
              <button
                key={tab.id}
                onClick={() => handleTab(tab.id)}
                className={`text-left text-sm transition-colors ${
                  activeTab === tab.id
                    ? "text-[#475bff] font-medium"
                    : "text-[#5c5b57]"
                }`}
              >
                {tab.label}
              </button>
            ),
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
