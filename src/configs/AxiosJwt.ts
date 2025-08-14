import axios, { type AxiosResponse } from "axios";
import { ENV } from "../constant/Env";

// Define interface for refresh token response
interface RefreshTokenResponse {
  data: {
    token: {
      accessToken: string;
      refreshToken?: string;
    };
  };
  // Add other properties as needed based on your API response
}

// Define interface for refresh token request
interface RefreshTokenRequest {
  userId: number;
}

const request = axios.create({
  baseURL: ENV.API_URL,
  withCredentials: true,
});

export const axiosJWT = {
  async refreshTokenAPI(id: string | number): Promise<RefreshTokenResponse> {
    const res: AxiosResponse<RefreshTokenResponse> = await request.post(
      "/auth/refresh-system",
      {
        userId: parseInt(id.toString()),
      } as RefreshTokenRequest
    );
    return res.data;
  },
};
