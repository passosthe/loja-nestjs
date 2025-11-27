import { Injectable } from "@nestjs/common";
import { CreateUsuarioDto } from "./create-user.dto";

@Injectable()
export class UsuarioRepository {
    private usuarios: CreateUsuarioDto[] = [];

    async salvar(usuario: CreateUsuarioDto) {
        this.usuarios.push(usuario);
        
    }

    async listar() {
        return this.usuarios;
    }
}