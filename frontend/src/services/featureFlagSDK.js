const API_URL = "http://127.0.0.1:8000/evaluate/";

export async function isFeatureEnabled(
    flagKey,
    environment,
    userId,
    groups = []
) {
    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                flag_key: flagKey,
                environment: environment,
                user_id: userId,
                groups: groups,
                context: {}
            })
        });

        const data = await response.json();

        return data;

    } catch (error) {

        console.error(error);

        return false;
    }
}