import axios from "axios";

export const apiRequest = async (url) => {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        throw new Error('Неизвестная ошибка при загрузке данных');
    }
};
