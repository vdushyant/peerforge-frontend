let checkoutScript: Promise<RazorpayConstructor> | undefined;

export function loadRazorpayCheckout(): Promise<RazorpayConstructor> {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);

  checkoutScript ??= new Promise<RazorpayConstructor>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      checkoutScript = undefined;
      reject(new Error("Razorpay Checkout could not be loaded"));
    };

    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      if (window.Razorpay) resolve(window.Razorpay);
      else fail();
    };
    script.onerror = fail;
    document.head.append(script);
  });

  return checkoutScript;
}
