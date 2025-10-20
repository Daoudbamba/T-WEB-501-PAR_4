import {ClassValue, clsx} from "clsx";
import {twMerge} from "tailwind-merge";

enum RequestMethod {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    DELETE = 'DELETE',
}

async function makeRequest(method : RequestMethod, url : string, body = {}) {
    const response = await fetch(url, {
        method: method,
        headers: {
            'Content-Type': "application/json",
        },
        mode: 'cors',
        credentials: 'include', // Important for cookies
        body: method !== 'GET' && method !== 'DELETE' ? JSON.stringify(body) : null,
    });

    return response;
}

function getParamsStr(data: { [key: string]: string|number; }) {
    const params : string[] = [];

    for (const [key, value] of Object.entries(data)) {
        if(value !== '') {
            params.push(`${key.toLowerCase()}=${value}`);
        }
    }

    return params.length > 0 ? `?${params.join('&')}` : '';
}

export {
    makeRequest,
    getParamsStr,
    RequestMethod
}

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}