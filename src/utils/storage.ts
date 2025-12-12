const STORAGE_KEY = 'EXPENSE_TRACKER_DATA';

export const setStorage = (data: unknown) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getStorage = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
};

export const removeStorage = () => {
    localStorage.removeItem(STORAGE_KEY);
};