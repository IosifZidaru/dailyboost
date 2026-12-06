
import { useState, useEffect } from "react";
import { Link } from "react-router";

// Componenta pentru pagina principala
function Home() {

  // Pastram citatul primit de la API
  const [quote, setQuote] = useState(null);

  // Verificam daca API-ul se incarca
  const [loading, setLoading] = useState(true);

  // Preluam citatul cand se deschide pagina
  useEffect(() => {
    async function fetchQuote() {
      try {
        const response = await fetch(
          "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
          throw new Error("Failed to load quote");
        }

        const data = await response.json();
        setQuote(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchQuote();
  }, []);

  return (
    <main>
      {/* Titlul paginii */}
      <h1>Welcome to DailyBoost!</h1>

      {/* Descrierea aplicatiei */}
      <p>
        Organize your tasks, track your progress,
        and stay motivated every day.
      </p>

     {/* Navigam catre pagina My Tasks */}
<Link to="/tasks">
  <button>Get Started</button>
</Link>

{/* Sectiunea cu citatul motivational */}
<section className="quote-section">
  <h2>Daily Motivation</h2>

  {loading ? (
    <p>Loading quote...</p>
  ) : quote ? (
    <div className="quote-card">
      <p>"{quote.quote}"</p>
      <strong>- {quote.author}</strong>
    </div>
  ) : (
    <p>Could not load the quote.</p>
  )}
</section>

    </main>
  );
}

// Exportam componenta Home
export default Home;