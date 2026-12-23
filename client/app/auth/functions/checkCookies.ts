import axios, { AxiosResponse } from 'axios'

const getUser = async() => {
    const response : AxiosResponse = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URI}/checkCookies`, {withCredentials : true});
    return response.data.user;
}

export const checkCookies = async() => {
    try {
        return await getUser();
    } catch (error) {
        try {
            await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URI}/refresh`, {}, {withCredentials : true});
            return await getUser();
        } catch (error) {
            return null;
        }
    }
}
