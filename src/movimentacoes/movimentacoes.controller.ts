import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { MovimentacoesService } from './movimentacoes.service';
import { CreateMovimentacaoDto } from './dto/CreateMovimentacaoDto';
import { jwtGuard } from '../auth/jwt-auth.guard';


@UseGuards(jwtGuard)
@Controller('movimentacoes')
export class MovimentacoesController {

    constructor(private readonly movimentacaoService: MovimentacoesService)
    {}


    @Post()
    criar(@Body() dto: CreateMovimentacaoDto){
        return this.movimentacaoService.registrar(dto)
    }
    @Get()
    listar(){
        this.movimentacaoService.listar()
    }
}
