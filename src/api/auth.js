const API_URL = "http://localhost:3000/api";

/* ===== AUTH ===== */
export async function loginApi(login, password) {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message);
    return json;
}

export async function registerApi(data) {
    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message);
    return json;
}

export async function profileApi(token) {
    const res = await fetch(`${API_URL}/profile`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message);
    return json;
}

/* ===== USER DATA ===== */
export async function getUserDataApi(token) {
    const res = await fetch(`${API_URL}/user-data`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message);
    return json;
}

export async function saveUserDataApi(token, data) {
    const res = await fetch(`${API_URL}/user-data`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message);
    return json;
}