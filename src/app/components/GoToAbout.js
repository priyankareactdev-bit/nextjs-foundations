"use client";

import { useRouter } from "next/navigation";

export default function GoToAbout() {
  const router = useRouter();

  function handleClick() {
    router.push("/about");
  }

  return <button onClick={handleClick}>Go to About Page</button>;
}
