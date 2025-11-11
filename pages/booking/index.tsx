
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/router";
import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";

interface BookingData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  billingAddress: string;
  propertyId: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
}

export default function BookingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const bookingDetails = {
    propertyName: "Villa Arrecife Beach House",
    price: 7500,
    bookingFee: 65,
    totalNights: 3,
    startDate: "24 August 2024",
    propertyId: router.query.propertyId as string,
  };

  const handleBookingSubmit = async (formData: BookingData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const bookingPayload = {
        ...formData,
        propertyId: bookingDetails.propertyId,
        totalAmount: bookingDetails.price * bookingDetails.totalNights + bookingDetails.bookingFee,
      };

      const response = await axios.post("/api/bookings", bookingPayload);
      
      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/booking-confirmation");
        }, 2000);
      }
    } catch (error: any) {
      console.error("Error submitting booking:", error);
      setError(
        error.response?.data?.message || 
        "Failed to submit booking. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Complete Your Booking
        </h1>

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
            <p className="font-semibold">Booking confirmed successfully!</p>
            <p>Redirecting to confirmation page...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <BookingForm 
              onSubmit={handleBookingSubmit}
              loading={loading}
            />
            <CancellationPolicy />
          </div>

          <div className="lg:col-span-1">
            <OrderSummary bookingDetails={bookingDetails} />
          </div>
        </div>
      </div>
    </div>
  );
}