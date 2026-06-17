import { useState } from "react";
import LoginBackground from "../components/login/LoginBackground";
import LoginHeader from "../components/login/LoginHeader";
import LoginHero from "../components/login/LoginHero";
import LoginFooter from "../components/login/LoginFooter";
import LoginModal from "../components/login/LoginModal";

const INITIAL_FORM = { id: "", name: "", contact: "", password: "", role: "" };

const Login = () => {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.id.trim()) newErrors.id = "ID is required";
    else if (formData.id.length < 3)
      newErrors.id = "ID must be at least 3 characters";

    if (!formData.name.trim())
      newErrors.name = "Full Name or Company Name is required";

    if (!formData.contact.trim()) {
      newErrors.contact = "Phone or Email is required";
    } else {
      const isEmail = formData.contact.includes("@");
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact);
      const phoneOk = /^\+?[1-9]\d{1,14}$|^[0-9]{10,12}$/.test(
        formData.contact.replace(/[\s\-()]/g, ""),
      );
      if (isEmail && !emailOk)
        newErrors.contact = "Invalid email address format";
      else if (!isEmail && !phoneOk)
        newErrors.contact = "Invalid phone number format";
    }

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (!formData.role) newErrors.role = "Please select a role";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowLoginForm(false);
      setFormData(INITIAL_FORM);
    }, 2000);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      <LoginBackground />
      <LoginHeader onGetStarted={() => setShowLoginForm(true)} />
      <LoginHero onGetStarted={() => setShowLoginForm(true)} />
      <LoginFooter />

      {showLoginForm && (
        <LoginModal
          formData={formData}
          errors={errors}
          showPassword={showPassword}
          isLoading={isLoading}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onClose={() => setShowLoginForm(false)}
          onTogglePassword={() => setShowPassword((p) => !p)}
        />
      )}
    </div>
  );
};

export default Login;
