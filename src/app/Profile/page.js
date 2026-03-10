import Image from "next/image";

export default function Profile() {
  return (
    <Image
      src="https://picsum.photos/400"
      width={400}
      height={300}
      alt="Random Image"
    />
  );
}
