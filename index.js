

export class POSTGET {
    constructor() {}

    /**
     * @type {RequestType}
     */
    static async request(url, init) {
        return new POSTGET().request(url, init);
    }

    /**
     * @private
     * @type {RequestType}
     */
    async request(url, init) {
        const CTYPE = 'Content-Type';
        const headers = {};
        let body = init.body;

        if(init.bodyType) {
            switch(init.bodyType) {
                case 'HTML':
                    headers[CTYPE] = 'text/html'
                    break
                case 'JS':
                    headers[CTYPE] = 'application/javascript'
                    break
                case 'JSON':
                    headers[CTYPE] = 'application/json'
                    body = JSON.stringify(init.body);
                    break;
                case 'Text':
                    headers[CTYPE] = 'application/plain'
                    break
                case 'XML':
                    headers[CTYPE] = 'application/xml'
                    break;
                default:
                    headers[CTYPE] = init.bodyType
                    break;
            }
        } else if(typeof init.body === 'object') {
            headers['Content-Type'] = 'application/json'
            body = JSON.stringify(init.body)
        }

        return fetch(url, {
            method: init.method,
            headers: {
                ...headers,
                ...init.headers
            },
            body,
        })
    }
}

export const postGet = new POSTGET();

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImRvc25ldDIyMDBAZ21haWwuY29tIiwiaWF0IjoxNzU1NTcyODE3LCJleHAiOjE3NTU2NTkyMTd9.HLWMyCKb1jOTqKXLaxxp9G8iZsE2PT4AbfSxa58J6r4';

POSTGET.request('http://localhost:5000/api/order', {
    method: 'POST',
    body: {
        serviceId: 'd239c452-5fa3-4991-bcda-4bd106bbe805'
    },
}).then((data) => {
    console.log(data);
});