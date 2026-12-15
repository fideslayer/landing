// A string is a paragraph. An array of strings is a bullet list.
export type LegalBlock = string | readonly string[];

export type LegalSection = {
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalPageContent = {
  title: string;
  sections: readonly LegalSection[];
};
