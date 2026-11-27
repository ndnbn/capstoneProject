import { useState } from "react";
import { API_BASE_URL } from "./api.js";

function AdminDashboard() {
  const [adminKey, setAdminKey] = useState("");
  const [records, setRecords] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const loadLoginRecords = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/admin/login-logs`, {
        headers: { Authorization: `Bearer ${adminKey}` },
        cache: "no-store",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load login records.");
      }

      if (!Array.isArray(data.records) || typeof data.totalRecords !== "number") {
        throw new Error("The server returned an invalid login-record response.");
      }

      setRecords(data.records);
      setTotalRecords(data.totalRecords);
    } catch (requestError) {
      setRecords(null);
      setError(requestError.message || "Could not connect to the backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearLoginRecords = () => {
    setAdminKey("");
    setRecords(null);
    setTotalRecords(0);
    setError("");
  };

  return (
    <main className="admin-shell">
      <section className="admin-panel">
        <span className="eyebrow">GOVAI ADMIN</span>
        <h1>Login activity</h1>
        <p className="admin-intro">
          Enter your admin access key to view recent account activity.
        </p>

        <form className="admin-access-form" onSubmit={loadLoginRecords}>
          <label htmlFor="admin-access-key">Admin access key</label>
          <input
            id="admin-access-key"
            type="password"
            autoComplete="off"
            required
            value={adminKey}
            onChange={(event) => setAdminKey(event.target.value)}
          />
          <div className="admin-actions">
            <button type="submit" className="auth-submit" disabled={isLoading}>
              {isLoading ? "Loading..." : "View login activity"}
            </button>
            {records && (
              <button
                type="button"
                className="admin-clear-button"
                onClick={clearLoginRecords}
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {error && <p className="auth-error admin-message">{error}</p>}

        {records && (
          <section className="admin-results" aria-live="polite">
            <div className="admin-results-heading">
              <h2>Recent events</h2>
              <span>{totalRecords} total</span>
            </div>
            {records.length === 0 ? (
              <p className="admin-empty">No login records yet.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">Email</th>
                      <th scope="col">Status</th>
                      <th scope="col">Login time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record, index) => (
                      <tr key={`${record.email}-${record.loginTime}-${index}`}>
                        <td>{record.email}</td>
                        <td>
                          <span
                            className={`admin-status admin-status-${record.status.toLowerCase()}`}
                          >
                            {record.status}
                          </span>
                        </td>
                        <td>{new Date(record.loginTime).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {totalRecords > records.length && (
              <p className="admin-limit-note">
                Showing the latest {records.length} records.
              </p>
            )}
          </section>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;
