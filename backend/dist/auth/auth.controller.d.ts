import { AuthService } from './auth.service';
declare class RegisterDto {
    email: string;
    password: string;
    fullName: string;
}
declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        token: string;
        userId: number;
        email: string;
        fullName: string;
    }>;
    login(dto: LoginDto): Promise<{
        token: string;
        userId: number;
        email: string;
        fullName: string;
    }>;
}
export {};
