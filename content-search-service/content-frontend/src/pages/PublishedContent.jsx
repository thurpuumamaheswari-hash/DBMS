import MainLayout from "../layouts/MainLayout";
import ContentCard from "../components/ContentCard";

function PublishedContent() {

  return (
    <MainLayout>

      <h1>Published Content</h1>

      <ContentCard
        title="Cloud Computing"
        body="Introduction to cloud computing..."
        status="PUBLISHED"
      />

    </MainLayout>
  );
}

export default PublishedContent;