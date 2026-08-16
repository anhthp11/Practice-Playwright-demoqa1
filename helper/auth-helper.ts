import { APIResponse } from '@playwright/test';

export async function genToken(request, endpoint, username, password) {
    const genTokenResponse: APIResponse = await request.post(endpoint, {
        data: {
            userName: username,
            password: password
        }
    });
    const jsonTokenResponse: {token: string, userId: string} = await genTokenResponse.json();
    const token: string = jsonTokenResponse["token"];
    return token;
}