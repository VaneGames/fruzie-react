export interface Product {
  name: string;
  main: string | { uri: string };
  hover: string | { uri: string };
  link: string;
}
