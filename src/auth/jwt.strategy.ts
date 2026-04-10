import {Injectable } from "@nestjs/common";
import {PassportStrategy } from "@nestjs/passport";
import {ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){

    constructor(){
        super({ 
            jwFromRequest: ExtractJwt.fromAuthHeaderAsBearearToken(),
            IngoreExpiration: false,
            secretOrkey: 'Estoque_secret'
        });
    }
}
