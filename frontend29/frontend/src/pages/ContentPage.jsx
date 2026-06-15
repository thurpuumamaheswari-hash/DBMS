import { useEffect, useState } from "react";
import API from "../services/api";

function ContentPage() {

  const [contentList, setContentList] = useState([]);

  const [content, setContent] = useState({
    title: "",
    body: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {

    try {

      const response =
        await API.get("/content");

      setContentList(response.data);

    } catch (error) {

      console.log(error);
    }
  };

    const createContent = async () => {

  try {

    await API.post(
      "/content",
      content
    );

    await fetch(
      "http://localhost:5000/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action: "CONTENT_CREATED",
          username:
          localStorage.getItem("email")
        })
      }
    );

    alert("Content Created Successfully");

    setContent({
      title: "",
      body: ""
    });

    loadContent();

  } catch (error) {

    console.log(error);
  }
};

  const editContent = (item) => {

    setEditId(item.contentId);

    setContent({
      title: item.title,
      body: item.body
    });
  };

  const updateContent = async () => {

    try {

      await API.put(
        `/content/${editId}`,
        {
          title: content.title,
          body: content.body,
          status: "DRAFT"
        }
      );

      alert("Content Updated Successfully");

      setEditId(null);

      setContent({
        title: "",
        body: ""
      });

      loadContent();

    } catch (error) {

      console.log(error);
    }
  };

  const deleteContent = async (id) => {

  try {

    await API.delete(
      `/content/${id}`
    );

    await fetch(
      "http://localhost:5000/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action: "CONTENT_DELETED",
          username:
          localStorage.getItem("email")
        })
      }
    );

    alert("Content Deleted Successfully");

    loadContent();

  } catch (error) {

    console.log(error);
  }
};

  const publishContent = async (id) => {

  try {

    await API.post(
      `/content/${id}/publish`
    );

    await fetch(
      "http://localhost:5000/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action: "CONTENT_PUBLISHED",
          username:
          localStorage.getItem("email")
        })
      }
    );

    alert("Content Published Successfully");

    loadContent();

  } catch (error) {

    console.log(error);
  }
};

  return (

    <div className="content">

      <h1>📄 Content Management</h1>

      <div className="card">

        <h2>
          {editId
            ? "Update Content"
            : "Create Content"}
        </h2>

        <br />

        <input
          type="text"
          placeholder="Content Title"
          value={content.title}
          onChange={(e) =>
            setContent({
              ...content,
              title: e.target.value
            })
          }
        />

        <br /><br />

        <textarea
          rows="6"
          style={{
            width: "100%",
            padding: "10px"
          }}
          placeholder="Content Description"
          value={content.body}
          onChange={(e) =>
            setContent({
              ...content,
              body: e.target.value
            })
          }
        />

        <br /><br />

        {editId ? (

          <button
            onClick={updateContent}
          >
            Update Content
          </button>

        ) : (

          <button
            onClick={createContent}
          >
            Create Content
          </button>

        )}

      </div>

      <br />

      <h2>All Content</h2>

      <br />

      {contentList.map((item) => (

        <div
          className="card"
          key={item.contentId}
        >

          <h3>{item.title}</h3>

          <br />

          <p>{item.body}</p>

          <br />

          <p>
            Status:
            <b>
              {" "}
              {item.status}
            </b>
          </p>

          <br />

          <button
            onClick={() =>
              editContent(item)
            }
          >
            Edit
          </button>

          {" "}

          <button
            onClick={() =>
              deleteContent(
                item.contentId
              )
            }
          >
            Delete
          </button>

          {" "}

          <button
            onClick={() =>
              publishContent(
                item.contentId
              )
            }
          >
            Publish
          </button>

        </div>

      ))}

    </div>
  );
}

export default ContentPage;