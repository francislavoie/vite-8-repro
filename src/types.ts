export type IdMap<V> = Record<string | number, V>;

export type AdminConfig = {
  target: HTMLDivElement;
  loader: HTMLDivElement;
  params: {
    get: IdMap<string>;
  };
  initial: IdMap<any>;
  category: string;
  component: string;
};
