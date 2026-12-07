declare const __FANGLY_COMPONENT_PATHS__: Record<string, string>;

/** Component resolver for unplugin-vue-components. */
export function FanglyResolver() {
  const paths = __FANGLY_COMPONENT_PATHS__;
  return (name: string) => {
    if (Object.hasOwn(paths, name)) {
      return { name: 'default', from: paths[name], sideEffects: '@lifarn/fangly-ui/style.css' };
    }
  };
}
