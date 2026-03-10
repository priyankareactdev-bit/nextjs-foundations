"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RouterExample() {
  const router = useRouter();

  // Prefetch About page when component loads
  useEffect(() => {
    router.prefetch("/about");
  }, [router]);

  return (
    <div>
      <h2>Router Methods Example</h2>

      <button onClick={() => router.push("/about")}>Push → Go to About</button>

      <br />
      <br />

      <button onClick={() => router.replace("/about")}>
        Replace → Go to About
      </button>

      <br />
      <br />

      <button onClick={() => router.back()}>Back</button>

      <br />
      <br />

      <button onClick={() => router.refresh()}>Refresh Page</button>

      <br />
      <br />

      <button onClick={() => router.prefetch("/about")}>
        Prefetch About Page
      </button>
    </div>
  );
}
