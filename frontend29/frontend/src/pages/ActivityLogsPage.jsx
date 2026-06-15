import { useEffect, useState } from "react";

function ActivityLogsPage() {

  const [logs, setLogs] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/logs")
      .then((res) => res.json())
      .then((data) => setLogs(data))
      .catch((err) => console.log(err));

  }, []);

  return (

    <div className="content">

      <h1>Activity Logs</h1>

      <table>

        <thead>

          <tr>
            <th>Action</th>
            <th>User</th>
            <th>Time</th>
          </tr>

        </thead>

        <tbody>

          {logs.map((log) => (

            <tr key={log._id}>

              <td>{log.action}</td>

              <td>{log.username}</td>

              <td>
                {new Date(
                  log.timestamp
                ).toLocaleString()}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ActivityLogsPage;