type SectionHeadProperties = {
  number: string;
  name: string;
};

export function SectionHead({ number, name }: SectionHeadProperties) {
  return (
    <div className="section-head">
      <span className="label">{number}</span>
      <span className="section-rule" aria-hidden="true" />
      <span className="label">{name}</span>
    </div>
  );
}
