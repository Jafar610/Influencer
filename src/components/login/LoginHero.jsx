import {
  FiChevronRight,
  FiTrendingUp,
  FiDollarSign,
  FiStar,
  FiUsers,
  FiBarChart2,
  FiCheckCircle,
  FiBell,
  FiSearch,
} from "react-icons/fi";
import logo from "../../assets/img/influencerhubbd_logo.jpg";

const influencers = [
  {
    initials: "HT",
    name: "Habteyesus Tsegaye",
    niche: "Fashion & Lifestyle",
    followers: "2.4M",
    engagement: "6.8%",
    deal: "$9,200",
    color: "from-brand to-accent-pink",
    status: "Active",
  },
  {
    initials: "JM",
    name: "Jafar Mohamed",
    niche: "Tech & Gaming",
    followers: "1.1M",
    engagement: "9.1%",
    deal: "$5,800",
    color: "from-accent-cyan to-brand-light",
    status: "Pending",
  },
  {
    initials: "ZM",
    name: "Zaynu Mohamed",
    niche: "Wellness & Fitness",
    followers: "890K",
    engagement: "11.3%",
    deal: "$4,400",
    color: "from-accent-pink to-accent-amber",
    status: "Active",
  },
];

const LoginHero = ({ onGetStarted }) => (
  <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12 py-12 lg:py-24">
    {/* Left: Welcome Text */}
    <div className="flex-1 text-center lg:text-left max-w-2xl">
      <span className="px-3 py-1 text-xs font-semibold tracking-wider text-accent-cyan uppercase bg-accent-cyan/10 border border-accent-cyan/20 rounded-full inline-block mb-6 animate-pulse">
        Next-Gen Creator Portal
      </span>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white">
        Welcome to <br />
        <span className="bg-gradient-to-r from-brand-light via-accent-pink to-accent-cyan bg-clip-text text-transparent drop-shadow-sm">
          InfluencerHub Workspace
        </span>
      </h1>
      <p className="text-base sm:text-lg text-slate-400 mb-8 leading-relaxed font-light">
        The premium workspace connecting top-tier influencers with
        industry-leading brands. Get access to active listings, track payouts,
        and measure performance live.
      </p>
      <button
        onClick={onGetStarted}
        className="group relative px-8 py-4 rounded-xl font-bold tracking-wide text-white bg-gradient-to-r from-brand to-accent-pink hover:from-brand-light hover:to-accent-pink shadow-lg shadow-brand/20 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-98 flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer"
      >
        Get Started
        <FiChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>

    {/* Right: Portal Preview Card */}
    <div className="flex-1 w-full max-w-md relative select-none">
      <div className="glassmorphism-card rounded-2xl overflow-hidden shadow-2xl animate-float-slow border border-white/10">
        {/* Portal Top Bar */}
        <div className="bg-slate-900/80 px-4 py-3 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="InfluencerHub"
              className="w-6 h-6 rounded-lg object-cover"
            />
            <span className="text-xs font-bold text-white tracking-tight">
              InfluencerHub
            </span>
            <span className="text-[10px] text-accent-cyan font-semibold uppercase tracking-widest">
              Marketplace
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <FiBell className="w-4 h-4 text-slate-400" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-pink rounded-full" />
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand to-accent-pink flex items-center justify-center text-[9px] font-bold text-white">
              AD
            </div>
          </div>
        </div>

        {/* Nav Tabs */}
        <div className="bg-slate-900/60 px-4 flex gap-4 border-b border-white/5">
          {["Dashboard", "Influencers", "Deals", "Payouts"].map((tab, i) => (
            <span
              key={tab}
              className={`text-[11px] font-semibold py-2.5 cursor-pointer transition-colors ${i === 1 ? "text-accent-cyan border-b-2 border-accent-cyan" : "text-slate-500 hover:text-slate-300"}`}
            >
              {tab}
            </span>
          ))}
        </div>

        {/* Search + Stats Row */}
        <div className="p-4 bg-slate-900/40 space-y-3">
          <div className="flex items-center gap-2 bg-slate-800/60 rounded-lg px-3 py-2 border border-white/5">
            <FiSearch className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-500">
              Search influencers, brands, deals...
            </span>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                icon: FiUsers,
                label: "Influencers",
                value: "1,284",
                color: "text-brand-light",
              },
              {
                icon: FiDollarSign,
                label: "Total Deals",
                value: "$248K",
                color: "text-emerald-400",
              },
              {
                icon: FiTrendingUp,
                label: "Avg. Engage",
                value: "8.7%",
                color: "text-accent-cyan",
              },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="bg-slate-800/50 rounded-xl p-2.5 border border-white/5 text-center"
              >
                <Icon className={`w-3.5 h-3.5 mx-auto mb-1 ${color}`} />
                <p className={`text-xs font-bold ${color}`}>{value}</p>
                <p className="text-[9px] text-slate-500 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Influencer Rows */}
          <div className="space-y-2">
            {influencers.map((inf) => (
              <div
                key={inf.name}
                className="flex items-center gap-3 bg-slate-800/40 rounded-xl px-3 py-2.5 border border-white/5 hover:border-brand/30 transition-colors"
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-tr ${inf.color} flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0`}
                >
                  {inf.initials}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {inf.name}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {inf.niche}
                  </p>
                </div>
                {/* Stats */}
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-emerald-400">
                    {inf.deal}
                  </p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <FiBarChart2 className="w-2.5 h-2.5 text-slate-500" />
                    <span className="text-[9px] text-slate-400">
                      {inf.followers}
                    </span>
                  </div>
                </div>
                {/* Status */}
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${inf.status === "Active" ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"}`}
                >
                  {inf.status}
                </span>
              </div>
            ))}
          </div>

          {/* Footer Row */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <FiCheckCircle className="w-3 h-3 text-emerald-400" />
              <span>3 deals closing this week</span>
            </div>
            <span className="text-[10px] text-accent-cyan font-semibold cursor-pointer hover:text-white transition-colors flex items-center gap-0.5">
              View all <FiChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Floating Payout Badge */}
      <div className="absolute -bottom-5 -left-5 bg-slate-900/90 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 shadow-2xl flex items-center gap-3 animate-float-delayed">
        <div className="w-8 h-8 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
          <FiDollarSign className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider">
            Next Payout
          </p>
          <p className="text-sm font-bold text-white">$24,850.00</p>
        </div>
        <div className="flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full">
          <FiTrendingUp className="w-3 h-3 text-emerald-400" />
          <span className="text-[10px] font-bold text-emerald-400">+18%</span>
        </div>
      </div>

      {/* Floating Engagement Badge */}
      <div className="absolute -top-4 -right-4 bg-slate-900/90 backdrop-blur-md rounded-xl p-3 border border-white/10 shadow-xl flex items-center gap-2 animate-float-slow">
        <FiStar className="w-4 h-4 text-accent-amber" />
        <div>
          <p className="text-[9px] text-slate-500 uppercase tracking-wider">
            Top Match
          </p>
          <p className="text-xs font-bold text-white">Habteyesus T · 98%</p>
        </div>
      </div>
    </div>
  </main>
);

export default LoginHero;
