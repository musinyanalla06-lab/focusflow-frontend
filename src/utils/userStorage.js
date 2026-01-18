const API_URL = "http://localhost:3001";

export async function getUserData(userId) {
    const res = await fetch(`${API_URL}/user-data/${userId}`);
    return res.json();
}

export async function setUserData(userId, data) {
    await fetch(`${API_URL}/user-data/${userId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
}