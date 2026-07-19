import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
export declare class AuthService {
    private readonly userRepository;
    private readonly jwtService;
    constructor(userRepository: Repository<User>, jwtService: JwtService);
    register(email: string, password: string, fullName: string): Promise<{
        token: string;
        userId: number;
        email: string;
        fullName: string;
    }>;
    login(email: string, password: string): Promise<{
        token: string;
        userId: number;
        email: string;
        fullName: string;
    }>;
    private generateToken;
}
