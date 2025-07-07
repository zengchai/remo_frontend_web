import { useState } from "react";
import { useAuth } from "../../contexts/AuthProvider";
import { useNavigate } from "react-router-dom";
import { MdOutlineSportsMotorsports } from "react-icons/md";
import { message } from "antd";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // Add loading state

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      message.error("Password must be at least 6 characters.");
      return;
    }
    setLoading(true); // Start loading
    try {
      const result = await signin(email, password);
      if (result.data.success && result.data.roles.includes("ROLE_ADMIN")) {
              message.success("Sign in successful");
        navigate("/dashboard");
      } else {
        message.error("Unauthorized");
      }
    } catch (error) {
      message.error(error.response?.data?.error || error.message);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-10 bg-base-200">
      <div className="flex w-full max-w-6xl bg-base-100">
        {/* Left Side - Form */}
        <div className="flex-1 p-8 flex flex-col justify-center">
          <div className="text-left mb-7">
            <h1 className="text-3xl font-bold text-base-content">Sign In</h1>
            <p className="mt-3 text-base-content/80">
              Enter your email and password to sign in to the system
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-control">
              <label className="input validator input-bordered w-full rounded-lg">
                {/* ...existing SVG and input... */}
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="form-control">
              <label className="input validator input-bordered w-full rounded-lg">
                {/* ...existing SVG and input... */}
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
            </div>

            <button
              type="submit"
              className="text-white bg-black w-full py-3 rounded-lg text-lg"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* Right Side - Branding */}
        <div className="text-white max-lg:hidden flex md:w-2/5 flex-col items-center justify-center p-8 text-center bg-main-dark-bg rounded-lg shadow-xl">
          <MdOutlineSportsMotorsports className="text-7xl mb-6" />
          <h2 className="text-2xl font-bold mb-4">ReMo</h2>
          <p className="text-sm">
            Revolutionizing Motorcycle Transactions
            <br />
            with Precision and Ease
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;