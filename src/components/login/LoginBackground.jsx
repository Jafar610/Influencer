const LoginBackground = () => (
  <>
    {/* Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#c084fc18_1px,transparent_1px),linear-gradient(to_bottom,#c084fc18_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
    {/* Warm violet blob */}
    <div className="absolute top-1/4 left-10 w-96 h-96 bg-violet-400/20 dark:bg-brand/20 rounded-full filter blur-3xl animate-float-slow opacity-70 pointer-events-none" />
    {/* Rose blob */}
    <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-rose-400/20 dark:bg-accent-pink/15 rounded-full filter blur-3xl animate-float-delayed opacity-70 pointer-events-none" />
    {/* Amber blob */}
    <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-amber-300/25 dark:bg-accent-cyan/15 rounded-full filter blur-3xl animate-pulse-glow pointer-events-none" />
    {/* Top-right teal hint */}
    <div className="absolute -top-10 right-1/4 w-72 h-72 bg-teal-300/20 dark:bg-transparent rounded-full filter blur-3xl animate-float-slow opacity-60 pointer-events-none" />
  </>
);

export default LoginBackground;
