import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// 定义通用的响应结构（根据你的后端接口调整）
export interface ApiResponse<T = any> {
    code: number;
    data: T;
    message: string;
}

class Request {
    private instance: AxiosInstance;

    constructor(config: AxiosRequestConfig) {
        // 创建 axios 实例
        this.instance = axios.create(config);

        // 请求拦截器
        this.instance.interceptors.request.use(
            (config) => {
                // 在这里可以添加 Token
                const token = localStorage.getItem('token');
                if (token && config.headers) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // 响应拦截器
        this.instance.interceptors.response.use(
            (response: AxiosResponse) => {
                // 直接返回后端定义的数据主体
                return response.data;
            },
            (error) => {
                // 统一错误处理
                console.error('网络请求错误:', error.response?.status);
                return Promise.reject(error);
            }
        );
    }

    // 核心泛型请求方法
    public request<T = any>(config: AxiosRequestConfig): Promise<T> {
        return this.instance.request<any, T>(config);
    }

    public get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.instance.get<any, T>(url, config);
    }

    public post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.instance.post<any, T>(url, data, config);
    }

    public put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.instance.put<any, T>(url, data, config);
    }

    public delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.instance.delete<any, T>(url, config);
    }
}

// 导出实例
const httpRequest = new Request({
    baseURL: 'http://localhost:3000/api',
    timeout: 5000,
});

export default httpRequest;