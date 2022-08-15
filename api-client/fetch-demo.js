// REST API client demo — fetch with async/await, error handling, retry logic

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchWithRetry(url, retries = 3, delay = 1000) {
    for (let i = 0; i < retries; i++) {
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (err) {
            if (i === retries - 1) throw err;
            await new Promise(r => setTimeout(r, delay * (i + 1)));
        }
    }
}

async function getUsers() {
    const users = await fetchWithRetry(`${BASE_URL}/users`);
    return users.map(u => ({ id: u.id, name: u.name, email: u.email }));
}

async function getPosts(userId) {
    return fetchWithRetry(`${BASE_URL}/posts?userId=${userId}`);
}

async function createPost(title, body, userId) {
    const res = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, userId })
    });
    return res.json();
}

export { getUsers, getPosts, createPost };
