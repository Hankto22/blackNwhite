import { useEffect, useState } from "react";

export default function FeedbackSentiment() {
  const [data, setData] = useState({ positive: 0, neutral: 0, negative: 0 });

  useEffect(() => {
    fetch("/api/analytics/feedback")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Feedback Sentiment</h2>
      <ul className="space-y-2">
        <li className="text-green-600">😊 Positive: {data.positive}</li>
        <li className="text-yellow-600">😐 Neutral: {data.neutral}</li>
        <li className="text-red-600">😞 Negative: {data.negative}</li>
      </ul>
    </div>
  );
}
