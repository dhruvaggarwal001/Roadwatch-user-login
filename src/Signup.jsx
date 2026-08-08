import { useState } from "react";
import toast from "react-hot-toast";

function Signup() {
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const handleLogin = () => {
    if(name.trim() === ""){
        toast.error("Please enter name")
        return;
    }
    if(email.trim() === ""){
        toast.error("Please enter email");
        return;
    }
    if(password.trim() === ""){
        toast.error("Please enter password")
        return;
    }
    toast.success("Login validation successful")
  }

  const handleSignup = () => {
    if (name.trim() === "") {
      toast.error("Please enter your name");
      return;
    }

    if (email.trim() === "") {
      toast.error("Please enter your email");
      return;
    }

    if (password.trim() === "") {
      toast.error("Please enter your password");
      return;
    }

    if (confirmPassword.trim() === "") {
      toast.error("Please confirm your password");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    toast.success("Account Created Successfully!");
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setShowConfirmPassword(false);

    // Spring Boot Signup API will be called here
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 flex justify-center items-center">

      <div className="bg-white w-[430px] rounded-2xl shadow-2xl p-8">

        <h1 className="text-5xl font-bold text-center text-red-700">
          RoadWatch
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-8 text-lg">
          Join us and get started today
        </p>

        {/* Name */}

        <div className="mb-5">
          <label className="block mb-2 font-semibold text-gray-700">
            Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}

        <div className="mb-5">
          <label className="block mb-2 font-semibold text-gray-700">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}

        <div className="mb-5">
          <label className="block mb-2 font-semibold text-gray-700">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        

        {showConfirmPassword && (
          <div className="mb-6 animate-fade-in">
            <label className="block mb-2 font-semibold text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        

        {!showConfirmPassword ? (
          <div className="flex gap-4">

            <button onClick={handleLogin}
              className="w-1/2 border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-300"
            >
              Login
            </button>

            <button
              onClick={() => setShowConfirmPassword(true)}
              className="w-1/2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Sign Up
            </button>

          </div>
        ) : (
          <button
            onClick={handleSignup}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300 shadow-lg"
          >
            Create Account
          </button>
        )}

      </div>

    </div>
  );
}

export default Signup;