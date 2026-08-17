import { HeartIcon, SpinnerIcon } from "./icons";
import { useState } from "react";

export default function App() {
  const [liked, setLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      const res = await fetch(
        "https://questions.greatfrontend.com/api/questions/like-button",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action: liked ? "unlike" : "like" }),
        },
      );

      if (!res.ok) {
        setErrorMessage("Couldn't submit the response. Please try again.");
        return;
      }

      setLiked(liked ? false : true);
    } catch (error) {
      setErrorMessage("Error occured. Please try again.");
      console.error("POST failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        className={`like-button ${liked ? "like-button-liked" : "like-button-default"}`}
        onClick={handleSubmit}
      >
        {isLoading ? <SpinnerIcon /> : <HeartIcon />} Like
      </button>
      <div>
        <p>{errorMessage}</p>
      </div>
    </div>
  );
}