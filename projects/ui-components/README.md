# UiComponents

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the library, run:

```bash
ng build ui-components
```

This command will compile your project, and the build artifacts will be placed in the `dist/` directory.

## Testar localmente com `npm link`

Fluxo recomendado (Windows ok) para testar a lib em **outro projeto** antes de publicar.

1. Build da lib em modo dev (gera `dist/ui-components`):

   ```bash
   npm run build:ui
   ```

2. Criar o link global a partir do pacote gerado em `dist/`:

   ```bash
   npm run link:ui
   ```

3. No projeto consumidor (fora deste workspace), criar o link no `node_modules`:

   ```bash
   npm link @kaioid/ui-components
   ```

4. Import do CSS (tokens):

   ```css
   @import '@kaioid/ui-components/styles/tokens.css';
   ```

5. Para remover:

   - neste workspace: `npm run unlink:ui`
   - no consumidor: `npm unlink @kaioid/ui-components`

### Publishing the Library

Para publicar no npm, **use build de produção (partial compilation)**.

Opção 1 (recomendado):

```bash
npm run publish:ui
```

Dica: se precisar bump de versão antes:

```bash
npm run version:ui:patch
```

E para checar o conteúdo do pacote sem publicar:

```bash
npm run dryrun:ui
```

Opção 2 (manual):

1. Build produção da lib:

   ```bash
   npm run build:ui:prod
   ```

2. Navigate to the `dist` directory:
   ```bash
   cd dist/ui-components
   ```

3. Run the `npm publish` command to publish your library to the npm registry:
   ```bash
   npm publish
   ```

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
