import api from "./api";

export const getComments = async (issueId) => {
    const response = await api.get(
        `/issues/${issueId}/comments`
    );

    return response.data.data;
};

export const addComment = async (issueId, message) => {
    const response = await api.post(
        `/issues/${issueId}/comments`,
        { message }
    );

    return response.data.data;
};

export const deleteComment = async (issueId, commentId) => {
    const response = await api.delete(
        `/issues/${issueId}/comments/${commentId}`
    );

    return response.data;
};