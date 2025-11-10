import { useForm } from "react-hook-form";
import { useState } from "react";

type BookingFormInputs = {
  serviceType: string;
  pickupDate: string;
  notes?: string;
};

const services = [
  { id: "wash_fold", name: "Wash & Fold", price: 500, description: "Professional washing and folding" },
  { id: "dry_clean", name: "Dry Cleaning", price: 800, description: "Expert dry cleaning service" },
  { id: "iron_only", name: "Iron Only", price: 300, description: "Professional ironing service" },
];

export default function BookLaundry() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<BookingFormInputs>();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const selectedService = watch("serviceType");
  const selectedServiceData = services.find(s => s.id === selectedService);

  const onSubmit = async (data: BookingFormInputs) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        console.log("Booking Confirmed", "Your laundry booking has been received!");
        setSubmitted(true);
      } else {
        alert("Booking failed. Please try again.");
      }
    } catch (err) {
      console.error("Booking failed", err);
      alert("Booking failed. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md text-center">
          <div className="text-green-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for choosing Black & White Laundry. We'll contact you soon with pickup details.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Book Another Service
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Your Laundry Service</h1>
            <p className="text-xl text-gray-600">
              Choose your service and schedule a pickup. We'll handle the rest with care and professionalism.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type *
                </label>
                <select
                  {...register("serviceType", { required: "Please select a service" })}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-black focus:border-black"
                >
                  <option value="">Select a service</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} - Ksh {service.price}
                    </option>
                  ))}
                </select>
                {errors.serviceType && (
                  <span className="text-red-500 text-sm mt-1 block">{errors.serviceType.message}</span>
                )}
              </div>

              {selectedServiceData && (
                <div className="bg-gray-50 p-4 rounded-md">
                  <h3 className="font-semibold text-gray-900">{selectedServiceData.name}</h3>
                  <p className="text-gray-600 text-sm">{selectedServiceData.description}</p>
                  <p className="text-lg font-bold text-black mt-2">Ksh {selectedServiceData.price}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Pickup Date *
                </label>
                <input
                  type="date"
                  {...register("pickupDate", { required: "Please select a pickup date" })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-black focus:border-black"
                />
                {errors.pickupDate && (
                  <span className="text-red-500 text-sm mt-1 block">{errors.pickupDate.message}</span>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea
                  {...register("notes")}
                  placeholder="Any special instructions or notes..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-black focus:border-black"
                  rows={4}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3 px-4 rounded-md hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {loading ? "Submitting..." : "Submit Booking"}
              </button>
            </form>
          </div>

          <div className="mt-8 bg-blue-50 p-6 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">What happens next?</h3>
            <ul className="text-gray-700 space-y-1 text-sm">
              <li>• We'll confirm your booking via email</li>
              <li>• Our team will contact you for pickup arrangements</li>
              <li>• Your laundry will be processed with care</li>
              <li>• We'll deliver your fresh, clean clothes back to you</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
