type MethodType = 'POST' | 'GET' | 'DELETE' | 'PATH' | 'UPDATE';
type BodyType = 'JS' | 'Text' | 'HTML' | 'JSON' | 'XML';

interface InitType extends RequestInit {
    method: MethodType,
    bodyType?: BodyType,
    body?: unknown | any
}

type RequestType = (url: string, init: InitType) => Promise<Response>;