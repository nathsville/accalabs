/** Type surface for the plain-data profile consumed by server routes. */
export interface Project {
  slug: string;
  title: string;
  intro: string;
  image: string;
  [key: string]: unknown;
}

export const projects: Project[];

export const profile: {
  name: string;
  shortName: string;
  brand: string;
  [key: string]: unknown;
};
