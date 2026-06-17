import { FiChevronRight } from "react-icons/fi";
import logo from "../../assets/img/influencerhubbd_logo.jpg";

const LoginHeader = ({ onGetStarted }) => (
  <header className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
    {/* Logo */}
    <div className="flex items-center gap-2 cursor-pointer select-none">
      <img
        src={logo}
        alt="InfluencerHub Logo"
        className="w-10 h-10 rounded-xl object-cover shadow-lg shadow-brand/30"
      />
      <div>
        <span className="font-bold tracking-tight text-xl bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
          InfluencerHub
        </span>
        <span className="text-[10px] block font-semibold text-accent-cyan tracking-widest uppercase">
          Marketplace
        </span>
      </div>
    </div>

    {/* Actions */}
    <button
      onClick={onGetStarted}
      className="group flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide text-white bg-gradient-to-r from-brand to-accent-pink hover:from-brand-light hover:to-accent-pink shadow-lg shadow-brand/25 hover:shadow-brand/40 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
    >
      Get Started
      <FiChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>
  </header>
);

export default LoginHeader;
