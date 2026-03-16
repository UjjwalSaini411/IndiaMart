"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface UseLeadSquaredFormOptions {
  onSuccess?: () => void;
}

export function useLeadSquaredForm(options?: UseLeadSquaredFormOptions) {
  const router = useRouter();
  const [formData, setFormData] = useState<LeadFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const leadData = [
      { Attribute: "FirstName", Value: formData.name },
      { Attribute: "EmailAddress", Value: formData.email },
      { Attribute: "Phone", Value: formData.phone },
      { Attribute: "Source", Value: "India mart Ujjwal Site" },
    ];

    try {
      const url =
        "https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture?accessKey=u$r27caa80ec37d3ea199295505b572079b&secretKey=0dd7ac29911712d088ce64e2376508d2d9e8f2a2";

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData),
      });

      const contentType = res.headers.get("content-type");
      let result: any;
      if (contentType && contentType.includes("application/json")) {
        result = await res.json();
      } else {
        result = await res.text();
      }

      console.log("API Response:", result);

      if (res.ok && result.Status === "Success") {
        const isNew = result?.Message?.IsCreated;

        // Fire Google Ads conversion
        if (typeof window !== "undefined") {
          const w = window as any;
          if (typeof w.gtag === "function") {
            w.gtag("event", "conversion", {
              send_to: "AW-17335374140/z2RvCPy9qfIaELyik8pA",
              value: 1.0,
              currency: "INR",
            });
          } else {
            w.dataLayer = w.dataLayer || [];
            w.dataLayer.push({
              event: "conversion",
              send_to: "AW-17335374140/z2RvCPy9qfIaELyik8pA",
              value: 1.0,
              currency: "INR",
            });
          }
          sessionStorage.setItem("formSubmitted", "true");
        }

        Swal.fire({
          title: isNew ? "Request Submitted!" : "You're Already Registered",
          text: isNew
            ? "Your request has been submitted successfully."
            : "We have already received your request. Thank you!",
          icon: isNew ? "success" : "info",
          confirmButtonText: "OK",
        }).then(() => {
          options?.onSuccess?.();
          setFormData({ name: "", email: "", phone: "", message: "" });

          if (typeof window !== "undefined") {
            const w = window as any;
            w.dataLayer = w.dataLayer || [];
            w.dataLayer.push({
              event: "lead_thankyou",
              source: "form_success",
              value: 1.0,
              currency: "INR",
            });
          }

          router.push("/thank-you");
        });
      } else {
        console.error("Unexpected error:", result);
        Swal.fire({
          title: "Error",
          text:
            result?.ExceptionMessage ===
            "A Lead with same Mobile Number already exists."
              ? "We have already registered your request."
              : result?.ExceptionMessage ||
                result?.Message ||
                (typeof result === "object"
                  ? JSON.stringify(result)
                  : result) ||
                "Something went wrong!",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      Swal.fire({
        title: "Error",
        text: "Unexpected error occurred. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  return { formData, loading, handleChange, handleSubmit };
}
