export default function WeeklyStats({ days }) {
  const labels = ["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue"];
  const maxSleep = 10;

  return (
    <div className="tracker-card">
      <h3>Weekly Overview</h3>

      <div className="weekly-tabs">
        <button className="active">Sleep</button>
        <button>Rating</button>
      </div>

      <div className="weekly-chart-title">Sleep (hours)</div>

      <div className="sleep-chart">
        {labels.map((label, index) => {
          const dateKey = Object.keys(days)[index];
          const sleep = dateKey ? days[dateKey]?.sleep : 0;
          const height = (sleep / maxSleep) * 100;

          return (
            <div key={label} className="sleep-bar-wrapper">
              <div className="sleep-value">
                {sleep ? `${sleep}` : ""}
              </div>

              <div className="sleep-bar-bg">
                <div
                  className="sleep-bar"
                  style={{ height: `${height}%` }}
                />
              </div>

              <span className="sleep-label">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
