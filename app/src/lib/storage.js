
const STORAGE_KEY = "placement_readiness_history";

export function saveAnalysis(data) {
    try {
        const existing = getHistory();
        // Add to beginning
        const updated = [data, ...existing];
        // Optional: Limit history size (e.g. keep last 50)
        if (updated.length > 50) updated.length = 50;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return true;
    } catch (error) {
        console.error("Failed to save analysis", error);
        return false;
    }
}

export function updateAnalysis(id, updates) {
    try {
        const existing = getHistory();
        const index = existing.findIndex(item => item.id === id);
        if (index === -1) return false;

        // Merge updates
        const updatedItem = { ...existing[index], ...updates };
        existing[index] = updatedItem;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
        return true;
    } catch (error) {
        console.error("Failed to update analysis", error);
        return false;
    }
}

export function getHistory() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Failed to retrieve history", error);
        return [];
    }
}

export function getAnalysis(id) {
    const history = getHistory();
    return history.find(item => item.id === id) || null;
}

export function clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
}
