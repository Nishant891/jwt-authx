import axios from 'axios';

interface Activation{
    token: string;
}

export interface Return {
    success: boolean;
    message: string;
    payload?: Activation;
}

export interface User {
    username: string;
    email: string;
    password: string;
}

export const createOTP = async (user : User, setActivationToken : Function) => {
    
    try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URI}/verification`, {
            ...user
        });

        const result: Return = response.data;
        
        if(result.payload){
            setActivationToken(result.payload.token);
        }

        return {
            success: result.success,
            message: result.message,
        }

    } catch (error) {
        return{
            success: false,
            message: axios.isAxiosError(error) && error.response?.data?.message || "Failed to create code"
        }
    }
}
