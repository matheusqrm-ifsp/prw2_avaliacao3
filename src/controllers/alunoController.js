const alunos = [];

class AlunoController {
  static listarAlunos(req, res) {
    return res.status(200).json(alunos);
  }

  static listarAlunoPorId(req, res) {
    const id = parseInt(req.params.id, 10);
    const aluno = alunos.find((a) => a.id === id);

    if (!aluno) {
      return res.status(404).json({ message: "Aluno não encontrado!" });
    }

    return res.status(200).json(aluno);
  }

  static listarMedias(req, res) {
    const medias = alunos.map((a) => ({
      nome: a.nome,
      media: (a.nota1 + a.nota2) / 2
    }));

    return res.status(200).json(medias);
  }

  static listarAprovados(req, res) {
    const resultado = alunos.map((a) => {
      const media = (a.nota1 + a.nota2) / 2;
      return {
        nome: a.nome,
        status: media >= 6 ? "aprovado" : "reprovado"
      };
    });

    return res.status(200).json(resultado);
  }

  static cadastrarAluno(req, res) {
    const { id, nome, ra, nota1, nota2 } = req.body;

    if (id === undefined || !nome || !ra || nota1 === undefined || nota2 === undefined) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios: id, nome, ra, nota1, nota2." });
    }

    const alunoExistente = alunos.find((a) => a.id === id);
    if (alunoExistente) {
      return res.status(400).json({ message: "Já existe um aluno com este ID." });
    }

    const novoAluno = { id, nome, ra, nota1, nota2 };
    alunos.push(novoAluno);

    return res.status(201).json({ message: "Aluno cadastrado com sucesso.", aluno: novoAluno });
  }

  static atualizarAluno(req, res) {
    const id = parseInt(req.params.id, 10);
    const index = alunos.findIndex((a) => a.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Aluno não encontrado!" });
    }

    const { nome, ra, nota1, nota2 } = req.body;

    if (nome !== undefined) alunos[index].nome = nome;
    if (ra !== undefined) alunos[index].ra = ra;
    if (nota1 !== undefined) alunos[index].nota1 = nota1;
    if (nota2 !== undefined) alunos[index].nota2 = nota2;

    return res.status(200).json({ message: "Aluno atualizado com sucesso.", aluno: alunos[index] });
  }

  static excluirAluno(req, res) {
    const id = parseInt(req.params.id, 10);
    const index = alunos.findIndex((a) => a.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Aluno não encontrado!" });
    }

    alunos.splice(index, 1);
    return res.status(200).json({ message: "Aluno excluído com sucesso!" });
  }
}

export default AlunoController;
