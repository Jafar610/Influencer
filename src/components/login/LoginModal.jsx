import {
  FiHash,
  FiUser,
  FiBriefcase,
  FiMail,
  FiLock,
  FiUsers,
  FiEye,
  FiEyeOff,
  FiX,
} from "react-icons/fi";
import logo from "../../assets/img/influencerhubbd_logo.jpg";
import InputField from "../InputField";
import SelectField from "../SelectField";
import Button from "../Button";

const roles = [
  { value: "super-admin", label: "Super Admin" },
  { value: "admin", label: "Admin" },
  { value: "influencer", label: "Influencer" },
  { value: "businessman", label: "Businessman" },
  { value: "agent", label: "Agent" },
];

const LoginModal = ({
  formData,
  errors,
  showPassword,
  isLoading,
  onChange,
  onSubmit,
  onClose,
  onTogglePassword,
}) => {
  const isBusiness = formData.role === "businessman";
  const nameLabel = "Full Name or Company Name";
  const namePlaceholder = isBusiness
    ? "Enter company name"
    : "Enter your full name";
  const nameIcon = isBusiness ? FiBriefcase : FiUser;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xl animate-fade-in">
      {/* Click-to-close backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Card */}
      <div className="glassmorphism-card rounded-2xl md:max-w-2xl max-w-md w-full p-8 border border-white/10 shadow-2xl relative overflow-hidden z-10">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-brand/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-accent-pink/15 rounded-full blur-2xl pointer-events-none" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-2 rounded-xl text-slate-450 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/10 transition-all duration-200 cursor-pointer"
          aria-label="Close form"
        >
          <FiX className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <img
            src={logo}
            alt="InfluencerHub Logo"
            className="w-8 h-8 rounded-lg object-cover shadow-md"
          />
          <span className="font-bold tracking-tight text-white text-sm">
            InfluencerHub Portal
          </span>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Account Verification
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 font-medium">
            Enter your details to log in to your creator portal.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
            <div className="md:col-span-2">
              <SelectField
                label="Account Role"
                id="role"
                value={formData.role}
                onChange={onChange}
                options={roles}
                icon={FiUsers}
                error={errors.role}
                required
              />
            </div>

            <div>
              <InputField
                label="User ID"
                id="id"
                type="text"
                placeholder="e.g. USR-4890"
                value={formData.id}
                onChange={onChange}
                icon={FiHash}
                error={errors.id}
                required
              />
            </div>

            <div>
              <InputField
                label={nameLabel}
                id="name"
                type="text"
                placeholder={namePlaceholder}
                value={formData.name}
                onChange={onChange}
                icon={nameIcon}
                error={errors.name}
                required
              />
            </div>

            <div>
              <InputField
                label="Phone or Email"
                id="contact"
                type="text"
                placeholder="name@domain.com or +123456789"
                value={formData.contact}
                onChange={onChange}
                icon={FiMail}
                error={errors.contact}
                required
              />
            </div>

            <div className="relative">
              <InputField
                label="Password"
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={onChange}
                icon={FiLock}
                error={errors.password}
                required
              />
              <button
                type="button"
                onClick={onTogglePassword}
                className="absolute right-3.5 top-[37px] text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <FiEyeOff className="w-5 h-5" />
                ) : (
                  <FiEye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Remember / Forgot */}
          <div className="flex items-center justify-between text-xs py-1">
            <label className="flex items-center gap-2 cursor-pointer select-none group">
              <input
                type="checkbox"
                className="w-3.5 h-3.5 rounded border-slate-300 dark:border-darkBg-border text-brand focus:ring-brand dark:bg-slate-900"
              />
              <span className="text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-white transition-colors">
                Remember me
              </span>
            </label>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Password reset.");
              }}
              className="font-medium text-brand dark:text-accent-cyan hover:text-brand-light dark:hover:text-accent-cyan/85 transition-colors"
            >
              Forgot Password?
            </a>
          </div>

          <div className="pt-2">
            <Button type="submit" isLoading={isLoading} className="w-full">
              Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
