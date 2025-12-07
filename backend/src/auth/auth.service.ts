import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/schemas/user.schema';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findOneByEmail(email);
        if (user && (await bcrypt.compare(pass, user.password))) {
            const { password, ...result } = user.toObject();
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user._id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

    async register(userDto: any) {
        // Check if user exists
        const existingUser = await this.usersService.findOneByEmail(userDto.email);
        if (existingUser) {
            throw new UnauthorizedException('User already exists');
        }
        const newUser = await this.usersService.create(userDto);
        // Convert Mongoose document to plain object and remove password
        const { password, ...userWithoutPassword } = newUser.toObject();
        return this.login(userWithoutPassword);
    }
}
