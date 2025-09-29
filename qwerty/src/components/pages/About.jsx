import { useState, useEffect } from "react";

function About() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.quotable.io/random")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Загрузка...</p>;

  return (
    <div>
      <h2>About Page</h2>
      {data ? (
        <div>
          <p><strong>Цитата:</strong> {data.content}</p>
          <p><em>— {data.author}</em></p>
        </div>
      ) : (
        <p>Ошибка загрузки данных</p>
      )}
    </div>
  );
}

export default About;
