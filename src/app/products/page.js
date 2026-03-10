export const revalidate = 120;

export default async function ProductsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();

  return (
    <div>
      <h1>Products</h1>
      <p>Total products: {data.length}</p>
    </div>
  );
}
