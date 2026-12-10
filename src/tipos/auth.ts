export interface CreateUserDTO {
    name: string
    email: string
    password: string
}

export interface LoginDTO {
    email: string
    password: string
}

export interface LoginRes {
    token: string
    // O back devolve o usuário junto com o token (sem a senha)
    user: {
        name: string
        email: string
    }
}