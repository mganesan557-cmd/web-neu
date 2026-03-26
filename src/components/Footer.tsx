import logo from "@/assets/brand-mark.svg";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background/60 px-6 pb-28 pt-10 backdrop-blur-[6px] sm:pb-10">
      <div className="container-tight flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Web Neu" className="h-10 w-10 object-contain" />
          <span className="font-display text-sm font-bold text-foreground">Web Neu</span>
        </div>
        <p className="text-xs text-muted-foreground font-sans">
          Copyright {new Date().getFullYear()} Web Neu. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
