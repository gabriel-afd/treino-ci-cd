# Treino de CI/CD

Uma calculadora de nota bem simples, usada para praticar GitHub Actions.

- `.github/workflows/ci.yml`: build e testes automáticos
- `.github/workflows/cd.yml`: publicação no GitHub Pages
- `comparacao/`: o mesmo CI em GitLab CI/CD e Jenkins

Para rodar localmente: `npm ci`, `npm run build`, `npm test`.

## 1. Enviar para o GitHub

Crie um repositório **público** e **vazio** chamado `treino-cicd`. Depois, nesta pasta:

```bash
git init -b main
git add .
git commit -m "Projeto inicial"
git remote add origin https://github.com/SEU_USUARIO/treino-cicd.git
git push -u origin main
```

Abra a aba **Actions**: o CI já deve estar rodando.

## 2. Ver o CI barrar um erro

1. Crie uma branch: `git switch -c quebrando-o-teste`
2. Em `src/nota.js`, troque `* 100` por `* 10`
3. Envie:
   ```bash
   git commit -am "Quebra o cálculo"
   git push -u origin quebrando-o-teste
   ```
4. Abra um pull request no GitHub e veja o CI falhar. Leia o log do passo "Testes".
5. Desfaça a troca, faça commit e push de novo. O CI roda sozinho e fica verde.
6. Faça o merge.

O CI vermelho só **impede** o merge se você exigir isso em Settings > Rules (ou Branches).

## 3. Fazer o CD

1. Em **Settings > Pages**, em Source, escolha **GitHub Actions**
2. Em **Actions > Continuous Delivery**, clique em **Run workflow**
3. Quando terminar, o link do site aparece no job `deploy`

## 4. Desafio

Mude o gatilho do `cd.yml` para `push` na `main` (está comentado no arquivo).
Você acabou de passar de entrega contínua para implantação contínua.
