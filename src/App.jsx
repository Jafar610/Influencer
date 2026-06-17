import { useEffect } from "react";
import Login from "./pages/Login";

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <Login />
    </div>
  );
}

export default App;
