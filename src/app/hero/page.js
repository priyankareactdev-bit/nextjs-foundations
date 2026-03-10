import Image from "next/image";

export default function HeroPage() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Next.js Image Optimization</h1>

      <Image
        src="/hero.jpg"
        alt="Hero Image"
        width={100}
        height={100}
        priority
      />

      <p>This hero image loads immediately because of priority.</p>
    </div>
  );
}
