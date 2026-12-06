
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Loader2, XCircle } from "lucide-react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    async function verifyPayment() {
      if (!sessionId) {
        setMessage("Payment session ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/bookings", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            session_id: sessionId,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Payment verification failed.");
        }

        setSuccess(true);
        setMessage("Your payment was successful! Your booking is confirmed.");
      } catch (error) {
        setSuccess(false);
        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong while verifying payment."
        );
      } finally {
        setLoading(false);
      }
    }

    verifyPayment();
  }, [sessionId]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf7f3] px-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg">
        {loading ? (
          <>
            <Loader2 className="mx-auto mb-5 h-16 w-16 animate-spin text-[#26382b]" />
            <h1 className="text-2xl font-bold text-[#26382b]">
              Verifying Payment
            </h1>
          </>
        ) : success ? (
          <>
            <CheckCircle className="mx-auto mb-5 h-16 w-16 text-green-600" />
            <h1 className="text-2xl font-bold text-[#26382b]">
              Payment Successful!
            </h1>
          </>
        ) : (
          <>
            <XCircle className="mx-auto mb-5 h-16 w-16 text-red-500" />
            <h1 className="text-2xl font-bold text-[#26382b]">
              Payment Verification Failed
            </h1>
          </>
        )}

        <p className="mt-4 text-gray-600">{message}</p>

        {!loading && (
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/dashboard/user/my-rentals"
              className="rounded-xl bg-[#26382b] px-6 py-3 font-semibold text-white hover:bg-[#354b3a]"
            >
              View My Rentals
            </Link>

            <Link
              href="/"
              className="font-medium text-[#26382b] hover:underline"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#faf7f3] px-4">
          <div className="text-center">
            <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-[#26382b]" />
            <p className="text-[#737d72]">Loading payment details...</p>
          </div>
        </main>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}

