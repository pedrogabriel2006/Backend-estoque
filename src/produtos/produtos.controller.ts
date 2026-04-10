import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/CreateProdutoDto';
import { jwtGuard } from 'src/auth/jwt-auth.guard';

@UseGuards(jwtGuard)
@Controller('produtos')
export class ProdutosController {

    constructor(private produtosService: ProdutosService){}

    @Post()
    criar(@Body()dto: CreateProdutoDto){
        return this.produtosService.criar(dto)
    }

    @Get()
    listar(){
        return this.produtosService.buscarPorId(Number(id))
    }

    @Get(':id')
    remover(@Param('id') id: string) {
      return this.produtosService.remover(Number(id))
    }
}