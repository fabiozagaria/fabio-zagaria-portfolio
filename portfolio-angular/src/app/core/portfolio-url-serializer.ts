import { DefaultUrlSerializer, PRIMARY_OUTLET, UrlTree } from '@angular/router';

export const NOT_FOUND_BUILD_PATH = '__not-found';

const unsupportedPathSyntax = /[%();]/;

/** URL pubbliche letterali. Query e frammenti usano la normale sintassi del router. */
export class PortfolioUrlSerializer extends DefaultUrlSerializer {
  override parse(url: string): UrlTree {
    const path = url.split(/[?#]/, 1)[0];
    if (path.startsWith('/') && !path.startsWith('//') && unsupportedPathSyntax.test(path)) {
      // Un segmento opaco non può corrispondere a una pagina e viene gestito dalla wildcard.
      return super.parse('/' + encodeURIComponent(path) + url.slice(path.length));
    }

    return super.parse(url);
  }

  override serialize(tree: UrlTree): string {
    const serialized = super.serialize(tree);
    const segments = tree.root.children[PRIMARY_OUTLET]?.segments;
    const path = segments?.length === 1 ? segments[0].path : '';
    if (path.startsWith('/') && !path.startsWith('//') && unsupportedPathSyntax.test(path)) {
      // Mantiene l'indirizzo richiesto nella barra del browser e nella pagina 404.
      return path + (serialized.match(/[?#].*$/)?.[0] ?? '');
    }

    return serialized;
  }
}
