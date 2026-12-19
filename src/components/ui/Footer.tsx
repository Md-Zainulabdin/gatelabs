const Footer = () => {
  return (
    <footer className="border-t w-full border-[#e6e4df] py-10 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-[3px] bg-[#475bff] inline-block" />
          <span className="text-sm font-medium tracking-tight text-[#141413]">
            GateLabs
          </span>
          <span className="text-xs text-[#9e9c96] ml-2">
            Interactive Digital Logic Learning
          </span>
        </div>
        <div className="flex items-center gap-6 text-xs text-[#9e9c96]">
          <a
            href="https://github.com/Md-Zainulabdin/gatelabs"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#141413] transition-colors"
          >
            GitHub
          </a>
          <span>MIT License · © 2026 GateLabs</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
