import { apiClient } from "./api-client";
import { ApiUrls } from "./urls";

export async function getCurrencyPricesApi() {
    return apiClient.get(
        ApiUrls.currency.prices.v3.endpoint,
        {
            headers: {
                Accept: "application/json",
                "device-id": "pwa",
                version: "1.0.0",
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        }
    )
}