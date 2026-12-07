import React, { useEffect, useState } from "react";
import FlashcardLayout from "../components/FlashcardLayout.jsx";
import api, { errorMessage } from "../api.js";

export default function StudyPage({ user, guestCards, setGuestCards, onSessionExpired }) {
  const [savedCards, setSavedCards] = useState([]);
  const [word, setWord] = useState("");
  const [definition, setDefinition] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(!user.guest);
  const [busy, setBusy] = useState(false);
  const cards = user.guest ? guestCards : savedCards;

  useEffect(() => {
    if (user.guest) return;
    let active = true;
    api.get("/flashcards").then(({ data }) => {
      if (active) setSavedCards(data);
    }).catch(err => {
      if (!active) return;
      if (err.response?.status === 401) onSessionExpired();
      else setError(errorMessage(err));
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user.id]);

  const handleAddCard = async (e) => {
    e.preventDefault();
    if (busy || loading) return;
    const cleanWord = word.trim();
    const cleanDef = definition.trim();
    if (!cleanWord || !cleanDef || cleanWord.length > 150 || cleanDef.length > 2000) {
      setError("Enter a term and definition within the allowed lengths.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      if (user.guest) {
        setGuestCards(old => [...old, { _id: crypto.randomUUID(), word: cleanWord, definition: cleanDef }]);
      } else {
        const { data } = await api.post("/flashcards", { word: cleanWord, definition: cleanDef });
        setSavedCards(old => [...old, data]);
      }
      setWord("");
      setDefinition("");
    } catch (err) {
      if (err.response?.status === 401) onSessionExpired();
      else setError(errorMessage(err));
    } finally { setBusy(false); }
  };

  return (
    <div style={{ maxWidth: "680px", margin: "40px auto", padding: "0 16px" }}>
      <h2>Study Deck & Quick Builder</h2>
      <p>{user.guest ? "Guest mode: cards are temporary." : "Cards are saved to your account."}</p>
      {loading && <p>Loading saved cards...</p>}

      <form onSubmit={handleAddCard} style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
        <input
          type="text"
          placeholder="Term (e.g. Binary Search)"
          maxLength={150}
          value={word}
          onChange={(e) => setWord(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #334155", background: "#1e293b", color: "#fff" }}
        />
        <input
          type="text"
          placeholder="Definition"
          maxLength={2000}
          value={definition}
          onChange={(e) => setDefinition(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #334155", background: "#1e293b", color: "#fff" }}
        />
        {error && <span style={{ color: "#ef4444", fontSize: "0.85rem" }}>{error}</span>}
        <button type="submit" disabled={busy || loading} style={{ padding: "10px", background: "#38bdf8", color: "#0f172a", fontWeight: "bold", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Add Card
        </button>
      </form>

      <h3>Review Cards ({cards.length})</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {cards.map((c) => (
          <FlashcardLayout key={c._id} word={c.word} definition={c.definition} />
        ))}
      </div>
    </div>
  );
}
