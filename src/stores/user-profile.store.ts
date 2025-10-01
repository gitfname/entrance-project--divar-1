import { makeAutoObservable } from "mobx"


export interface IUserProfile {
    "id": number;
    "firstname": string;
    "lastname": string;
    "full_name": string;
    "phone_prefix": string;
    "phone": string;
    "phone_full": string;
    "status_key": string;
    "status": string;
    "rejection_reason": string;
    "email": string;
    "email_verified": number;
    "active": number;
    "profile_image": string;
    "invitation_code": string;
    "invitation_url": string;
    "show_verification": boolean;
}

class UserProfileStore {
    profile: IUserProfile
    token: string;

    constructor() {
        makeAutoObservable(this)
    }

    setToken(value: string) {
        this.token = value
    }

    setValue(payload: Partial<IUserProfile>) {
        this.profile = {
            ...this.profile,
            ...payload
        }
    }

}

export const userProfileStore = new UserProfileStore()