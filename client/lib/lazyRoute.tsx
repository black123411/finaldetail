import { lazy, type ComponentType, type FunctionComponent } from 'react';

type Loader = () => Promise<{ default: ComponentType<any> }>;

export type RouteComponent = FunctionComponent & {
  /** Download the route chunk ahead of rendering so Suspense never has to show its fallback. */
  preload: () => Promise<unknown>;
};

/**
 * React.lazy with a preload hook. Once the chunk has been fetched, the loaded
 * component is rendered directly, so the first paint after a preload never
 * suspends (and never swaps the pre-rendered HTML for a loading spinner).
 */
export function lazyRoute(loader: Loader): RouteComponent {
  let loaded: ComponentType<any> | null = null;
  let pending: ReturnType<Loader> | null = null;

  const load = () => {
    pending ??= loader().then((module) => {
      loaded = module.default;
      return module;
    });
    return pending;
  };

  const LazyComponent = lazy(load);

  const Route: RouteComponent = Object.assign(
    () => {
      const Component = loaded ?? LazyComponent;
      return <Component />;
    },
    { preload: () => load().catch(() => undefined) },
  );
  Route.displayName = 'LazyRoute';
  return Route;
}
