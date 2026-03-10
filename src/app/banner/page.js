import Image from "next/image";

export default function BannerPage() {
  return (
    <div>
      <h1>Banner Image</h1>

      <div style={{ position: "relative", width: "200px", height: "100px" }}>
        <Image
          src="/banner.jpg"
          alt="Banner"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
