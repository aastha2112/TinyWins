 export interface AuthFormData {
     email: string,
     password: string
     name?: string,
}

export interface User {
    id: string,
    email: string
    name?: string,
    avatar?: string | null,
    points?: number,
}