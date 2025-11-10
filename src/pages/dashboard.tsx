import { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [bookingStats, setBookingStats] = useState<number[]>([]);
  const [serviceLabels, setServiceLabels] = useState<string[]>([]);
  const [serviceCounts, setServiceCounts] = useState<number[]>([]);
  const [feedbackData, setFeedbackData] = useState({ positive: 0, neutral: 0, negative: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch booking trends
        const bookingRes = await fetch("http://localhost:3000/api/analytics/bookings");
        const bookingData = await bookingRes.json();
        setBookingStats(bookingData.weeklyCounts || []);

        // Fetch service popularity
        const serviceRes = await fetch("http://localhost:3000/api/analytics/services");
        const serviceData = await serviceRes.json();
        setServiceLabels(serviceData.labels || []);
        setServiceCounts(serviceData.counts || []);

        // Fetch feedback sentiment
        const feedbackRes = await fetch("http://localhost:3000/api/analytics/feedback");
        const feedbackData = await feedbackRes.json();
        setFeedbackData(feedbackData);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor your laundry business performance</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Booking Trends */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">Weekly Booking Trends</h2>
            <div className="h-64">
              <Line
                data={{
                  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                  datasets: [{
                    label: "Bookings",
                    data: bookingStats,
                    borderColor: "#000000",
                    backgroundColor: "rgba(0,0,0,0.1)",
                    tension: 0.4,
                    fill: true,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        stepSize: 1,
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Service Popularity */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">Service Popularity</h2>
            <div className="h-64">
              <Bar
                data={{
                  labels: serviceLabels,
                  datasets: [{
                    label: "Bookings",
                    data: serviceCounts,
                    backgroundColor: "#000000",
                    borderRadius: 4,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        stepSize: 1,
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>

        {/* Feedback Sentiment */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Customer Feedback Sentiment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">😊</div>
              <div className="text-2xl font-bold text-green-600">{feedbackData.positive}</div>
              <div className="text-gray-600">Positive</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">😐</div>
              <div className="text-2xl font-bold text-yellow-600">{feedbackData.neutral}</div>
              <div className="text-gray-600">Neutral</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">😞</div>
              <div className="text-2xl font-bold text-red-600">{feedbackData.negative}</div>
              <div className="text-gray-600">Negative</div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-black">{bookingStats.reduce((a, b) => a + b, 0)}</div>
            <div className="text-gray-600">Total Bookings (Week)</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-black">{serviceLabels.length}</div>
            <div className="text-gray-600">Active Services</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-green-600">
              {feedbackData.positive + feedbackData.neutral + feedbackData.negative > 0
                ? Math.round((feedbackData.positive / (feedbackData.positive + feedbackData.neutral + feedbackData.negative)) * 100)
                : 0}%
            </div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-black">
              {serviceCounts.length > 0 ? Math.max(...serviceCounts) : 0}
            </div>
            <div className="text-gray-600">Most Popular Service</div>
          </div>
        </div>
      </div>
    </div>
  );
}
