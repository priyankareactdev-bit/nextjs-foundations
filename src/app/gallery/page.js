import Image from "next/image";

export default function GalleryPage() {
  return (
    <div>
      <h1>Responsive Image</h1>

      <Image
        src="/nature.jpg"
        alt="Nature Image"
        width={50}
        height={50}
        style={{ width: "10%", height: "auto" }}
      />
    </div>
  );
}
