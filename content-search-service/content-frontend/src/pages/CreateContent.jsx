import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

function CreateContent() {

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const saveContent = () => {
    alert("Content Saved");
  };

  return (
    <MainLayout>

      <h1>Create Content</h1>

      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        rows="10"
        cols="50"
        placeholder="Content Body"
        onChange={(e) => setBody(e.target.value)}
      />

      <br /><br />

      <button onClick={saveContent}>
        Save Content
      </button>

    </MainLayout>
  );
}

export default CreateContent;