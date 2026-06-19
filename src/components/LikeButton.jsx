import React, { useState } from "react";
import "./LikeButton.css";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      className={`like-btn ${liked ? "liked" : ""}`}
      onClick={() => setLiked(!liked)}
    >
      {liked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
}

export default LikeButton;