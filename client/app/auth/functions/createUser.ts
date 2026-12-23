import axios from 'axios';

export interface Return {
    success: boolean;
    message: string;
}

export const createUser = async (token : string, code : string) => {
    
    try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URI}/signup`, {
            token,
            code
        }, { withCredentials: true });

        const result: Return = response.data;

        return {
            success: result.success,
            message: result.message,
        }
    } catch (error) {
        return{
            success: false,
            message: axios.isAxiosError(error) && error.response?.data?.message || "User cannot be created"
        }
    }
}