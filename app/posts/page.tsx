

type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function PostsPage() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=8",
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    throw new Error("Помилка завантаження публікацій");
  }

  const posts: Post[] = await res.json();

  return (
    <main style={{
      maxWidth: "900px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h1>Новини та публікації</h1>

      <p>Загальна кількість публікацій: {posts.length}</p>

      {posts.map((post) => (
        <article
          key={post.id}
          style={{
            padding: "15px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "10px"
          }}
        >
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}
    </main>
  );
}
