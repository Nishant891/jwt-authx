import axios, { AxiosResponse } from 'axios'

export const logoutUser = async () => {
    try {
      const response: AxiosResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URI}/logout`,
        {},
        { withCredentials: true }
      )
      return {
        success: response.data.success,
        message: response.data.message,
      }
    }
    catch (error) {
      return {
        success: false,
        message: axios.isAxiosError(error) && error.response?.data?.message || 'Cannot logout user'
      }
    }
}
