import { useState } from "react";

const Form = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setError("");
    alert("Form submitted successfully!");
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-lg max-w-sm space-y-2"
    >
      <label className="block mb-2 font-medium">Email</label>
      <input
        type="email"
        className="w-full border p-2 rounded mb-2"
        placeholder="Please Enter your email here"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <button className="bg-primary text-white px-4 py-2 rounded cursor-pointer">
        Submit
      </button>
    </form>
  );
};

export default Form;
