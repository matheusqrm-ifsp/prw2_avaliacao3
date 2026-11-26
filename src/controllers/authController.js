import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const usuarios = [];

class AuthController {
  static async registrar(req, res) {
    try {
      const { nome, email, senha } = req.body;

      if (!nome || !email || !senha) {
        return res.status(400).json({ message: "Nome, email e senha são obrigatórios." });
      }

      const usuarioExistente = usuarios.find((u) => u.email === email);
      if (usuarioExistente) {
        return res.status(400).json({ message: "Email já cadastrado." });
      }

      const senhaHash = await bcrypt.hash(senha, 10);
      usuarios.push({ nome, email, senha: senhaHash });

      return res.status(201).json({ message: "Usuário cadastrado com sucesso." });
    } catch (erro) {
      return res.status(500).json({ message: `${erro.message} - Falha ao registrar usuário.` });
    }
  }

  static async login(req, res) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({ message: "Email e senha são obrigatórios." });
      }

      const usuario = usuarios.find((u) => u.email === email);
      if (!usuario) {
        return res.status(401).json({ message: "Credenciais inválidas." });
      }

      const senhaValida = await bcrypt.compare(senha, usuario.senha);
      if (!senhaValida) {
        return res.status(401).json({ message: "Credenciais inválidas." });
      }

      const token = jwt.sign({ email: usuario.email }, process.env.JWT_SECRET, { expiresIn: "1d" });
      return res.status(200).json({ message: "Login realizado com sucesso.", token });
    } catch (erro) {
      return res.status(500).json({ message: `${erro.message} - Falha no login.` });
    }
  }
}

export default AuthController;
