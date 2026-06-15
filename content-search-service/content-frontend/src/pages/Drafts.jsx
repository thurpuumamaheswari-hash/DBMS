import MainLayout from "../layouts/MainLayout";

function Drafts() {
  return (
    <MainLayout>

      <h1>Drafts</h1>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>AI Article</td>
            <td>DRAFT</td>
          </tr>
        </tbody>

      </table>

    </MainLayout>
  );
}

export default Drafts;