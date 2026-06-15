import { useEffect, useState } from "react";
import API from "../services/api";

function DraftPage() {

  const [draftList, setDraftList] = useState([]);

  const [draft, setDraft] = useState({
    title: "",
    body: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadDrafts();
  }, []);

  const loadDrafts = async () => {

    try {

      const response =
        await API.get("/drafts");

      setDraftList(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const createDraft = async () => {

    try {

      await API.post(
        "/drafts",
        draft
      );

      alert("Draft Saved Successfully");

      setDraft({
        title: "",
        body: ""
      });

      loadDrafts();

    } catch (error) {

      console.log(error);

      alert("Failed To Save Draft");
    }
  };

  const editDraft = (item) => {

    setEditId(item.draftId);

    setDraft({
      title: item.title,
      body: item.body
    });
  };

  const updateDraft = async () => {

    try {

      await API.put(
        `/drafts/${editId}`,
        draft
      );

      alert("Draft Updated Successfully");

      setEditId(null);

      setDraft({
        title: "",
        body: ""
      });

      loadDrafts();

    } catch (error) {

      console.log(error);

      alert("Failed To Update Draft");
    }
  };

  const deleteDraft = async (id) => {

    try {

      await API.delete(
        `/drafts/${id}`
      );

      alert("Draft Deleted Successfully");

      loadDrafts();

    } catch (error) {

      console.log(error);

      alert("Failed To Delete Draft");
    }
  };

  return (

    <div className="content">

      <h1>📝 Draft Management</h1>

      <div className="card">

        <h2>
          {editId
            ? "Update Draft"
            : "Create Draft"}
        </h2>

        <br />

        <input
          type="text"
          placeholder="Draft Title"
          value={draft.title}
          onChange={(e) =>
            setDraft({
              ...draft,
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
          placeholder="Draft Description"
          value={draft.body}
          onChange={(e) =>
            setDraft({
              ...draft,
              body: e.target.value
            })
          }
        />

        <br /><br />

        {editId ? (

          <button
            onClick={updateDraft}
          >
            Update Draft
          </button>

        ) : (

          <button
            onClick={createDraft}
          >
            Save Draft
          </button>

        )}

      </div>

      <br />

      <h2>All Drafts</h2>

      <br />

      {draftList.map((item) => (

        <div
          className="card"
          key={item.draftId}
        >

          <h3>{item.title}</h3>

          <br />

          <p>{item.body}</p>

          <br />

          <button
            onClick={() =>
              editDraft(item)
            }
          >
            Edit
          </button>

          {" "}

          <button
            onClick={() =>
              deleteDraft(
                item.draftId
              )
            }
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default DraftPage;