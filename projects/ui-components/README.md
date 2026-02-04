# @kaioid/ui-components

Biblioteca de componentes Angular **standalone**.

- npm: https://www.npmjs.com/package/@kaioid/ui-components

## Instalação

```bash
npm i @kaioid/ui-components
```

## CSS tokens (recomendado)

No `styles.css` (ou equivalente) do seu projeto:

```css
@import '@kaioid/ui-components/styles/tokens.css';
```

## Uso

Exemplo com `ui-button`:

```ts
import { Component } from '@angular/core';
import { ButtonComponent } from '@kaioid/ui-components';

@Component({
  standalone: true,
  imports: [ButtonComponent],
  template: `<ui-button variant="primary">Salvar</ui-button>`,
})
export class ExampleComponent {}
```
