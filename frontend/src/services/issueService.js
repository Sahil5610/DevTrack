import api from "./api";

export const getIssues = async (filters = {}) => {
    const response = await api.get("/issues", {
        params: filters
    });

    return response.data.data;
};

export const getIssueById = async (id) => {
    const response = await api.get(`/issues/${id}`);
    return response.data.data;
};

export const createIssue = async (issueData) => {
    const response = await api.post("/issues", issueData);
    return response.data.data;
};

export const updateIssue = async (id, updates) => {
    const response = await api.put(`/issues/${id}`, updates);
    return response.data.data;
};

export const deleteIssue = async (id) => {
    const response = await api.delete(`/issues/${id}`);
    return response.data.data;
};