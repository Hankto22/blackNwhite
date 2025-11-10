import { useState } from 'react';

export default function ReferralWidget() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleReferral = async () => {
    if (!email) {
      setMessage("Please enter an email address.");
      return;
    }
    setIsLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setMessage("Referral sent!");
        setEmail("");
      } else {
        setMessage("Failed to send referral. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Refer a Friend</h2>
      <input
        type="email"
        placeholder="Friend's email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <button
        onClick={handleReferral}
        disabled={isLoading}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Sending..." : "Send Referral"}
      </button>
      {message && (
        <p className={`mt-2 ${message.includes("sent") ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
