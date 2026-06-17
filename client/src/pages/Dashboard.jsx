import topics from "../data/topics";
import getRecommendations from "../data/recommendations";

function Dashboard() {

    const user = JSON.parse(
        localStorage.getItem("user")
    );
    const weakTopics = getRecommendations(topics);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/";
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>
                Welcome {user?.name}
            </h1>

            <h2>PrepWise AI Dashboard</h2>

            <button onClick={handleLogout}>
                Logout
            </button>

            <hr />

            <hr />

<h3>AI Recommendations</h3>

{weakTopics.map((topic) => (
    <div key={topic.name}>
        <p>
            Focus on {topic.name} this week
        </p>
    </div>
))}

            <h3>Topic Mastery</h3>

            {topics.map((topic) => (
                <div key={topic.name}>
                    <p>
                        {topic.name} - {topic.mastery}%
                    </p>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;