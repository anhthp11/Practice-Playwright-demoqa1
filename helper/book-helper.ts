export async function addABook(request, endpoint, token, userId, isbn) {
    const response = await request.post(endpoint, { 
        headers: {
            Authorization: `Bearer ${token}`,
        },
        data: {
            userId: userId,
            collectionOfIsbns: [
            {
                isbn: isbn
            }
            ]
        },
    });
    const status = await response.status();
    const json = await response.json();
    // console.log({status, json});
    return {status, json};
}