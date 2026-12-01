import { AddToCartResponse, GetUserCartResponse } from "@/interfaces/cart";
import { ProductsResponse, SingleProductResponse } from "@/types";

class ApiServices {
    baseUrl: string = "";
    constructor() {
        this.baseUrl = 'https://ecommerce.routemisr.com/';
    }

    async getAllProducts(page?: number): Promise<ProductsResponse> {
        return await fetch(
            this.baseUrl + "api/v1/products" + (page ? `?page=${page}` : "")
        ).then((res) => res.json());
    }

    async getProductDetails(_id: string): Promise<SingleProductResponse> {
        return await fetch(
            this.baseUrl + "api/v1/products/" + _id
        ).then(res => res.json());
    }

    getHeaders(accessToken: string) {
        return {
            'Content-Type': 'application/json',
            token: accessToken
        }
    }

    async addProductToCart(productId: string, accessToken: string): Promise<AddToCartResponse> {
        const response = await fetch(this.baseUrl + "api/v1/cart", {
            method: 'POST',
            body: JSON.stringify({ productId }),
            headers: this.getHeaders(accessToken)
        });
        return response.json();
    }

    async getUserCart(accessToken: string): Promise<GetUserCartResponse> {
        const response = await fetch(this.baseUrl + "api/v1/cart", {
            headers: this.getHeaders(accessToken)
        });
        return response.json();
    }

    async removeProductFromCart(productId: string, accessToken: string): Promise<GetUserCartResponse> {
        const response = await fetch(this.baseUrl + "api/v1/cart/" + productId, {
            method: 'DELETE',
            headers: this.getHeaders(accessToken)
        });
        return response.json();
    }

    async clearCart(accessToken: string): Promise<GetUserCartResponse> {
        const response = await fetch(this.baseUrl + "api/v1/cart", {
            method: 'DELETE',
            headers: this.getHeaders(accessToken)
        });
        return response.json();
    }

    async updateProductQuantity(productId: string, count: number, accessToken: string): Promise<GetUserCartResponse> {
        const response = await fetch(this.baseUrl + "api/v1/cart/" + productId, {
            method: 'PUT',
            body: JSON.stringify({ count }),
            headers: this.getHeaders(accessToken)
        });
        
        if (!response.ok) {
            throw new Error(`Failed to update quantity: ${response.status}`);
        }
        
        return response.json();
    }

    async signIn(email: string, password: string) {
        const response = await fetch(this.baseUrl + 'api/v1/auth/signin', {
            body: JSON.stringify({ email, password }),
            headers: {
                'Content-Type': 'application/json'
            },
            method: "POST"
        });

        console.log('Sign in response status:', response.status);
        const contentType = response.headers.get('content-type');
        console.log('Content-Type:', contentType);

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, body: ${text}`);
        }

        if (contentType && contentType.includes('application/json')) {
            const text = await response.text();
            if (!text) {
                throw new Error('Empty JSON response from server');
            }
            try {
                return JSON.parse(text);
            } catch {
                throw new Error(`Invalid JSON response from server: ${text}`);
            }
        } else {
            throw new Error('Server returned non-JSON response');
        }
    }

    async signUp(name: string, email: string, password: string, rePassword: string, phone: string) {
        const response = await fetch(this.baseUrl + 'api/v1/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, rePassword, phone }),
        })
        const data = await response.json();
        if (!response.ok || data.message !== 'success') {
            throw new Error(data.errors?.msg || data.message || 'Sign up failed');
        }
        return data;
    }
}

export const apiServices = new ApiServices();
