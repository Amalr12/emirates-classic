export const getStoredUser = () => {
    const raw = sessionStorage.getItem("existingUser");
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
};

export const getStoredToken = () => {
    const token = sessionStorage.getItem("token");
    if (!token || token === "null" || token === "undefined") {
        return null;
    }
    return token;
};

export const isAdminUser = (user) => {
    if (!user) return false;
    return user.role === "admin";
};

export const saveAuthSession = (user, token) => {
    sessionStorage.setItem("existingUser", JSON.stringify(user));
    sessionStorage.setItem("token", token);
};

export const clearAuthSession = () => {
    sessionStorage.removeItem("existingUser");
    sessionStorage.removeItem("token");
};

export const getDashboardPathForUser = (user) => {
    return isAdminUser(user) ? "/admin-dashboard" : "/user-dashboard";
};
