import { useEffect, useState } from "react";
import API from "../services/api";

function AnalyticsPage() {

  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalContent: 0,
    totalDrafts: 0
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {

    try {

      const response =
        await API.get("/analytics");

      setAnalytics(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="content">

      <h1>📊 Analytics Dashboard</h1>

      <div className="cards">

        <div className="card">

          <h2>👥 Users</h2>

          <h1>
            {analytics.totalUsers}
          </h1>

          <p>Total Registered Users</p>

        </div>

        <div className="card">

          <h2>📄 Content</h2>

          <h1>
            {analytics.totalContent}
          </h1>

          <p>Total Published Content</p>

        </div>

        <div className="card">

          <h2>📝 Drafts</h2>

          <h1>
            {analytics.totalDrafts}
          </h1>

          <p>Total Saved Drafts</p>

        </div>

      </div>

    </div>
  );
}

export default AnalyticsPage;