import { apiClient } from "./api-client";
import { ApiUrls } from "./urls";


export interface ILoginApiResponseData {
    message: string
    data: Data
    meta: Meta
}

export interface Data {
    token: string
    refresh_token: string
    is_loan_active: boolean
    user: User
    extra: Extra
}

export interface User {
    id: number
    firstname: string
    lastname: string
    full_name: string
    phone_prefix: string
    phone: string
    phone_full: string
    status_key: string
    status: string
    rejection_reason: string
    email: string
    email_verified: number
    active: number
    profile_image: string
    invitation_code: string
    invitation_url: string
    show_verification: boolean
}

export interface Extra {
    option_one: boolean
    option_two: boolean
    option_three: boolean
    option_four: boolean
    option_five: boolean
}

export interface Meta {
    response_time: string
}

export async function loginApi() {
    return apiClient.post<ILoginApiResponseData>(
        ApiUrls.login.v3.endpoint,
        {
            "phone_prefix": "+98",
            "phone": "09361101775",
            "password": "12345678",
            "firebase_token": "23141"
        },
        {
            headers: {
                Accept: "application/json",
                "device-id": "pwa",
                version: "1.0.0"
            }
        }
    )
}