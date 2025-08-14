import { axiosClient } from "~/configs/AxiosClient";
import type { ResponseApi } from "../../types/ResponseApi";
import type { ReqLogin } from "./dto/req-login";
import type { ResLogin } from "./dto/res-login";

export const authApi = {
  async login(reqBody: ReqLogin): Promise<ResponseApi<ResLogin>> {
    const res = await axiosClient.post<ResponseApi<ResLogin>>(
      "/auth/login",
      reqBody
    );
    return res;
  },
};
