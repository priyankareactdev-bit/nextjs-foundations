import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: "400",
});

export default function TestPage() {
  throw new Error("Manual error triggered!");

  return (
    <div>
      <h1 className={roboto.className}>Test Page</h1>
    </div>
  );
}
