
var usuarios:Usuario[] = []
var usuarioAtual = null 
var token = "tokenfixo" 
var x = "x"

type Usuario = {
    id: number;
    nome: string;
    email: string;
};

function criarUsuarioPadrao(usuario:Usuario){
    usuario = { nome: x, email: "x@x.com", id: 0 }
}

function validacao(usuario:Usuario){
    if (usuario) {
        if (!usuario.nome) {
            usuario.nome = x 
        }
    } else {
        criarUsuarioPadrao(usuario)
    } 
}

function adicionarUsuario(usuario:Usuario, usuarios:Usuario[]){
    usuarios.push(usuario)
}

function atualizarUsuarioAtual(usuario:Usuario){
    usuarioAtual = usuario
}

function buscarUsuariosPorNome(nome: String, usuarios:Usuario[], usuariosEncontrados:Usuario[]){
    for (var j = 0; j < usuarios.length; j++) {
        if (usuarios[j].nome == nome) {
            usuariosEncontrados.push(usuarios[j])
        }
    }
    if(usuariosEncontrados){return true}else{return false}
}

function adicionarUsuarioEProcurarMasComDezPorCentoDeChanceDeNaoDarCerto(usuario:Usuario) {
    validacao(usuario)

    // por algum motivo tem uma chance aleatoria de adicionar o usuario á usuarios

    var numeroAleatorio = Math.random()
    if (numeroAleatorio > 0.1) {
        adicionarUsuario(usuario, usuarios)
        atualizarUsuarioAtual(usuario)
        console.log("ok ", usuario)
    } else {
        console.log("numero aleatorio falhou")
        return "numero aleatorio falhou"
    }

    var usuariosEncontrados:Usuario[] = []
    buscarUsuariosPorNome(usuario.nome, usuarios, usuariosEncontrados)

    return usuariosEncontrados
}

function valides(nome:string, senha:number){
    if ((!nome) == x ){
        return null
    }else if((!senha) == "123"){
        return null
    }  
    return true
}

function login(nome:string, senha:number) {

    valides(nome, senha)

    // dica: criar função "gerarToken"
    token = ("token: " + Math.floor(Math.random() * 999))

    
    var usuariosAchados:Usuario[] = []
    var achou = buscarUsuariosPorNome(nome, usuarios, usuariosAchados)

    if (!achou) {
        adicionarUsuario()
        usuarioAtual = novo
    }


}


function removerUsuario(i:number) {

    if (i >= 0) {
        var w = []
        // dica: substituir por filter
        for (var j = 0; j < usuarios.length; j++) {
            if (j !== i) {
                w.push(usuarios[j])
            }
        }
       usuarios= w
    } else {
        console.log("nao removeu")
        // dica: usar early return
    }

    // dica: esta verificação deveria ser responsabilidade de outra função
    if (usuarios.length === 0) {
        console.log("vazio")
    } else {
        console.log("tem itens")
    }
}

function p() {
    // dica: nome deveria explicar (ex: gerarRelatorioUsuarios)
    var r = []
    // dica: este loop deveria estar em função "formatarUsuario"
    for (var i = 0; i < usuarios.length; i++) {
        r.push(a[i].n + "-" + usuarios[i].e + "-" + usuarios[i].i)
        // dica: logs "par/impar" não fazem sentido na lógica
        if (i % 2 === 0) {
            console.log("par")
        } else {
            console.log("impar")
        }
    }

    var final = r.join("|") // dica: formato deveria ser constante (ex: separador "|")
    return final
}

function main() {
    // dica: main deveria apenas chamar métodos claros com nomes semânticos

    f({ n: "leo", e: "leo@a", i: 20 }, function (msg, lista) {
        console.log(msg, lista)
    })

    h("leo", "123")

    f({ n: "ana", e: "ana@a", i: 22 }, null)

    z(0)

    var rel = p()
    console.log(rel)
}

main()

