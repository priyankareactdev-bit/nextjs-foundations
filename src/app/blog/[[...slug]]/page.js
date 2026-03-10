export default async function BlogPage({ params }) {
  const { slug } = await params;
  const safeSlug = slug || [];

  return (
    <div>
      <h1>Blog Catch-All Route</h1>

      {safeSlug.length === 0 ? (
        <p>Blog Home Page</p>
      ) : (
        <ul>
          {safeSlug.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
